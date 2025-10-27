import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';


export default function Profile() {
    const { user } = useContext(AuthContext);


    if (!user) return <p>Loading...</p>;


    return (
        <div>
            <h2>Profile</h2>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Address:</strong> {user.address}</p>
        </div>
    );
}