import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ justifyContent: 'flex-end', paddingBottom: '40px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 className="heading" style={{ fontSize: '32px' }}>Welcome to PopX</h1>
        <p className="sub-heading">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button 
          variant="primary"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </Button>
        <Button 
          variant="secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
};

export default Landing;
