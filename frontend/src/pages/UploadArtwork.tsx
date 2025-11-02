import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/config';
import '../styles/forms.css';

const UploadArtwork: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    medium: '',
    style: ''
  });
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
          image: base64String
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

    if (!formData.image) {
      setError('Please upload an image');
      return;
    }

    try {
      const response = await api.artworks.upload({
        ...formData,
        price: parseFloat(formData.price)
      });
      
      if (response.message === 'Artwork uploaded successfully') {
        setSuccess('Artwork uploaded successfully! Redirecting...');
        setTimeout(() => {
          navigate('/inventory');
        }, 2000);
      } else if (response.errors) {
        setError(response.errors[0].msg);
      } else {
        setError(response.message || 'Upload failed');
      }
    } catch (err) {
      console.log(err)
      setError('An error occurred during upload');
    }
  };

  return (
    <div className="page">
      <div className="form-container">
        <h2 className="form-title">Upload Artwork</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              type="text"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              className="form-textarea"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Price (USD) *</label>
            <input
              type="number"
              name="price"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Medium</label>
            <input
              type="text"
              name="medium"
              className="form-input"
              value={formData.medium}
              onChange={handleChange}
              placeholder="e.g., Oil on Canvas, Digital, Watercolor"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Style</label>
            <input
              type="text"
              name="style"
              className="form-input"
              value={formData.style}
              onChange={handleChange}
              placeholder="e.g., Abstract, Realism, Impressionism"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Artwork Image *</label>
            <div className="file-input-wrapper">
              <label className="file-input-label">
                Choose High-Quality Image
                <input
                  type="file"
                  className="file-input"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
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
            Upload Artwork
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadArtwork;