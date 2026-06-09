/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  nombre: string;
  profilePic?: string;
  isAdmin?: boolean;
}

export interface Rasgo {
  id: string;
  nombre: string;
  categoria: 'CONDUCTA' | 'SALUD' | 'HISTORIAL' | 'FISIOLOGICO';
  descripcion: string;
  actualizado: string; // e.g. "12 Oct 2023" or "Hoy"
}

export interface Mascota {
  id: string;
  ownerId: string;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Otro';
  raza: string;
  edad: string; // e.g. "2 años"
  fotoUrl: string;
  status: string; // e.g. "Al día", "Cita pendiente"
  etiquetas: string[]; // e.g. ["Vacunada", "Microchip", "Sana"]
  rasgos: Rasgo[];
}

export interface Servicio {
  id: string;
  nombre: string;
  categoria: 'Salud' | 'Estética' | 'Recreación' | 'Estancia';
  descripcion: string;
  precio: number;
  medida: string; // e.g. "por cita", "día"
  rating: number;
  resenas: number;
  fotoUrl: string;
}

export interface Reserva {
  id: string;
  userId: string;
  petId: string;
  servicioId: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:MM
  estado: 'Confirmado' | 'Pendiente' | 'Cancelado' | 'Finalizado';
  observaciones?: string;
}

export interface HorarioDeAtencion {
  dia: string; // e.g. "Lunes a Viernes", "Sábado"
  apertura: string; // e.g. "08:00"
  cierre: string; // e.g. "18:00"
  cerrado: boolean;
}
