"use client";
import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function analyzeResume({resumeFile, selfDescriptionData , jobDescriptionData}) {
    try {
        const formData = new FormData();

        formData.append("selfDescriptionData", selfDescriptionData);
        formData.append("jobDescriptionData", jobDescriptionData);

        formData.append("resume",resumeFile);
        
        const response = await axios.post(`${API_BASE_URL}/api/ai/analyze`,
            formData,
            {
                withCredentials: true
            }
        )

        return response.data;
        
    } catch (error) {
        console.log("error:", error);
    }   
}
