import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogIn, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showAdminHint, setShowAdminHint] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await login(email, password);
            
            // Si c'est un admin, rediriger vers le panneau admin
            if (result.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError('Identifiants invalides');
        }
    };

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        // Afficher un hint si l'utilisateur tape l'email admin
    };

    return (
        <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="card">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Bon retour !</h2>
            {error && <div style={{ background: 'var(--danger-color)', color: 'white', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' }}>{error}</div>}
            
            {showAdminHint && (
                <div style={{
                    background: '#ffe6e6',
                    color: '#cc0000',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    display: 'flex',
                    gap: '0.5rem',
                    alignItems: 'flex-start'
                }}>
                    <AlertCircle size={18} style={{ marginTop: '0.1rem' }} />
                    <span><strong>Accès Admin:</strong> Entrez le mot de passe admin pour accéder au panneau.</span>
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        value={email} 
                        onChange={handleEmailChange}
                        required 
                        placeholder="votre@email.com"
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
                Pas encore de compte ? <Link to="/register" style={{ color: 'var(--primary-color)' }}>S'inscrire</Link>
            </p>

        </div>
    );
};

export default Login;
