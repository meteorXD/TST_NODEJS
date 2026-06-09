import { Sparkles, Check, ChevronDown, Award, Eye, Heart, ShieldCheck, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { Servicio } from '../types';

interface HomeViewProps {
  services: Servicio[];
  onNavigate: (view: string) => void;
  onSelectBookingForService?: (serviceId: string) => void;
}

export default function HomeView({ services, onNavigate, onSelectBookingForService }: HomeViewProps) {
  // Local state for FAQs toggle
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: '¿Cómo puedo agendar o cancelar una reserva?',
      answer: 'Es sumamente fácil. Solo debes registrarte e iniciar sesión con tu cuenta de cliente. Desde tu Panel de Control o "Mis Citas" puedes modificar o cancelar cualquier servicio hasta 24 horas antes sin costo adicional.'
    },
    {
      question: '¿Los precios del catálogo incluyen impuestos?',
      answer: 'Sí, absolutamente. Todos los precios que se visualizan en nuestro catálogo de servicios son finales e incluyen el IVA/impuestos correspondientes. Sin sorpresas al final.'
    },
    {
      question: '¿Ofrecen servicio de cuidado o asistencia a domicilio?',
      answer: 'Sí. Actualmente brindamos servicios de Paseo Dirigido y Consultas Veterinarias Básicas o Vacunación a domicilio en un radio delimitado. Otros servicios más complejos de estética o internado requieren programarse en nuestras acogedoras sedes.'
    },
    {
      question: '¿Puedo ver reportes en tiempo real del estado de mi mascota?',
      answer: '¡Por supuesto! En Patitas Felices nos apasiona la transparencia. Durante paseos o estancias de tus compañeros, nuestro personal subirá fotos y notas directas que podrás monitorear de inmediato.'
    }
  ];

  return (
    <div className="bg-[#F7F9FC] font-sans min-h-screen">
      {/* Brand Hero Cover */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-gradient-to-b from-white to-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left space-y-6">
            <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#1E3A8A] bg-[#E0F2FE] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> El mejor cuidado para tu mascota
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Cuidado profesional con <span className="text-[#0369A1] block sm:inline">amor de familia</span>
            </h1>
            <p className="text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
              Ofrecemos soluciones integrales de salud, estética, recreación y alojamiento para el bienestar completo de tus mejores amigos, con la calidez que tu familia merece.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
              <button
                onClick={() => onNavigate('services')}
                className="px-8 py-3.5 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] rounded-2xl font-bold tracking-tight shadow-sm transform hover:-translate-y-0.5 active:scale-95 transition-all text-base cursor-pointer"
              >
                Ver Catálogo de Servicios
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="px-8 py-3.5 bg-white border border-[#E2E8F0] hover:bg-slate-50 text-slate-750 rounded-2xl font-bold tracking-tight active:scale-95 transition-all text-base"
              >
                Ingresar para programar
              </button>
            </div>
          </div>
          <div className="relative flex justify-center">
            {/* Ambient Backlight */}
            <div className="absolute w-[80%] h-[80%] -top-4 -right-4 bg-[#D6E6FF]/30 rounded-full filter blur-3xl opacity-70"></div>
            <img
              alt="Mascota feliz"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8lEoza36F9luQJ8-LRutVOq9z90lvhLPKI0uiguhoQrCL6JlsOm5PERSphRjXFaLZcCg1X9gV44Z1HTHea4QyQDSaTAk3bxD7itDk769RNGJgrxT7ESW4_JwvSGc4EGFloaZayyACtZ0xI388NRDcvXJm_9cb28BimdsXC_PpvnwyvM73qs5sO2nKH95IC8IzyZou1XzKzprYg5p_YXLI2bwVcvBFprXzRWEJlnGPFBeNOk6FvRGXsGJ76JaQcj0SnBpLqq-nabY"
              className="rounded-[32px] shadow-lg border-4 border-white object-cover w-full max-w-lg aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Featured Services Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center md:text-left mb-12 space-y-2">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Nuestros Servicios Destacados</h2>
          <p className="text-gray-600 max-w-xl">
            Soluciones completas, higiénicas y con materiales hipoalergénicos adecuadas para cada etapa de vida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 4).map((srv) => (
            <div
              key={srv.id}
              className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transform hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 bg-slate-50">
                  <img
                    alt={srv.nombre}
                    src={srv.fotoUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    srv.categoria === 'Salud' ? 'bg-[#E0F2FE] text-[#0369A1]' :
                    srv.categoria === 'Estética' ? 'bg-pink-100 text-pink-800' :
                    srv.categoria === 'Recreación' ? 'bg-green-100 text-green-800' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {srv.categoria}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <svg className="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>{srv.rating} ({srv.resenas})</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0369A1] transition-colors mb-1">
                  {srv.nombre}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-4">
                  {srv.descripcion}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
                <span className="text-lg font-extrabold text-[#1E3A8A]">
                  ${srv.precio?.toFixed(2)}
                  <span className="text-[11px] font-normal text-slate-400 block -mt-1">
                    {srv.medida}
                  </span>
                </span>
                <button
                  onClick={() => {
                    if (onSelectBookingForService) {
                      onSelectBookingForService(srv.id);
                    } else {
                      onNavigate('bookings');
                    }
                  }}
                  className="px-4 py-2 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] rounded-xl text-xs font-bold active:scale-95 transition-all cursor-pointer"
                >
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-[#1E3A8A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              ¿Por qué elegir Patitas Felices?
            </h2>
            <p className="text-slate-100 leading-relaxed text-base">
              Nos enfocamos en brindar el ambiente más saludable, confortable y seguro. Tu compañero gozará de un trato personalizado.
            </p>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#B8E1FF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Profesionales Certificados y Empáticos</h4>
                  <p className="text-xs text-slate-200">Pasamos rigurosas capacitaciones de primeros auxilios y psicología de mascotas.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#B8E1FF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Seguimiento Diario en Tiempo Real</h4>
                  <p className="text-xs text-slate-200">Fotos, vídeos y notas de estado para tu total tranquilidad directo en tu móvil.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#B8E1FF] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Seguro e Instalaciones Sanitizadas</h4>
                  <p className="text-xs text-slate-200">Cada servicio está amparado con cobertura de seguro veterinario y control higiénico estricto.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="hidden md:block">
            <img
              alt="Hogar feliz con mascotas"
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80"
              className="rounded-3xl shadow-lg border-4 border-white/20 object-cover w-full h-[320px]"
            />
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-8 tracking-tight">
          Preguntas Frecuentes
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left p-5 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors focus:outline-none focus:ring-0"
              >
                <span className="font-bold text-slate-800 text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#0369A1] transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-50 animate-in fade-in duration-200 font-normal">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CTA Newsletter Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-4">
            <span className="font-sans font-extrabold text-xl text-[#1E3A8A]">Patitas<span className="text-[#0369A1] font-bold">Felices</span></span>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              Cuidamos cada huella con amor profesional. La aplicación ideal para el control veterinario, hospedaje y paseos dirigidos.
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              © 2026 Patitas Felices Inc. Desarrollado con ❤️ para todas las mascotas.
            </p>
          </div>
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-1.5 text-xs text-slate-500 font-medium">
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Veterinaria</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Peluquería Canina</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Paseo Dirigido</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Estancia VIP</button></li>
            </ul>
          </div>
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">Enlaces Útiles</h4>
            <ul className="space-y-1.5 text-xs text-slate-500 font-medium">
              <li><button onClick={() => onNavigate('login')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Ingresar</button></li>
              <li><button onClick={() => onNavigate('register')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Registrarse</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Panel de Cliente</button></li>
              <li><button onClick={() => onNavigate('admin')} className="hover:text-[#0369A1] hover:underline text-left cursor-pointer">Control Administrativo</button></li>
            </ul>
          </div>
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">Boletín Mensual</h4>
            <p className="text-xs text-slate-500 font-normal">Recibe consejos de salud y promociones exclusivas para tu mascota.</p>
            <div className="flex gap-2 max-w-sm pt-1">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs w-full focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#B8E1FF]"
              />
              <button
                onClick={() => alert("¡Gracias por suscribirte al boletín de Patitas Felices!")}
                className="p-2.5 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] rounded-xl active:scale-95 transition-all cursor-pointer font-medium"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
