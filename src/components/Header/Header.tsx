import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import LanguageDropdown from '../LanguageDropdown/LanguageDropdown';
import { selectCartItemCount } from '../../store/cartSlice';
import { selectCurrentUser, logoutUser } from '../../store/authSlice';
import { useTheme } from '../../context/ThemeContext';
import type { RootState } from '../../types';
import type { AppDispatch } from '../../store/store';
import './Header.css';
import logoSrc from '../../assets/icons/logo.svg';
import cartSrc from '../../assets/icons/cart-icon.svg';

function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const cartCount = useSelector((state: RootState) => selectCartItemCount(state));
  const currentUser = useSelector((state: RootState) => selectCurrentUser(state));
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string): void => {
    navigate(path);
  };

  const handleCartClick = (): void => {
    navigate('/order');
  };

  const handleLogout = (): void => {
    dispatch(logoutUser());
    navigate('/');
  };

  const isActive = (path: string): boolean => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-container">
        
        <div className="logo" onClick={() => handleNavClick('/')} style={{ cursor: 'pointer' }}>
          <img src={logoSrc} alt="Logo" />
        </div>

        <nav className="navigation">
          <Button 
            variant="secondary" 
            className="nav-button"
            onClick={() => handleNavClick('/')}
            active={isActive('/')}
          >
            {t('header.home')}
          </Button>
          <Button 
            variant="secondary" 
            className="nav-button"
            onClick={() => handleNavClick('/menu')}
            active={isActive('/menu')}
          >
            {t('header.menu')}
          </Button>
          <Button 
            variant="secondary" 
            className="nav-button"
          >
            {t('header.company')}
          </Button>
          {currentUser ? (
            <Button 
              variant="secondary" 
              className="nav-button"
              onClick={handleLogout}
            >
              {t('header.logout')}
            </Button>
          ) : (
            <Button 
              variant="secondary" 
              className="nav-button"
              onClick={() => handleNavClick('/login')}
              active={isActive('/login')}
            >
              {t('header.login')}
            </Button>
          )}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span aria-hidden="true">{theme === 'light' ? '🌙' : '☀️'}</span>
          </button>
          <LanguageDropdown />
          <div className="cart-container" onClick={handleCartClick} style={{ cursor: 'pointer' }}>
            <div className="cart-icon">
              <img src={cartSrc} alt="Cart" className="cart-svg" />
              <span className="cart-counter">{cartCount}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
