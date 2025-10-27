import React, { useState, useContext } from 'react';
import axiosClient from '../api/axiosClient';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';


export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axiosClient.post('/login', form);
            localStorage.setItem('token', data.token);
            const userRes = await axiosClient.get('/me');
            setUser(userRes.data);
            navigate('/profile');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };


    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                {['email', 'password'].map((field) => (
                    <div key={field} style={{ marginBottom: '10px' }}>
                        <input
                            type={field === 'password' ? 'password' : 'text'}
                            name={field}
                            placeholder={field}
                            value={form[field]}
                            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                            style={{ width: '100%', padding: '8px' }}
                        />
                    </div>
                ))}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" style={{ padding: '8px 16px' }}>Login</button>
            </form>
        </div>
    );
}