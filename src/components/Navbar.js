import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';


export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    return (
        <nav style={{ background: '#007bff', color: 'white', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <h3>AWS Demo Learning</h3>
            <div>
                <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Home</Link>
                {user ? (
                    <>
                        <Link to="/profile" style={{ color: 'white', marginRight: '15px' }}>Profile</Link>
                        <button onClick={logout} style={{ background: 'white', color: '#007bff', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ color: 'white', marginRight: '15px' }}>Login</Link>
                        <Link to="/register" style={{ color: 'white' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}