
import React from 'react';
import { Service, Testimonial } from './types';

export const THEME_COLORS = {
  primary: '#c5a98d', // El beige del logo
  secondary: '#8e735b', // Marrón tierra oscuro
  background: '#FAF9F6', // Blanco cálido
  text: '#3d3d3d',
};

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Manta de Algodón Orgánico",
    description: "Tejida a mano con fibras naturales, ideal para tus momentos de meditación y relax en el hogar.",
    image: "https://i.etsystatic.com/27566211/r/il/58e001/5015934908/il_794xN.5015934908_ljx8.jpg",
    category: "Textiles"
  },
  {
    id: 2,
    title: "Vela de Soja Vainilla & Coco",
    description: "Aroma envolvente y duradero. 100% natural, ecológica y con pabilo de algodón para una quema limpia.",
    image: "https://www.boticariodelalma.com.ar/wp-content/uploads/2023/06/OMEGA-.jpg",
    category: "Velas de soja"
  },
  {
    id: 3,
    title: "Jabón de Avena y Miel",
    description: "Exfoliante suave y nutritivo. Elaborado con aceites esenciales para una piel radiante y equilibrada.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs8ujVZOxOOmxgq0uQPiD9X9Ne0avNH7xnOQ&s",
    category: "Jabones"
  },
  {
    id: 4,
    title: "Kit Mini Bienestar",
    description: "El regalo perfecto para eventos especiales. Incluye una mini vela y un cristal energético.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS25csjFk26shxBHLwjO0beu0nqoZ31udDnug&s",
    category: "Souvenirs"
  },
  {
    id: 5,
    title: "Almohadón de Semillas",
    description: "Terapéutico y relajante. Se puede usar frío o caliente para aliviar tensiones musculares.",
    image: "https://tiendarumale.com.ar/wp-content/uploads/2023/12/IMG_8393-scaled.jpg",
    category: "Textiles"
  },
  {
    id: 6,
    title: "Vela Energética de Sándalo",
    description: "Ideal para limpiar ambientes y atraer la paz mental. Presentada en frasco de vidrio reutilizable.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvDzFiHg_WhbW-5UMunjP5_w4w6ypr0qHSnw&s",
    category: "Velas de soja"
  },
  {
    id: 7,
    title: "Jabón de Carbón Activado",
    description: "Limpieza profunda y detox para el rostro y cuerpo. Ideal para pieles con tendencia grasa.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSogzuxwkREzmlunxsGb4htdlk2oq0FSHvPXg&s",
    category: "Jabones"
  },
  {
    id: 8,
    title: "Velas de Té Personalizadas",
    description: "Detalles delicados para bodas o cumpleaños. Aromas a elección y etiquetas personalizadas.",
    image: "https://i.etsystatic.com/19689835/r/il/504f51/5903945097/il_794xN.5903945097_axnp.jpg",
    category: "Souvenirs"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ana García",
    role: "Emprendedora",
    text: "Mi vida cambió desde que empecé las sesiones. Ahora vibro en una frecuencia de abundancia y paz constante."
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    role: "Arquitecto",
    text: "Los talleres de Vibrando Positivo son un oasis de calma en medio de la rutina diaria. Altamente recomendado."
  },
  {
    id: 3,
    name: "Elena Martínez",
    role: "Docente",
    text: "Encontré herramientas prácticas para gestionar mi ansiedad y transformar mis pensamientos negativos en luz."
  }
];
