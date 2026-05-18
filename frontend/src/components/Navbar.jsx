import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const isAdmin = user && user.role === 'admin';

    return (
        <nav className="navbar">
            <div className="container flex justify-between items-center">
                <Link to="/" className="nav-brand">Ameni's Shop</Link>
                <div className="nav-links">
                    {/* Lien Admin si connecté en tant qu'admin */}
                    {isAdmin && (
                        <>
                            <Link to="/admin" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f90', fontWeight: 'bold' }}>
                                <Settings size={20} /> Admin
                            </Link>
                        </>
                    )}
                    
                    {!isAdmin && (
                        <Link to="/cart" className="nav-link">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && <span className="badge">{cartCount}</span>}
                        </Link>
                    )}
                    
                    {user ? (
                        <>
                            <span className="nav-link"><UserIcon size={20} /> {user.name}</span>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
                                <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Quitter
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Connexion</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Inscription</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
