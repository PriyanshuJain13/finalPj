const API_BASE_URL = 'http://localhost:3000/api/v1';

const getAuthHeader = (): HeadersInit => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

const handleResponse = async (response: Response) => {
  const contentType = response.headers.get('content-type');
  
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    console.error('Non-JSON response:', text);
    throw new Error('Server returned non-JSON response');
  }
  
  return response.json();
};

export const api = {
  auth: {
    signup: async (data: { name: string; email: string; password: string }) => {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    },

    login: async (data: { email: string; password: string }) => {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    }
  },

  artists: {
    createProfile: async (data: {
      name: string;
      email: string;
      password: string;
      bio: string;
      portfolio: string;
      social_media_links?: string[];
      profile_picture?: string;
    }) => {
      const response = await fetch(`${API_BASE_URL}/artists/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    },

    login: async (data: { email: string; password: string }) => {
      const response = await fetch(`${API_BASE_URL}/artists/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    },

    getInventory: async () => {
      const response = await fetch(`${API_BASE_URL}/artists/inventory`, {
        headers: getAuthHeader()
      });
      return handleResponse(response);
    },

    getProfile: async (id: string) => {
      const response = await fetch(`${API_BASE_URL}/artists/profile/${id}`, {
        headers: getAuthHeader()
      });
      return handleResponse(response);
    }
  },

  artworks: {
    upload: async (data: {
      title: string;
      description: string;
      price: number;
      image: string;
      medium?: string;
      style?: string;
    }) => {
      const response = await fetch(`${API_BASE_URL}/artworks`, {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    },

    search: async (params: {
      q?: string;
      medium?: string;
      style?: string;
      price_min?: number;
      price_max?: number;
    }) => {
      const queryString = new URLSearchParams(
        Object.entries(params)
          .filter(([_, v]) => v !== undefined && v !== '')
          .map(([k, v]) => [k, String(v)])
      ).toString();
      
      const url = queryString 
        ? `${API_BASE_URL}/artworks/search?${queryString}`
        : `${API_BASE_URL}/artworks/search`;
      
      const response = await fetch(url, {
        headers: getAuthHeader()
      });
      return handleResponse(response);
    },

    getById: async (id: string) => {
      const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
        headers: getAuthHeader()
      });
      return handleResponse(response);
    },

    update: async (id: string, data: {
      title?: string;
      description?: string;
      price?: number;
      medium?: string;
      style?: string;
    }) => {
      const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
        method: 'PUT',
        headers: getAuthHeader(),
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    },

    delete: async (id: string) => {
      const response = await fetch(`${API_BASE_URL}/artworks/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader()
      });
      return handleResponse(response);
    },

    purchase: async (artworkId: string, data: {
      shipping_address: string;
      payment_method: string;
    }) => {
      const response = await fetch(`${API_BASE_URL}/artworks/${artworkId}/purchase`, {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(data)
      });
      return handleResponse(response);
    }
  },

  community: {
  connect: async (user_id: string) => {
    const response = await fetch(`${API_BASE_URL}/community`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ user_id })
    });
    return handleResponse(response);
  },

  getConnections: async () => {
    const response = await fetch(`${API_BASE_URL}/community`, {
      headers: getAuthHeader()
    });
    return handleResponse(response);
  },

  getUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/community/users`, {
      headers: getAuthHeader()
    });
    return handleResponse(response);
  }
}
};