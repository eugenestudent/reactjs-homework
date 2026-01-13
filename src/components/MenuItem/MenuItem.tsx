import { FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import Button from '../Button/Button';
import { addToCart } from '../../store/cartSlice';
import type { MenuItem } from '../../types';
import './MenuItem.css';

interface MenuItemProps {
  item: MenuItem;
}

function MenuItemComponent({ item }: MenuItemProps) {
  const dispatch = useDispatch();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    
    const formData = new FormData(event.currentTarget);
    const quantityValue = formData.get('quantity');
    const quantity = parseInt(quantityValue as string || '1', 10);
    
    if (quantity > 0) {
      dispatch(addToCart({ item, quantity }));
    }
  };

  return (
    <div className="menu-item">
      <div className="menu-item-image-container">
        <img src={item.img} alt={item.meal} className="menu-item-image" />
      </div>
      
      <div className="menu-item-content">
        <div className="menu-item-header">
          <h3 className="menu-item-name">{item.meal}</h3>
          <span className="menu-item-price">$ {item.price.toFixed(2)} USD</span>
        </div>
        
        <p className="menu-item-description">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
        
        <form className="menu-item-actions" onSubmit={handleSubmit}>
          <input 
            type="number" 
            name="quantity"
            className="menu-item-quantity" 
            defaultValue="1" 
            min="1"
            required
          />
          <Button 
            type="submit"
            variant="primary"
            className="menu-item-add-button"
          >
            Add to cart
          </Button>
        </form>
      </div>
    </div>
  );
}

export default MenuItemComponent;