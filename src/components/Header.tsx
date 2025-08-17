import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            TechConnect 2024
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Международная конференция по цифровым технологиям и инновациям в области бесконтактного технического профайлинга
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-lg">
            <div className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-200" />
              <span>15 марта 2024, 09:00</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-blue-200" />
              <span>Москва, Экспоцентр</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}