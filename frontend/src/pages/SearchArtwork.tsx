import React, { useState, useEffect } from 'react';
import { api } from '../api/config';
import { Artwork } from '../types';
import ArtworkCard from '../components/ArtworkCard';
import '../styles/pages.css';
import '../styles/cards.css';

const SearchArtwork: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    q: '',
    medium: '',
    style: '',
    price_min: '',
    price_max: ''
  });

  useEffect(() => {
    handleSearch();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async (e?: React.FormEvent) => {
  if (e) e.preventDefault();
  setLoading(true);

  try {
    const params: any = {};
    if (searchParams.q) params.q = searchParams.q;
    if (searchParams.medium) params.medium = searchParams.medium;
    if (searchParams.style) params.style = searchParams.style;
    if (searchParams.price_min) params.price_min = parseFloat(searchParams.price_min);
    if (searchParams.price_max) params.price_max = parseFloat(searchParams.price_max);

    const response = await api.artworks.search(params);
    
    console.log('Response:', response);
    
    if (response.artworks) {
      setArtworks(response.artworks);
    } else {
      setArtworks([]);
    }
  } catch (error) {
    console.error('Error searching artworks:', error);
    setArtworks([]);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Search Artwork</h1>
        
        <div className="search-bar">
          <form onSubmit={handleSearch}>
            <div className="search-row">
              <input
                type="text"
                name="q"
                className="search-input"
                placeholder="Search by title, artist, or style"
                value={searchParams.q}
                onChange={handleChange}
              />
              <button type="submit" className="search-button">
                Search
              </button>
            </div>
            <div className="search-row">
              <input
                type="text"
                name="medium"
                className="search-input"
                placeholder="Medium (e.g., Oil, Digital)"
                value={searchParams.medium}
                onChange={handleChange}
              />
              <input
                type="text"
                name="style"
                className="search-input"
                placeholder="Style (e.g., Abstract, Realism)"
                value={searchParams.style}
                onChange={handleChange}
              />
            </div>
            <div className="search-row">
              <input
                type="number"
                name="price_min"
                className="search-input"
                placeholder="Min Price"
                value={searchParams.price_min}
                onChange={handleChange}
                min="0"
              />
              <input
                type="number"
                name="price_max"
                className="search-input"
                placeholder="Max Price"
                value={searchParams.price_max}
                onChange={handleChange}
                min="0"
              />
            </div>
          </form>
        </div>

        {loading ? (
          <div className="loading">Searching...</div>
        ) : artworks.length > 0 ? (
          <div className="cards-grid">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork._id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p className="empty-state-text">No artworks found. Try different search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchArtwork;