"use client";

import { useState, createContext, useEffect, useContext, useCallback } from "react";
import { authContext } from "./auth.context";

export const interviewContext = createContext();

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [reportsLoading, setReportsLoading] = useState(false);
    const [report, setReport] = useState(null);
    const [reports, setReports] = useState([]);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    const { user } = useContext(authContext);

    const fetchReports = useCallback(async () => {
        if (!user) {
            setReports([]);
            return;
        }

        try {
            setReportsLoading(true);
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
            const response = await fetch(`${apiUrl}/api/ai/reports`, {
                method: "GET",
                credentials: "include"
            });
            if (response.ok) {
                const data = await response.json();
                setReports(data.reports || []);
            } else {
                setReports([]);
            }
        } catch (error) {
            console.error("Error fetching reports:", error);
            setReports([]);
        } finally {
            setReportsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchReports();
        } else {
            setReports([]);
        }
    }, [user, refetchTrigger, fetchReports]);
    
    const triggerRefetch = useCallback(() => {
        setRefetchTrigger(prev => prev + 1);
    }, []);
    
    return (
        <interviewContext.Provider value={{
            loading, 
            setLoading, 
            reportsLoading, 
            report, 
            setReport, 
            reports, 
            setReports, 
            triggerRefetch,
            fetchReports 
        }}>
            {children}
        </interviewContext.Provider>
    );
};


