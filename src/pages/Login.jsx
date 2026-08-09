import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login, selectIsAuthenticated } from '../store/slices/sessionSlice';
import styles from './Login.module.css';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    setErrorMsg('');
    dispatch(login({ email, password }));
  };

  const handleSocialLogin = (platform) => {
    dispatch(login({ email: `${platform.toLowerCase()}user@example.com`, password: 'social-auth' }));
  };

  return (
    <div className={styles.pageWrapper}>
      <div className="container">
        <div className={styles.centerBox}>
          <h1 className={styles.title}>Log into This website</h1>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Email Address */}
            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="e.g. Yeshwanthchecking12@outlook.com"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {errorMsg && <p style={{ color: 'red', fontSize: '13px', fontWeight: '500' }}>{errorMsg}</p>}

            <button type="submit" className="btn-primary styles.loginBtn">
              Log In
            </button>
          </form>

          {/* Or separator */}
          <div className={styles.separator}>or</div>

          {/* Social buttons */}
          <div className={styles.socialButtons}>
            <button
              type="button"
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Google')}
            >
              {/* Google G icon logo */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 5.922 1 1 5.92 1 12s4.922 11 11.24 11c6.6 0 11-4.606 11-11.19 0-.756-.08-1.333-.18-1.81H12.24z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Apple')}
            >
              {/* Apple icon logo */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.52-.63.73-1.18 1.87-1.03 2.97 1.12.09 2.27-.56 2.98-1.43z"/>
              </svg>
              <span>Continue with Apple</span>
            </button>
          </div>

          <div className={styles.cantLogin}>
            <Link to="/troubleshooting" className={styles.cantLoginLink}>Can't log in?</Link>
          </div>

          <p className={styles.recaptcha}>
            Secure Login with reCAPTCHA subject to Google<br />
            <Link to="/policy/terms" style={{ textDecoration: 'underline' }}>Terms</Link> & <Link to="/policy/privacy" style={{ textDecoration: 'underline' }}>Privacy</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
