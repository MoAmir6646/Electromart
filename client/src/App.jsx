import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext/AuthContext';
import { CartProvider } from './context/CartContext/CartContext';
import { ProductProvider } from './context/ProductContext/ProductContext';
import { OrderProvider } from './context/OrderContext/OrderContext';
import { ThemeProvider } from './context/ThemeContext/ThemeContext';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <OrderProvider>
                <AppRoutes />
              </OrderProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;