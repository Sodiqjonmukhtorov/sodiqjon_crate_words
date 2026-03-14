import { useState, useMemo } from 'react';
import { Search, BookOpen, Eye, EyeOff, RefreshCw, X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WORDS, Word } from './constants';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showTranslations, setShowTranslations] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>('list');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredWords = useMemo(() => {
    return WORDS.filter(word => 
      word.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.uz.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.synonym.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % WORDS.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + WORDS.length) % WORDS.length);
  };

  const copyToClipboard = (word: Word, id: string) => {
    const text = `${word.en} - ${word.uz} (Synonym: ${word.synonym})`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif italic mb-4"
          >
            Leksika
          </motion.h1>
          <p className="text-sm uppercase tracking-widest opacity-60">So'z boyligini oshirish dasturi</p>
        </header>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
            <input
              type="text"
              placeholder="So'z qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 transition-all"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 rounded-full"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex gap-2 bg-white p-1 rounded-2xl border border-black/5">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-[#5A5A40] text-white shadow-md' : 'hover:bg-black/5'}`}
            >
              Ro'yxat
            </button>
            <button
              onClick={() => setViewMode('flashcard')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${viewMode === 'flashcard' ? 'bg-[#5A5A40] text-white shadow-md' : 'hover:bg-black/5'}`}
            >
              Flashcard
            </button>
          </div>
        </div>

        {/* List View */}
        <AnimatePresence mode="wait">
          {viewMode === 'list' ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-3"
            >
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setShowTranslations(!showTranslations)}
                  className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold opacity-60 hover:opacity-100 transition-opacity"
                >
                  {showTranslations ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {showTranslations ? "Tarjimani yashirish" : "Tarjimani ko'rsatish"}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {filteredWords.map((word, idx) => {
                  const id = `list-${word.en}-${idx}`;
                  return (
                    <motion.div
                      key={id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.01 }}
                      className="group bg-white p-6 rounded-3xl border border-black/5 hover:border-[#5A5A40]/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 relative"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-serif">{word.en}</h3>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(word, id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-black/5 opacity-0 group-hover:opacity-100 transition-all"
                            title="Nusxa olish"
                          >
                            {copiedId === id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 opacity-40" />}
                          </button>
                        </div>
                        <p className="text-xs font-mono uppercase tracking-tighter opacity-40 mt-1">
                          Synonym: <span className="text-[#5A5A40] font-bold">{word.synonym}</span>
                        </p>
                      </div>
                      <div className="flex-1 md:text-right">
                        <AnimatePresence>
                          {showTranslations && (
                            <motion.p
                              initial={{ opacity: 0, filter: 'blur(4px)' }}
                              animate={{ opacity: 1, filter: 'blur(0px)' }}
                              className="text-lg text-[#5A5A40] font-medium"
                            >
                              {word.uz}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
                {filteredWords.length === 0 && (
                  <div className="text-center py-20 opacity-40">
                    <BookOpen className="w-12 h-12 mx-auto mb-4" />
                    <p>Hech narsa topilmadi</p>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* Flashcard View */
            <motion.div
              key="flashcard"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center py-10"
            >
              <div 
                className="relative w-full max-w-md aspect-[4/3] cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-full h-full relative preserve-3d"
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden bg-white rounded-[40px] shadow-xl border border-black/5 flex flex-col items-center justify-center p-12 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(WORDS[currentCardIndex], 'flash-front');
                      }}
                      className="absolute top-6 right-6 p-2 rounded-xl hover:bg-black/5 transition-all"
                    >
                      {copiedId === 'flash-front' ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5 opacity-40" />}
                    </button>
                    <span className="text-xs uppercase tracking-[0.2em] opacity-30 mb-8">Inglizcha</span>
                    <h2 className="text-5xl font-serif mb-4">{WORDS[currentCardIndex].en}</h2>
                    <p className="text-sm opacity-40 italic">Bosib tarjimani ko'ring</p>
                  </div>

                  {/* Back */}
                  <div 
                    className="absolute inset-0 backface-hidden bg-[#5A5A40] text-white rounded-[40px] shadow-xl flex flex-col items-center justify-center p-12 text-center"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(WORDS[currentCardIndex], 'flash-back');
                      }}
                      className="absolute top-6 left-6 p-2 rounded-xl hover:bg-white/10 transition-all"
                    >
                      {copiedId === 'flash-back' ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 opacity-60" />}
                    </button>
                    <span className="text-xs uppercase tracking-[0.2em] opacity-60 mb-8">O'zbekcha</span>
                    <h2 className="text-4xl font-serif mb-6">{WORDS[currentCardIndex].uz}</h2>
                    <div className="pt-6 border-t border-white/20 w-full">
                      <p className="text-xs uppercase tracking-widest opacity-60 mb-2">Sinonim</p>
                      <p className="text-xl font-mono">{WORDS[currentCardIndex].synonym}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center gap-8 mt-12">
                <button
                  onClick={prevCard}
                  className="p-4 rounded-full bg-white border border-black/5 hover:bg-black/5 transition-all shadow-sm"
                >
                  <RefreshCw className="w-6 h-6 rotate-180" />
                </button>
                <div className="text-sm font-mono opacity-40">
                  {currentCardIndex + 1} / {WORDS.length}
                </div>
                <button
                  onClick={nextCard}
                  className="p-4 rounded-full bg-white border border-black/5 hover:bg-black/5 transition-all shadow-sm"
                >
                  <RefreshCw className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-20 pt-8 border-t border-black/5 text-center opacity-30 text-xs uppercase tracking-widest">
          &copy; 2026 Leksika App • Barcha so'zlar jamlandi
        </footer>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
}
