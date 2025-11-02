import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/config';
import { Artwork } from '../types';
import '../styles/pages.css';
import '../styles/forms.css';

const ArtworkDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [purchaseData, setPurchaseData] = useState({
    shipping_address: '',
    payment_method: 'Credit Card'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchArtwork();
  }, [id]);

  const fetchArtwork = async () => {
    try {
      const response = await api.artworks.getById(id!);
      if (response.artwork) {
        setArtwork(response.artwork);
      }
    } catch (error) {
      console.error('Error fetching artwork:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPurchaseData({
      ...purchaseData,
      [e.target.name]: e.target.value
    });
  };

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await api.artworks.purchase(id!, purchaseData);
      
      if (response.message === 'Artwork purchased successfully') {
        setSuccess('Purchase successful! You will receive confirmation via email.');
        setTimeout(() => {
          navigate('/search');
        }, 3000);
      } else {
        setError(response.message || 'Purchase failed');
      }
    } catch (err) {
      setError('An error occurred during purchase');
    }
  };

  if (loading) {
    return <div className="loading">Loading artwork details...</div>;
  }

  if (!artwork) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">❌</div>
        <p className="empty-state-text">Artwork not found</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="detail-container">
        <div className="detail-grid">
          <div>
            <img src={artwork.image} alt={artwork.title} className="detail-image" />
          </div>
          <div className="detail-info">
            <h2>{artwork.title}</h2>
            <p><strong>Artist:</strong> {artwork.artistName}</p>
            <p>{artwork.description}</p>
            {artwork.medium && <p><strong>Medium:</strong> {artwork.medium}</p>}
            {artwork.style && <p><strong>Style:</strong> {artwork.style}</p>}
            <div className="detail-price">${artwork.price}</div>
            <p>
              <strong>Status:</strong>{' '}
              <span className={`artwork-status status-${artwork.status}`}>
                {artwork.status}
              </span>
            </p>
            
            {artwork.status === 'available' && !showPurchaseForm && (
              <button 
                className="detail-button"
                onClick={() => setShowPurchaseForm(true)}
              >
                Purchase Artwork
              </button>
            )}

            {showPurchaseForm && artwork.status === 'available' && (
              <form onSubmit={handlePurchase} style={{ marginTop: '2rem' }}>
                <div className="form-group">
                  <label className="form-label">Shipping Address</label>
                  <input
                    type="text"
                    name="shipping_address"
                    className="form-input"
                    value={purchaseData.shipping_address}
                    onChange={handlePurchaseChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <select
                    name="payment_method"
                    className="form-select"
                    value={purchaseData.payment_method}
                    onChange={handlePurchaseChange}
                    required
                  >
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                {error && <p className="form-error">{error}</p>}
                {success && <p className="form-success">{success}</p>}
                <button type="submit" className="form-button">
                  Confirm Purchase
                </button>
                <button 
                  type="button" 
                  className="form-button"
                  style={{ marginTop: '0.5rem', backgroundColor: '#8B4513' }}
                  onClick={() => setShowPurchaseForm(false)}
                >
                  Cancel
                </button>
              </form>
            )}

            {artwork.status === 'sold' && (
              <p style={{ color: '#8B0000', fontWeight: 'bold', marginTop: '1rem' }}>
                This artwork has been sold.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetails;