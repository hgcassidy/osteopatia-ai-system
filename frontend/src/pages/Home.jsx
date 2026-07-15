import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Sección Hero */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
          Bienvenido a tu Centro de Osteopatía
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Tratamientos personalizados para aliviar el dolor y mejorar tu calidad de vida
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link 
            to="/contacto" 
            className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Agendar Cita
          </Link>
          <Link 
            to="/servicios" 
            className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Ver Servicios
          </Link>
        </div>
      </section>

      {/* Sección de beneficios */}
      <section className="grid md:grid-cols-3 gap-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Tratamiento Personalizado</h3>
          <p className="text-gray-600">Cada sesión se adapta a tus necesidades específicas</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Enfoque Holístico</h3>
          <p className="text-gray-600">Tratamos la causa, no solo los síntomas</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Resultados Comprobados</h3>
          <p className="text-gray-600">Años de experiencia ayudando a pacientes</p>
        </div>
      </section>
    </div>
  );
}
