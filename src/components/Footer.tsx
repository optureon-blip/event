import React from 'react';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6">TechConnect 2024</h3>
            <p className="text-gray-400 leading-relaxed">
              Международная конференция, объединяющая лидеров технологической индустрии для обмена опытом и создания будущего.
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-6">Контактная информация</h4>
            <div className="space-y-3">
              <p className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 mr-3 text-blue-400" />
                info@techconnect2024.ru
              </p>
              <p className="flex items-center text-gray-400">
                <Phone className="w-5 h-5 mr-3 text-blue-400" />
                +7 (495) 123-45-67
              </p>
              <p className="flex items-center text-gray-400">
                <Globe className="w-5 h-5 mr-3 text-blue-400" />
                www.techconnect2024.ru
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-6">Адрес</h4>
            <p className="flex items-start text-gray-400">
              <MapPin className="w-5 h-5 mr-3 mt-0.5 text-blue-400 flex-shrink-0" />
              Экспоцентр Москва<br />
              Краснопресненская наб., 14<br />
              Москва, 123100
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 TechConnect. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}