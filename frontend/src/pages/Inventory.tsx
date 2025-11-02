import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/config';
import { Artwork } from '../types';
import ArtworkCard from '../components/ArtworkCard';
import '../styles/pages.css';
import '../styles/cards.css';

const Inventory: React.FC = () => {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    price: '',
    medium: '',
    style: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await api.artists.getInventory();
      if (response.artworks) {
        setArtworks(response.artworks);
      }
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id: string) => {
    const artwork = artworks.find(a => a._id === id);
    if (artwork) {
      setEditingId(id);
      setEditData({
        title: artwork.title,
        description: artwork.description,
        price: artwork.price.toString(),
        medium: artwork.medium || '',
        style: artwork.style || ''
      });
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.artworks.update(editingId!, {
        ...editData,
        price: parseFloat(editData.price)
      });
      setEditingId(null);
      fetchInventory();
    } catch (error) {
      console.error('Error updating artwork:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this artwork?')) {
      try {
        await api.artworks.delete(id);
        fetchInventory();
      } catch (error) {
        console.error('Error deleting artwork:', error);
      }
    }
  };

  const soldCount = artworks.filter(a => a.status === 'sold').length;
  const availableCount = artworks.filter(a => a.status === 'available').length;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Inventory</h1>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '2rem', 
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#FFEFD5',
          borderRadius: '10px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#8B4513' }}>Total Artworks</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#D2691E' }}>
              {artworks.length}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#8B4513' }}>Available</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#006400' }}>
              {availableCount}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#8B4513' }}>Sold</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8B0000' }}>
              {soldCount}
            </p>
          </div>
        </div>

        {editingId && (
          <div className="form-container" style={{ marginBottom: '2rem' }}>
            <h3 className="form-title">Edit Artwork</h3>
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-input"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Medium</label>
                <input
                  type="text"
                  className="form-input"
                  value={editData.medium}
                  onChange={(e) => setEditData({ ...editData, medium: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Style</label>
                <input
                  type="text"
                  className="form-input"
                  value={editData.style}
                  onChange={(e) => setEditData({ ...editData, style: e.target.value })}
                />
              </div>
              <button type="submit" className="form-button">Update</button>
              <button 
                type="button" 
                className="form-button"
                style={{ marginTop: '0.5rem', backgroundColor: '#8B4513' }}
                onClick={() => setEditingId(null)}
              >
                Cancel
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading inventory...</div>
        ) : artworks.length > 0 ? (
          <div className="cards-grid">
            {artworks.map((artwork) => (
              <ArtworkCard 
                key={artwork._id} 
                artwork={artwork}
                showActions={true}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <p className="empty-state-text">No artworks in your inventory yet.</p>
            <button 
              className="hero-button hero-button-primary"
              onClick={() => navigate('/upload-artwork')}
              style={{ marginTop: '1rem' }}
            >
              Upload Your First Artwork
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;