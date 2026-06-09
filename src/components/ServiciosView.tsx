import { useState } from 'react';
import { Sparkles, Check, ChevronDown, ListFilter, Heart, Award, Shield, Search, MessageCircle, Star } from 'lucide-react';
import { Servicio } from '../types';

interface ServiciosViewProps {
  services: Servicio[];
  onSelectBookingForService: (serviceId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ServiciosView({
  services,
  onSelectBookingForService,
  searchQuery,
  onSearchChange
}: ServiciosViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todo' | 'Salud' | 'Estética' | 'Recreación' | 'Estancia'>('Todo');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Categories list
  const categories = ['Todo', 'Salud', 'Estética', 'Recreación', 'Estancia'];

  // Filter services based on chosen Category AND Search query
  const filteredServices = services.filter((srv) => {
    const matchesCategory = selectedCategory === 'Todo' || srv.categoria.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = srv.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.descripcion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const triggerFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const localFaqs = [
    {
      q: '¿Cómo puedo cancelar o reprogramar una reserva?',
      a: 'Cancela o cambia el horario de tu cita gratis con hasta 24 horas de antelación. Puedes gestionarlo todo en línea desde el Portal de Citas o contactándonos mediante whatsapp.'
    },
    {
      q: '¿Los precios del catálogo incluyen los impuestos?',
      a: 'Sí, todos los montos mostrados son netos e incluyen el IVA del servicio asignado. No tendrás ningún cargo extra al facturar.'
    },
    {
      q: '¿Qué incluye el servicio de Hospedaje VIP?',
      a: 'Alojamiento en suites privadas climatizadas, alimentación balanceada e hidratación constante, 3 paseos diarios recreativos, socialización vigilada y envío periódico de fotos y reporte de salud.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans space-y-12 animate-in fade-in duration-300">
      
      {/* Search and Header Intro */}
      <div className="text-center md:text-left space-y-4 max-w-4xl">
        <span className="bg-[#E0F2FE] text-[#0369A1] text-xs px-3.5 py-1.5 rounded-full font-extrabold uppercase tracking-wider inline-block">
          Calidad Garantizada
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
          Catálogo Completo de Servicios
        </h1>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal">
          Ofrecemos soluciones integrales diseñadas específicamente para proveer el bienestar de tus compañeros de vida, con la calidez, higiene y profesionalismo constante que tu familia se merece.
        </p>
      </div>

      {/* Categories slider pills and Search Input combo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3 border-y border-slate-100 bg-white/40 p-4 rounded-3xl">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#B8E1FF] text-[#1E3A8A]'
                  : 'bg-white border border-slate-150 text-[#0369A1] hover:bg-[#E0F2FE]/15'
              }`}
            >
              {cat === 'Todo' ? '⚡ Ver Todo' : cat}
            </button>
          ))}
        </div>

        {/* Input box fallback search */}
        <div className="relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Buscar por palabra..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-4 pr-10 text-xs outline-none focus:ring-2 focus:ring-[#B8E1FF]/20"
          />
          <Search className="w-4 h-4 text-[#0369A1] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Dynamic service catalog grid */}
      {filteredServices.length === 0 ? (
        <div className="py-16 text-center text-slate-400 space-y-3 bg-white rounded-3xl border border-slate-100">
          <p className="text-sm font-semibold">No se encontraron servicios que coincidan con tu búsqueda o filtros.</p>
          <button
            onClick={() => {
              setSelectedCategory('Todo');
              onSearchChange('');
            }}
            className="text-[#0369A1] font-bold underline text-xs cursor-pointer"
          >
            Limpiar filtros y ver todos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm hover:border-[#B8E1FF] transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Cover */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-50 mb-4 relative">
                  <img
                    alt={srv.nombre}
                    src={srv.fotoUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750"
                  />
                  <span className={`absolute bottom-3 left-3 text-[9px] font-bold px-3 py-1 bg-white/95 backdrop-blur-sm shadow rounded-full uppercase tracking-wider ${
                    srv.categoria === 'Salud' ? 'text-[#0369A1] border border-blue-100/40' :
                    srv.categoria === 'Estética' ? 'text-pink-800 border border-pink-100' :
                    srv.categoria === 'Recreación' ? 'text-yellow-800 border border-yellow-105/50' :
                    'text-indigo-800 border border-indigo-100'
                  }`}>
                    {srv.categoria}
                  </span>
                </div>

                {/* Rating badge */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold mb-2">
                  <div className="flex text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                  </div>
                  <span>{srv.rating.toFixed(1)} <span className="text-[10px] text-slate-400 font-normal">({srv.resenas} reseñas de socios)</span></span>
                </div>

                {/* Info Text */}
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-[#0369A1] transition-colors">
                  {srv.nombre}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 my-2.5 font-normal">
                  {srv.descripcion}
                </p>
              </div>

              {/* Price Tag and actions footer */}
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center mt-3">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Precio socio</span>
                  <span className="text-2xl font-black text-[#1E3A8A]">
                    ${srv.precio.toFixed(2)}
                    <span className="text-[10px] text-slate-400 font-normal block">
                      {srv.medida}
                    </span>
                  </span>
                </div>
                <button
                  onClick={() => onSelectBookingForService(srv.id)}
                  className="px-6 py-3 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] rounded-2xl text-xs font-bold active:scale-95 transition-all cursor-pointer"
                >
                  Reservar Ahora
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Why Patitas Felices illustration module (matches Image 1 perfectly) */}
      <section className="bg-gradient-to-br from-[#E0F2FE]/45 to-slate-50 rounded-[40px] p-6 sm:p-10 relative overflow-hidden shadow-sm border border-blue-105-to-15">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3.5xl font-black text-slate-950 tracking-tight leading-none">
              ¿Por qué elegir Patitas Felices?
            </h2>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="bg-[#0369A1] text-white p-1 rounded-full shrink-0 shadow-sm">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">Profesionales Certificados</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Todo nuestro personal veterinario y cuidadores pasan por rigurosos procesos de selección, exámenes médicos y de capacitación para tratar de la forma más tierna a tus seres queridos.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#0369A1] text-white p-1 rounded-full shrink-0 shadow-sm">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">Seguimiento en Tiempo Real</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Recibe reportes periódicos, fotos divertidas y actualizaciones constantes directamente en tu móvil durante la estancia o paseos de tu amigo peludo.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#0369A1] text-white p-1 rounded-full shrink-0 shadow-sm">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">Seguro de Protección Incluido</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Cada servicio y reserva está totalmente respaldado por nuestra póliza contra emergencias veterinarias de cobertura global.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Illustration */}
          <div className="hidden md:block">
            <img
              alt="Mascotas felices en casa"
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80"
              className="rounded-3xl shadow-lg border-4 border-white object-cover aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      {/* Accordion Questions summary (matches Image 1 perfectly) */}
      <section className="bg-gradient-to-b from-white to-[#E0F2FE]/10 rounded-[40px] p-6 sm:p-10 border border-slate-100 space-y-6">
        <h2 className="text-2xl sm:text-3.5xl font-black text-center text-slate-950 tracking-tight">Preguntas Frecuentes</h2>
        <div className="max-w-3xl mx-auto space-y-3">
          {localFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-[#B8E1FF] transition-all"
              onClick={() => triggerFaq(index)}
            >
              <div className="flex justify-between items-center text-slate-800 font-extrabold text-xs sm:text-sm select-none">
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#0369A1] transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
              </div>
              {activeFaq === index && (
                <p className="mt-3 text-xs sm:text-sm text-[#0369A1] leading-relaxed pt-3 border-t border-slate-50 animate-in fade-in duration-200 font-medium">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
