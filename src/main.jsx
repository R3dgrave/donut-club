import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@fontsource/poppins"; 
import "@fontsource/poppins/600.css";
import "@fontsource/fredoka-one"; 
import App from './App.jsx'
import { CartProvider } from './context/CartContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)