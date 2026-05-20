import React, { useContext, useRef } from 'react';
import { UserContext } from '../context/UserContext';
import { Camera } from 'lucide-react';

const Profile = () => {
  const { user, updateAvatar } = useContext(UserContext);
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ flexGrow: 1, backgroundColor: '#f7f8f9', width: '100%', height: '100%' }}>
      <div style={{ backgroundColor: '#fff', padding: '16px 20px', borderBottom: '1px solid var(--border-gray)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Account Settings</h2>
      </div>

      <div style={{ padding: '30px 20px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ position: 'relative' }}>
            <div 
              style={{
                width: '76px', 
                height: '76px', 
                borderRadius: '50%',
                backgroundColor: 'var(--light-purple-bg)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                backgroundImage: user?.avatar ? `url(${user.avatar})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {!user?.avatar && (
                <span style={{ fontSize: '24px', color: 'var(--primary-purple)' }}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              )}
            </div>
            
            <button 
              onClick={handleAvatarClick}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-purple)',
                border: 'none',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                color: 'white'
              }}
            >
              <Camera size={14} />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
            />
          </div>

          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 4px 0' }}>{user?.name || 'Marry Doe'}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>{user?.email || 'Marry@Gmail.Com'}</p>
          </div>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div style={{ width: '100%', borderTop: '1px dashed var(--border-gray)', margin: '10px 0' }}></div>
      
    </div>
  );
};

export default Profile;
