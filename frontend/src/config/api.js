// API Configuration
// For Docker: use 'http://backend:5000'
// For local development: use 'http://localhost:5001' (5000 is often used by AirPlay on Mac)
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

export default API_URL;

