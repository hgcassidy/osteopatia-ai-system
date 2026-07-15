import { Link } from 'react-router-dom';
import { Clock, DollarSign } from 'lucide-react';

const servicios = [
  {
    id: 1,
    nombre: "Consulta Inicial",
    descripcion: "Evaluación completa de tu estado físico, historial médico y plan de tratamiento personalizado.",
    precio: 80,
    duracion: "60 min",
    categoria: "Evaluación"
  },
  {
    id: 2,
    nombre: "Tratamiento de Osteopatía Estructural",
    descripcion: "Técnicas manuales para restaurar la movilidad articular y aliviar tensiones musculares.",
    precio: 60,
    duracion: "45 min",
    categoria: "Tratamiento"
  },
  {
    id: 3,
    nombre: "Osteopatía Visceral",
    descripcion: "Tratamiento enfocado en mejorar la movilidad de los órganos internos y su funcionamiento.",
    precio: 65,
    duracion: "45 min",
    categoria: "Tratamiento"
  },
  {
    id: 4,
    nombre: "Osteopatía Craneosacral",
    descripcion: "Técnica suave para liberar tensiones en el cráneo, columna y sacro. Ideal para estrés y migrañas.",
    precio: 70,
    duracion: "50 min",
    categoria: "Tratamiento"
  },
  {
    id: 5,
    nombre: "Sesión de Mantenimiento",
    descripcion: "Sesión de seguimiento para pacientes regulares que buscan mantener su bienestar.",
    precio: 50,
    duracion: "30 min",
    categoria: "Seguimiento"
  }
];

export default function Servicios() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Nuestros Servicios</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Tratamientos especializados adaptados a tus necesidades
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {servicios.map((servicio) => (
          <div key={servicio.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-semibold text-teal-600 uppercase tracking-wide">
                  {servicio.categoria}
                </span>
                <h3 className="text-xl font-bold text-slate-800 mt-1">
                  {servicio.nombre}
                </h3>
              </div>
            </div>
            
            <p className="text-gray-600 mb-4 text-sm">
              {servicio.descripcion}
            </p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{servicio.duracion}</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span className="font-semibold text-slate-800">${servicio.precio}</span>
              </div>
            </div>
            
            <Link 
              to="/contacto"
              className="block text-center bg-teal-600 text-white py-2 rounded-lg font-semibold hover:bg-teal-700 transition text-sm"
            >
              Agendar Cita
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
