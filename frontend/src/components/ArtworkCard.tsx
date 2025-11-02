import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Artwork } from '../types';
import '../styles/cards.css';

interface ArtworkCardProps {
  artwork: Artwork;
  showActions?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, showActions, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const handleView = () => {
    navigate(`/artwork/${artwork._id}`);
  };

  return (
    <div className="artwork-card">
      <img 
        src={artwork.image} 
        alt={artwork.title} 
        className="artwork-image"
        onClick={handleView}
      />
      <div className="artwork-info">
        <h3 className="artwork-title">{artwork.title}</h3>
        <p className="artwork-artist">by {artwork.artistName}</p>
        <p className="artwork-description">{artwork.description}</p>
        <div className="artwork-footer">
          <span className="artwork-price">${artwork.price}</span>
          <span className={`artwork-status status-${artwork.status}`}>
            {artwork.status}
          </span>
        </div>
        {showActions && (
          <div className="card-actions">
            <button className="btn-view" onClick={handleView}>View</button>
            {onEdit && (
              <button className="btn-edit" onClick={() => onEdit(artwork._id)}>
                Edit
              </button>
            )}
            {onDelete && (
              <button className="btn-delete" onClick={() => onDelete(artwork._id)}>
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtworkCard;