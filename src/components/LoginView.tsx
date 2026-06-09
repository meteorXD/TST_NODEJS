import React, { useState } from 'react';
import { PawPrint, Mail, User, ShieldCheck, Lock, ArrowRight, UserCheck } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginViewProps {
  onLoginSuccess: (user: UserType) => void;
  onRegisterSuccess: (user: UserType) => void;
  initialMode?: 'login' | 'register';
}

export default function LoginView({ onLoginSuccess, onRegisterSuccess, initialMode = 'login' }: LoginViewProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [isAdminCode, setIsAdminCode] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [errorMess, setErrorMess] = useState('');
  const [successMess, setSuccessMess] = useState('');

  // Auto fill credentials for demonstration evaluation
  const handleQuickLogin = (role: 'client' | 'admin') => {
    if (role === 'client') {
      setEmail('diego@patitas.com');
      setNombre('Diego Rivas');
      setIsLogin(true);
      setErrorMess('');
      // Trigger submission simulated
      onSubmitDirect('diego@patitas.com', 'Diego Rivas', false);
    } else {
      setEmail('admin@patitas.com');
      setNombre('Administrador');
      setIsLogin(true);
      setErrorMess('');
      onSubmitDirect('admin@patitas.com', 'Administrador Patitas Felices', true);
    }
  };

  const onSubmitDirect = (emailVal: string, nameVal: string, makeAdmin: boolean) => {
    if (!emailVal || !emailVal.includes('@')) {
      setErrorMess('Por favor ingresa un correo electrónico válido.');
      return;
    }

    const matchedUser: UserType = {
      id: makeAdmin ? 'user-admin' : 'user-' + Date.now().toString(),
      email: emailVal.trim(),
      nombre: nameVal || (makeAdmin ? 'Admin User' : 'Cliente Nuevo'),
      profilePic: makeAdmin 
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTjhELs7p-BW0KW9jY6FRjKEll0El6mnoA14jrZoZHOSqm_47A_lsge2iA_3Vq4G0Ro3s1YDS6vP5NGtgJ27fwcr7l8TBvKBsVBZqc9NoaEjABpztjqkHDtDge1HJseqRtlXBQhlXhRYVNy_iUwmnX-iayEXTTSMbGZN7l_fCAKXhj6PApeUv8Cy-sEnw_wqWxDY3gJ3lPQgKvTuQcrwC7aH2vYv4iyr4bhfL-NvoxGpFCW3QE9Vj8fZyA19S3WGSxjYTjKxLCZY'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      isAdmin: makeAdmin
    };

    // Save user to localStorage list of registered users
    const usersInStore = JSON.parse(localStorage.getItem('patitas_users') || '[]');
    const isAlreadySaved = usersInStore.some((u: any) => u.email === matchedUser.email);
    if (!isAlreadySaved) {
      usersInStore.push(matchedUser);
      localStorage.setItem('patitas_users', JSON.stringify(usersInStore));
    }

    onLoginSuccess(matchedUser);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMess('');
    setSuccessMess('');

    if (!email || !email.includes('@')) {
      setErrorMess('Ingresa un correo electrónico válido que contenga @.');
      return;
    }

    if (!isLogin && !nombre.trim()) {
      setErrorMess('Por favor ingresa tu nombre completo para registrarte.');
      return;
    }

    // Determine admin privilege
    let makeAdminUser = false;
    if (isAdminCode) {
      if (adminToken.trim() === 'patitas2026' || email.toLowerCase().includes('admin')) {
        makeAdminUser = true;
      } else {
        setErrorMess('Código secreto de administrador inválido ("patitas2026" o usa el correo admin).');
        return;
      }
    }

    if (isLogin) {
      // Simulate login
      const matchedUser: UserType = {
        id: email.toLowerCase() === 'admin@patitas.com' ? 'user-admin' : 'user-' + Date.now().toString(),
        email: email.trim().toLowerCase(),
        nombre: nombre.trim() || (email.toLowerCase() === 'admin@patitas.com' ? 'Administrador Patitas Felices' : 'Cliente'),
        profilePic: email.toLowerCase() === 'admin@patitas.com'
          ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTjhELs7p-BW0KW9jY6FRjKEll0El6mnoA14jrZoZHOSqm_47A_lsge2iA_3Vq4G0Ro3s1YDS6vP5NGtgJ27fwcr7l8TBvKBsVBZqc9NoaEjABpztjqkHDtDge1HJseqRtlXBQhlXhRYVNy_iUwmnX-iayEXTTSMbGZN7l_fCAKXhj6PApeUv8Cy-sEnw_wqWxDY3gJ3lPQgKvTuQcrwC7aH2vYv4iyr4bhfL-NvoxGpFCW3QE9Vj8fZyA19S3WGSxjYTjKxLCZY'
          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        isAdmin: email.toLowerCase() === 'admin@patitas.com' || makeAdminUser
      };
      
      onLoginSuccess(matchedUser);
    } else {
      // Register new user
      const registeredUser: UserType = {
        id: 'user-' + Date.now().toString(),
        email: email.trim().toLowerCase(),
        nombre: nombre.trim(),
        profilePic: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        isAdmin: makeAdminUser
      };

      setSuccessMess('¡Registro exitoso! Iniciando sesión...');
      setTimeout(() => {
        onRegisterSuccess(registeredUser);
      }, 1000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#E0F2FE]/30 via-white to-slate-50 min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-12 font-sans">
      <div className="bg-white rounded-[32px] shadow-sm border border-[#E2E8F0] max-w-lg w-full overflow-hidden flex flex-col p-6 sm:p-10 space-y-6 relative">
        
        {/* Decorative background paw */}
        <div className="absolute top-2 right-2 text-blue-500/5 rotate-12 select-none pointer-events-none">
          <PawPrint className="w-56 h-56" />
        </div>

        {/* Brand visual header */}
        <div className="text-center space-y-2 relative z-10">
          <div className="mx-auto w-12 h-12 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white shadow-sm">
            <PawPrint className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {isLogin ? '¡Hola de nuevo!' : 'Crea tu cuenta'}
          </h2>
          <p className="text-sm text-slate-500 font-normal">
            {isLogin 
              ? 'Ingresa tus datos para agendar servicios y estar al día.' 
              : 'Únete a Patitas Felices y brinda el mejor cuidado.'}
          </p>
        </div>

        {/* Demo Fast Login Board */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-[#E2E8F0] space-y-2 relative z-10 text-center">
          <span className="text-xs font-bold text-[#1E3A8A] uppercase tracking-widest block mb-1">
            ⚡ Acceso Rápido de Prueba (Demo)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('client')}
              type="button"
              className="px-3 py-2 bg-[#B8E1FF] hover:bg-[#a5d5f7] text-[#1E3A8A] rounded-xl text-xs font-bold active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <UserTypeIcon className="w-3.5 h-3.5" />
              Ingresar Cliente (Diego)
            </button>
            <button
              onClick={() => handleQuickLogin('admin')}
              type="button"
              className="px-3 py-2 bg-pink-50 hover:bg-pink-100/80 text-pink-700 rounded-xl text-xs font-bold active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-pink-600" />
              Ingresar Admin (Control)
            </button>
          </div>
          <p className="text-[11px] text-slate-400 font-normal">
            Haz clic en cualquiera para autocompletar de inmediato sin tener que registrarte.
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex bg-slate-50 border border-slate-100 p-1.5 rounded-full relative z-10 w-full">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setErrorMess('');
            }}
            className={`flex-1 text-center py-2 text-xs sm:text-sm font-bold rounded-full transition-all ${
              isLogin 
                ? 'bg-white text-[#1E3A8A] shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setErrorMess('');
            }}
            className={`flex-1 text-center py-2 text-xs sm:text-sm font-bold rounded-full transition-all ${
              !isLogin 
                ? 'bg-white text-[#1E3A8A] shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Notification alerts */}
        {errorMess && (
          <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-xs text-center font-medium">
            {errorMess}
          </div>
        )}
        {successMess && (
          <div className="bg-blue-50 text-[#1E3A8A] p-3 rounded-xl border border-blue-100 text-xs text-center font-medium animate-pulse">
            {successMess}
          </div>
        )}

        {/* Real credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          
          {/* Nombre (Only for Register mode) */}
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block">
                Nombre Completo
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ej. Diego Rivas"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all text-slate-700 font-normal"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          {/* Email Address */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block">
              Correo Electrónico
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="ejemplo@patitas.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200 focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all text-slate-700 font-normal"
                required
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block">
              Contraseña <span className="text-[10px] text-slate-400 font-normal">(Demo: cualquiera sirve)</span>
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                defaultValue="patitasfelices"
                className="w-full bg-slate-50/50 border border-slate-200 focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] text-sm rounded-xl py-2.5 pl-10 pr-4 outline-none transition-all text-slate-700 font-normal"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Admin Code trigger if they are wanting to register as admin */}
          <div className="pt-2">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAdminCode}
                onChange={(e) => setIsAdminCode(e.target.checked)}
                className="rounded border-slate-200 text-[#0369A1] focus:ring-blue-105 w-4 h-4"
              />
              <span className="text-xs text-slate-650 font-medium">
                Tengo un código secreto de administrador
              </span>
            </label>
          </div>

          {isAdminCode && (
            <div className="space-y-1 animate-in slide-in-from-top-2 duration-200">
              <label className="text-xs font-bold text-pink-700 uppercase tracking-widest block">
                Código Administrativo de Seguridad
              </label>
              <input
                type="text"
                placeholder="Código (Sugerencia: patitas2026)"
                value={adminToken}
                onChange={(e) => setAdminToken(e.target.value)}
                className="w-full bg-pink-50/35 border border-pink-100 focus:border-pink-600 focus:ring-1 focus:ring-pink-600 text-sm rounded-xl py-2 px-3 outline-none transition-all text-gray-700 font-mono"
              />
            </div>
          )}

          {/* Action Trigger Button */}
          <button
            type="submit"
            className="w-full bg-[#B8E1FF] hover:bg-[#a5d5f7] text-[#1E3A8A] rounded-xl py-3 text-sm font-extrabold tracking-wide active:scale-95 transition-all relative z-10 flex items-center justify-center gap-1.5 cursor-pointer mt-4"
          >
            <span>{isLogin ? 'Ingresar Correctamente' : 'Crear mi Cuenta de Socio'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 font-normal">
          Usa los botones superiores de prueba para saltar de inmediato a las vistas asignadas.
        </div>
      </div>
    </div>
  );
}

function UserTypeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
