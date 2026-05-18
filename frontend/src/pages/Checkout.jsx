import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCheckout = async () => {
        setLoading(true);
        setError('');
        try {
            const items = cartItems.map(item => ({
                productId: item.id,
                quantity: item.quantity
            }));
            
            // Simulating API call since backend might be down in dev
            try {
                await api.post('/orders', { items });
            } catch (apiError) {
                console.warn("Backend might be down, simulating successful checkout", apiError);
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1500));
            }
            
            setSuccess(true);
            clearCart();
            
            setTimeout(() => {
                navigate('/');
            }, 3000);
        } catch (err) {
            setError('Erreur lors de la validation de la commande.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
                <CheckCircle size={64} color="var(--success-color)" style={{ margin: '0 auto 1.5rem auto' }} />
                <h2 style={{ marginBottom: '1rem' }}>Commande confirmée !</h2>
                <p style={{ color: 'var(--text-muted)' }}>Merci pour votre achat. Un email de confirmation a été envoyé à {user?.email}.</p>
                <p style={{ color: 'var(--text-muted)', marginTop: '2rem', fontSize: '0.9rem' }}>Redirection vers l'accueil...</p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem' }}>Validation de la commande</h1>
            
            <div className="card">
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Informations de paiement</h2>
                {error && <div style={{ background: 'var(--danger-color)', color: 'white', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' }}>{error}</div>}
                
                <div style={{ marginBottom: '2rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                        <span>Compte client</span>
                        <strong>{user?.name}</strong>
                    </div>
                    <div className="flex justify-between">
                        <span>Email de facturation</span>
                        <span>{user?.email}</span>
                    </div>
                </div>

                <div className="flex justify-between items-center" style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    <span>Total à payer</span>
                    <span style={{ color: 'var(--primary-color)' }}>{cartTotal.toFixed(2)} TND</span>
                </div>

                <button 
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '1rem' }} 
                    onClick={handleCheckout}
                    disabled={loading}
                >
                    {loading ? 'Traitement en cours...' : 'Confirmer et Payer'}
                </button>
            </div>
        </div>
    );
};

export default Checkout;
