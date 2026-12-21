import React from 'react'
import { useAuth } from '../hooks/useAuth.js';
// import { useNavigate } from 'react-router';
import { Navigate } from 'react-router';
const Protected = ({ children }) => {
  const { user,loading } = useAuth();
//   const navigate = useNavigate();

  if (loading) {
    return <span>Loading...</span>;
  }
  if (!user) {
    // navigate('/login');
    // return null;
    return <Navigate to="/login" />;
  }

  return children;
}

export default Protected
