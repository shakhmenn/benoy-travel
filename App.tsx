import React, { useState } from 'react';
import Hero from './components/Hero';
import { TOURS, COMPANY_INFO } from './constants';
import { Tour } from './types';
import TourModal from './components/TourModal';
import AiAssistant from './components/AiAssistant';
import { MapPin, Phone, Mail, Instagram, Send, AlertCircle, Menu, X } from 'lucide-react';

function App() {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50 selection:bg-mountain-200">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-40 w-full transition-all duration-300">
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
            {/* Logo */}
            <div className="font-display font-bold text-2xl tracking-wide text-white drop-shadow-md z-50">
              BENOY TRAVEL
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 font-medium text-white/90 drop-shadow-sm items-center">
              <a href="#tours" className="hover:text-white hover:scale-105 transition-all">Туры</a>
              <a href="#about" className="hover:text-white hover:scale-105 transition-all">О нас</a>
              <a href="#contacts" className="hover:text-white hover:scale-105 transition-all">Контакты</a>
              <a href="#contacts" className="ml-4 bg-white/20 backdrop-blur-md border border-white/40 px-6 py-2 rounded-full hover:bg-white hover:text-mountain-900 transition-all hover:shadow-lg">
                Связаться
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden z-50 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-mountain-900/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-8 text-white text-xl font-medium animate-in fade-in slide-in-from-top-5 duration-300">
             <a href="#tours" onClick={() => setIsMobileMenuOpen(false)}>Туры</a>
             <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>О нас</a>
             <a href="#contacts" onClick={() => setIsMobileMenuOpen(false)}>Контакты</a>
          </div>
        )}
      </nav>

      <Hero />

      {/* Stats Section */}
      <section id="about" className="bg-mountain-800 py-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2 font-display">5+</div>
            <div className="text-mountain-200 text-sm uppercase tracking-wider">Лет опыта</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2 font-display">3000+</div>
            <div className="text-mountain-200 text-sm uppercase tracking-wider">Туристов</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2 font-display">50+</div>
            <div className="text-mountain-200 text-sm uppercase tracking-wider">Маршрутов</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2 font-display">24/7</div>
            <div className="text-mountain-200 text-sm uppercase tracking-wider">Поддержка</div>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section id="tours" className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-mountain-600 font-bold tracking-widest text-sm uppercase mb-2 block">Выбирай сердцем</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-display mb-6">Наши направления</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Мы тщательно подобрали лучшие маршруты по Чечне и Дагестану, чтобы вы могли насладиться величием гор с максимальным комфортом и безопасностью.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {TOURS.map((tour) => (
            <div key={tour.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col relative transform hover:-translate-y-2">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-mountain-600" /> {tour.location}
                </div>
                <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg ${
                  tour.difficulty === 'Легкий' ? 'bg-green-100 text-green-700' : 
                  tour.difficulty === 'Средний' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {tour.difficulty}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-display leading-tight group-hover:text-mountain-700 transition-colors">
                  {tour.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                  {tour.shortDescription}
                </p>
                
                <div className="flex items-end justify-between mt-auto pt-6 border-t border-slate-50">
                   <div>
                     <span className="text-xs text-slate-400 block mb-1">Стоимость тура</span>
                     <span className="text-2xl font-bold text-mountain-800">{tour.price.toLocaleString()} ₽</span>
                   </div>
                   <button 
                    onClick={() => setSelectedTour(tour)}
                    className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-mountain-600 transition-all shadow-lg hover:shadow-mountain-600/30 active:scale-95"
                   >
                     Подробнее
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50 py-24 border-y border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-mountain-50 skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
           <div className="max-w-3xl mx-auto">
             <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-8 border border-slate-100">
                <AlertCircle className="w-5 h-5 text-mountain-500 mr-2" />
                <span className="text-sm text-slate-600 font-medium">Не нашли подходящий маршрут?</span>
             </div>
             <h2 className="text-4xl font-bold text-slate-900 mb-6 font-display">Индивидуальные туры под ключ</h2>
             <p className="text-slate-600 mb-10 leading-relaxed text-lg">
               Хотите особенный маршрут? Мы организуем для вас индивидуальное путешествие любой сложности. Корпоративные выезды, семейные туры или экспедиции в дикие места, где не ступала нога обычного туриста.
             </p>
             <a href="#contacts" className="inline-flex items-center bg-mountain-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-mountain-700 transition-all shadow-xl shadow-mountain-600/20 hover:-translate-y-1">
               Обсудить маршрут
             </a>
           </div>
        </div>
      </section>

      {/* Footer / Contacts */}
      <footer id="contacts" className="bg-slate-900 text-slate-300 py-20 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="space-y-6">
              <div className="font-display font-bold text-3xl tracking-wide text-white">BENOY TRAVEL</div>
              <p className="text-sm leading-relaxed opacity-80 max-w-xs">
                Организация премиальных туров в горы. Мы открываем Кавказ заново, сочетая дикую природу с высоким уровнем комфорта.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white text-lg mb-6">Контакты</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-mountain-600 transition-colors">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition-colors">{COMPANY_INFO.phone}</a>
                </li>
                <li className="flex items-center gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-mountain-600 transition-colors">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">{COMPANY_INFO.email}</a>
                </li>
                <li className="flex items-start gap-3 group">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-mountain-600 transition-colors shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="leading-tight pt-1">{COMPANY_INFO.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-lg mb-6">Соцсети</h4>
              <div className="flex gap-4">
                <a href={COMPANY_INFO.socials.instagram} className="bg-slate-800 hover:bg-pink-600 p-4 rounded-xl transition-all hover:-translate-y-1 text-white">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href={COMPANY_INFO.socials.telegram} className="bg-slate-800 hover:bg-blue-500 p-4 rounded-xl transition-all hover:-translate-y-1 text-white">
                  <Send className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
               <h4 className="font-bold text-white text-lg mb-6">Документы</h4>
               <ul className="space-y-2 text-sm opacity-60">
                 <li><a href="#" className="hover:text-white hover:underline">Политика конфиденциальности</a></li>
                 <li><a href="#" className="hover:text-white hover:underline">Договор оферты</a></li>
                 <li><a href="#" className="hover:text-white hover:underline">Реквизиты компании</a></li>
               </ul>
               <div className="mt-8 text-xs opacity-40">
                 © {new Date().getFullYear()} Benoy Travel.<br />Все права защищены.
               </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      {selectedTour && (
        <TourModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
      
      <AiAssistant />
    </div>
  );
}

export default App;