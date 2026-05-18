import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Edit2, Plus, LogOut } from 'lucide-react';

const AdminPanel = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        imageUrl: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        // Vérifier que l'utilisateur est connecté ET qu'il est admin
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }
        fetchProducts();
    }, [user, navigate]);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Erreur lors du chargement des produits:', error);
            setMessage('Erreur lors du chargement des produits');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name || !formData.price) {
            setMessage('Veuillez remplir au moins le nom et le prix');
            return;
        }

        try {
            if (editingId) {
                // Mise à jour
                await api.put(`/products/${editingId}`, formData);
                setMessage('Produit mis à jour avec succès!');
                setEditingId(null);
            } else {
                // Création
                await api.post('/products', formData);
                setMessage('Produit ajouté avec succès!');
            }
            
            setFormData({
                name: '',
                description: '',
                price: '',
                imageUrl: ''
            });
            
            fetchProducts();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Erreur:', error);
            setMessage('Erreur lors de l\'enregistrement du produit');
        }
    };

    const handleEdit = (product) => {
        setFormData(product);
        setEditingId(product.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
            try {
                await api.delete(`/products/${id}`);
                setMessage('Produit supprimé avec succès!');
                fetchProducts();
                setTimeout(() => setMessage(''), 3000);
            } catch (error) {
                console.error('Erreur:', error);
                setMessage('Erreur lors de la suppression du produit');
            }
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({
            name: '',
            description: '',
            price: '',
            imageUrl: ''
        });
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) return <div><h2>Chargement...</h2></div>;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Panneau d'Administration - Gestion des Produits</h1>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Connecté en tant que: <strong>{user?.email}</strong>
                    </span>
                    <button
                        onClick={handleLogout}
                        className="btn"
                        style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: '#f44',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center'
                        }}
                    >
                        <LogOut size={16} /> Déconnexion
                    </button>
                </div>
            </div>
            
            {message && (
                <div style={{
                    padding: '1rem',
                    marginBottom: '1rem',
                    backgroundColor: message.includes('Erreur') ? '#fee' : '#efe',
                    border: `1px solid ${message.includes('Erreur') ? '#f99' : '#9f9'}`,
                    borderRadius: '4px',
                    color: message.includes('Erreur') ? '#c33' : '#3c3'
                }}>
                    {message}
                </div>
            )}

            {/* Formulaire d'ajout/édition */}
            <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
                <h2>{editingId ? 'Modifier le produit' : 'Ajouter un nouveau produit'}</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Nom du produit *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Ex: Fond de Teint Parfait"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                marginTop: '0.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Décrivez le produit..."
                            rows="3"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                marginTop: '0.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                            <label>Prix (TND) *</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                placeholder="Ex: 89.99"
                                step="0.01"
                                min="0"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    marginTop: '0.5rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>

                        <div>
                            <label>URL de l'image</label>
                            <input
                                type="url"
                                name="imageUrl"
                                value={formData.imageUrl}
                                onChange={handleInputChange}
                                placeholder="https://..."
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    marginTop: '0.5rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn btn-primary">
                            <Plus size={18} style={{ marginRight: '0.5rem' }} />
                            {editingId ? 'Mettre à jour' : 'Ajouter le produit'}
                        </button>
                        {editingId && (
                            <button type="button" className="btn btn-outline" onClick={handleCancel}>
                                Annuler
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Liste des produits */}
            <div>
                <h2 style={{ marginBottom: '1rem' }}>Produits ({products.length})</h2>
                <div style={{
                    display: 'grid',
                    gap: '1rem'
                }}>
                    {products.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>Aucun produit pour le moment</p>
                    ) : (
                        products.map(product => (
                            <div key={product.id} className="card" style={{
                                display: 'grid',
                                gridTemplateColumns: '100px 1fr auto',
                                alignItems: 'start',
                                gap: '1rem',
                                padding: '1rem'
                            }}>
                                <img
                                    src={product.imageUrl || 'https://via.placeholder.com/100'}
                                    alt={product.name}
                                    style={{
                                        width: '100px',
                                        height: '100px',
                                        objectFit: 'cover',
                                        borderRadius: '4px'
                                    }}
                                />
                                
                                <div>
                                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
                                    <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        {product.description}
                                    </p>
                                    <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                        {product.price.toFixed(2)} TND
                                    </p>
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="btn btn-outline"
                                        style={{ padding: '0.5rem 1rem' }}
                                        title="Éditer"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="btn"
                                        style={{
                                            padding: '0.5rem 1rem',
                                            backgroundColor: '#f44',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                        title="Supprimer"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
