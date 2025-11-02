import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api/config';
import '../styles/forms.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [captchaValue, setCaptchaValue] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  React.useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    setCaptchaQuestion(`${num1} + ${num2}`);
    setCaptchaAnswer((num1 + num2).toString());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSocialLogin = (platform: string) => {
    alert(`${platform} login is a demo feature. In production, this would redirect to ${platform} OAuth.`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (captchaValue !== captchaAnswer) {
      setError('Incorrect CAPTCHA answer. Please try again.');
      generateCaptcha();
      setCaptchaValue('');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const response = await api.auth.signup(formData);
      
      if (response.message === 'User registered successfully') {
        setSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else if (response.errors) {
        setError(response.errors[0].msg);
      } else {
        setError(response.message || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred during registration');
    }
  };

  return (
    <div className="page">
      <div className="form-container">
        <h2 className="form-title">Register as Buyer</h2>
        
        <div className="social-login-container">
          <p className="social-login-text">Sign up with social media</p>
          <div className="social-buttons">
            <button 
              type="button" 
              className="social-button social-google"
              onClick={() => handleSocialLogin('Google')}
            >
              <span className="social-icon">G</span>
              Google
            </button>
            <button 
              type="button" 
              className="social-button social-facebook"
              onClick={() => handleSocialLogin('Facebook')}
            >
              <span className="social-icon">f</span>
              Facebook
            </button>
            <button 
              type="button" 
              className="social-button social-twitter"
              onClick={() => handleSocialLogin('Twitter')}
            >
              <span className="social-icon">𝕏</span>
              Twitter
            </button>
          </div>
          <div className="divider">
            <span>OR</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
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
            <label className="form-label">Email</label>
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
            <label className="form-label">Password</label>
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
            <label className="form-label">CAPTCHA Verification</label>
            <div className="captcha-container">
              <div className="captcha-question">
                What is {captchaQuestion}?
              </div>
              <input
                type="text"
                className="form-input captcha-input"
                value={captchaValue}
                onChange={(e) => setCaptchaValue(e.target.value)}
                placeholder="Enter answer"
                required
              />
              <button 
                type="button" 
                className="captcha-refresh"
                onClick={() => {
                  generateCaptcha();
                  setCaptchaValue('');
                }}
              >
                ↻ Refresh
              </button>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}
          <button type="submit" className="form-button">
            Register
          </button>
        </form>
        <div className="form-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;