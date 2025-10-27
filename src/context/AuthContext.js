import React, { createContext, useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    const fetchUser = async () => {
        const token = localStorage.getItem('token');
        if (!token) return setLoading(false);


        try {
            const { data } = await axiosClient.get('/me');
            setUser(data);
        } catch (err) {
            localStorage.removeItem('token');
        }
        setLoading(false);
    };


    useEffect(() => {
        fetchUser();
    }, []);


    const logout = async () => {
        try {
            await axiosClient.post('/logout');
        } catch { }
        localStorage.removeItem('token');
        setUser(null);
    };


    return (
        <AuthContext.Provider value={{ user, setUser, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};