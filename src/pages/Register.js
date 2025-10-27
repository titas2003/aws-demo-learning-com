import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';


export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/register', form);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };


    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                {['name', 'email', 'address', 'password'].map((field) => (
                    <div key={field} style={{ marginBottom: '10px' }}>
                        <input
                            type={field === 'password' ? 'password' : 'text'}
                            name={field}
                            placeholder={field}
                            value={form[field]}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '8px' }}
                        />
                    </div>
                ))}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" style={{ padding: '8px 16px' }}>Register</button>
            </form>
        </div>
    );
}