import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Wallet } from 'lucide-react';

const LoginScreen = () => {
    const { login } = useAuth();

    const handleLogin = async () => {
        try {
            await login();
        } catch (error) {
            console.error("Failed to log in", error);
            alert("Failed to log in: " + error.message);
        }
    };

    return (
        <div className="login-screen">
            <div className="login-card">
                <div className="logo-container-large">
                    <Wallet size={64} color="#d4a373" strokeWidth={1.5} />
                </div>
                <h1>Garold's Money Servant</h1>
                <p>Sync your budget across all devices.</p>

                <button onClick={handleLogin} className="btn-google">
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                    Sign in with Google
                </button>
            </div>

            <style>{`
                .login-screen {
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--background-main);
                }
                .login-card {
                    background: var(--surface-card);
                    padding: 3rem;
                    border-radius: var(--border-radius);
                    box-shadow: var(--shadow-lg);
                    text-align: center;
                    max-width: 400px;
                    width: 90%;
                    border: 1px solid var(--border-color);
                }
                .logo-container-large {
                    margin-bottom: 1.5rem;
                    display: flex;
                    justify-content: center;
                }
                .login-card h1 {
                    margin-bottom: 0.5rem;
                    color: var(--text-main);
                }
                .login-card p {
                    color: var(--text-muted);
                    margin-bottom: 2rem;
                }
                .btn-google {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                    width: 100%;
                    padding: 0.8rem;
                    background: #ffffff;
                    color: #757575;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-weight: 500;

                    cursor: pointer;
                    transition: all 0.2s;
                }
                .btn-google:hover {
                    background: #f1f1f1;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                .btn-google img {
                    width: 18px;
                    height: 18px;
                }
                [data-theme="dark"] .btn-google {
                    background: #4285f4;
                    color: white;
                    border: none;
                }
                [data-theme="dark"] .btn-google:hover {
                    background: #357ae8;
                }
                [data-theme="dark"] .btn-google img {
                    background: white;
                    border-radius: 50%;
                    padding: 2px;
                }
            `}</style>
        </div>
    );
};

export default LoginScreen;
