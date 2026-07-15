import { Award, BookOpen, Heart, Users } from 'lucide-react';

const experiencia = [
  {
    icono: Award,
    titulo: "Certificación Profesional",
    descripcion: "Graduado en Osteopatía con certificación internacional y más de 10 años de experiencia clínica."
  },
  {
    icono: BookOpen,
    titulo: "Formación Continua",
    descripcion: "Actualización constante en las últimas técnicas y enfoques terapéuticos de la osteopatía moderna."
  },
  {
    icono: Heart,
    titulo: "Enfoque Personalizado",
    descripcion: "Cada paciente recibe un plan de tratamiento único basado en su historial y necesidades específicas."
  },
  {
    icono: Users,
    titulo: "Más de 500 Pacientes",
    descripcion: "Historial comprobado de pacientes satisfechos que han mejorado su calidad de vida."
  }
];

export default function SobreMi() {
  return (
    <div className="space-y-12">
      {/* Sección principal */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-6">
            Sobre Mí
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Soy un osteópata certificado con más de una década de experiencia ayudando a personas a aliviar el dolor y mejorar su movilidad.
          </p>
          <p className="text-lg text-gray-600 mb-4">
            Mi enfoque se basa en tratar la causa raíz de los problemas, no solo los síntomas. Creo firmemente en el poder del cuerpo para sanarse cuando se le da el apoyo adecuado.
          </p>
          <p className="text-lg text-gray-600">
            Cada sesión es una oportunidad para escuchar, evaluar y crear un plan de tratamiento que realmente funcione para ti.
          </p>
        </div>
        <div className="bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
              <span className="text-4xl">👨‍⚕️</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800">Tu Osteópata</h3>
            <p className="text-gray-600">Comprometido con tu bienestar</p>
          </div>
        </div>
      </div>

      {/* Sección de experiencia */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800 text-center mb-8">
          Mi Experiencia
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {experiencia.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
              <div className="flex items-start gap-4">
                <div className="bg-teal-100 p-3 rounded-lg">
                  <item.icono className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {item.titulo}
                  </h3>
                  <p className="text-gray-600">
                    {item.descripcion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sección de filosofía */}
      <div className="bg-slate-50 rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">
          Mi Filosofía
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto italic">
          "El cuerpo humano es una unidad integrada. Cuando una parte no funciona correctamente, afecta al todo. Mi trabajo es restaurar el equilibrio y permitir que tu cuerpo funcione como debe."
        </p>
      </div>
    </div>
  );
}
