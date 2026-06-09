import { useState } from 'react';
import { PawPrint, User, Calendar, LogOut, Settings, Briefcase, Menu, X, Bell } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  currentUser: UserType | null;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  currentView,
  onNavigate,
  currentUser,
  onLogout,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Checks for administrator privileges to show admin controls.
  const isAdmin = currentUser?.isAdmin || false;

  return (
    <header className="w-full h-20 bg-white border-b border-[#E2E8F0] sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex justify-between items-center">
        {/* Logo and Brand */}
        <div 
          className="flex items-center gap-2 cursor-pointer group active:scale-95 transition-all"
          onClick={() => {
            onNavigate('home');
            setMobileMenuOpen(false);
          }}
        >
          <div className="w-10 h-10 bg-[#B8E1FF] rounded-xl flex items-center justify-center transition-colors">
            <PawPrint className="w-5 h-5 text-[#1E40AF]" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-[#1E3A8A]">
            Patitas<span className="text-[#0369A1] font-bold">Felices</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => onNavigate('home')}
            className={`px-4 py-3 font-medium text-sm rounded-xl transition-all duration-200 ${
              currentView === 'home'
                ? 'bg-[#E0F2FE] text-[#0369A1]'
                : 'text-slate-500 hover:text-[#0369A1] hover:bg-slate-50'
            }`}
          >
            Inicio
          </button>
          
          {currentUser && (
            <>
              <button
                onClick={() => onNavigate('dashboard')}
                className={`px-4 py-3 font-medium text-sm rounded-xl transition-all duration-200 ${
                  currentView === 'dashboard'
                    ? 'bg-[#E0F2FE] text-[#0369A1]'
                    : 'text-slate-500 hover:text-[#0369A1] hover:bg-slate-50'
                }`}
              >
                Panel
              </button>
              <button
                onClick={() => onNavigate('pets')}
                className={`px-4 py-3 font-medium text-sm rounded-xl transition-all duration-200 ${
                  currentView === 'pets'
                    ? 'bg-[#E0F2FE] text-[#0369A1]'
                    : 'text-slate-500 hover:text-[#0369A1] hover:bg-slate-50'
                }`}
              >
                Mis Mascotas
              </button>
              <button
                onClick={() => onNavigate('bookings')}
                className={`px-4 py-3 font-medium text-sm rounded-xl transition-all duration-200 ${
                  currentView === 'bookings'
                    ? 'bg-[#E0F2FE] text-[#0369A1]'
                    : 'text-slate-500 hover:text-[#0369A1] hover:bg-slate-50'
                }`}
              >
                Citas / Reservas
              </button>
            </>
          )}

          <button
            onClick={() => onNavigate('services')}
            className={`px-4 py-3 font-medium text-sm rounded-xl transition-all duration-200 ${
              currentView === 'services'
                ? 'bg-[#E0F2FE] text-[#0369A1]'
                : 'text-slate-500 hover:text-[#0369A1] hover:bg-slate-50'
            }`}
          >
            Servicios
          </button>

          {isAdmin && (
            <button
              onClick={() => onNavigate('admin')}
              className={`px-4 py-3 font-semibold text-sm rounded-xl text-pink-700 bg-pink-50 hover:bg-pink-100/80 active:scale-95 transition-all flex items-center gap-1.5`}
            >
              <Settings className="w-3.5 h-3.5" />
              Administración
            </button>
          )}
        </nav>

        {/* User States & Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Quick Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar servicios..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentView !== 'services') {
                  onNavigate('services');
                }
              }}
              className="bg-slate-50 border border-[#E2E8F0] text-sm rounded-full py-2 pl-4 pr-10 w-44 focus:w-56 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#B8E1FF] transition-all text-slate-700 placeholder:text-slate-400"
            />
            <svg
              className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-700 hidden lg:inline">
                {currentUser.nombre}
              </span>
              <div className="relative group">
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#B8E1FF] shadow-sm cursor-pointer">
                  <img
                    alt={currentUser.nombre}
                    src={currentUser.profilePic || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Micro dropdown representation on hover */}
                <div className="absolute right-0 top-11 w-48 bg-white rounded-xl shadow-lg border border-[#E2E8F0] py-1 hidden group-hover:block transition-all z-50">
                  <div className="px-3 py-2 border-b border-slate-50 text-xs text-slate-500">
                    ID: {currentUser.email}
                  </div>
                  <button
                    onClick={() => onNavigate(isAdmin ? 'admin' : 'dashboard')}
                    className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4 text-[#0369A1]" />
                    Mi Perfil
                  </button>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Cerrar Sesión
                  </button>
                </div>
              </div>
              <button
                onClick={onLogout}
                title="Cerrar Sesión"
                className="p-1 px-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 active:scale-95 transition-all text-sm font-medium flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden xl:inline">Salir</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('login')}
                className="px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-full transition-colors active:scale-95"
              >
                Ingresar
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="bg-[#B8E1FF] text-[#1E3A8A] px-5 py-2 rounded-full font-medium text-sm transition-colors hover:bg-[#a5d5f7] active:scale-95 shadow-none border-none outline-none"
              >
                Registrarse
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center gap-2">
          {currentUser && (
            <button
              onClick={() => onNavigate(isAdmin ? 'admin' : 'dashboard')}
              className="w-7 h-7 rounded-full overflow-hidden border-2 border-[#B8E1FF]"
            >
              <img
                alt={currentUser.nombre}
                src={currentUser.profilePic || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                className="w-full h-full object-cover"
              />
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-750 hover:text-[#0369A1] p-1 rounded-lg focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-[#E2E8F0] shadow-sm py-4 px-4 space-y-2 z-40 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0369A1] rounded-xl block transition-colors"
          >
            Inicio
          </button>
          
          {currentUser && (
            <>
              <button
                onClick={() => {
                  onNavigate('dashboard');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0369A1] rounded-xl block transition-colors"
              >
                Panel de Control
              </button>
              <button
                onClick={() => {
                  onNavigate('pets');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0369A1] rounded-xl block transition-colors"
              >
                Mis Mascotas
              </button>
              <button
                onClick={() => {
                  onNavigate('bookings');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0369A1] rounded-xl block transition-colors"
              >
                Mis Citas / Reservas
              </button>
            </>
          )}

          <button
            onClick={() => {
              onNavigate('services');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0369A1] rounded-xl block transition-colors"
          >
            Servicios
          </button>

          {isAdmin && (
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-3 text-sm font-medium text-pink-750 bg-pink-50 hover:bg-pink-100/80 rounded-xl block transition-colors flex items-center gap-2"
            >
              <Settings className="w-4 h-4 text-pink-600" />
              Administración
            </button>
          )}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            {currentUser ? (
              <div className="w-full flex items-center justify-between">
                <span className="text-xs text-slate-500 font-semibold">{currentUser.nombre}</span>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold"
                >
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="w-full flex gap-2">
                <button
                  onClick={() => {
                    onNavigate('login');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2 text-center text-sm font-medium text-slate-700 bg-slate-50 rounded-xl"
                >
                  Ingresar
                </button>
                <button
                  onClick={() => {
                    onNavigate('register');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-1.5 text-center text-sm font-medium bg-[#B8E1FF] text-[#1E3A8A] rounded-xl"
                >
                  Registrarse
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
