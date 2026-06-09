import { User, Mascota, Servicio, Reserva, HorarioDeAtencion } from '../types';

export const DEFAULT_USERS: User[] = [
  {
    id: 'user-diego',
    email: 'diego@patitas.com',
    nombre: 'Diego Rivas',
    profilePic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4QlJMCEfYiFwf90eJ6sJfqFHZfHPqL40n20mjbJxituX_GvkbtPkJgXbaezsm2PI1wSiXUlqX0snBJOxzwHb8MXYcR-kC1ZNO434kn_UFhU3DCVb4TJJhcJmvF65WAPc-agUEeyU3M9-vh2FTvfabsL30s1WXEqmeLIx83MIDEWU31V9j48nkYh7x83eDoGAr-Mp5dz-XAw7J384bBu0zIhz-nMyBPmFiDGPfc_eWQMwlpyKSst8wEO_30ekOY3OUVomjI7Ia1mE',
    isAdmin: false
  },
  {
    id: 'user-admin',
    email: 'admin@patitas.com',
    nombre: 'Administrador Patitas Felices',
    profilePic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTjhELs7p-BW0KW9jY6FRjKEll0El6mnoA14jrZoZHOSqm_47A_lsge2iA_3Vq4G0Ro3s1YDS6vP5NGtgJ27fwcr7l8TBvKBsVBZqc9NoaEjABpztjqkHDtDge1HJseqRtlXBQhlXhRYVNy_iUwmnX-iayEXTTSMbGZN7l_fCAKXhj6PApeUv8Cy-sEnw_wqWxDY3gJ3lPQgKvTuQcrwC7aH2vYv4iyr4bhfL-NvoxGpFCW3QE9Vj8fZyA19S3WGSxjYTjKxLCZY',
    isAdmin: true
  }
];

export const DEFAULT_SERVICES: Servicio[] = [
  {
    id: 'srv-consulta',
    nombre: 'Consulta Veterinaria',
    categoria: 'Salud',
    descripcion: 'Evaluación médica completa, chequeo de signos vitales y asesoramiento preventivo para tu mascota.',
    precio: 45.00,
    medida: 'por cita',
    rating: 4.9,
    resenas: 120,
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAN-TZlLzYh5VCMXM8mP4iDFLBp6cO5q7CDs6sWTnHVbxYZkZexCTRoPWO3RytDzE1ZAxHoW9Z5-U4EoUSh_D_kDV-yAHwxYhJsXxXdSw6WhoFxDg__2UVxRBZH-espDI8tBbfX1r-sxMmHZJeBOKf9Lwid_kZbSaRgySUuWWgH2cWxAXIvKIj0q1LBFkVNP4n1TF1GspD6OyvzsTx-LG2Jx8iOlkQqaCznBe38Dix6VaZysdrC2EUMXmPpSLHflaEK5pCuHG-dUtM'
  },
  {
    id: 'srv-grooming',
    nombre: 'Grooming Premium',
    categoria: 'Estética',
    descripcion: 'Baño especializado, corte de pelo según raza, limpieza de oídos y corte de uñas con productos orgánicos.',
    precio: 35.00,
    medida: 'por cita',
    rating: 4.8,
    resenas: 85,
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaP2XLpm63elPBQxNMIJxAzcfY7JsL6zIp1bRSxHQFDJdZm9MIQgXhR1zT1HrD9zNRI8vISQWSY8FK9K8RGiMHgVWVitwAO89gzA8vMCJK0-G7IkRJW0ue1eUTIB8pY-rxzGrL7BksbRC00j2PTDzMQ8TBPPicQgZxlYjTWO3NZDxaMWz8_Smb3eE8hHoOfv3sJQ3vAbqeieCAgKHWBmV8xx0HxAttwOLRgI9zhSX4Y8A4yFDG8hoZHvaGkNZohLAEnjFciN50TyU'
  },
  {
    id: 'srv-paseo',
    nombre: 'Paseo Dirigido',
    categoria: 'Recreación',
    descripcion: 'Sesión de 60 minutos de ejercicio controlado y socialización con paseadores certificados.',
    precio: 20.00,
    medida: 'por cita',
    rating: 5.0,
    resenas: 210,
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8O32alYcKxZVTDjqNSPbK2usFGVpMG4R47VmqSXhdEYM8UrNIVBxtiwe4ABr0pCe7NgnUXBOTdWrwgTomm5kMqxyrMTDsPfb4esZmDMNALNsq8-iFuoGTMSmPwIvwTao5WsoJG3xd8p435rHtJGfTFHMneFSPxwHHVq08O7lS-agxbV8wsQJQUXiGKOth7tFm-kS0mRMno1cCMmn8bfKz7wB8xBcSmXBUD4q2X6ZioUCkCzc2fVG3jhk5dvc6pbzDP5fOZPXNjPU'
  },
  {
    id: 'srv-hospedaje',
    nombre: 'Hospedaje VIP',
    categoria: 'Estancia',
    descripcion: 'Alojamiento nocturno con monitoreo 24/7, alimentación personalizada y tiempo de juego incluido.',
    precio: 60.00,
    medida: 'día',
    rating: 4.9,
    resenas: 56,
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCakPometGRa5VsubnDh-TG05ISCC2O0u6uhGsA_MpHf6t16V6JAJ2pX6Yl6BcPpYn2K9CKITVtyAZ_xuIsuaEPTpwNUbuZVDX-2L8TWNEmQrQRMTUJKZon_Ntqo3pf47jKlipzg4Fp0mUsQjN8SZY1EhjmAV1PH9INJueUR8gEsZwnFJZvPq-hm8rkCljspF9B-hzBcEQmTF1ATWGcFiBupj2wFgaVUnaZpxv4SWCsIYVjCr7RYs_o7xl2xw4hzo4kKMVPlC-sDJE'
  }
];

export const DEFAULT_PETS: Mascota[] = [
  {
    id: 'pet-bruno',
    ownerId: 'user-diego',
    nombre: 'Bruno',
    especie: 'Perro',
    raza: 'Golden Retriever',
    edad: '2 años',
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjnXR-b-n67RyJgtLhtkU3mECPQo-r1QmtwF1Ord26rlad4MaE10Ch4T-e6u9VsBX0_2HE0ZCaGztYkM4_mOljzl8o22dWkGufkz47RQAASxV7HCcRf-CAfhQvsYJ7MwJsbXRF4-n132WVskjIjIX_Zc90fs7eBZSJhzygrLD6RTXsLOsiMoWSdjnK9G7ys0cGD5JNl3GWZ0v93fShbDNGN14wHurRkFJ50GDYCFyqUeXefsDDUNmUaKPRN-hw-pqy2GQQDJyb84E',
    status: 'Al día',
    etiquetas: ['Vacunado', 'Microchip', 'Sano'],
    rasgos: [
      {
        id: 'r-1',
        nombre: 'Sociable',
        categoria: 'CONDUCTA',
        descripcion: 'Interactúa amistosamente con otros perros y personas desconocidas en el parque.',
        actualizado: '12 Oct 2023'
      },
      {
        id: 'r-2',
        nombre: 'Baja Energía',
        categoria: 'CONDUCTA',
        descripcion: 'Prefiere siestas largas y caminatas tranquilas de menos de 20 minutos.',
        actualizado: 'Ayer'
      }
    ]
  },
  {
    id: 'pet-luna',
    ownerId: 'user-diego',
    nombre: 'Luna',
    especie: 'Gato',
    raza: 'Siamés',
    edad: '5 años',
    fotoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALToN52HzPDWyK_oNnnA_U1MQmSkwLqIUlVWLqc9d9Iw7JHCvAUbqHm7oNtIiktZnPr-Nsax_8_-ubztQfBqxpK55vZNLOdz3ZFptUiZUrN9bF0T-_3Hcd8soxNGktlvYui9s2WPvC6vtR1ajGRzwBMgUX4Ehp9S0plQC7CnSqB_5VQyOv9FAyM1_D4TM7iiDOcTUEw1cdEB0E2BKeQvAKPX7dYDIWM1ALMy0WoPwFc19OeRpnXNx0PQI5ucTzYGKr3oUKbYufA-k',
    status: 'Cita pendiente',
    etiquetas: ['Vacunada', 'Indoor', 'Cariñosa'],
    rasgos: [
      {
        id: 'r-3',
        nombre: 'Alérgica al Pollo',
        categoria: 'SALUD',
        descripcion: 'Reacción cutánea inmediata tras la ingesta de subproductos avícolas.',
        actualizado: 'Hoy'
      },
      {
        id: 'r-4',
        nombre: 'Visión Nocturna',
        categoria: 'SALUD',
        descripcion: 'Ligera opacidad en el ojo izquierdo detectada en la última revisión.',
        actualizado: '05 Oct 2023'
      }
    ]
  }
];

export const DEFAULT_BOOKINGS: Reserva[] = [
  {
    id: 'res-1',
    userId: 'user-diego',
    petId: 'pet-bruno',
    servicioId: 'srv-grooming',
    fecha: '2026-06-10',
    hora: '10:00',
    estado: 'Confirmado',
    observaciones: 'Bruno tiene la piel sensible, requiere champú de avena hipoalergénico.'
  },
  {
    id: 'res-2',
    userId: 'user-diego',
    petId: 'pet-luna',
    servicioId: 'srv-consulta',
    fecha: '2026-06-12',
    hora: '16:30',
    estado: 'Pendiente',
    observaciones: 'Revisión anual rutinaria de vacunas.'
  },
  {
    id: 'res-3',
    userId: 'user-diego',
    petId: 'pet-bruno',
    servicioId: 'srv-paseo',
    fecha: '2026-05-15',
    hora: '09:00',
    estado: 'Finalizado',
    observaciones: 'Paseo en el parque metropolitano.'
  }
];

export const DEFAULT_SCHEDULES: HorarioDeAtencion[] = [
  { dia: 'Lunes a Viernes', apertura: '08:00', cierre: '19:00', cerrado: false },
  { dia: 'Sábados', apertura: '09:00', cierre: '17:00', cerrado: false },
  { dia: 'Domingos y Feriados', apertura: '10:00', cierre: '14:00', cerrado: true }
];

export const TIP_OF_THE_DAY = [
  "Cepillar a tu perro regularmente no solo reduce la muda, sino que también ayuda a detectar problemas de piel temprano.",
  "La hidratación constante es clave para la salud de tu felino. Limpia su bebedero y prefiere agua purificada o fresca.",
  "Recuerda desparasitar a tu mascota interna y externamente cada 3 meses como protección de salud para toda la familia.",
  "Las caminatas pausadas y de olfateo estimulan cognitivamente a los perros más adultos y reducen su nivel de estrés acumulado."
];
