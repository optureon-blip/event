import React from 'react';
import { Building2, Users, Globe } from 'lucide-react';

export default function Organizers() {
  const organizers = [
    {
      name: 'ТОО "Optureon"',
      role: 'Главный организатор',
      description: 'Ведущая компания в области цифровых технологий и инновационных решений',
      icon: Building2
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Организаторы
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Мероприятие проводится при поддержке ведущих организаций в сфере технологий
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="max-w-md">
          {organizers.map((org, index) => {
            const IconComponent = org.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {org.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-4">
                  {org.role}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {org.description}
                </p>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}