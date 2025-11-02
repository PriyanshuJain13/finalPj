import React, { useState, useEffect } from 'react';
import { api } from '../api/config';
import '../styles/pages.css';
import '../styles/forms.css';

interface CommunityUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  userType: string;
  bio?: string;
}

interface ConnectionUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Connection {
  _id: string;
  requester: string | ConnectionUser | null;
  recipient: string | ConnectionUser | null;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

const Community: React.FC = () => {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [availableUsers, setAvailableUsers] = useState<CommunityUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'browse' | 'connections'>('browse');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersResponse, connectionsResponse] = await Promise.all([
        api.community.getUsers(),
        api.community.getConnections()
      ]);

      if (usersResponse.users) {
        setAvailableUsers(usersResponse.users);
      }

      if (connectionsResponse.connections) {
        setConnections(connectionsResponse.connections);
      }
    } catch (error) {
      console.error('Error fetching community data:', error);
      setError('Failed to load community data');
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (userId: string) => {
    setMessage('');
    setError('');

    try {
      const response = await api.community.connect(userId);
      
      if (response.message === 'Connection request sent successfully') {
        setMessage('Connection request sent successfully!');
        setTimeout(() => setMessage(''), 3000);
        fetchData();
      } else {
        setError(response.message || 'Failed to send connection request');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while sending connection request');
    }
  };

  const isAlreadyConnected = (userId: string) => {
    return connections.some(conn => {
      if (!conn.requester || !conn.recipient) {
        return false;
      }

      const requesterId = typeof conn.requester === 'object' 
        ? conn.requester._id 
        : conn.requester;
      
      const recipientId = typeof conn.recipient === 'object' 
        ? conn.recipient._id 
        : conn.recipient;
      
      return requesterId === userId || recipientId === userId;
    });
  };

  const getOtherUser = (connection: Connection): ConnectionUser => {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const currentUserId = currentUser.id || currentUser._id;
    
    if (!connection.requester || !connection.recipient) {
      return { name: 'Unknown User', _id: '', email: '', role: '' };
    }

    const requester = connection.requester;
    const recipient = connection.recipient;

    if (typeof requester === 'object' && requester._id !== currentUserId) {
      return requester;
    }
    
    if (typeof recipient === 'object' && recipient._id !== currentUserId) {
      return recipient;
    }
    
    return { name: 'User', _id: '', email: '', role: '' };
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Community</h1>
        <p className="page-subtitle">Connect with artists and art enthusiasts</p>

        {message && (
          <div className="alert alert-success">{message}</div>
        )}
        {error && (
          <div className="alert alert-error">{error}</div>
        )}

        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'browse' ? 'active' : ''}`}
            onClick={() => setActiveTab('browse')}
          >
            Browse Users ({availableUsers.length})
          </button>
          <button 
            className={`tab-button ${activeTab === 'connections' ? 'active' : ''}`}
            onClick={() => setActiveTab('connections')}
          >
            My Connections ({connections.length})
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading community...</div>
        ) : (
          <>
            {activeTab === 'browse' && (
              <div className="users-grid">
                {availableUsers.length > 0 ? (
                  availableUsers.map((user) => (
                    <div key={user._id} className="user-card">
                      <div className="user-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-info">
                        <h3 className="user-name">{user.name}</h3>
                        <p className="user-email">{user.email}</p>
                        <span className={`user-badge badge-${user.role}`}>
                          {user.role === 'artist' ? '🎨 Artist' : '🛍️ Buyer'}
                        </span>
                        {user.bio && (
                          <p className="user-bio">{user.bio.substring(0, 100)}...</p>
                        )}
                      </div>
                      <div className="user-actions">
                        {isAlreadyConnected(user._id) ? (
                          <button className="btn-connected" disabled>
                            ✓ Connected
                          </button>
                        ) : (
                          <button 
                            className="btn-connect"
                            onClick={() => handleConnect(user._id)}
                          >
                            + Connect
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">👥</div>
                    <p className="empty-state-text">No users available to connect with</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'connections' && (
              <div className="connections-list">
                {connections.length > 0 ? (
                  connections.map((connection) => {
                    const otherUser = getOtherUser(connection);
                    
                    if (!otherUser._id) {
                      return null;
                    }
                    
                    return (
                      <div key={connection._id} className="connection-card">
                        <div className="connection-avatar">
                          {otherUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="connection-info">
                          <h3>{otherUser.name}</h3>
                          <p className="connection-date">
                            Connected on {new Date(connection.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="connection-status">
                          <span className={`status-badge status-${connection.status}`}>
                            {connection.status}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">🔗</div>
                    <p className="empty-state-text">No connections yet. Start connecting with other users!</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        <div className="community-info-box">
          <h3 style={{ color: '#8B4513', marginBottom: '1rem' }}>Community Features</h3>
          <ul style={{ color: '#5C4033', lineHeight: '2' }}>
            <li>✨ Connect with fellow artists and art enthusiasts</li>
            <li>🤝 Share resources and collaborate on projects</li>
            <li>📢 Get marketing and promotion advice</li>
            <li>🌟 Build your network in the art community</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Community;