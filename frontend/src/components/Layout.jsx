import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Encabezado / Navegación */}
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <nav className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
          <Link to="/" className="text-2xl font-bold text-teal-600 mb-2 md:mb-0">
            Osteopatía AI
          </Link>
          <ul className="flex space-x-6 text-gray-600 font-medium">
            <li><Link to="/" className="hover:text-teal-500">Inicio</Link></li>
            <li><Link to="/servicios" className="hover:text-teal-500">Servicios</Link></li>
            <li><Link to="/sobre-mi" className="hover:text-teal-500">Sobre Mí</Link></li>
            <li><Link to="/contacto" className="hover:text-teal-500">Contacto</Link></li>
            <li><Link to="/galeria" className="hover:text-teal-500">Galería</Link></li>
          </ul>
        </nav>
      </header>

      {/* Contenido principal de cada página */}
      <main className="flex-grow max-w-6xl mx-auto w-full p-6">
        <Outlet />
      </main>

      {/* Pie de página */}
      <footer className="bg-slate-800 text-slate-300 p-6 text-center text-sm">
        <p>© 2024 Consulta de Osteopatía. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
