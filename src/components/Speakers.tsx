import React from 'react';
import { Linkedin, Twitter, Globe } from 'lucide-react';

export default function Speakers() {
  const speakers = [
    {
      name: 'Владимир Посмыгаев',
      title: 'Ведущий эксперт по техническому профайлингу',
      topic: 'Бесконтактные технологии профайлинга',
      bio: 'Эксперт в области технического профайлинга с многолетним опытом',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Олжас Рымжанов',
      title: 'Специалист по цифровым инновациям',
      topic: 'Инновации в области цифровых технологий',
      bio: 'Эксперт по внедрению цифровых решений и инновационных технологий',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      social: { linkedin: '#', website: '#' }
    },
    {
      name: 'Елена Сидорова',
      title: 'Head of Innovation, StartupLab',
      topic: 'Стартап-экосистема в России',
      bio: 'Инвестор и ментор, помогла запустить 200+ стартапов',
      avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      social: { twitter: '#', website: '#' }
    },
    {
      name: 'Дмитрий Козлов',
      title: 'Security Expert, CyberGuard',
      topic: 'Кибербезопасность в эпоху IoT',
      bio: 'Эксперт по информационной безопасности, сертифицированный этический хакер',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      social: { linkedin: '#', twitter: '#' }
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Спикеры
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Встречайте экспертов, которые поделятся своим опытом и знаниями
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="relative mb-6">
                <img
                  src={speaker.avatar}
                  alt={speaker.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {speaker.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-3">
                  {speaker.title}
                </p>
                <p className="text-purple-600 font-medium mb-4 text-sm">
                  {speaker.topic}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {speaker.bio}
                </p>
                
                <div className="flex justify-center gap-3">
                  {speaker.social.linkedin && (
                    <a href={speaker.social.linkedin} className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {speaker.social.twitter && (
                    <a href={speaker.social.twitter} className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {speaker.social.website && (
                    <a href={speaker.social.website} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors">
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}