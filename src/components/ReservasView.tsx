import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle, Sparkles, CheckCircle2, ChevronRight, Bookmark, Ban, Info, Heart, ListCollapse, Plus } from 'lucide-react';
import { User, Mascota, Reserva, Servicio } from '../types';

interface ReservasViewProps {
  currentUser: User;
  pets: Mascota[];
  services: Servicio[];
  bookings: Reserva[];
  onAddBooking: (booking: Omit<Reserva, 'id' | 'userId'>) => void;
  onUpdateBooking: (id: string, updated: Partial<Reserva>) => void;
  onCancelBooking: (id: string) => void;
  onNavigate: (view: string) => void;
  selectedPreServiceId?: string | null;
  onClearPreSelectedService?: () => void;
}

export default function ReservasView({
  currentUser,
  pets,
  services,
  bookings,
  onAddBooking,
  onUpdateBooking,
  onCancelBooking,
  onNavigate,
  selectedPreServiceId,
  onClearPreSelectedService
}: ReservasViewProps) {
  
  // Filter current user's data
  const userPets = pets.filter((p) => p.ownerId === currentUser.id);
  const userBookings = bookings.filter((b) => b.userId === currentUser.id);

  // States
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history' | 'schedule'>('upcoming');
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);

  // Form Booking Wizard States
  const [schedPetId, setSchedPetId] = useState(userPets[0]?.id || '');
  const [schedServiceId, setSchedServiceId] = useState(selectedPreServiceId || services[0]?.id || '');
  const [schedDate, setSchedDate] = useState('2026-06-15');
  const [schedTime, setSchedTime] = useState('10:00');
  const [schedObs, setSchedObs] = useState('');

  // Editing wizard states
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editObs, setEditObs] = useState('');

  // If there's a preselected service, switch automatically to scheduling state
  if (selectedPreServiceId && activeTab !== 'schedule') {
    setActiveTab('schedule');
    setSchedServiceId(selectedPreServiceId);
  }

  const handleCreateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (userPets.length === 0) {
      alert('Debes registrar un compañero en "Mis Mascotas" antes de programar un servicio de cuidado.');
      onNavigate('pets');
      return;
    }

    if (!schedPetId || !schedServiceId || !schedDate || !schedTime) {
      alert('Por favor completa todos los campos del agendamiento.');
      return;
    }

    onAddBooking({
      petId: schedPetId,
      servicioId: schedServiceId,
      fecha: schedDate,
      hora: schedTime,
      estado: 'Pendiente',
      observaciones: schedObs.trim()
    });

    // Success notify
    alert('¡Reserva registrada con éxito! El estado de agendamiento se encuentra en "Pendiente" de validación del veterinario.');
    
    // Clear preselected triggers
    if (onClearPreSelectedService) {
      onClearPreSelectedService();
    }
    
    // reset form
    setSchedObs('');
    setActiveTab('upcoming');
  };

  const handleConfirmEdit = (bookingId: string) => {
    onUpdateBooking(bookingId, {
      fecha: editDate,
      hora: editTime,
      observaciones: editObs
    });
    setEditingBookingId(null);
    alert('Reserva modificada con éxito.');
  };

  const handleStartEdit = (b: Reserva) => {
    setEditingBookingId(b.id);
    setEditDate(b.fecha);
    setEditTime(b.hora);
    setEditObs(b.observaciones || '');
  };

  const getServiceName = (srvId: string) => {
    const srv = services.find((s) => s.id === srvId);
    return srv ? srv.nombre : 'Servicio Especial';
  };

  const getServiceCategory = (srvId: string) => {
    const srv = services.find((s) => s.id === srvId);
    return srv ? srv.categoria : 'Salud';
  };

  const getPet = (pId: string) => {
    return pets.find((p) => p.id === pId);
  };

  // Divide appointments (matches visual history lists from image 3)
  const upcomingList = userBookings.filter((b) => b.estado === 'Confirmado' || b.estado === 'Pendiente');
  const historyList = userBookings.filter((b) => b.estado === 'Finalizado' || b.estado === 'Cancelado');

  // Next Upcoming Visit (matches sidebar from image 3)
  const mainUpcoming = upcomingList.find((b) => b.estado === 'Confirmado') || upcomingList[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans space-y-8 animate-in fade-in duration-300">
      
      {/* Title block */}
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-gray-950 tracking-tight leading-none">Mis Citas</h1>
        <p className="text-sm text-gray-500">Gestiona las reservas, consultas veterinarias y cuidados de tus compañeros.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Switch tab listing and Forms */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Navigation Tab bar */}
          <div className="flex border-b border-emerald-100/70">
            <button
              onClick={() => {
                setActiveTab('upcoming');
                if (onClearPreSelectedService) onClearPreSelectedService();
              }}
              className={`pb-3.5 px-6 font-bold text-xs sm:text-sm transition-all focus:outline-none relative ${
                activeTab === 'upcoming'
                  ? 'text-emerald-700 font-black border-b-2 border-emerald-600'
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              Citas Próximas
            </button>
            <button
              onClick={() => {
                setActiveTab('history');
                if (onClearPreSelectedService) onClearPreSelectedService();
              }}
              className={`pb-3.5 px-6 font-bold text-xs sm:text-sm transition-all focus:outline-none relative ${
                activeTab === 'history'
                  ? 'text-emerald-700 font-black border-b-2 border-emerald-600'
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              Historial Pasado
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`pb-3.5 px-6 font-bold text-xs sm:text-sm transition-all focus:outline-none relative flex items-center gap-1.5 ${
                activeTab === 'schedule'
                  ? 'text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                  : 'text-emerald-600 hover:text-emerald-800'
              }`}
            >
              <Plus className="w-4 h-4" />
              Agendar Servicio
            </button>
          </div>

          {/* TAB CONTENT 1: UPCOMING APPOINTMENTS */}
          {activeTab === 'upcoming' && (
            <div className="space-y-4">
              {upcomingList.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-[32px] border border-emerald-50/50 shadow-sm space-y-4">
                  <div className="bg-emerald-50 text-emerald-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-800">No tienes citas próximas</p>
                    <p className="text-xs text-gray-400">Todo el listado de reservas se encuentra al día. Haz clic en "Agendar Servicio" para programar.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('schedule')}
                    className="px-5 py-2 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-xs font-bold"
                  >
                    Nueva Reserva
                  </button>
                </div>
              ) : (
                upcomingList.map((booking) => {
                  const petDetails = getPet(booking.petId);
                  const isEditing = editingBookingId === booking.id;

                  return (
                    <div
                      key={booking.id}
                      className="bg-white p-5 sm:p-6 rounded-[28px] shadow-[0_4px_25px_rgba(0,110,28,0.01)] border-l-4 border-emerald-600 space-y-4 hover:shadow transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                        <div className="flex gap-4 items-start">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-800 shrink-0 ${
                            getServiceCategory(booking.servicioId) === 'Estética' ? 'bg-pink-100 text-pink-700' : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.121 14.121L19 19m-7-7h7m-7 0a5 5 0 11-10 0 5 5 0 0110 0z" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                              {getServiceName(booking.servicioId)}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              {petDetails && (
                                <span className="bg-gray-100 text-[10px] font-bold text-gray-600 px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                                  🐾 {petDetails.nombre}
                                </span>
                              )}
                              <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                                booking.estado === 'Confirmado' ? 'bg-emerald-100 text-emerald-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {booking.estado}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Calendar info */}
                        {!isEditing && (
                          <div className="flex flex-col sm:items-end font-semibold text-xs sm:text-sm text-gray-800">
                            <span className="flex items-center gap-1.5 font-bold">
                              <Calendar className="w-4 h-4 text-emerald-600" />
                              {booking.fecha}
                            </span>
                            <span className="flex items-center gap-1.5 text-gray-400 text-xs mt-1">
                              <Clock className="w-3.5 h-3.5" />
                              {booking.hora} Hrs
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Observations inline text */}
                      {booking.observaciones && !isEditing && (
                        <p className="text-xs text-gray-500 italic bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                          <strong>Detalles médicos:</strong> {booking.observaciones}
                        </p>
                      )}

                      {/* Inline modifications wizard panel */}
                      {isEditing ? (
                        <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 space-y-3 animate-in fade-in duration-200">
                          <h4 className="text-xs font-bold text-emerald-950 uppercase">Modificar fecha y hora</h4>
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="date"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="bg-white border border-emerald-100 rounded-xl p-2 text-xs"
                            />
                            <input
                              type="text"
                              placeholder="Hora Ej. 14:30"
                              value={editTime}
                              onChange={(e) => setEditTime(e.target.value)}
                              className="bg-white border border-emerald-100 rounded-xl p-2 text-xs"
                            />
                          </div>
                          <input
                            type="text"
                            placeholder="Notas extras médicas..."
                            value={editObs}
                            onChange={(e) => setEditObs(e.target.value)}
                            className="bg-white border border-emerald-100 rounded-xl p-2 text-xs w-full"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingBookingId(null)}
                              className="px-3 py-1 bg-gray-100 rounded-xl text-xs font-semibold"
                            >
                              Cancelar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleConfirmEdit(booking.id)}
                              className="px-4 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                            >
                              Confirmar Cambios
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-3 text-xs">
                          <button
                            onClick={() => handleStartEdit(booking)}
                            className="px-4 py-2 text-emerald-800 border border-emerald-100 hover:bg-emerald-50 rounded-xl font-bold transition-colors cursor-pointer active:scale-95"
                          >
                            Modificar Cita
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('¿Realmente deseas solicitar la cancelación de este servicio de cuidado?')) {
                                onCancelBooking(booking.id);
                              }
                            }}
                            className="px-4 py-2 text-red-650 border border-red-100 hover:bg-red-50 rounded-xl font-bold transition-all cursor-pointer active:scale-95"
                          >
                            Cancelar Cita
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB CONTENT 2: HISTORICAL APPOINTMENTS */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              {historyList.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-[32px] border border-emerald-50/50 shadow-sm text-gray-400 text-xs">
                  Aún no cuentas con registros finalizados o cancelados históricos de consultas.
                </div>
              ) : (
                historyList.map((booking) => {
                  const petDetails = getPet(booking.petId);

                  return (
                    <div
                      key={booking.id}
                      className="bg-white p-5 rounded-[24px] border border-gray-100 flex justify-between items-center opacity-75"
                    >
                      <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-450">
                          <CheckCircle2 className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-gray-800 leading-tight">
                            {getServiceName(booking.servicioId)}
                          </h4>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                            <span>{petDetails?.nombre || 'Mascota'}</span>
                            <span>•</span>
                            <span>{booking.fecha}</span>
                          </div>
                        </div>
                      </div>

                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        booking.estado === 'Finalizado' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {booking.estado}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB CONTENT 3: SCHEDULING FORM WIZARD */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-emerald-50 shadow-md">
              <div className="space-y-1 mb-6 text-center sm:text-left">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block">Reserva instantánea</span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Agenda un nuevo turno de consulta</h2>
                <p className="text-xs text-gray-400">Selecciona tu compañero, el tipo de atención e indica el horario programado preferido.</p>
              </div>

              {userPets.length === 0 ? (
                <div className="py-8 text-center bg-emerald-50/20 border-2 border-dashed border-emerald-100/50 rounded-2xl space-y-4">
                  <Heart className="w-10 h-10 text-emerald-600 block mx-auto animate-bounce" />
                  <p className="text-xs text-gray-550 font-semibold max-w-sm mx-auto">No es posible agendar reservas porque aún no tienes ninguna mascota registrada.</p>
                  <button
                    onClick={() => onNavigate('pets')}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                  >
                    Registrar una mascota primero
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCreateReservation} className="space-y-4">
                  
                  {/* Pet and service selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">1. Escoge tu Mascota</label>
                      <select
                        value={schedPetId}
                        onChange={(e) => setSchedPetId(e.target.value)}
                        className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                        required
                      >
                        {userPets.map((pet) => (
                          <option key={pet.id} value={pet.id}>🐾 {pet.nombre} ({pet.raza})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">2. Selecciona el Servicio</label>
                      <select
                        value={schedServiceId}
                        onChange={(e) => {
                          setSchedServiceId(e.target.value);
                          if (onClearPreSelectedService) {
                            onClearPreSelectedService();
                          }
                        }}
                        className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                        required
                      >
                        {services.map((srv) => (
                          <option key={srv.id} value={srv.id}>🛎️ {srv.nombre} (${srv.precio.toFixed(2)})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date and hour slots selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">3. Elige la Fecha</label>
                      <input
                        type="date"
                        min="2026-06-10"
                        value={schedDate}
                        onChange={(e) => setSchedDate(e.target.value)}
                        className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">4. Horario Solicitado</label>
                      <select
                        value={schedTime}
                        onChange={(e) => setSchedTime(e.target.value)}
                        className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                        required
                      >
                        <option value="08:00">08:00 AM</option>
                        <option value="09:30">09:30 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="10:30">10:30 AM (Más recomendado)</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="13:30">13:30 PM</option>
                        <option value="15:00">15:00 PM</option>
                        <option value="16:00">16:00 PM</option>
                        <option value="16:30">16:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Observations */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">5. Observaciones Especiales / Alergias u Hábitos</label>
                    <textarea
                      placeholder="Indica si padece de alergias alimenticias, miedo a los secadores caninos o si toma algún tratamiento particular..."
                      value={schedObs}
                      onChange={(e) => setSchedObs(e.target.value)}
                      rows={3}
                      className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-3 text-xs outline-none focus:border-emerald-600"
                    ></textarea>
                  </div>

                  {/* Alert advice constraint */}
                  <div className="bg-emerald-50 text-[11px] font-semibold text-emerald-800 p-3 rounded-xl border border-emerald-100 flex items-start gap-2 max-w-lg">
                    <Info className="w-4.5 h-4.5 shrink-0 text-emerald-600" />
                    <span>Se aplicarán horarios de apertura y cierre vigentes según lo asignado administrativamente. Puedes cancelar sin penalización en cualquier momento anterior a 24 Hrs.</span>
                  </div>

                  {/* Action submission button */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-3 text-xs font-bold tracking-widest uppercase transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    Agendar Reserva de Servicio
                  </button>

                  {selectedPreServiceId && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onClearPreSelectedService) onClearPreSelectedService();
                        setActiveTab('upcoming');
                      }}
                      className="w-full text-center text-xs text-red-600 hover:underline pt-1 block"
                    >
                      Cancelar selección predeterminada
                    </button>
                  )}

                </form>
              )}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Next appointment teaser / Stats widgets (Matches image 3 sidebar perfectly) */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* PRÓXIMA VISITA (Matches layout and visual card check from image 3) */}
          <div className="bg-emerald-50 text-emerald-950 p-6 rounded-3xl shadow-md relative overflow-hidden">
            <div className="relative z-10 space-y-5">
              <h2 className="text-lg font-black tracking-tight leading-none text-emerald-900">
                Próxima Visita
              </h2>

              {mainUpcoming ? (
                (() => {
                  const petObj = getPet(mainUpcoming.petId);
                  return (
                    <div className="space-y-4">
                      
                      {/* Avatar preview and name check (matches image 3 layout) */}
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            alt={petObj?.nombre || 'Mascota'}
                            src={petObj?.fotoUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80'}
                            className="w-14 h-14 rounded-full border-4 border-white object-cover"
                          />
                          <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full text-emerald-600 border border-emerald-100 flex items-center justify-center">
                            <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-100" />
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-800 uppercase font-bold tracking-widest">Mascota</p>
                          <h4 className="text-base font-extrabold text-emerald-950">{petObj?.nombre || 'Luna'}</h4>
                        </div>
                      </div>

                      {/* Detail block list */}
                      <div className="space-y-2.5 bg-white/50 p-3.5 rounded-2xl backdrop-blur-sm border border-emerald-100/30 text-xs text-emerald-950 font-semibold">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4.5 h-4.5 text-emerald-700" />
                          <span>Fec: {mainUpcoming.fecha}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4.5 h-4.5 text-emerald-700" />
                          <span>Hora: {mainUpcoming.hora} Hrs (Agenda confirmada)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bookmark className="w-4.5 h-4.5 text-emerald-700" />
                          <span className="truncate">Srv: {getServiceName(mainUpcoming.servicioId)}</span>
                        </div>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <div className="text-center py-4 text-emerald-800 text-xs">
                  No tienes visitas confirmadas próximas.
                </div>
              )}

              <button
                onClick={() => setActiveTab('schedule')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs transition-all shadow-sm active:scale-95 cursor-pointer block text-center"
              >
                Agendar Otro Turno
              </button>
            </div>

            {/* Background design calendar logo */}
            <div className="absolute -top-10 -right-10 opacity-5 select-none pointer-events-none">
              <Calendar className="w-48 h-48" />
            </div>
          </div>

          {/* Quick Stats/Monthly summaries (Matches summary widget from image 3) */}
          <div className="bg-white rounded-3xl p-6 border border-emerald-50 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Resumen de Cuenta</h3>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/30">
                <span className="block text-xl font-extrabold text-emerald-800">
                  {upcomingList.length.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  Citas pendientes
                </span>
              </div>

              <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/30">
                <span className="block text-xl font-extrabold text-emerald-800">
                  {historyList.filter(b => b.estado === 'Cancelado').length.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  Canceladas
                </span>
              </div>
            </div>

            {/* Advice notice */}
            <div className="bg-emerald-50 p-3 rounded-xl flex items-start gap-2 text-[11px] text-emerald-850 font-medium">
              <Info className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
              <span>Puedes cambiar o reprogramar cualquier servicio gratis si requieres hasta 24 horas antes del horario reservado.</span>
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
}
