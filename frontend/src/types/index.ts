export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'artist';
}

export interface Artist extends User {
  bio?: string;
  portfolio?: string;
  social_media_links?: string[];
  profile_picture?: string;
}

export interface Artwork {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  medium?: string;
  style?: string;
  artist: string | Artist;
  artistName: string;
  status: 'available' | 'sold';
  createdAt: string;
}

export interface Purchase {
  _id: string;
  artwork: string | Artwork;
  buyer: string | User;
  shipping_address: string;
  payment_method: string;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface ConnectionUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Connection {
  _id: string;
  requester: string | ConnectionUser;
  recipient: string | ConnectionUser;
  requesterModel: string;
  recipientModel: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}