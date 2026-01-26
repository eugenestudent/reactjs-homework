import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import './Hero.css';
import trustpilotSrc from '../../assets/icons/hero-trustpilot.svg';
import heroImageSrc from '../../assets/images/hero-food.png';

function Hero() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handlePlaceOrder = () => {
    navigate('/order');
  };

  return (
    <section className="hero">
      <div className="hero-background-shape"></div>
      <div className="hero-container">
        
        <div className="hero-content">
          <h1 className="hero-title">
            {t('hero.title')} <span className="hero-title-highlight">{t('hero.titleHighlight')}</span> {t('hero.titleEnd')}
          </h1>
          
          <p className="hero-description">
            {t('hero.description')}
          </p>
          
          <Button variant="primary" className="hero-cta-button" onClick={handlePlaceOrder}>
            {t('hero.placeOrder')}
          </Button>
          
          <div className="hero-trustpilot">
            <div className="trustpilot-section">
              <img src={trustpilotSrc} alt={t('hero.trustpilotAlt')} className="trustpilot-logo" />
              <div className="trustpilot-rating">
                <p className="rating-text"><span className="rating-score">{t('hero.ratingScore')} </span>
              {t('hero.ratingText')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImageSrc} alt={t('hero.heroImageAlt')} className="hero-main-image" />
        </div>
        
      </div>
    </section>
  );
}

export default Hero;
