import React, { useState } from 'react';
import { Tour, BookingDetails } from '../types';
import { X, Clock, MapPin, Gauge, CheckCircle, CreditCard, Loader2 } from 'lucide-react';
import BookingCalendar from './BookingCalendar';

interface TourModalProps {
  tour: Tour;
  onClose: () => void;
}

const TourModal: React.FC<TourModalProps> = ({ tour, onClose }) => {
  const [step, setStep] = useState<'info' | 'details' | 'payment' | 'success'>('info');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [guests, setGuests] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment API call
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
    }, 2000);
  };

  const totalPrice = tour.price * guests;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Image Mobile/Desktop */}
        <div className="h-48 sm:h-64 bg-gray-200 relative shrink-0">
          <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold font-display">{tour.title}</h2>
            <div className="flex items-center gap-4 text-sm sm:text-base mt-1 opacity-90">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {tour.location}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {tour.duration}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          
          {step === 'info' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Описание тура</h3>
                  <p className="text-slate-600 leading-relaxed">{tour.description}</p>
                </div>
                
                <div className="flex gap-4">
                   <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100 flex-1">
                      <div className="text-xs text-slate-500 uppercase font-semibold mb-1">Сложность</div>
                      <div className="flex items-center gap-2 text-slate-800 font-medium">
                        <Gauge className={`w-5 h-5 ${tour.difficulty === 'Легкий' ? 'text-green-500' : tour.difficulty === 'Средний' ? 'text-yellow-500' : 'text-red-500'}`} />
                        {tour.difficulty}
                      </div>
                   </div>
                   <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100 flex-1">
                      <div className="text-xs text-slate-500 uppercase font-semibold mb-1">Цена за чел.</div>
                      <div className="text-xl font-bold text-mountain-600">{tour.price.toLocaleString()} ₽</div>
                   </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Что включено?</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {tour.included.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                        <CheckCircle className="w-4 h-4 text-mountain-500 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Выберите дату</h3>
                <BookingCalendar tour={tour} onDateSelect={handleDateSelect} selectedDate={selectedDate} />
                <div className="mt-4 text-center">
                  <p className="text-sm text-slate-500">Выберите свободную дату (зеленую), чтобы продолжить бронирование.</p>
                </div>
              </div>
            </div>
          )}

          {step === 'details' && (
            <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-100">
               <button onClick={() => setStep('info')} className="text-sm text-slate-500 hover:text-mountain-600 mb-4 flex items-center gap-1">← Назад к календарю</button>
               <h3 className="text-xl font-bold text-slate-800 mb-6">Детали бронирования</h3>
               <form onSubmit={handleDetailsSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Дата</label>
                    <div className="p-3 bg-slate-100 rounded-lg text-slate-800 font-medium">
                      {selectedDate ? new Date(selectedDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }) : 'Выберите дату'}
                    </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Количество гостей</label>
                     <div className="flex items-center gap-4">
                       <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 text-xl font-medium">-</button>
                       <span className="text-xl font-bold w-8 text-center">{guests}</span>
                       <button type="button" onClick={() => setGuests(Math.min(10, guests + 1))} className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 text-xl font-medium">+</button>
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Ваше имя</label>
                     <input required type="text" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-mountain-500 focus:outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Иван Иванов" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                      <input required type="tel" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-mountain-500 focus:outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+7..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input required type="email" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-mountain-500 focus:outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="mail@example.com" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <div>
                      <div className="text-sm text-slate-500">Итого к оплате:</div>
                      <div className="text-2xl font-bold text-mountain-700">{totalPrice.toLocaleString()} ₽</div>
                    </div>
                    <button type="submit" className="bg-mountain-600 hover:bg-mountain-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                      Перейти к оплате
                    </button>
                  </div>
               </form>
            </div>
          )}

          {step === 'payment' && (
            <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-100 text-center">
               <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                 <CreditCard className="w-8 h-8" />
               </div>
               <h3 className="text-2xl font-bold text-slate-800 mb-2">Оплата заказа</h3>
               <p className="text-slate-500 mb-8">Сумма к списанию: <span className="font-bold text-slate-800">{totalPrice.toLocaleString()} ₽</span></p>
               
               {isProcessing ? (
                 <div className="flex flex-col items-center justify-center py-8">
                    <Loader2 className="w-12 h-12 text-mountain-500 animate-spin mb-4" />
                    <p className="text-slate-600">Обработка платежа...</p>
                 </div>
               ) : (
                 <div className="space-y-4">
                    <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 text-left">
                       <p className="text-xs text-slate-500 font-mono mb-1">ТЕСТОВЫЙ РЕЖИМ</p>
                       <p className="text-sm">Это симуляция оплаты. Деньги не будут списаны.</p>
                    </div>
                    <button onClick={handlePayment} className="w-full bg-slate-900 hover:bg-black text-white py-3 rounded-lg font-bold transition-colors shadow-lg shadow-mountain-500/20">
                      Оплатить картой
                    </button>
                    <button onClick={() => setStep('details')} className="w-full text-slate-500 py-2 text-sm hover:underline">
                      Отмена
                    </button>
                 </div>
               )}
            </div>
          )}

          {step === 'success' && (
             <div className="max-w-md mx-auto text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                   <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-slate-800 mb-4">Успешно!</h3>
                <p className="text-slate-600 mb-8 text-lg">
                  Ваш тур забронирован. Мы отправили подтверждение и билет на <b>{formData.email}</b>.
                </p>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-left mb-8 max-w-sm mx-auto">
                   <div className="flex justify-between mb-2">
                     <span className="text-slate-500">Тур:</span>
                     <span className="font-medium text-slate-800">{tour.title}</span>
                   </div>
                   <div className="flex justify-between mb-2">
                     <span className="text-slate-500">Дата:</span>
                     <span className="font-medium text-slate-800">{selectedDate}</span>
                   </div>
                   <div className="flex justify-between">
                     <span className="text-slate-500">Гостей:</span>
                     <span className="font-medium text-slate-800">{guests}</span>
                   </div>
                </div>
                <button onClick={onClose} className="bg-mountain-600 hover:bg-mountain-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                  Вернуться на главную
                </button>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default TourModal;