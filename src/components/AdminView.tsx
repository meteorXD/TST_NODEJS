import React, { useState } from 'react';
import { Calendar, Users, BadgeAlert, Plus, ShieldCheck, Heart, Trash2, Edit, Save, Clock, HelpCircle, Activity } from 'lucide-react';
import { User, Mascota, Reserva, Servicio, HorarioDeAtencion } from '../types';

interface AdminViewProps {
  currentUser: User | null;
  users: User[];
  pets: Mascota[];
  services: Servicio[];
  bookings: Reserva[];
  openingHours: HorarioDeAtencion[];
  onConfirmBooking: (bookingId: string) => void;
  onFinishBooking: (bookingId: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onAddService: (newService: Omit<Servicio, 'id'>) => void;
  onDeleteService: (serviceId: string) => void;
  onUpdateOpeningHours: (hoursList: HorarioDeAtencion[]) => void;
  onNavigate: (view: string) => void;
}

export default function AdminView({
  currentUser,
  users,
  pets,
  services,
  bookings,
  openingHours,
  onConfirmBooking,
  onFinishBooking,
  onCancelBooking,
  onAddService,
  onDeleteService,
  onUpdateOpeningHours,
  onNavigate
}: AdminViewProps) {
  
  // Tab states
  const [adminTab, setAdminTab] = useState<'appointments' | 'services' | 'schedules' | 'users'>('appointments');

  // New Service states
  const [newSName, setNewSName] = useState('');
  const [newSDesc, setNewSDesc] = useState('');
  const [newSCat, setNewSCat] = useState<'Salud' | 'Estética' | 'Recreación' | 'Estancia'>('Salud');
  const [newSPrice, setNewSPrice] = useState('');
  const [newSMedida, setNewSMedida] = useState('/ sesión');
  const [newSFoto, setNewSFoto] = useState('');

  // Srv lists filter state
  const [srvCategoryFilter, setSrvCategoryFilter] = useState<'Todos' | 'Salud' | 'Estética' | 'Recreación' | 'Estancia'>('Todos');

  // Form submission handler: Add service
  const handleAddNewService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSName.trim() || !newSDesc.trim() || !newSPrice) {
      alert('Por favor rellena el nombre, la descripción y el precio del servicio.');
      return;
    }

    const priceVal = parseFloat(newSPrice);
    if (isNaN(priceVal) || priceVal <= 0) {
      alert('Ingresa un precio numérico válido.');
      return;
    }

    // Default covers depending on category
    const defaultCovers = {
      Salud: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80',
      Estética: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=400&q=80',
      Recreación: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=400&q=80',
      Estancia: 'https://images.unsplash.com/photo-1535268647977-a403b69fc756?auto=format&fit=crop&w=400&q=80'
    };

    onAddService({
      nombre: newSName.trim(),
      categoria: newSCat,
      descripcion: newSDesc.trim(),
      precio: priceVal,
      rating: 5.0,
      resenas: 1,
      medida: newSMedida,
      fotoUrl: newSFoto.trim() || defaultCovers[newSCat]
    });

    // Reset forms
    setNewSName('');
    setNewSDesc('');
    setNewSPrice('');
    setNewSMedida('/ sesión');
    setNewSFoto('');
    alert('¡Servicio añadido exitosamente al catálogo general!');
  };

  // Work schedule updates handler
  const handleToggleWorkDay = (dayIndex: number) => {
    const nextHours = [...openingHours];
    nextHours[dayIndex].cerrado = !nextHours[dayIndex].cerrado;
    onUpdateOpeningHours(nextHours);
  };

  const handleOpeningHoursChange = (dayIndex: number, field: 'apertura' | 'cierre', valString: string) => {
    const nextHours = [...openingHours];
    nextHours[dayIndex][field] = valString;
    onUpdateOpeningHours(nextHours);
  };

  const getServiceName = (srvId: string) => {
    const srv = services.find(s => s.id === srvId);
    return srv ? srv.nombre : 'Servicio Especial';
  };

  const getPetNameAndRaza = (pId: string) => {
    const p = pets.find(item => item.id === pId);
    return p ? `${p.nombre} (${p.raza})` : 'Mascota';
  };

  const getOwnerName = (bUserId: string) => {
    const u = users.find(item => item.id === bUserId);
    return u ? u.nombre : 'Socio Cliente';
  };

  // Calculation summaries
  const totalUsersCount = users.length;
  const totalPetsCount = pets.length;
  const totalBookingsCount = bookings.length;
  const pendingBookingsCount = bookings.filter(b => b.estado === 'Pendiente').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans space-y-8 animate-in fade-in duration-300">
      
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-gradient-to-br from-[#E0F2FE]/30 to-slate-50 border border-blue-105/20 rounded-[32px] p-6 text-center sm:text-left">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#0369A1] uppercase tracking-widest flex items-center justify-center sm:justify-start gap-1">
            <ShieldCheck className="w-4 h-4 text-sky-600" /> Modo Administrativo - Control Maestro
          </span>
          <h1 className="text-3xl font-black text-slate-950 tracking-tight">Panel del Negocio</h1>
          <p className="text-sm text-slate-500">Supervisa las agendas de consulta, catalogo de precios de servicios y horarios de apertura laboral.</p>
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="text-xs font-bold text-[#1E3A8A] hover:bg-white px-4 py-2 border border-blue-100 rounded-xl cursor-pointer transition-colors"
        >
          Regresar a Inicio Público
        </button>
      </div>

      {/* METRIC SUMMARIES (Satisfies unrequested design metrics but cleanly with real system stats) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-[#E0F2FE]/40 text-[#0369A1] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
            <Users className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Socios Clientes</span>
            <p className="text-xl sm:text-2xl font-black text-slate-950 leading-none mt-1">{totalUsersCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-[#E0F2FE]/40 text-[#0369A1] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
            <Heart className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mascotas Clinic</span>
            <p className="text-xl sm:text-2xl font-black text-slate-950 leading-none mt-1">{totalPetsCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-[#E0F2FE]/40 text-[#0369A1] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
            <Calendar className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Reservas Totales</span>
            <p className="text-xl sm:text-2xl font-black text-slate-950 leading-none mt-1">{totalBookingsCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-amber-50 text-amber-950 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
            <BadgeAlert className="w-5.5 h-5.5 text-amber-600" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Por Aprobar</span>
            <p className="text-xl sm:text-2xl font-black text-amber-700 leading-none mt-1">{pendingBookingsCount}</p>
          </div>
        </div>

      </section>

         {/* ADMIN NAVIGATION TABS BAR */}
      <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-full overflow-x-auto w-full max-w-2xl">
        <button
          onClick={() => setAdminTab('appointments')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap px-4 cursor-pointer ${
            adminTab === 'appointments' ? 'bg-white text-[#1E3A8A] border border-blue-100 shadow-sm' : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          📅 Control de Citas ({bookings.length})
        </button>
        <button
          onClick={() => setAdminTab('services')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap px-4 cursor-pointer ${
            adminTab === 'services' ? 'bg-white text-[#1E3A8A] border border-blue-100 shadow-sm' : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          🛎️ Catálogo de Servicios ({services.length})
        </button>
        <button
          onClick={() => setAdminTab('schedules')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap px-4 cursor-pointer ${
            adminTab === 'schedules' ? 'bg-white text-[#1E3A8A] border border-blue-100 shadow-sm' : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          🕒 Horarios Laborales
        </button>
        <button
          onClick={() => setAdminTab('users')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap px-4 cursor-pointer ${
            adminTab === 'users' ? 'bg-white text-[#1E3A8A] border border-blue-100 shadow-sm' : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          👥 Socios ({users.length})
        </button>
      </div>

      {/* TAB CONTENT A: APPOINTMENTS CONTROL OVERVIEW */}
      {adminTab === 'appointments' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-sm space-y-4">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-lg font-bold text-slate-950 tracking-tight">Todas las Reservas Clínicas del Negocio</h2>
            <p className="text-xs text-slate-400 font-normal">Aprueba citas sugeridas por los clientes o márcalas como finalizadas una vez completadas.</p>
          </div>

          {bookings.length === 0 ? (
            <div className="py-12 text-center text-gray-400 text-xs">
              No existen registros de citas programadas en la plataforma todavía.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 uppercase tracking-widest text-[10px] font-bold">
                    <th className="py-3 px-2">Cliente / Socio</th>
                    <th className="py-3 px-2">Mascota</th>
                    <th className="py-3 px-2">Servicio Solicitado</th>
                    <th className="py-3 px-2">Fecha y Hora</th>
                    <th className="py-3 px-2">Estado</th>
                    <th className="py-3 px-2 text-right">Acciones de Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-semibold text-gray-800">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3.5 px-2 font-black text-gray-900">
                        {getOwnerName(booking.userId)}
                        <span className="block text-[10px] text-gray-400 font-normal">{booking.userId}</span>
                      </td>
                      <td className="py-3.5 px-2 text-emerald-800">
                        {getPetNameAndRaza(booking.petId)}
                      </td>
                      <td className="py-3.5 px-2">
                        {getServiceName(booking.servicioId)}
                      </td>
                      <td className="py-3.5 px-2">
                        <span>📅 {booking.fecha}</span>
                        <span className="block text-xs font-normal text-gray-400 mt-0.5">🕒 {booking.hora} Hrs</span>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-widest ${
                          booking.estado === 'Confirmado' ? 'bg-emerald-100 text-emerald-800' :
                          booking.estado === 'Pendiente' ? 'bg-yellow-150 text-yellow-800 font-extrabold' :
                          booking.estado === 'Finalizado' ? 'bg-blue-100 text-blue-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {booking.estado}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-right space-x-1.5">
                        {booking.estado === 'Pendiente' && (
                          <button
                            onClick={() => {
                              onConfirmBooking(booking.id);
                              alert('¡La cita se ha marcado como Confirmada! El cliente verá el estado de inmediato.');
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold active:scale-95 transition-all"
                          >
                            Aprobar
                          </button>
                        )}
                        {booking.estado === 'Confirmado' && (
                          <button
                            onClick={() => {
                              onFinishBooking(booking.id);
                              alert('¡Servicio registrado exitosamente como Finalizado!');
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold active:scale-95 transition-all"
                          >
                            Finalizar turno
                          </button>
                        )}
                        {booking.estado !== 'Cancelado' && booking.estado !== 'Finalizado' && (
                          <button
                            onClick={() => {
                              if (confirm('¿Realmente deseas rechazar/cancelar esta reserva?')) {
                                onCancelBooking(booking.id);
                              }
                            }}
                            className="bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1 rounded-lg text-[10px] font-bold active:scale-95 transition-colors"
                          >
                            Rechazar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT B: SERVICES CATALOG MANAGER */}
      {adminTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Add Service form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-[28px] border border-emerald-50 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 tracking-tight flex items-center gap-1.5">
              <Plus className="w-4.5 h-4.5 text-emerald-600" /> Añadir Nuevo Servicio al Catálogo
            </h3>

            <form onSubmit={handleAddNewService} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase block">Nombre de Cuidado</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Limpieza Dental Básica"
                  value={newSName}
                  onChange={(e) => setNewSName(e.target.value)}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase block">Categoría</label>
                  <select
                    value={newSCat}
                    onChange={(e) => setNewSCat(e.target.value as any)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5"
                  >
                    <option value="Salud">Salud / Vet</option>
                    <option value="Estética">Estética / Spa</option>
                    <option value="Recreación">Recreación / Parque</option>
                    <option value="Estancia">Estancia Nocturna</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase block">Precio ($USD)</label>
                  <input
                    type="number"
                    required
                    placeholder="Ej. 35.50"
                    value={newSPrice}
                    onChange={(e) => setNewSPrice(e.target.value)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase block">Medida de cobro</label>
                <select
                  value={newSMedida}
                  onChange={(e) => setNewSMedida(e.target.value)}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5"
                >
                  <option value="/ sesión">/ sesión única</option>
                  <option value="/ vacuna">/ dosis vacuna</option>
                  <option value="/ hora">/ hora paseante</option>
                  <option value="/ día hospedaje">/ noche hospedaje</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase block">Enlace URL Foto de Portada</label>
                <input
                  type="url"
                  placeholder="Opcional. URL de Unsplash..."
                  value={newSFoto}
                  onChange={(e) => setNewSFoto(e.target.value)}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase block">Descripción del servicio o requisitos</label>
                <textarea
                  required
                  placeholder="Escribe cuáles son las inclusiones del servicio preventivo..."
                  value={newSDesc}
                  onChange={(e) => setNewSDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 outline-none focus:border-emerald-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-2.5 font-bold transition-all shadow-sm active:scale-95"
              >
                Agregar al Catálogo
              </button>
            </form>
          </div>

          {/* Current services list */}
          <div className="lg:col-span-7 bg-white p-6 rounded-[28px] border border-emerald-50 shadow-sm space-y-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-extrabold text-gray-950">Catálogo Actual de Cobros</h3>
              <select
                value={srvCategoryFilter}
                onChange={(e) => setSrvCategoryFilter(e.target.value as any)}
                className="bg-gray-50 border border-emerald-100 text-xs rounded-xl p-1.5 font-bold text-emerald-800"
              >
                <option value="Todos">Filtro: Todos</option>
                <option value="Salud">Salud</option>
                <option value="Estética">Estética</option>
                <option value="Recreación">Recreación</option>
                <option value="Estancia">Estancia</option>
              </select>
            </div>

            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {services
                .filter(s => srvCategoryFilter === 'Todos' || s.categoria === srvCategoryFilter)
                .map((srv) => (
                  <div
                    key={srv.id}
                    className="p-3 bg-gray-50/75 rounded-2xl border border-gray-100 flex items-center justify-between gap-4 hover:border-emerald-200 transition-colors"
                  >
                    <div className="flex gap-3 items-center min-w-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-white shrink-0 border">
                        <img alt={srv.nombre} src={srv.fotoUrl} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] font-bold text-emerald-800 uppercase bg-emerald-100/50 px-2 py-0.2 rounded-full">{srv.categoria}</span>
                        <h4 className="text-xs font-black text-gray-900 truncate mt-0.5">{srv.nombre}</h4>
                        <p className="text-[11px] text-emerald-700 font-extrabold">${srv.precio.toFixed(2)} {srv.medida}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm(`¿Estás seguro que deseas retirar permanentemente el servicio de ${srv.nombre} de la plataforma?`)) {
                          onDeleteService(srv.id);
                        }
                      }}
                      title="Eliminar del catálogo"
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg active:scale-95 transition-all text-xs"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT C: GESTIONES DE HORARIOS DE ATENCIÓN (Explicitly required in list) */}
      {adminTab === 'schedules' && (
        <div className="bg-white rounded-[28px] p-6 border border-emerald-50 shadow-sm max-w-3xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-1.5">
              <Clock className="w-5 h-5 text-emerald-600" /> Agenda Laboral e Intervalos de Atención
            </h2>
            <p className="text-xs text-gray-400">Tilda cuáles días se encuentra abierta la clínica y define los horarios de corte de citas.</p>
          </div>

          <div className="space-y-4">
            {openingHours.map((sched, idx) => (
              <div
                key={sched.dia}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !sched.cerrado ? 'bg-emerald-50/20 border-emerald-100' : 'bg-gray-50/50 border-gray-100 opacity-60'
                }`}
              >
                {/* Active check indicator */}
                <div className="flex items-center gap-3 select-none">
                  <input
                    type="checkbox"
                    checked={!sched.cerrado}
                    onChange={() => handleToggleWorkDay(idx)}
                    className="rounded border-emerald-200 text-emerald-600 focus:ring-emerald-500 w-4.5 h-4.5 cursor-pointer"
                  />
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-sm">{sched.dia}</h3>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      {!sched.cerrado ? 'Abierto' : 'Cerrado - Feriado'}
                    </p>
                  </div>
                </div>

                {/* Opening and closing hours sliders */}
                {!sched.cerrado && (
                  <div className="flex items-center gap-3 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Hora Apertura</span>
                      <input
                        type="text"
                        value={sched.apertura}
                        onChange={(e) => handleOpeningHoursChange(idx, 'apertura', e.target.value)}
                        className="bg-white border text-center font-bold font-mono rounded-xl p-1.5 w-20 outline-none"
                      />
                    </div>
                    <span className="text-gray-400 font-bold mt-3">A</span>
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Hora Cierre</span>
                      <input
                        type="text"
                        value={sched.cierre}
                        onChange={(e) => handleOpeningHoursChange(idx, 'cierre', e.target.value)}
                        className="bg-white border text-center font-bold font-mono rounded-xl p-1.5 w-20 outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-emerald-50 p-3 rounded-xl flex items-start gap-2 text-xs text-emerald-800 font-semibold">
            <HelpCircle className="w-5 h-5 shrink-0 text-emerald-600" />
            <span>Los cambios de horarios de atención modifican de inmediato las restricciones de búsqueda del asistente preventivo automático.</span>
          </div>
        </div>
      )}

      {/* TAB CONTENT D: USER ACCOUNTS LIST */}
      {adminTab === 'users' && (
        <div className="bg-white rounded-[28px] p-6 border border-emerald-50 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Socios Clientes en Rol de Prueba</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map((u) => (
              <div
                key={u.id}
                className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 flex items-center gap-4 hover:border-emerald-200 transition-colors"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border">
                  <img alt={u.nombre} src={u.profilePic} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 leading-none">{u.nombre}</h4>
                  <p className="text-xs text-gray-500 mt-1">{u.email}</p>
                  <span className={`inline-block text-[9px] px-2 py-0.2 rounded-full uppercase tracking-wider font-semibold mt-1.5 ${
                    u.isAdmin ? 'bg-pink-100 text-pink-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {u.isAdmin ? 'Administrador' : 'Socio Cliente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
