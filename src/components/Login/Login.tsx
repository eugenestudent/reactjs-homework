import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { loginUser, signupUser, clearError, selectAuthLoading, selectAuthError, selectCurrentUser } from '../../store/authSlice';
import Button from '../Button/Button';
import type { RootState } from '../../types';
import type { AppDispatch } from '../../store/store';
import './Login.css';

function Login() {
  const [isSignup, setIsSignup] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [localError, setLocalError] = useState<string>('');
  
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const loading = useSelector((state: RootState) => selectAuthLoading(state));
  const authError = useSelector((state: RootState) => selectAuthError(state));
  const currentUser = useSelector((state: RootState) => selectCurrentUser(state));

  useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();

    if (!email || !password) {
      setLocalError('Please fill in all fields');
      return;
    }

    setLocalError('');
    dispatch(clearError());
    
    if (isSignup) {
      dispatch(signupUser({ email, password }));
    } else {
      dispatch(loginUser({ email, password }));
    }
  }

  const handleCancel = (): void => {
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-background-shape"></div>
      <h1 className="login-page-title">Log In</h1>
      
      <div className="login-container">
        {(localError || authError) && <div className="login-error">{localError || authError}</div>}
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-actions">
            <Button 
              type="submit" 
              variant="primary"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Submit'}
            </Button>
            <Button 
              type="button"
              variant="secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </form>

        <div className="login-toggle">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          {' '}
          <button 
            className="toggle-button"
            onClick={() => {
              setIsSignup(!isSignup);
              setLocalError('');
              dispatch(clearError());
            }}
          >
            {isSignup ? 'Log In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;

