import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/pages.css';
import '../styles/forms.css';

const ArtistProfileView: React.FC = () => {
  const navigate = useNavigate();
  const [artist, setArtist] = useState<any>(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData.role !== 'artist') {
        navigate('/');
        return;
      }
      fetchArtistProfile(userData.id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchArtistProfile = async (artistId: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/v1/artists/profile/${artistId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.artist) {
        setArtist(data.artist);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  if (!artist) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="page">
      <div className="container">
        <div className="profile-view-container">
          <h1 className="page-title">My Artist Profile</h1>
          
          <div className="profile-card">
            <div className="profile-header">
              {artist.profile_picture ? (
                <img 
                  src={artist.profile_picture} 
                  alt={artist.name} 
                  className="profile-picture-large"
                />
              ) : (
                <div className="profile-picture-placeholder">
                  <span className="placeholder-text">
                    {artist.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="profile-header-info">
                <h2>{artist.name}</h2>
                <p className="profile-email">{artist.email}</p>
              </div>
            </div>

            <div className="profile-section">
              <h3>Biography</h3>
              <p className="profile-text">{artist.bio || 'No biography provided'}</p>
            </div>

            <div className="profile-section">
              <h3>Portfolio</h3>
              <p className="profile-text">{artist.portfolio || 'No portfolio information'}</p>
            </div>

            {artist.social_media_links && artist.social_media_links.length > 0 && (
              <div className="profile-section">
                <h3>Social Media Links</h3>
                <div className="social-links-list">
                  {artist.social_media_links.map((link: string, index: number) => (
                    <a 
                      key={index} 
                      href={link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link-item"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="profile-actions">
              <button 
                className="btn-primary"
                onClick={() => navigate('/inventory')}
              >
                View My Inventory
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate('/upload-artwork')}
              >
                Upload New Artwork
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistProfileView;