import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AdminContext } from '../context/AdminContext';
import { LogIn } from 'lucide-react';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { loginAdmin } = useContext(AdminContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = loginAdmin(email, password);
        
        if (success) {
            navigate('/admin');
        } else {
            setError('Email ou mot de passe admin incorrect');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="card">
            <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>🔐 Connexion Admin</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Accès réservé à l'administrateur
            </p>
            
            {error && (
                <div style={{ 
                    background: '#fee', 
                    color: '#c33', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    marginBottom: '1rem',
                    border: '1px solid #f99'
                }}>
                    {error}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email Admin</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        placeholder="admin@gmail.com"
                    />
                </div>
                <div className="form-group">
                    <label>Mot de passe</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        placeholder="••••••••"
                    />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <LogIn size={18} style={{ marginRight: '0.5rem' }}/> Se connecter
                </button>
            </form>
            
            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--primary-color)' }}>← Retour à l'accueil</Link>
            </p>

            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                backgroundColor: '#f0f0f0',
                borderRadius: '8px',
                fontSize: '0.85rem',
                color: 'var(--text-muted)'
            }}>
                <strong>Identifiants de démonstration:</strong>
                <p style={{ margin: '0.5rem 0 0 0' }}>
                    Email: <code style={{ backgroundColor: '#fff', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>admin@gmail.com</code>
                </p>
                <p style={{ margin: '0.5rem 0 0 0' }}>
                    Mot de passe: <code style={{ backgroundColor: '#fff', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>admin</code>
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;
