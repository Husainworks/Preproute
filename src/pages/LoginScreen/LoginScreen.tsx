import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LoginScreen.module.css';
import { images } from '../../data/imageData';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await api.post('/auth/login', { userId, password }, false);
      
      if (response.status === "success" && response.data?.token) {
        // Store token in localStorage
        localStorage.setItem('token', response.data.token);
        // Optionally store user data if needed
        localStorage.setItem('user', JSON.stringify(response.data.user || {}));
        
        toast.success('Successfully logged in!');
        navigate('/chapter-wise');
      } else {
        const msg = 'Login failed. Please check your credentials.';
        setError(msg);
        toast.error(msg);
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const msg = err.message || 'An error occurred during login.';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.mainBox}>
        {/* Left Illustration Section */}
        <section className={styles.leftSection}>
          <div className={styles.illustrationWrap}>
            <img
              src={images.loginPfp}
              className={styles.illustrationImg}
              alt="Login Illustration"
            />
          </div>
        </section>

        {/* Right Login Section */}
        <section className={styles.rightSection}>
          <div className={styles.formBox}>
            <div className={styles.logoArea}>
              <img
                src={images.prepRouteLogo}
                className={styles.loginLogo}
                alt="PrepRoute Logo"
              />
            </div>

            <div className={styles.headerArea}>
              <h1 className={styles.title}>Login</h1>
              <p className={styles.subtitle}>
                Use your company provided Login credentials
              </p>
            </div>

            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="user_id" className={styles.label}>
                  User ID
                </label>
                <input
                  type="text"
                  id="user_id"
                  placeholder="Enter User ID"
                  className={styles.input}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.label}>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter Password"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <p
                  style={{
                    color: '#ef4444',
                    fontSize: '14px',
                    marginTop: '8px',
                  }}
                >
                  {error}
                </p>
              )}

              <div className={styles.optionsArea}>
                <a href="#" className={styles.forgotLink}>
                  Forgot password?
                </a>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};