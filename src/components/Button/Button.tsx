import { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  active?: boolean;
}

function Button({ 
  children, 
  variant = 'primary', 
  active = false, 
  onClick, 
  className = '', 
  ...props 
}: ButtonProps) {
  const buttonClass = `button button-${variant} ${active ? 'button-active' : ''} ${className}`.trim();

  return (
    <button className={buttonClass} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
