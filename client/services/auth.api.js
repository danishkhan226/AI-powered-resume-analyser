"use client";
import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const credentialsConfig = {
    withCredentials: true
};

export async function register({username, email , password}) {
    try {
        const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
            username, email , password
        }, credentialsConfig)

    return response.data

    } catch (error) {
        console.log("error:", error)
        throw error
    }
}

export async function login({identifier , password}) {
    try {
        const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
            identifier , password
        }, credentialsConfig)

    return response.data
    
    } catch (error) {
        console.log("error:", error)
        throw error
    }
}

export async function logout() {
    try {
        const response = await axios.post(`${API_BASE_URL}/api/auth/logout`, {}, credentialsConfig);

        return response.data

    } catch (error) {
        console.log("error:", error);
        throw error;
    }
}

export async function getme() {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/auth/get-me` , credentialsConfig);

        return response.data.user
        
    } catch (error) {
        if (error?.response?.status === 401) {
            return null;
        }

        console.log("error:", error);
        throw error;
    }
}
