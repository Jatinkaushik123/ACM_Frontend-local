import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    navigate('/duality');
  };

  return (
    <div className="login-container">
      <Link to="/" className="absolute top-4 left-4 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
        &larr; Back to Home
      </Link>
      <div className="login-welcome">
        <h1>Welcome to Duality</h1>
        <p>Your competitive programming companion.</p>
      </div>
      <div className="login-form-container">
        <form className="login-form" onSubmit={handleSignIn}>
          <h2>Sign In</h2>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Enter your email" required />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="signin-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
