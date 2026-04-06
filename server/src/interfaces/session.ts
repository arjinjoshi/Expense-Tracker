import { Types } from "mongoose";

export interface Session{
    id: string,
    userId: Types.ObjectId,
    refreshToken: string,
    expiresAt: Date
}

export interface RefreshTokenRequest{
    refreshToken: string
}

export interface logoutRequest{
    refreshToken: string;
}

export interface Token {
    sessionId: string,
    userId: string,
    email: string,
}