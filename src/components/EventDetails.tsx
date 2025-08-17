import React from 'react';
import { MapPin, Clock, Coffee, Calendar } from 'lucide-react';

export default function EventDetails() {
  const schedule = [
    { time: '09:00', event: 'Регистрация и приветственный кофе', type: 'registration' },
    { time: '09:30', event: 'Открытие конференции', type: 'opening' },
    { time: '10:00', event: 'Доклад: "ИИ в бизнесе" - Анна Петрова', type: 'presentation' },
    { time: '10:45', event: 'Кофе-брейк', type: 'break' },
    { time: '11:15', event: 'Доклад: "Облачные технологии" - Михаил Волков', type: 'presentation' },
    { time: '12:00', event: 'Панельная дискуссия: "Будущее технологий"', type: 'panel' },
    { time: '12:45', event: 'Обеденный перерыв', type: 'lunch' },
    { time: '14:00', event: 'Доклад: "Стартап-экосистема" - Елена Сидорова', type: 'presentation' },
    { time: '14:45', event: 'Кофе-брейк', type: 'break' },
    { time: '15:15', event: 'Доклад: "Кибербезопасность" - Дмитрий Козлов', type: 'presentation' },
    { time: '16:00', event: 'Закрытие конференции и networking', type: 'closing' }
  ];

  const getEventColor = (type: string) => {
    switch (type) {
      case 'break': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'lunch': return 'bg-green-100 text-green-800 border-green-200';
      case 'presentation': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'panel': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'opening': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'closing': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Информация о мероприятии
          </h2>
          <p className="text-xl text-gray-600">
            Все детали конференции в одном месте
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Venue Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <MapPin className="w-6 h-6 mr-3 text-blue-600" />
              Место проведения
            </h3>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 mb-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                Экспоцентр Москва
              </h4>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 mt-0.5 text-blue-600 flex-shrink-0" />
                  Краснопресненская наб., 14, Москва, 123100
                </p>
                <p className="flex items-start">
                  <Calendar className="w-5 h-5 mr-3 mt-0.5 text-blue-600 flex-shrink-0" />
                  15 марта 2024 года (пятница)
                </p>
                <p className="flex items-start">
                  <Clock className="w-5 h-5 mr-3 mt-0.5 text-blue-600 flex-shrink-0" />
                  Начало в 09:00, окончание в 16:30
                </p>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-2xl p-6 border border-orange-200">
              <h4 className="text-lg font-bold text-orange-800 mb-3 flex items-center">
                <Coffee className="w-5 h-5 mr-2" />
                Кофе-брейки
              </h4>
              <div className="text-orange-700">
                <p className="mb-2">• Утренний кофе-брейк: 10:45 - 11:15</p>
                <p>• Послеобеденный кофе-брейк: 14:45 - 15:15</p>
              </div>
            </div>
          </div>
          
          {/* Schedule */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <Clock className="w-6 h-6 mr-3 text-blue-600" />
              Программа мероприятия
            </h3>
            
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-center p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${getEventColor(item.type)}`}
                >
                  <div className="w-16 text-center">
                    <span className="text-lg font-bold">
                      {item.time}
                    </span>
                  </div>
                  <div className="flex-1 ml-4">
                    <p className="font-semibold">
                      {item.event}
                    </p>
                  </div>
                  {item.type === 'break' && (
                    <Coffee className="w-5 h-5 ml-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}