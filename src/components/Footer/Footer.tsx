import { useTranslation } from 'react-i18next';
import './Footer.css';
import logoSrc from '../../assets/icons/logo.svg';
import instagramSrc from '../../assets/icons/instagram.svg';
import twitterSrc from '../../assets/icons/twitter.svg';
import youtubeSrc from '../../assets/icons/youtube.svg';
import type { SocialMedia } from '../../types';

const socialMedia: SocialMedia[] = [
  { name: 'Instagram', icon: instagramSrc, url: '#' },
  { name: 'Twitter', icon: twitterSrc, url: '#' },
  { name: 'YouTube', icon: youtubeSrc, url: '#' }
];

function Footer() {
  const { t } = useTranslation();

  const companyLinks = [
    { key: 'home', label: t('footer.home') },
    { key: 'order', label: t('footer.order') },
    { key: 'faq', label: t('footer.faq') },
    { key: 'contact', label: t('footer.contact') },
  ];

  const templateLinks = [
    { key: 'styleGuide', label: t('footer.styleGuide') },
    { key: 'changelog', label: t('footer.changelog') },
    { key: 'licence', label: t('footer.licence') },
    { key: 'webflowUniversity', label: t('footer.webflowUniversity') },
  ];

  const flowbaseLinks = [
    { key: 'moreCloneables', label: t('footer.moreCloneables') },
  ];

  return (
    <footer className="footer">
      <div className="footer-background"></div>
      <div className="footer-container">
        
        <div className="footer-content">
  
          <div className="footer-brand">
            <img src={logoSrc} alt="Logo" className="footer-logo" />
            <p className="footer-description">
              {t('footer.description')}
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-column-title">{t('footer.company')}</h4>
              <ul className="footer-link-list">
                {companyLinks.map((link) => (
                  <li key={link.key}>
                    <a href="#" className="footer-link">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">{t('footer.template')}</h4>
              <ul className="footer-link-list">
                {templateLinks.map((link) => (
                  <li key={link.key}>
                    <a href="https://www.google.com/" className="footer-link">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">{t('footer.flowbase')}</h4>
              <ul className="footer-link-list">
                {flowbaseLinks.map((link) => (
                  <li key={link.key}>
                    <a href="#" className="footer-link">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-credit">
            {t('footer.builtBy')} <span className="credit-highlight">Flowbase</span>. {t('footer.poweredBy')} <span className="credit-highlight">Webflow</span>
          </p>
          
          <div className="footer-social">
            {socialMedia.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                className="social-link"
                aria-label={social.name}
              >
                <img src={social.icon} alt={social.name} className="social-icon" />
              </a>
            ))}
          </div>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;