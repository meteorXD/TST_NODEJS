import { useState, useEffect } from 'react';
import { Sparkles, CalendarDays, Key, Heart, PlusCircle, Award, BookOpen, Lightbulb, ChevronRight, Activity, Users, Settings } from 'lucide-react';
import { User, Mascota, Reserva, Servicio } from '../types';
import { TIP_OF_THE_DAY } from '../data/defaultData';

interface ClientDashboardProps {
  currentUser: User;
  pets: Mascota[];
  bookings: Reserva[];
  services: Servicio[];
  onNavigate: (view: string) => void;
  onSelectBookingForService?: (serviceId: string) => void;
}

export default function ClientDashboard({
  currentUser,
  pets,
  bookings,
  services,
  onNavigate,
  onSelectBookingForService
}: ClientDashboardProps) {
  const [tipIndex, setTipIndex] = useState(0);

  // Filter user's pets and active bookings
  const userPets = pets.filter(p => p.ownerId === currentUser.id);
  const userBookings = bookings.filter(b => b.userId === currentUser.id);
  
  // Distinguish upcoming vs historical
  const upcomingBookings = userBookings.filter(b => b.estado === 'Confirmado' || b.estado === 'Pendiente');

  // Rotate tips
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIP_OF_THE_DAY.length);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const getServiceName = (srvId: string) => {
    const srv = services.find(s => s.id === srvId);
    return srv ? srv.nombre : 'Servicio Especial';
  };

  const getPetName = (petId: string) => {
    const pet = pets.find(p => p.id === petId);
    return pet ? pet.nombre : 'Mascota';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans space-y-8">
      
      {/* Personalized Greeting */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-white p-6 sm:p-8 rounded-[32px] border border-[#E2E8F0] shadow-sm">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#1E3A8A] uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Bienvenido de vuelta
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Hola, {currentUser.nombre.split(' ')[0]}
          </h1>
          <p className="text-sm text-slate-500 font-normal">
            ¿Qué tal está hoy tu familia peluda? {userPets.length > 0 ? `Tienes ${userPets.length} compañeros registrados.` : 'Registra tus mascotas para comenzar.'}
          </p>
        </div>
        <button
          onClick={() => onNavigate('bookings')}
          className="flex items-center justify-center gap-2 bg-[#B8E1FF] hover:bg-[#a5d5f7] text-[#1E3A8A] px-6 py-3.5 rounded-2xl font-bold tracking-tight active:scale-95 transition-all text-sm cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          Agendar Nuevo Servicio
        </button>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COMPACT SECTION: Appointments & Tip */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Upcoming Appointments */}
          <section className="bg-white rounded-[32px] p-6 border border-[#E2E8F0] shadow-sm border-t-4 border-[#0369A1] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">Próximas Citas</h2>
                <CalendarDays className="w-5 h-5 text-[#0369A1]" />
              </div>

              {upcomingBookings.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs space-y-2 font-normal">
                  <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <CalendarDays className="w-6 h-6" />
                  </div>
                  <p>No tienes citas programadas para pronto.</p>
                  <button
                    onClick={() => onNavigate('bookings')}
                    className="text-[#0369A1] font-bold hover:underline text-xs"
                  >
                    Agendar ahora mismo
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingBookings.slice(0, 3).map((booking, idx) => {
                    // format date "2026-06-10" to short readable Spanish
                    const parts = booking.fecha.split('-');
                    let dayNum = parts[2] || '10';
                    let monthShort = 'JUN';
                    if (parts[1] === '05') monthShort = 'MAY';
                    if (parts[1] === '06') monthShort = 'JUN';
                    if (parts[1] === '10') monthShort = 'OCT';

                    return (
                      <div
                        key={booking.id}
                        className={`flex items-start gap-4 p-3 rounded-2xl transition-all ${
                          idx === 0 ? 'bg-[#E0F2FE]/70 border border-[#B8E1FF]' : 'bg-slate-50'
                        }`}
                      >
                        <div className="bg-[#1E3A8A] text-white px-2.5 py-1.5 rounded-xl flex flex-col items-center min-w-[48px] shadow-sm">
                          <span className="text-[10px] uppercase font-bold tracking-wider leading-none">{monthShort}</span>
                          <span className="text-base font-extrabold leading-none mt-0.5">{dayNum}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs font-extrabold text-slate-850 truncate">
                            {getServiceName(booking.servicioId)}
                          </h3>
                          <p className="text-[11px] text-slate-500 font-semibold truncate">
                            {getPetName(booking.petId)} • {booking.hora} Hrs
                          </p>
                          <span className={`inline-block text-[9px] font-bold px-2 py-0.2 rounded-full uppercase tracking-wider mt-1 ${
                            booking.estado === 'Confirmado' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-850'
                          }`}>
                            {booking.estado}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {upcomingBookings.length > 0 && (
              <button
                onClick={() => onNavigate('bookings')}
                className="w-full text-center text-[#0369A1] hover:text-[#1E3A8A] text-xs font-bold pt-4 hover:underline border-t border-slate-100 mt-4 block cursor-pointer"
              >
                Ver calendario completo e historial
              </button>
            )}
          </section>

          {/* Daily Tip presentation */}
          <section className="bg-[#E0F2FE] text-[#1E3A8A] rounded-[32px] p-6 shadow-sm relative overflow-hidden flex flex-col justify-between h-44">
            <div className="relative z-10 space-y-2 col-span-1">
              <div className="flex items-center gap-1.5 text-[#1E3A8A]">
                <Lightbulb className="w-5 h-5 text-[#0369A1]" />
                <h2 className="text-xs font-bold uppercase tracking-wider">Tip importante de salud</h2>
              </div>
              <p className="text-xs sm:text-sm text-[#1E3A8A] font-medium leading-relaxed line-clamp-4">
                "{TIP_OF_THE_DAY[tipIndex]}"
              </p>
            </div>
            {/* Cycle navigation */}
            <div className="flex gap-1 relative z-10">
              {TIP_OF_THE_DAY.map((_, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    tipIndex === i ? 'bg-[#1E3A8A] w-3' : 'bg-[#1E3A8A]/25'
                  }`}
                ></span>
              ))}
            </div>
            {/* Visual shape decoration */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500/5 rounded-full select-none pointer-events-none"></div>
          </section>

        </div>

        {/* RIGHT SPACIOUS SECTION: Mascotas & Servicios */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Client's Pets Listing */}
          <section className="bg-white rounded-[32px] p-6 border border-[#E2E8F0] shadow-sm flex-1 min-h-[240px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Mis Mascotas</h2>
              <button
                onClick={() => onNavigate('pets')}
                className="text-[#0369A1] hover:text-[#1E3A8A] text-xs font-bold hover:underline cursor-pointer"
              >
                Gestionar Familia
              </button>
            </div>

            {userPets.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-100 rounded-2xl bg-slate-50 text-center space-y-3">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-[#0369A1] shadow-sm">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-800">No tienes mascotas registradas todavía</p>
                  <p className="text-xs text-slate-500 font-normal">Añade a tu perro, gato u otro compañero para recibir atención personalizada.</p>
                </div>
                <button
                  onClick={() => onNavigate('pets')}
                  className="px-4 py-2 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] text-xs font-bold rounded-xl active:scale-95 transition-all cursor-pointer"
                >
                  Registrar mi primera mascota
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {userPets.map((pet) => (
                  <div
                    key={pet.id}
                    onClick={() => onNavigate('pets')}
                    className="group relative bg-slate-50 hover:bg-[#E0F2FE]/40 rounded-2xl border border-slate-100 p-3.5 flex items-center gap-4 hover:border-[#B8E1FF] transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm border border-slate-200">
                      <img
                        alt={pet.nombre}
                        src={pet.fotoUrl}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-extrabold text-[#1E3A8A] truncate">
                        {pet.nombre}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold truncate">
                        {pet.raza} • {pet.edad}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {pet.etiquetas.slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="bg-[#E0F2FE] text-[#0369A1] px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E3A8A] transform group-hover:translate-x-0.5 transition-all" />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Quick Category Services Teaser */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">¿Qué servicio buscas agendar hoy?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div 
                onClick={() => {
                  if (onSelectBookingForService) {
                    onSelectBookingForService('srv-consulta');
                  } else {
                    onNavigate('bookings');
                  }
                }}
                className="bg--50/30 font-sans p-4 rounded-[24px] text-center bg-[#E0F2FE]/25 hover:bg-white border border-blue-100/60 hover:border-[#B8E1FF] shadow-sm hover:scale-[1.02] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-sky-600/10 text-[#0369A1] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#0369A1] group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#1E3A8A]">Salud</h3>
                <p className="text-[10px] text-blue-500 mt-0.5 leading-tight font-semibold">Chequeos y vacunas</p>
              </div>

              <div 
                onClick={() => {
                  if (onSelectBookingForService) {
                    onSelectBookingForService('srv-grooming');
                  } else {
                    onNavigate('bookings');
                  }
                }}
                className="bg-pink-50/30 font-sans p-4 rounded-[24px] text-center hover:bg-white border border-pink-100/50 hover:border-pink-200 shadow-sm hover:scale-[1.02] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-pink-600/10 text-pink-700 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.121 14.121L19 19m-7-7h7m-7 0a5 5 0 11-10 0 5 5 0 0110 0z" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-pink-950">Estética</h3>
                <p className="text-[10px] text-pink-500 mt-0.5 leading-tight font-semibold">Corte y spa</p>
              </div>

              <div 
                onClick={() => {
                  if (onSelectBookingForService) {
                    onSelectBookingForService('srv-paseo');
                  } else {
                    onNavigate('bookings');
                  }
                }}
                className="bg-[#E0F2FE]/15 font-sans p-4 rounded-[24px] text-center hover:bg-white border border-slate-150 hover:border-[#B8E1FF] shadow-sm hover:scale-[1.02] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-[#0369A1]/10 text-[#0369A1] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#0369A1] group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#1E3A8A]">Recreación</h3>
                <p className="text-[10px] text-[#0369A1] mt-0.5 leading-tight font-semibold">Paseos activos</p>
              </div>

              <div 
                onClick={() => {
                  if (onSelectBookingForService) {
                    onSelectBookingForService('srv-hospedaje');
                  } else {
                    onNavigate('bookings');
                  }
                }}
                className="bg-indigo-50/30 font-sans p-4 rounded-[24px] text-center hover:bg-white border border-indigo-100/50 hover:border-indigo-200 shadow-sm hover:scale-[1.02] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-indigo-600/10 text-indigo-700 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-indigo-950">Estancia</h3>
                <p className="text-[10px] text-indigo-500 mt-0.5 leading-tight font-semibold">Residencia VIP</p>
              </div>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
