import React, { useState } from 'react';
import { PlusCircle, Trash2, Edit, CheckCircle, Award, ListFilter, AlertCircle, Heart, ChevronRight, Sparkles, Brain, ArrowLeft, Plus } from 'lucide-react';
import { Mascota, Rasgo } from '../types';

interface MascotasViewProps {
  pets: Mascota[];
  onAddPet: (pet: Omit<Mascota, 'id' | 'ownerId'>) => void;
  onEditPet: (id: string, updated: Partial<Mascota>) => void;
  onDeletePet: (id: string) => void;
  onAddTraitToPet: (petId: string, trait: Omit<Rasgo, 'id'>) => void;
  onDeleteTraitFromPet: (petId: string, traitId: string) => void;
  onUpdateTraitInPet: (petId: string, traitId: string, updated: Partial<Rasgo>) => void;
  currentUserId: string;
}

export default function MascotasView({
  pets,
  onAddPet,
  onEditPet,
  onDeletePet,
  onAddTraitToPet,
  onDeleteTraitFromPet,
  onUpdateTraitInPet,
  currentUserId
}: MascotasViewProps) {
  // Filter core user pets
  const userPets = pets.filter(p => p.ownerId === currentUserId);

  // States
  const [activePetForTraits, setActivePetForTraits] = useState<Mascota | null>(null);
  const [traitCategoryFilter, setTraitCategoryFilter] = useState<'Todos' | 'CONDUCTA' | 'SALUD'>('Todos');

  // Form states - Add pet
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [newPetName, setNewPetName] = useState('');
  const [newPetEspecie, setNewPetEspecie] = useState<'Perro' | 'Gato' | 'Otro'>('Perro');
  const [newPetRaza, setNewPetRaza] = useState('');
  const [newPetEdad, setNewPetEdad] = useState('');
  const [newPetFoto, setNewPetFoto] = useState('');
  const [newPetTags, setNewPetTags] = useState('Vacunado, Sano');

  // Form states - Add Trait
  const [showAddTraitForm, setShowAddTraitForm] = useState(false);
  const [newTraitNombre, setNewTraitNombre] = useState('');
  const [newTraitCat, setNewTraitCat] = useState<'CONDUCTA' | 'SALUD' | 'FISIOLOGICO'>('CONDUCTA');
  const [newTraitDesc, setNewTraitDesc] = useState('');

  // Editing existing trait state
  const [editingTraitId, setEditingTraitId] = useState<string | null>(null);
  const [editingTraitNombre, setEditingTraitNombre] = useState('');
  const [editingTraitCat, setEditingTraitCat] = useState<'CONDUCTA' | 'SALUD' | 'FISIOLOGICO'>('CONDUCTA');
  const [editingTraitDesc, setEditingTraitDesc] = useState('');

  // Handle addition
  const handleCreatePet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetName.trim() || !newPetRaza.trim()) {
      alert('Por favor completa los campos principales de nombre y raza.');
      return;
    }

    // fallback photos
    const defaultPhotos = {
      Perro: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80',
      Gato: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
      Otro: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=400&q=80'
    };

    onAddPet({
      nombre: newPetName.trim(),
      especie: newPetEspecie,
      raza: newPetRaza.trim(),
      edad: newPetEdad || '1 año',
      fotoUrl: newPetFoto.trim() || defaultPhotos[newPetEspecie],
      status: 'Al día',
      etiquetas: newPetTags.split(',').map(t => t.trim()).filter(t => t),
      rasgos: []
    });

    // Reset forms
    setNewPetName('');
    setNewPetRaza('');
    setNewPetEdad('');
    setNewPetFoto('');
    setNewPetTags('Vacunado, Sano');
    setShowAddPetModal(false);
  };

  const handleCreateTrait = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePetForTraits) return;
    if (!newTraitNombre.trim() || !newTraitDesc.trim()) {
      alert('Ingresa el nombre y la descripción del rasgo.');
      return;
    }

    onAddTraitToPet(activePetForTraits.id, {
      nombre: newTraitNombre.trim(),
      categoria: newTraitCat,
      descripcion: newTraitDesc.trim(),
      actualizado: 'Hoy'
    });

    // Refresh active pet reference from memory
    const updatedPet = pets.find(p => p.id === activePetForTraits.id);
    if (updatedPet) setActivePetForTraits(updatedPet);

    // Reset Form
    setNewTraitNombre('');
    setNewTraitDesc('');
    setShowAddTraitForm(false);
  };

  const handleStartEditTrait = (tr: Rasgo) => {
    setEditingTraitId(tr.id);
    setEditingTraitNombre(tr.nombre);
    setEditingTraitCat(tr.categoria as any);
    setEditingTraitDesc(tr.descripcion);
  };

  const handleSaveEditTrait = (traitId: string) => {
    if (!activePetForTraits) return;
    onUpdateTraitInPet(activePetForTraits.id, traitId, {
      nombre: editingTraitNombre.trim(),
      categoria: editingTraitCat,
      descripcion: editingTraitDesc.trim(),
      actualizado: 'Hoy'
    });

    setEditingTraitId(null);
    const updatedPet = pets.find(p => p.id === activePetForTraits.id);
    if (updatedPet) setActivePetForTraits(updatedPet);
  };

  const handleDeleteTrait = (traitId: string) => {
    if (!activePetForTraits) return;
    if (confirm('¿Estás seguro que deseas eliminar este rasgo de conducta o salud?')) {
      onDeleteTraitFromPet(activePetForTraits.id, traitId);
      const updatedPet = pets.find(p => p.id === activePetForTraits.id);
      if (updatedPet) setActivePetForTraits(updatedPet);
    }
  };

  // Trait view helper counters
  const totalTraitsCount = activePetForTraits?.rasgos.length || 0;
  const conductaTraitsCount = activePetForTraits?.rasgos.filter(r => r.categoria === 'CONDUCTA').length || 0;
  const saludTraitsCount = activePetForTraits?.rasgos.filter(r => r.categoria === 'SALUD' || r.categoria === 'FISIOLOGICO').length || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans space-y-8">

      {/* 2-WAY VIEW SYSTEM COUPLING */}
      {!activePetForTraits ? (
        // VIEW 1: MASTER LIST OF PET COMPANY
        <div className="space-y-8">
          
          {/* Header section with Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-black tracking-tight text-gray-900 leading-tight">Mi Familia</h1>
              <p className="text-sm text-gray-500 max-w-xl">
                Gestiona el bienestar, dietas, vacunas y temperamento individual de tus compañeros en un solo lugar seguro.
              </p>
            </div>
            <button
              onClick={() => setShowAddPetModal(true)}
              className="flex items-center justify-center gap-2 bg-[#B8E1FF] hover:bg-[#a5d5f7] text-[#1E3A8A] px-5 py-3 rounded-2xl font-bold tracking-tight active:scale-95 transition-all text-sm cursor-pointer"
            >
              <PlusCircle className="w-4.5 h-4.5" />
              Añadir Nueva Mascota
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Pets Core Columns */}
            <div className="lg:col-span-8 space-y-6">
              {userPets.length === 0 ? (
                <div className="border-2 border-dashed border-[#B8E1FF] rounded-[32px] p-12 text-center space-y-4 bg-slate-50">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mx-auto text-[#0369A1]">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800">Tu listado familiar está vacío</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto font-normal">
                      Registra a tus perros o gatos para asignarle rasgos personalizados para el cuidado estricto y veterinario.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddPetModal(true)}
                    className="px-6 py-2.5 bg-[#B8E1FF] text-[#1E3A8A] rounded-xl text-xs font-bold hover:bg-[#a5d5f7] active:scale-95 transition-all cursor-pointer"
                  >
                    Registrar Mascota
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {userPets.map((pet) => (
                    <div
                      key={pet.id}
                      className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:border-[#B8E1FF] transform hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Pet Cover */}
                      <div className="relative h-48 overflow-hidden bg-gray-50">
                        <img
                          alt={pet.nombre}
                          src={pet.fotoUrl}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-[#1E3A8A] border border-blue-105 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-[#0369A1] fill-blue-100" />
                          {pet.status}
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0369A1] transition-colors">
                              {pet.nombre}
                            </h3>
                            <p className="text-xs text-slate-500 font-semibold font-mono">
                              {pet.raza} • {pet.edad}
                            </p>
                          </div>
                          
                          {/* Trash button */}
                          <button
                            onClick={() => {
                              if (confirm(`¿Estás seguro que deseas eliminar a ${pet.nombre}?`)) {
                                onDeletePet(pet.id);
                              }
                            }}
                            title="Eliminar Mascota"
                            className="p-1.5 rounded-lg text-slate-350 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Labels lists */}
                        <div className="flex flex-wrap gap-1.5">
                          {pet.etiquetas.map((tag, idx) => (
                            <span
                              key={idx}
                              className="bg-[#E0F2FE] text-[10px] font-extrabold text-[#0369A1] border border-blue-100/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Interactive Buttons footer */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                          <button
                            onClick={() => {
                              const ageStr = prompt(`Modificar edad de ${pet.nombre}:`, pet.edad);
                              if (ageStr) {
                                onEditPet(pet.id, { edad: ageStr });
                              }
                            }}
                            className="py-2.5 bg-slate-50 text-slate-700 border border-slate-100 hover:bg-slate-100/60 rounded-xl text-xs font-bold tracking-tight active:scale-95 transition-all text-center cursor-pointer"
                          >
                            Editar Edad
                          </button>
                          <button
                            onClick={() => {
                              setActivePetForTraits(pet);
                              setTraitCategoryFilter('Todos');
                            }}
                            className="py-2.5 bg-[#B8E1FF] text-[#1E3A8A] hover:bg-[#a5d5f7] rounded-xl text-xs font-bold tracking-tight active:scale-95 transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Gestionar Rasgos</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Add companion mockup box */}
                  <div
                    onClick={() => setShowAddPetModal(true)}
                    className="group border-2 border-dashed border-slate-200 hover:border-[#1E3A8A] rounded-[32px] p-8 h-full min-h-[300px] flex flex-col items-center justify-center text-center space-y-3 cursor-pointer hover:bg-slate-50/10 transition-all duration-300"
                  >
                    <div className="w-14 h-14 bg-slate-100 text-slate-400 group-hover:text-[#1E3A8A] group-hover:bg-[#E0F2FE]/50 rounded-full flex items-center justify-center shadow-sm font-semibold transition-all">
                      <Plus className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-sm group-hover:text-[#1E3A8A]">
                        Añadir otro compañero
                      </h4>
                      <p className="text-xs text-slate-400 font-normal">Perros, gatos, conejos u otra especie</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Overview Sidebar Widget */}
            <aside className="lg:col-span-4 space-y-6">
              
              {/* Stats widget */}
              <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-4 tracking-tight">De un vistazo</h3>
                
                <div className="grid grid-cols-2 gap-4 text-center mb-6">
                  <div className="bg-[#E0F2FE]/40 p-4 rounded-2xl border border-blue-100/30">
                    <span className="text-3xl font-extrabold text-[#1E3A8A] leading-none">
                      {userPets.length}
                    </span>
                    <p className="text-[10px] font-bold text-[#0369A1] uppercase tracking-widest mt-1">
                      Mascotas
                    </p>
                  </div>
                  <div className="bg-[#E0F2FE]/40 p-4 rounded-2xl border border-blue-100/30">
                    <span className="text-3xl font-extrabold text-[#1E3A8A] leading-none">
                      100%
                    </span>
                    <p className="text-[10px] font-bold text-[#0369A1] uppercase tracking-widest mt-1">
                      Salud Global
                    </p>
                  </div>
                </div>

                {/* Distribution metric */}
                <div className="space-y-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex justify-between font-bold text-slate-700">
                    <span>Distribución:</span>
                  </div>
                  {userPets.length === 0 ? (
                    <p className="text-slate-400 text-[11px] italic">No hay suficientes datos</p>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-slate-500">
                        <span>Perros: {userPets.filter(p => p.especie === 'Perro').length}</span>
                        <span>Gatos: {userPets.filter(p => p.especie === 'Gato').length}</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                        <div 
                          style={{ width: `${(userPets.filter(p => p.especie === 'Perro').length / userPets.length) * 100}%` }}
                          className="h-full bg-[#0369A1]"
                        ></div>
                        <div 
                          style={{ width: `${(userPets.filter(p => p.especie === 'Gato').length / userPets.length) * 100}%` }}
                          className="h-full bg-pink-400"
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Special coverage promotional flyer */}
              <div className="relative bg-[#1E3A8A] text-white rounded-[32px] p-6 shadow-sm overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#0369A1] text-[10px] font-bold text-white uppercase tracking-wider">
                    Socio Plus
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black leading-tight">Patitas Felices Plus</h3>
                    <p className="text-xs text-blue-100 leading-relaxed">
                      Seguro preventivo con consultas ilimitadas de peluquería, emergencias, vacunas anuales gratis y atención médica premium.
                    </p>
                  </div>
                  <button 
                    onClick={() => alert("¡Próximamente estaremos lazando nuestro seguro premium de salud en tu ciudad!")}
                    className="px-4 py-2 bg-[#B8E1FF] text-[#1E3A8A] font-bold rounded-xl text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    Saber más
                  </button>
                </div>
                {/* Background decorative footprint shape */}
                <div className="absolute -right-6 -bottom-6 text-sky-500/10 select-none pointer-events-none transform scale-150">
                  <Brain className="w-32 h-32" />
                </div>
              </div>

            </aside>

          </div>

        </div>
      ) : (
        // VIEW 2: TRAITS SUB-MANAGEMENT VIEW FOR SPECIFIC PET (Matches image 2 layout perfectly)
        <div className="space-y-6">
          
          {/* Back trigger title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActivePetForTraits(null);
                setShowAddTraitForm(false);
                setEditingTraitId(null);
              }}
              className="p-2 hover:bg-emerald-50 text-emerald-700 rounded-xl transition-all active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="space-y-0.5">
              <h1 className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight flex items-center gap-2">
                Gestión de Rasgos
              </h1>
              <p className="text-xs text-gray-500">
                Añade reportes clínicos, conductuales o médicos para <span className="font-extrabold text-gray-700">{activePetForTraits.nombre}</span>.
              </p>
            </div>
          </div>

          {/* Core trait counters (Matches stats layout from image 2) */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="bg-white p-5 rounded-2xl border border-emerald-50 shadow-sm">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Total Rasgos</span>
              <p className="text-2xl font-black text-gray-900 mt-1">{totalTraitsCount}</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-emerald-50 shadow-sm">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider text-emerald-700">Conducta</span>
              <p className="text-2xl font-black text-emerald-700 mt-1">{conductaTraitsCount}</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-emerald-50 shadow-sm">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider text-pink-700">Salud</span>
              <p className="text-2xl font-black text-pink-700 mt-1">{saludTraitsCount}</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-emerald-50 shadow-sm">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider text-indigo-700">Actualizado</span>
              <p className="text-2xl font-black text-indigo-700 mt-1">Hoy</p>
            </div>

          </section>

          {/* Filtering Tabs bar (Matches tab layouts from image 2) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                onClick={() => setTraitCategoryFilter('Todos')}
                className={`px-5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                  traitCategoryFilter === 'Todos'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                Todos
              </button>

              <button
                onClick={() => setTraitCategoryFilter('CONDUCTA')}
                className={`px-5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                  traitCategoryFilter === 'CONDUCTA'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                Conducta
              </button>

              <button
                onClick={() => setTraitCategoryFilter('SALUD')}
                className={`px-5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                  traitCategoryFilter === 'SALUD'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                Salud/Clínico
              </button>
            </div>

            <button
              onClick={() => setShowAddTraitForm(!showAddTraitForm)}
              className="text-xs font-bold px-4 py-2 border border-emerald-600 hover:bg-emerald-50 text-emerald-800 rounded-xl transition-colors shrink-0"
            >
              {showAddTraitForm ? 'Ocultar Formulario de Rasgos' : 'Añadir Nuevo Diagnóstico'}
            </button>
          </div>

          {/* Add trait inline slider */}
          {showAddTraitForm && (
            <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100/70 max-w-xl animate-in fade-in duration-300">
              <h3 className="text-sm font-bold text-gray-900 mb-3 block">Nuevo Reporte de Rasgo</h3>
              <form onSubmit={handleCreateTrait} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">Nombre</label>
                    <input
                      type="text"
                      placeholder="Ej. Alérgico al Pollo o Hiperactivo"
                      value={newTraitNombre}
                      onChange={(e) => setNewTraitNombre(e.target.value)}
                      className="w-full bg-white border border-emerald-100 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">Categoría</label>
                    <select
                      value={newTraitCat}
                      onChange={(e) => setNewTraitCat(e.target.value as any)}
                      className="w-full bg-white border border-emerald-100 rounded-xl px-2.5 py-1.5 text-xs outline-none focus:border-emerald-600"
                    >
                      <option value="CONDUCTA">Conducta</option>
                      <option value="SALUD">Salud / Clínico</option>
                      <option value="FISIOLOGICO">Fisiológicos / Físico</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block font-sans">Descripción Completa</label>
                  <textarea
                    placeholder="Describe los detalles de este rasgo clínico, alergias de alimentación, o hábitos en el parque..."
                    value={newTraitDesc}
                    onChange={(e) => setNewTraitDesc(e.target.value)}
                    rows={2}
                    className="w-full bg-white border border-emerald-100 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
                  ></textarea>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddTraitForm(false)}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                  >
                    Guardar Rasgo
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* LIST OF PERSONALIZED TRAITS FOR THE PET (Matches visual items from image 2) */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-800 tracking-tight">Rasgos de {activePetForTraits.nombre}</h2>
            
            {activePetForTraits.rasgos.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center text-gray-400 text-xs">
                Esta mascota todavía no cuenta con rasgos personalizados o notas asignadas.
              </div>
            ) : (
              <div className="space-y-4">
                {activePetForTraits.rasgos
                  .filter(r => {
                    if (traitCategoryFilter === 'Todos') return true;
                    if (traitCategoryFilter === 'CONDUCTA') return r.categoria === 'CONDUCTA';
                    if (traitCategoryFilter === 'SALUD') return r.categoria === 'SALUD' || r.categoria === 'FISIOLOGICO';
                    return true;
                  })
                  .map((trait) => (
                    <div
                      key={trait.id}
                      className="bg-white rounded-[24px] p-5 border border-emerald-50/50 shadow-sm hover:shadow transition-all space-y-4"
                    >
                      {editingTraitId === trait.id ? (
                        /* Inline Edit Form */
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={editingTraitNombre}
                              onChange={(e) => setEditingTraitNombre(e.target.value)}
                              className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 text-xs"
                            />
                            <select
                              value={editingTraitCat}
                              onChange={(e) => setEditingTraitCat(e.target.value as any)}
                              className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 text-xs"
                            >
                              <option value="CONDUCTA">Conducta/Hábito</option>
                              <option value="SALUD">Salud/Diagnóstico</option>
                              <option value="FISIOLOGICO">Fisiológicos</option>
                            </select>
                          </div>
                          <textarea
                            value={editingTraitDesc}
                            onChange={(e) => setEditingTraitDesc(e.target.value)}
                            rows={2}
                            className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2 text-xs"
                          ></textarea>
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => setEditingTraitId(null)}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => handleSaveEditTrait(trait.id)}
                              className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded"
                            >
                              Guardar
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Standard display representing image 2 traits */
                        <div className="flex gap-4 items-start justify-between">
                          <div className="flex gap-4 items-start">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                              trait.categoria === 'CONDUCTA' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-600'
                            }`}>
                              {trait.categoria === 'CONDUCTA' ? (
                                <Brain className="w-5 h-5" />
                              ) : (
                                <AlertCircle className="w-5 h-5" />
                              )}
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-extrabold text-gray-900 text-sm">{trait.nombre}</h3>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                  trait.categoria === 'CONDUCTA' ? 'bg-emerald-100 text-emerald-800' : 'bg-pink-100 text-pink-800'
                                }`}>
                                  {trait.categoria === 'CONDUCTA' ? 'Conducta' : 'Salud'}
                                </span>
                              </div>
                              <p className="text-xs text-gray-550 leading-relaxed max-w-xl">
                                {trait.descripcion}
                              </p>
                              <span className="text-[10px] text-gray-400 block pt-1 font-semibold">
                                Actualizado: {trait.actualizado || 'Hace poco'}
                              </span>
                            </div>
                          </div>

                          {/* Action Triggers linked to mockup screen */}
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleStartEditTrait(trait)}
                              className="p-1 px-3 text-emerald-700 hover:bg-emerald-50 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-emerald-100"
                            >
                              <Edit className="w-3.5 h-3.5" /> Modificar
                            </button>
                            <button
                              onClick={() => handleDeleteTrait(trait.id)}
                              className="p-1 px-3 text-red-600 hover:bg-red-50 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-red-150"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Eliminar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Trait floating action box alternative */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => {
                setActivePetForTraits(null);
                setShowAddTraitForm(false);
                setEditingTraitId(null);
              }}
              className="px-6 py-2 bg-gray-50 text-gray-700 hover:bg-gray-150 rounded-full font-bold text-xs"
            >
              Volver al Listado de Familia
            </button>
          </div>

        </div>
      )}

      {/* MODAL WINDOW: Create Pet Modal */}
      {showAddPetModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="space-y-1 text-center">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Registra tu Compañero
              </h3>
              <p className="text-xs text-gray-400">
                Almacenaremos su información para agilizar futuras citas de cuidado.
              </p>
            </div>

            <form onSubmit={handleCreatePet} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Luna o Oliver"
                    value={newPetName}
                    onChange={(e) => setNewPetName(e.target.value)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                    Especie
                  </label>
                  <select
                    value={newPetEspecie}
                    onChange={(e) => setNewPetEspecie(e.target.value as any)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none"
                  >
                    <option value="Perro">Perro / Canino</option>
                    <option value="Gato">Gato / Felino</option>
                    <option value="Otro">Otro compañero</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                    Raza / Origen
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Golden Retriever"
                    value={newPetRaza}
                    onChange={(e) => setNewPetRaza(e.target.value)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                    Edad Actual
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. 2 años o 6 meses"
                    value={newPetEdad}
                    onChange={(e) => setNewPetEdad(e.target.value)}
                    className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                  Enlace URL de Foto (Encuentra o deja vacío para foto bonita)
                </label>
                <input
                  type="url"
                  placeholder="https://ejemplo.com/luna.jpg"
                  value={newPetFoto}
                  onChange={(e) => setNewPetFoto(e.target.value)}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-700 uppercase tracking-widest block">
                  Etiquetas iniciales (Separadas por comas)
                </label>
                <input
                  type="text"
                  placeholder="Vacunado, Sano, Microchip, Indoor"
                  value={newPetTags}
                  onChange={(e) => setNewPetTags(e.target.value)}
                  className="w-full bg-gray-50 border border-emerald-100 rounded-xl p-2.5 text-xs outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex gap-2 pt-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddPetModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-semibold"
                >
                  Regresar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                >
                  Registrar Compañero
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
