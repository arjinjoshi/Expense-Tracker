import axios, { HttpStatusCode } from "axios";
import { config } from "../config";
import { clearTokens, getAccessToken, getRefreshToken, setAccessToken } from "./token";
import { buildUrl } from "./string";
// import { buildUrl } from "./string";

const http = axios.create({
    baseURL: config.apiBaseURI,
    headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache"
    }
})

http.interceptors.request.use((config) => {
    if (config.headers) {
        // Assignment: Get access token from the store (Hint: Do not use dispatch)
        config.headers.Authorization = `Bearer ${getAccessToken()}`
    }

    return config;
})

http.interceptors.response.use((response) => {
    return response.data
}, (error) => {
    return unauthorizedResponseHandleInterceptor(error);
})

type RequestResendFunction = (token: string) => void;

const REFRESH_TOKEN_URL =  buildUrl(config.apiBaseURI, config.endponts.authRefreshToken);
let isRefreshingAccessToken = false;
let unauthorizedRequestQueue: RequestResendFunction[] = []; // Queue to hold pending requests while access token is being refreshed



/**
 * Changes access token of the provided request.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function changeAccessToken(originalRequest: any, newToken: string) {
    originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: `Bearer ${newToken}`
    };
    return originalRequest;
  }
  
  /**
   * Calls pending requests from unauthorized request queue.
   *
   * @param {String} refreshedAccessToken
   */
  function callRequestsFromUnauthorizedQueue(refreshedAccessToken: string) {
    unauthorizedRequestQueue.map((cb) => cb(refreshedAccessToken));
  }
  
  /**
   * Clears unauthorized request queue.
   */
  function clearUnauthorizedRequestQueue() {
    unauthorizedRequestQueue = [];
  }
  
  /**
   * Subscribe retry request to access token refresh.
   * Add request to unauthorized request queue.
   *
   * @param {Function} callback
   */
  function subscribeToAccessTokenRefresh(callback: RequestResendFunction) {
    unauthorizedRequestQueue.push(callback);
  }
  
  const refreshAccessToken = async () => {
  
      const response = await axios.post(REFRESH_TOKEN_URL, { },{ withCredentials: true });


      const accessToken = response.data?.data?.accessToken;
      console.log("accessToken",accessToken);

      if (!accessToken) {
          throw new Error("Invalid access token");
      }
  
      return { accessToken };
  }
  

const unauthorizedResponseHandleInterceptor = async (error: any) => {

    const originalRequest = error.config;

    // If the error didn't come from a standard request configuration or the status code is not 401, it does nothing and just lets the error through (Promise.reject(error)).
    if (!originalRequest) {
        return Promise.reject(error);
    }

    const errorCode = error.response && error.response.status;

    if (errorCode !== HttpStatusCode.Unauthorized) {
        return Promise.reject(error);
    }
    console.log(error)

    const currentRequestUrl = buildUrl(originalRequest.baseURL || '', originalRequest.url || '');

    // If the request that just failed was actually the Refresh Token request itself. => "Infinite Loop" Prevention
    if (currentRequestUrl === REFRESH_TOKEN_URL) {
        console.log("Inside original request url");
        clearTokens();
        window.location.href = "/login";
        return Promise.reject(error);
    }

    try {
        console.log("Inside try block")

        // "Queue" Phase => If another request is already in the process of refreshing the token. It creates a new Promise, puts the current request into a "subscriber queue," and waits.
        if (isRefreshingAccessToken) {
            console.log("inside isRefreshingAccessToken");
            const retryRequest = new Promise((resolve) => {
                console.log("Inside retryRequest")
                subscribeToAccessTokenRefresh((refreshedAccessToken: string) => { //Once you get the new token, update my specific request (changeAccessToken) and then retry it (http.request).
                    const newRequest = changeAccessToken(originalRequest, refreshedAccessToken);
                    resolve(http.request(newRequest)); 
                })
            })

            return await retryRequest;
        }


        // 1. Sets isRefreshingAccessToken = true.
        // 2. Calls refreshAccessToken() to get a new key.
        // 3. Saves the new token (setAccessToken).
        // 4. Tells all the "waiting" requests from Step 3: "Hey, I got the token! Here it is!"
        // 5. Retries the original failed request with the new token.

        // Generate refresh token
        isRefreshingAccessToken = true;

        const { accessToken } = await refreshAccessToken();

        setAccessToken(accessToken);

        // Call pending requests from unauthorized request queue with the new access toekn
        callRequestsFromUnauthorizedQueue(accessToken); //Retries the original failed request with the new token.

        // Clear unauthorized queue
        clearUnauthorizedRequestQueue(); //all the pending requests have already been notified and processed by the line above it so clearing above maintained queue

        console.log("exit from try")

        const newRequest = changeAccessToken(originalRequest, accessToken); // It creates a clone of the original request but swaps out the Authorization header with the brand new accessToken.
        isRefreshingAccessToken = false; // allows the interceptor to handle future 401 errors normally
        return await http.request(newRequest); // tells Axios to actually fire the updated request.
    }
    catch (error) {
        // Total Failure Case :  The refresh API call fails (e.g., the refresh token expired or the server is down).
        console.log("inside catch: total failure case")
        clearTokens();
        window.location.href = "/login";
        console.log("Error refreshing access token", error);
        return Promise.reject(error);
    }

}

export default http;