export const API_URL = import.meta.env.PROD 
  ? 'http://your-ec2-ip/api'
  : 'http://localhost:5000/api';