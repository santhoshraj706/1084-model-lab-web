import React, { useState } from 'react';
import axios from 'axios';

function Auth({ setToken }) {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ username: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = `http://localhost:5000/api/auth/${isLogin ? 'login' : 'register'}`;
        try {
            const res = await axios.post(url, form);
            if (isLogin) {
                localStorage.setItem('token', res.data.token);
                setToken(res.data.token);
            } else {
                alert('Registered! Please login.');
                setIsLogin(true);
            }
        } catch (err) {
            alert(err.response?.data?.error || err.response?.data?.message || 'Error occurred');
        }
    };

    return (
        <div className="auth-box">
            <h2>{isLogin ? 'Login' : 'Signup'}</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required />
                <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required />
                <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
            </form>
            <p onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Need an account? Signup' : 'Have an account? Login'}
            </p>
        </div>
    );
}

export default Auth;
