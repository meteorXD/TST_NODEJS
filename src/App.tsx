import { useState, useEffect } from 'react';
import { User, Mascota, Reserva, Servicio, HorarioDeAtencion, Rasgo } from './types';
import {
  DEFAULT_USERS,
  DEFAULT_PETS,
  DEFAULT_SERVICES,
  DEFAULT_BOOKINGS,
  DEFAULT_SCHEDULES
} from './data/defaultData';

// Component Imports
import Header from './components/Header';
import HomeView from './components/HomeView';
import LoginView from './components/LoginView';
import ClientDashboard from './components/ClientDashboard';
import MascotasView from './components/MascotasView';
import ServiciosView from './components/ServiciosView';
import ReservasView from './components/ReservasView';
import AdminView from './components/AdminView';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selection feedback link for bookings
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | null>(null);

  // Core Data States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [pets, setPets] = useState<Mascota[]>([]);
  const [services, setServices] = useState<Servicio[]>([]);
  const [bookings, setBookings] = useState<Reserva[]>([]);
  const [openingHours, setOpeningHours] = useState<HorarioDeAtencion[]>([]);

  // 1. Core Synchronization using LocalStorage
  useEffect(() => {
    // Users
    const localUsers = localStorage.getItem('patitas_users');
    if (localUsers) {
      setUsers(JSON.parse(localUsers));
    } else {
      localStorage.setItem('patitas_users', JSON.stringify(DEFAULT_USERS));
      setUsers(DEFAULT_USERS);
    }

    // Mascotas / Pets
    const localPets = localStorage.getItem('patitas_pets');
    if (localPets) {
      setPets(JSON.parse(localPets));
    } else {
      localStorage.setItem('patitas_pets', JSON.stringify(DEFAULT_PETS));
      setPets(DEFAULT_PETS);
    }

    // Servicios / Services
    const localServices = localStorage.getItem('patitas_services');
    if (localServices) {
      setServices(JSON.parse(localServices));
    } else {
      localStorage.setItem('patitas_services', JSON.stringify(DEFAULT_SERVICES));
      setServices(DEFAULT_SERVICES);
    }

    // Reservas / Bookings
    const localBookings = localStorage.getItem('patitas_bookings');
    if (localBookings) {
      setBookings(JSON.parse(localBookings));
    } else {
      localStorage.setItem('patitas_bookings', JSON.stringify(DEFAULT_BOOKINGS));
      setBookings(DEFAULT_BOOKINGS);
    }

    // Horarios / Opening Hours
    const localHours = localStorage.getItem('patitas_hours');
    if (localHours) {
      setOpeningHours(JSON.parse(localHours));
    } else {
      localStorage.setItem('patitas_hours', JSON.stringify(DEFAULT_SCHEDULES));
      setOpeningHours(DEFAULT_SCHEDULES);
    }

    // Active session persistence
    const savedSession = localStorage.getItem('patitas_session');
    if (savedSession) {
      setCurrentUser(JSON.parse(savedSession));
    }
  }, []);

  // Set default Diego customer session automatically on demo load to build trust
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedSession = localStorage.getItem('patitas_session');
      if (!savedSession && users.length > 0) {
        // Find diego
        const diego = users.find(u => u.email === 'diego@patitas.com');
        if (diego) {
          setCurrentUser(diego);
          localStorage.setItem('patitas_session', JSON.stringify(diego));
        }
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [users]);

  // View protection redirect rules
  const handleNavigate = (view: string) => {
    setSearchQuery(''); // clear navigation query
    
    // Protect dashboard, pets, bookings views
    if (['dashboard', 'pets', 'bookings'].includes(view) && !currentUser) {
      alert('Debes iniciar sesión para ingresar a las herramientas de control familiar.');
      setCurrentView('login');
      return;
    }

    // Protect admin views
    if (view === 'admin' && (!currentUser || !currentUser.isAdmin)) {
      alert('Acceso restringido. Solo administradores pueden configurar horarios generales y el catálogo.');
      setCurrentView('home');
      return;
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth Operations
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('patitas_session', JSON.stringify(user));
    
    // Check if is admin to redirect accordingly
    if (user.isAdmin) {
      setCurrentView('admin');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleRegisterSuccess = (user: User) => {
    // Save to users pool
    const updatedUsers = [...users, user];
    setUsers(updatedUsers);
    localStorage.setItem('patitas_users', JSON.stringify(updatedUsers));

    // Sign in immediately
    setCurrentUser(user);
    localStorage.setItem('patitas_session', JSON.stringify(user));
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('patitas_session');
    setCurrentView('home');
    alert('Has cerrado sesión exitosamente. ¡Vuelve pronto a Patitas Felices!');
  };

  // Pet Modifiers
  const handleAddPet = (newPet: Omit<Mascota, 'id' | 'ownerId'>) => {
    if (!currentUser) return;
    const petToAdd: Mascota = {
      ...newPet,
      id: 'pet-' + Date.now().toString(),
      ownerId: currentUser.id,
      rasgos: newPet.rasgos || []
    };

    const nextPets = [...pets, petToAdd];
    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  const handleEditPet = (id: string, updated: Partial<Mascota>) => {
    const nextPets = pets.map(p => p.id === id ? { ...p, ...updated } : p);
    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  const handleDeletePet = (id: string) => {
    const nextPets = pets.filter(p => p.id !== id);
    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  // Trait Modifiers linked to visual screen #2
  const handleAddTraitToPet = (petId: string, traitDraft: Omit<Rasgo, 'id'>) => {
    const newTrait: Rasgo = {
      ...traitDraft,
      id: 'trait-' + Date.now().toString()
    };

    const nextPets = pets.map((p) => {
      if (p.id === petId) {
        return {
          ...p,
          rasgos: [...p.rasgos, newTrait]
        };
      }
      return p;
    });

    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  const handleDeleteTraitFromPet = (petId: string, traitId: string) => {
    const nextPets = pets.map((p) => {
      if (p.id === petId) {
        return {
          ...p,
          rasgos: p.rasgos.filter(tr => tr.id !== traitId)
        };
      }
      return p;
    });

    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  const handleUpdateTraitInPet = (petId: string, traitId: string, updatedDraft: Partial<Rasgo>) => {
    const nextPets = pets.map((p) => {
      if (p.id === petId) {
        return {
          ...p,
          rasgos: p.rasgos.map(tr => tr.id === traitId ? { ...tr, ...updatedDraft } : tr)
        };
      }
      return p;
    });

    setPets(nextPets);
    localStorage.setItem('patitas_pets', JSON.stringify(nextPets));
  };

  // Bookings Modifiers
  const handleAddBooking = (newBookingDraft: Omit<Reserva, 'id' | 'userId'>) => {
    if (!currentUser) return;
    const added: Reserva = {
      ...newBookingDraft,
      id: 'booking-' + Date.now().toString(),
      userId: currentUser.id
    };

    const nextBookings = [...bookings, added];
    setBookings(nextBookings);
    localStorage.setItem('patitas_bookings', JSON.stringify(nextBookings));
  };

  const handleUpdateBooking = (id: string, updated: Partial<Reserva>) => {
    const nextBookings = bookings.map(b => b.id === id ? { ...b, ...updated } : b);
    setBookings(nextBookings);
    localStorage.setItem('patitas_bookings', JSON.stringify(nextBookings));
  };

  const handleCancelBooking = (id: string) => {
    const nextBookings = bookings.map(b => b.id === id ? { ...b, estado: 'Cancelado' } : b);
    setBookings(nextBookings);
    localStorage.setItem('patitas_bookings', JSON.stringify(nextBookings));
  };

  // Catalog Modifiers (ADMIN VIRTUE)
  const handleAddService = (newSrv: Omit<Servicio, 'id'>) => {
    const added: Servicio = {
      ...newSrv,
      id: 'srv-' + Date.now().toString()
    };
    const nextSrvs = [...services, added];
    setServices(nextSrvs);
    localStorage.setItem('patitas_services', JSON.stringify(nextSrvs));
  };

  const handleDeleteService = (srvId: string) => {
    const nextSrvs = services.filter(s => s.id !== srvId);
    setServices(nextSrvs);
    localStorage.setItem('patitas_services', JSON.stringify(nextSrvs));
  };

  // Hours Modifiers
  const handleUpdateOpeningHours = (hoursList: HorarioDeAtencion[]) => {
    setOpeningHours(hoursList);
    localStorage.setItem('patitas_hours', JSON.stringify(hoursList));
  };

  const handleConfirmBookingFromAdmin = (bId: string) => {
    handleUpdateBooking(bId, { estado: 'Confirmado' });
  };

  const handleFinishBookingFromAdmin = (bId: string) => {
    handleUpdateBooking(bId, { estado: 'Finalizado' });
  };

  // Select service connection trigger
  const handleSelectBookingForService = (srvId: string) => {
    if (!currentUser) {
      alert('Inicia sesión o regístrate para proceder con la reserva del servicio.');
      setPreSelectedServiceId(srvId);
      setCurrentView('login');
      return;
    }
    setPreSelectedServiceId(srvId);
    setCurrentView('bookings');
  };

  const handleClearPreSelectedService = () => {
    setPreSelectedServiceId(null);
  };

  return (
    <div id="patitas-felices-app" className="bg-[#F7F9FC] text-[#2D3436] min-h-screen flex flex-col justify-between selection:bg-[#B8E1FF] selection:text-[#1E3A8A]">
      
      {/* GLOBAL NAVBAR HEADER */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* RENDER VIEW ACCORDING ROUTING CONDITIONS */}
      <main className="flex-1 pb-16">
        {currentView === 'home' && (
          <HomeView
            services={services}
            onNavigate={handleNavigate}
            onSelectBookingForService={handleSelectBookingForService}
          />
        )}

        {currentView === 'login' && (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onRegisterSuccess={handleRegisterSuccess}
            initialMode="login"
          />
        )}

        {currentView === 'register' && (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onRegisterSuccess={handleRegisterSuccess}
            initialMode="register"
          />
        )}

        {currentView === 'dashboard' && currentUser && (
          <ClientDashboard
            currentUser={currentUser}
            pets={pets}
            bookings={bookings}
            services={services}
            onNavigate={handleNavigate}
            onSelectBookingForService={handleSelectBookingForService}
          />
        )}

        {currentView === 'pets' && currentUser && (
          <MascotasView
            pets={pets}
            onAddPet={handleAddPet}
            onEditPet={handleEditPet}
            onDeletePet={handleDeletePet}
            onAddTraitToPet={handleAddTraitToPet}
            onDeleteTraitFromPet={handleDeleteTraitFromPet}
            onUpdateTraitInPet={handleUpdateTraitInPet}
            currentUserId={currentUser.id}
          />
        )}

        {currentView === 'services' && (
          <ServiciosView
            services={services}
            onSelectBookingForService={handleSelectBookingForService}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentView === 'bookings' && currentUser && (
          <ReservasView
            currentUser={currentUser}
            pets={pets}
            services={services}
            bookings={bookings}
            onAddBooking={handleAddBooking}
            onUpdateBooking={handleUpdateBooking}
            onCancelBooking={handleCancelBooking}
            onNavigate={handleNavigate}
            selectedPreServiceId={preSelectedServiceId}
            onClearPreSelectedService={handleClearPreSelectedService}
          />
        )}

        {currentView === 'admin' && currentUser?.isAdmin && (
          <AdminView
            currentUser={currentUser}
            users={users}
            pets={pets}
            services={services}
            bookings={bookings}
            openingHours={openingHours}
            onConfirmBooking={handleConfirmBookingFromAdmin}
            onFinishBooking={handleFinishBookingFromAdmin}
            onCancelBooking={handleCancelBooking}
            onAddService={handleAddService}
            onDeleteService={handleDeleteService}
            onUpdateOpeningHours={handleUpdateOpeningHours}
            onNavigate={handleNavigate}
          />
        )}
      </main>

    </div>
  );
}
