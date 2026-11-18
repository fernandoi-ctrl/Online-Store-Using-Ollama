import React, { useRef, useState, useEffect } from 'react';
import { useAppSelector } from '../config/store';
import { getAccount, logout } from '../shared/reducers/authentication';
import { useAppDispatch } from '../config/store';
import axios from 'axios';
import './profile.scss';
import { useFavorites } from '../context/FavoritesProvider';

const DEFAULT_PROFILE = 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png';

const Profile = () => {
  const favorites = useFavorites();
  const account = useAppSelector(state => state.authentication.account);
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const { darkMode, setDarkMode } = favorites;

  if (!account) return <div>Loading...</div>;
  const username = account.login;
  const imageUrl = previewImage || account.imageUrl || DEFAULT_PROFILE;

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };
  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setPreviewImage(localUrl);

    const formData = new FormData();
    formData.append('file', file);

    await axios.post('/api/account/profile-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    dispatch(getAccount());
  };

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = '/';
  };
  useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    document.body.style.backgroundColor = saved ? '#000' : '#fff';
    document.body.style.color = saved ? '#fff' : '#000';
  }, [darkMode]);

  const styles = {
    page: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '40px 60px',
      minHeight: '60vh',
      backgroundColor: darkMode ? '#111' : '#fff',
      color: darkMode ? '#fff' : '#000',
    },
    centerInfo: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },

    rightSide: {
      width: '200px',
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '40px',
    },

    image: {
      width: '140px',
      height: '140px',
      borderRadius: '50%',
      objectFit: 'cover' as const,
      cursor: 'pointer',
    },

    toggleBtn: {
      marginTop: '20px',
      padding: '10px 18px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
    },

    logoutBtn: {
      marginTop: 'auto',
      padding: '12px 24px',
      borderRadius: '10px',
      border: 'none',
      cursor: 'pointer',
      marginBottom: '20px',
    },
  };
  const amazonStyles = {
    sectionTitle: {
      fontSize: '22px',
      fontWeight: 700,
      marginTop: '30px',
      marginBottom: '20px',
    },

    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
      gap: '20px',
      width: '100%',
      maxWidth: '900px',
    },

    card: {
      background: '#fff',
      borderRadius: '14px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },

    imageWrapper: {
      position: 'relative' as const,
      width: '100%',
      height: '160px',
      overflow: 'hidden',
    },

    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover' as const,
    },

    heart: {
      position: 'absolute' as const,
      top: '10px',
      right: '10px',
      fontSize: '24px',
      background: 'rgba(255,255,255,0.9)',
      borderRadius: '50%',
      padding: '6px',
      cursor: 'pointer',
      boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
    },

    info: {
      padding: '14px',
    },

    name: {
      fontSize: '16px',
      fontWeight: 600,
      marginBottom: '6px',
    },

    address: {
      fontSize: '13px',
      color: '#666',
    },

    empty: {
      gridColumn: '1 / -1',
      textAlign: 'center' as const,
      padding: '40px',
      opacity: 0.7,
    },
  };
  return (
    <div style={styles.page}>
      <div style={styles.centerInfo}>
        <div>
          <h1>Hello {username}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>White</span>

            <label style={switchStyles.switch}>
              <input type="checkbox" checked={darkMode} onChange={toggleTheme} />
              <span style={switchStyles.slider}></span>
            </label>

            <span>Black</span>
          </div>
          <h2 style={amazonStyles.sectionTitle}>Favorite Stores</h2>

          <div style={amazonStyles.grid}>
            {favorites.favorites.length === 0 && <p style={amazonStyles.empty}>No favorites yet</p>}

            {favorites.favorites.map(store => (
              <div key={store.id} style={amazonStyles.card}>
                <div style={amazonStyles.imageWrapper}>
                  <img src={store.imageUrl} style={amazonStyles.image} />
                  <div style={amazonStyles.heart} onClick={() => favorites.toggleFavorite(store)}>
                    ❤️
                  </div>
                </div>
                <div style={amazonStyles.info}>
                  <h3 style={amazonStyles.name}>{store.name}</h3>
                  <p style={amazonStyles.address}>{store.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={styles.rightSide}>
        <img src={imageUrl} alt="Profile" style={styles.image} onClick={handleImageClick} />
        <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
      </div>
      <button style={styles.logoutBtn} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
const switchStyles = {
  switch: {
    position: 'relative' as const,
    display: 'inline-block',
    width: '50px',
    height: '24px',
  },
  slider: {
    position: 'absolute' as const,
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ccc',
    transition: '.4s',
    borderRadius: '24px',
  },
};
