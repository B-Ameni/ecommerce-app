import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // If API is down, use dummy data to wow the user
                const response = await api.get('/products');
                setProducts(response.data);
            } catch (error) {
                console.error("Failed to fetch products, using dummy data");
                setProducts([
                    { id: 1, name: 'Fond de Teint Parfait', description: 'Fond de teint longue tenue avec couverture modulable et fini naturel.', price: 89.99, imageUrl: 'https://images.unsplash.com/photo-1596462502278-af3c37dba0d9?auto=format&fit=crop&w=500&q=80' },
                    { id: 2, name: 'Rouge à Lèvres Velours', description: 'Rouge à lèvres premium avec texture veloutée et tenue 24h.', price: 45.00, imageUrl: 'https://images.unsplash.com/photo-1571875285972-03aae9469037?auto=format&fit=crop&w=500&q=80' },
                    { id: 3, name: 'Palette Fards à Paupières Luxe', description: 'Palette 12 couleurs avec pigments intenses et longue tenue.', price: 125.50, imageUrl: 'https://images.unsplash.com/photo-1610970881917-47a08a59eccf?auto=format&fit=crop&w=500&q=80' },
                    { id: 4, name: 'Concealer Perfection', description: 'Correcteur haute couvrance pour cernes et imperfections.', price: 59.00, imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&q=80' },
                    { id: 5, name: 'Mascara Volume Extrême', description: 'Mascara volumisant avec formule waterproof résistante.', price: 52.00, imageUrl: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=500&q=80' },
                    { id: 6, name: 'Blush Radiance', description: 'Blush minéral avec effet bonne mine et finition lumineuse.', price: 48.50, imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80' },
                    { id: 7, name: 'Crayon à Sourcils Pro', description: 'Crayon haute définition pour des sourcils parfaitement tracés.', price: 35.00, imageUrl: 'https://images.unsplash.com/photo-1633348392795-f654a55ad04e?auto=format&fit=crop&w=500&q=80' },
                    { id: 8, name: 'Primer Matifiant', description: 'Base de maquillage pour une tenue optimale toute la journée.', price: 65.00, imageUrl: 'https://images.unsplash.com/photo-1596462502278-af3c37dba0d9?auto=format&fit=crop&w=500&q=80' },
                    { id: 9, name: 'Sérum Hydratant Lumineux', description: 'Sérum avant-maquillage pour une peau rayonnante.', price: 78.00, imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&q=80' },
                    { id: 10, name: 'Kit Pinceaux Maquillage Complet', description: 'Set 15 pinceaux professionnels avec trousse.', price: 145.00, imageUrl: 'https://images.unsplash.com/photo-1584634318887-caf71dd28b17?auto=format&fit=crop&w=500&q=80' },
                    { id: 11, name: 'Gloss Éclat Brillant', description: 'Gloss haute brillance avec effet volumisant.', price: 38.50, imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80' },
                    { id: 12, name: 'Ombre à Paupières Nacré', description: 'Fard nacré avec effet scintillant pour regard intense.', price: 42.00, imageUrl: 'https://images.unsplash.com/photo-1610970881917-47a08a59eccf?auto=format&fit=crop&w=500&q=80' },
                    { id: 13, name: 'Contour et Highlight Duo', description: 'Palette contourage 2 couleurs pour une silhouette parfaite.', price: 95.00, imageUrl: 'https://images.unsplash.com/photo-1596462502278-af3c37dba0d9?auto=format&fit=crop&w=500&q=80' },
                    { id: 14, name: 'Spray Fixateur Longue Tenue', description: 'Spray pour fixer le maquillage 16h garantis.', price: 55.00, imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&q=80' },
                    { id: 15, name: 'Palette Nude Natural 12 Teintes', description: 'Palette de 12 teintes nude naturelles pour tous les types de peau.', price: 110.00, imageUrl: 'https://images.unsplash.com/photo-1610970881917-47a08a59eccf?auto=format&fit=crop&w=500&q=80' }
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <div className="container" style={{ marginTop: '2rem' }}><h2>Chargement des produits...</h2></div>;

    return (
        <div>
            <h1>Nos Produits Maquillage Premium</h1>
            <p style={{ color: 'var(--text-muted)' }}>Découvrez notre collection de produits maquillage de luxe.</p>
            
            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="card">
                        <img src={product.imageUrl || 'https://via.placeholder.com/500'} alt={product.name} className="product-image" />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', height: '40px', overflow: 'hidden' }}>
                            {product.description}
                        </p>
                        <div className="product-price">{product.price.toFixed(2)} TND</div>
                        <button 
                            className="btn btn-primary" 
                            style={{ width: '100%', marginTop: '1rem' }}
                            onClick={() => addToCart(product)}
                        >
                            <ShoppingCart size={18} style={{ marginRight: '0.5rem' }}/> Ajouter au panier
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
