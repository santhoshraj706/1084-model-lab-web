import React, { useState } from 'react';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
    };

    return (
        <div className="container">
            <nav>
                <h1>Lab Manager</h1>
                {token && <button onClick={logout}>Logout</button>}
            </nav>
            <main>
                {token ? <Dashboard token={token} /> : <Auth setToken={setToken} />}
            </main>
        </div>
    );
}

export default App;
