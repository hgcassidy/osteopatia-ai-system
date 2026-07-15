import { Camera } from 'lucide-react';

const imagenes = [
  {
    id: 1,
    titulo: "Sala de Tratamiento Principal",
    descripcion: "Espacio amplio y cómodo para sesiones de osteopatía estructural",
    color: "from-teal-200 to-teal-400"
  },
  {
    id: 2,
    titulo: "Sala de Espera",
    descripcion: "Ambiente relajante para nuestros pacientes",
    color: "from-blue-200 to-blue-400"
  },
  {
    id: 3,
    titulo: "Área de Evaluación",
    descripcion: "Equipamiento moderno para diagnósticos precisos",
    color: "from-slate-200 to-slate-400"
  },
  {
    id: 4,
    titulo: "Consultorio Privado",
    descripcion: "Espacio íntimo para consultas personales",
    color: "from-indigo-200 to-indigo-400"
  },
  {
    id: 5,
    titulo: "Recepción",
    descripcion: "Atención personalizada desde tu llegada",
    color: "from-cyan-200 to-cyan-400"
  },
  {
    id: 6,
    titulo: "Área de Terapias Complementarias",
    descripcion: "Espacio dedicado a técnicas especializadas",
    color: "from-emerald-200 to-emerald-400"
  }
];

export default function Galeria() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Galería
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Conoce nuestras instalaciones diseñadas para tu comodidad y bienestar
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {imagenes.map((imagen) => (
          <div key={imagen.id} className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition">
            <div className={`bg-gradient-to-br ${imagen.color} h-48 flex items-center justify-center`}>
              <Camera className="w-16 h-16 text-white opacity-70" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-800 mb-2">
                {imagen.titulo}
              </h3>
              <p className="text-sm text-gray-600">
                {imagen.descripcion}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          ¿Quieres conocer nuestras instalaciones?
        </h2>
        <p className="text-gray-600 mb-6">
          Agenda una visita o contáctanos para más información
        </p>
        <a 
          href="/contacto"
          className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          Contactar
        </a>
      </div>
    </div>
  );
}
