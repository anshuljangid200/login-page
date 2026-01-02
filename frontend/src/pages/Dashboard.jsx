import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="app-container">
            <div className="glass-card" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome Home</h1>
                <p className="subtitle" style={{ fontSize: '1.2rem' }}>You have successfully matched your credentials.</p>

                <div style={{ marginTop: '3rem' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid var(--glass-border)',
                            width: 'auto',
                            padding: '0.75rem 2rem'
                        }}
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
