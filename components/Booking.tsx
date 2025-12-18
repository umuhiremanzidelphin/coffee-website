
import React, { useState } from 'react';
import { BookingDetails } from '../types';

interface BookingProps {
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
}

const Booking: React.FC<BookingProps> = ({ isLoggedIn, onNavigateToAuth }) => {
  const [details, setDetails] = useState<BookingDetails>({
    date: '',
    time: '',
    guests: 2,
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      onNavigateToAuth();
      return;
    }
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => setSubmitted(false), 3000);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-16 flex items-center justify-center px-4">
        <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-md w-full border border-stone-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h2 className="text-3xl font-bold text-stone-800 mb-2">Booking Confirmed!</h2>
          <p className="text-stone-600">We've reserved your table. See you at F&F Coffee soon!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16 px-4 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
        <div className="relative h-64 md:h-auto">
          <img src="https://picsum.photos/seed/cafe/800/1200" alt="Cafe Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-stone-900/40 flex flex-col justify-end p-8">
            <h2 className="text-4xl font-bold text-white mb-2">Reserve a Table</h2>
            <p className="text-stone-200">Experience our serene atmosphere and premium blends in person.</p>
          </div>
        </div>
        
        <div className="p-8 lg:p-12">
          {!isLoggedIn && (
            <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 text-sm flex gap-3 items-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>Please log in to finalize your booking reservation.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  value={details.date}
                  onChange={e => setDetails({...details, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Time</label>
                <input 
                  type="time" 
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  value={details.time}
                  onChange={e => setDetails({...details, time: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Number of Guests</label>
              <select 
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all appearance-none"
                value={details.guests}
                onChange={e => setDetails({...details, guests: parseInt(e.target.value)})}
              >
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Special Notes (Optional)</label>
              <textarea 
                rows={3}
                placeholder="Any dietary requirements or special occasions?"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                value={details.note}
                onChange={e => setDetails({...details, note: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
            >
              {isLoggedIn ? 'Book Table Now' : 'Login to Book'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
