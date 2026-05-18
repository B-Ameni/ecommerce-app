import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Trash2, CreditCard } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Votre panier est vide</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Découvrez nos produits exceptionnels et commencez vos achats.</p>
                <Link to="/" className="btn btn-primary">Explorer la boutique</Link>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Votre Panier</h1>
            
            <div className="flex" style={{ gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 60%' }} className="card">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="flex items-center gap-4">
                                <img src={item.imageUrl} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
                                <div>
                                    <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                                    <p style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{item.price.toFixed(2)} TND</p>
                                </div>
                            </div>
                            
                            <div className="cart-item-actions">
                                <div className="quantity-control">
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <span style={{ width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                                <button className="btn btn-outline" style={{ border: 'none', color: 'var(--danger-color)' }} onClick={() => removeFromCart(item.id)}>
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div style={{ flex: '1 1 30%', alignSelf: 'flex-start' }} className="card">
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Résumé</h2>
                    <div className="flex justify-between" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                        <span>Sous-total ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} articles)</span>
                        <span>{cartTotal.toFixed(2)} TND</span>
                    </div>
                    <div className="flex justify-between" style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                        <span>Livraison</span>
                        <span>Gratuite</span>
                    </div>
                    <div className="flex justify-between" style={{ marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 'bold', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <span>Total</span>
                        <span>{cartTotal.toFixed(2)} TND</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/checkout')}>
                        <CreditCard size={18} style={{ marginRight: '0.5rem' }}/> Passer la commande
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
