import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Download, Loader2, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { AcademicItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: AcademicItem;
}

type CheckoutStep = 'confirmation' | 'processing' | 'success';

export default function CheckoutModal({ isOpen, onClose, item }: CheckoutModalProps) {
  const [step, setStep] = useState<CheckoutStep>('confirmation');

  if (!isOpen) return null;

  const handleConfirm = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 1500);
  };

  const handleDownload = () => {
    // Mock download logic
    const link = document.createElement('a');
    link.href = '#'; // In a real app, this would be the file URL
    link.download = item.documentName || `${item.title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl p-10"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#D1C9B8] hover:text-[#3D3D29] transition-colors"
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {step === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-serif font-bold mb-2">Confirmar Download</h2>
                <p className="text-sm text-[#5A5A40]">Este recurso é gratuito para membros cadastrados.</p>
              </div>

              <div className="bg-[#F5F2ED] p-6 rounded-2xl mb-8 flex items-center gap-4">
                <img 
                  src={item.coverImage} 
                  alt={item.title} 
                  className="w-16 h-20 object-cover rounded-lg shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-[#3D3D29] line-clamp-1">{item.title}</h4>
                  <p className="text-xs text-[#5A5A40] mb-1">{item.author}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded uppercase">Grátis</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-5 rounded-2xl border-2 border-[#E5E1D8] bg-[#F9F8F6] flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FileText className="text-[#3D3D29]" size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Ficheiro Acadêmico</p>
                    <p className="text-[10px] text-[#5A5A40] uppercase tracking-wider">Pronto para descarga</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleConfirm}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2"
              >
                Confirmar e Baixar <Download size={18} />
              </button>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="py-20 flex flex-col items-center justify-center text-center"
            >
              <Loader2 className="animate-spin text-[#3D3D29] mb-6" size={64} />
              <h3 className="text-2xl font-serif font-bold mb-2">Preparando Ficheiro</h3>
              <p className="text-[#5A5A40]">Aguarde enquanto preparamos o seu documento...</p>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-10 flex flex-col items-center justify-center text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-2">Tudo Pronto!</h3>
              <p className="text-[#5A5A40] mb-10">
                O seu ficheiro está pronto. Clique no botão abaixo para iniciar a descarga.
              </p>

              <div className="w-full space-y-4">
                <button 
                  onClick={handleDownload}
                  className="w-full bg-emerald-600 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all"
                >
                  <Download size={20} /> Baixar Agora
                </button>
                <button 
                  onClick={onClose}
                  className="w-full text-[#5A5A40] font-medium hover:text-[#3D3D29] transition-colors"
                >
                  Voltar à Livraria
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
