import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import OrderStatusPage from './pages/OrderStatusPage/OrderStatusPage';
import Navbar from './components/Navbar/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/:orderId" element={<OrderStatusPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
