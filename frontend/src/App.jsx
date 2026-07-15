import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Servicios from './pages/Servicios';
import SobreMi from './pages/SobreMi';
import Contacto from './pages/Contacto';
import Galeria from './pages/Galeria';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="sobre-mi" element={<SobreMi />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="galeria" element={<Galeria />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
