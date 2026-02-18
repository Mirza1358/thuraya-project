import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Support from './pages/Support';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/about" element={<About />} />
      <Route path="/support" element={<Support />} />
      {/* Fallback routes */}
      <Route path="/sectors" element={<Solutions />} />
      <Route path="/where-to-buy" element={<Support />} />
    </Routes>
  );
}

export default App;
