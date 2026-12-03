import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_URL from '../config';

function SignIn({ setUser }) {
const navigate = useNavigate();
const [formData, setFormData] = useState({ email: '', password: '' });
const [error, setError] = useState('');

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
    const response = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (!response.ok) {
        setError(data.message || 'Invalid credentials');
        return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.result));
    setUser(data.result);
    navigate('/');
    } catch (err) {
    setError('Unable to connect to server.');
    }
};

return (
    <div style={{ maxWidth: '450px', margin: '40px auto', padding: '25px', backgroundColor: '#000000', border: '1px solid #6b6b6b', borderRadius: '6px', boxShadow: '0 2px 4px #ffffff', color: '#ffffff' }}>
    <h2 style={{ borderBottom: '2px solid #808080', paddingBottom: '10px', marginTop: 0 }}>Sign In</h2>
    {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '8px', backgroundColor: '#000000', border: '1px solid #6b6b6b', borderRadius: '4px', color: '#ffffff' }} />
        </div>
        <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{ width: '100%', padding: '8px', backgroundColor: '#000000', border: '1px solid #6b6b6b', borderRadius: '4px', color: '#ffffff' }} />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#ffffff', color: '#000000', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Sign In
        </button>
    </form>
    <p style={{ marginTop: '15px', color: '#a8a8a8' }}>
        Need an account? <Link to="/signup" style={{ color: '#ffffff' }}>Sign Up</Link>
    </p>
    </div>
);
}

export default SignIn;
