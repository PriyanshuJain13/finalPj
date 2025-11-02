import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/config';
import { Artwork } from '../types';
import ArtworkCard from '../components/ArtworkCard';
import '../styles/pages.css';
import '../styles/cards.css';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArtworks();
  }, []);

  const fetchArtworks = async () => {
    try {
      const response = await api.artworks.search({});
      if (response.artworks) {
        setArtworks(response.artworks.slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching artworks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="hero-section">
          <h1 className="hero-title">Welcome to Arthub</h1>
          <p className="hero-description">
            Discover unique artwork from talented artists around the world
          </p>
          <div className="hero-buttons">
            <button 
              className="hero-button hero-button-primary"
              onClick={() => navigate('/search')}
            >
              Browse Artwork
            </button>
            <button 
              className="hero-button hero-button-secondary"
              onClick={() => navigate('/artist-profile')}
            >
              Become an Artist
            </button>
          </div>
        </div>

        <h2 className="page-subtitle">Featured Artwork</h2>
        
        {loading ? (
          <div className="loading">Loading artwork...</div>
        ) : artworks.length > 0 ? (
          <div className="cards-grid">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork._id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🎨</div>
            <p className="empty-state-text">No artwork available yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;