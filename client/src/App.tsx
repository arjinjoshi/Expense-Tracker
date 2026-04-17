import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Router from "./Router"
import { useAppDispatch, useAppSelector } from './hooks/storeHooks';
import { CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { fetchMe } from './store/slices/userSlice';
import { useNavigate } from 'react-router';
import Navbar from './components/Navbar';

const App = () => {

  const dispatch = useAppDispatch();
  const { isAuthenticated, userId, loading } = useAppSelector(store => store.auth)
  const navigate = useNavigate();
  const user = useAppSelector( store => (isAuthenticated && userId) ? store.users.users[userId] : undefined);

  useEffect(() => {
    if(userId){
      dispatch(fetchMe(userId))
    }
  }, [dispatch, userId])

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  if(loading){
    return <CircularProgress/>
  }


  return (
    <div>
      <ToastContainer 
      position="top-center"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
    />
      <Navbar/>

      {user && <h1>Welcome {user.name} </h1>}

      <Router/>
    </div>
  )
}

export default App