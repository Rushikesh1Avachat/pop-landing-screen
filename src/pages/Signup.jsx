import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import InputField from '../components/InputField';
import Button from '../components/Button';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Full Name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      login({
        name: formData.name,
        email: formData.email,
        avatar: null
      });
      navigate('/profile');
    }
  };

  return (
    <div className="page-container">
      <h1 className="heading">Create your PopX account</h1>
      
      <form onSubmit={handleSubmit} style={{ flexGrow: 1, marginTop: '20px' }}>
        <InputField 
          label="Full Name" name="name" placeholder="Marry Doe" 
          value={formData.name} onChange={handleChange} error={errors.name} required 
        />
        <InputField 
          label="Phone number" name="phone" type="tel" placeholder="Marry Doe" 
          value={formData.phone} onChange={handleChange} error={errors.phone} required 
        />
        <InputField 
          label="Email address" name="email" type="email" placeholder="Marry Doe" 
          value={formData.email} onChange={handleChange} error={errors.email} required 
        />
        <InputField 
          label="Password" name="password" type="password" placeholder="Marry Doe" 
          value={formData.password} onChange={handleChange} error={errors.password} required 
        />
        <InputField 
          label="Company name" name="company" placeholder="Marry Doe" 
          value={formData.company} onChange={handleChange} 
        />

        <div style={{ marginBottom: '40px' }}>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>Are you an Agency?<span style={{color: 'red'}}>*</span></p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <input 
                type="radio" name="agency" value="yes"
                checked={formData.agency === 'yes'} onChange={handleChange}
                style={{ accentColor: 'var(--primary-purple)' }}
              /> Yes
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <input 
                type="radio" name="agency" value="no"
                checked={formData.agency === 'no'} onChange={handleChange}
                style={{ accentColor: 'var(--primary-purple)' }}
              /> No
            </label>
          </div>
        </div>
      </form>
      
      <div style={{ paddingBottom: '20px' }}>
        <Button 
          type="submit" 
          variant="primary"
          onClick={handleSubmit}
        >
          Create Account
        </Button>
      </div>
    </div>
  );
};

export default Signup;
