
import React, { useState } from 'react';
import { getCoffeeRecommendation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [mood, setMood] = useState('');
  const [rec, setRec] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleRecommend = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    const result = await getCoffeeRecommendation(mood);
    setRec(result);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-amber-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
        >
          <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.674a1 1 0 00.951-.688l.603-1.81a1 1 0 00-.951-1.312H8.06a1 1 0 00-.951 1.312l.603 1.81a1 1 0 00.951.688zM4 11a9 9 0 0118 0v1h-1a9 9 0 00-16 0H4v-1z"></path></svg>
        </button>
      ) : (
        <div className="bg-white w-80 rounded-3xl shadow-2xl border border-stone-100 overflow-hidden flex flex-col animate-slide-up">
          <div className="bg-stone-900 p-4 text-white flex justify-between items-center">
            <span className="font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              F&F Barista AI
            </span>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="p-6">
            {!rec ? (
              <>
                <p className="text-sm text-stone-600 mb-4 font-medium">Tell me your current mood, and I'll suggest the perfect cup!</p>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="e.g. Sleepy morning, cozy rainy day..."
                    className="w-full px-4 py-2 text-sm border border-stone-200 rounded-xl focus:ring-1 focus:ring-amber-500 outline-none"
                    value={mood}
                    onChange={e => setMood(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && handleRecommend()}
                  />
                  <button 
                    onClick={handleRecommend}
                    disabled={loading || !mood}
                    className="w-full py-2 bg-amber-800 text-white rounded-xl text-sm font-bold disabled:opacity-50 hover:bg-amber-900 transition-colors"
                  >
                    {loading ? 'Thinking...' : 'Get Suggestion'}
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="bg-stone-50 p-4 rounded-2xl text-sm italic text-stone-700 leading-relaxed">
                  "{rec}"
                </div>
                <button 
                  onClick={() => {setRec(''); setMood('');}}
                  className="text-xs text-amber-700 font-bold uppercase tracking-wider hover:opacity-70"
                >
                  Ask something else
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
