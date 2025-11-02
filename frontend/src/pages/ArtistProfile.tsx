import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api/config';
import '../styles/forms.css';

interface ArtistProfileProps {
  onLogin: (token: string, user: any) => void;
}

const ArtistProfile: React.FC<ArtistProfileProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
    portfolio: '',
    social_media_links: [''],
    profile_picture: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSocialLinkChange = (index: number, value: string) => {
    const newLinks = [...formData.social_media_links];
    newLinks[index] = value;
    setFormData({
      ...formData,
      social_media_links: newLinks
    });
  };

  const addSocialLink = () => {
    setFormData({
      ...formData,
      social_media_links: [...formData.social_media_links, '']
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({
          ...formData,
          profile_picture: base64String
        });
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const response = await api.artists.createProfile({
        ...formData,
        social_media_links: formData.social_media_links.filter(link => link !== '')
      });
      
      if (response.token) {
        setSuccess('Artist profile created successfully! Redirecting...');
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.artist));
        onLogin(response.token, response.artist);
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else if (response.errors) {
        setError(response.errors[0].msg);
      } else {
        setError(response.message || 'Profile creation failed');
      }
    } catch (err) {
      setError('An error occurred during profile creation');
    }
  };

  return (
    <div className="page">
      <div className="form-container">
        <h2 className="form-title">Create Artist Profile</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              type="text"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              type="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Bio *</label>
            <textarea
              name="bio"
              className="form-textarea"
              value={formData.bio}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Portfolio *</label>
            <textarea
              name="portfolio"
              className="form-textarea"
              value={formData.portfolio}
              onChange={handleChange}
              placeholder="Describe your work, experience, and achievements"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Social Media Links</label>
            {formData.social_media_links.map((link, index) => (
              <input
                key={index}
                type="url"
                className="form-input"
                value={link}
                onChange={(e) => handleSocialLinkChange(index, e.target.value)}
                placeholder="https://..."
                style={{ marginBottom: '0.5rem' }}
              />
            ))}
            <button 
              type="button" 
              onClick={addSocialLink}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#8B4513',
                color: '#FFF8F0',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Add Another Link
            </button>
          </div>
          <div className="form-group">
            <label className="form-label">Profile Picture</label>
            <div className="file-input-wrapper">
              <label className="file-input-label">
                Choose Image
                <input
                  type="file"
                  className="file-input"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </label>
            </div>
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            )}
          </div>
          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}
          <button type="submit" className="form-button">
            Create Profile
          </button>
        </form>
        <div className="form-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;