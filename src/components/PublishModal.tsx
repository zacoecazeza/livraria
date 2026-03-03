import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Upload, Book, DollarSign, FileText, Calendar, Hash, File as FileIcon, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { AcademicItem, Category } from '../types';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (item: AcademicItem) => void;
}

export default function PublishModal({ isOpen, onClose, onPublish }: PublishModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Livro');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [pages, setPages] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  
  // File states
  const [coverImage, setCoverImage] = useState<string>('https://picsum.photos/seed/newbook/400/600');
  const [coverFileName, setCoverFileName] = useState<string | null>(null);
  const [documentFile, setDocumentFile] = useState<{ name: string, type: string } | null>(null);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocumentFile({
        name: file.name,
        type: file.type
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: AcademicItem = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      author: 'Você',
      category,
      price: 0,
      description,
      pages: parseInt(pages),
      year: parseInt(year),
      coverImage,
      documentName: documentFile?.name,
      documentType: documentFile?.type
    };
    onPublish(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl p-10 max-h-[90vh] overflow-y-auto"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#D1C9B8] hover:text-[#3D3D29] transition-colors"
        >
          <X size={20} />
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold mb-2">Publicar Trabalho</h2>
          <p className="text-sm text-[#5A5A40]">Preencha os detalhes do seu livro, TCC ou monografia.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Título</label>
              <div className="relative">
                <Book className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D1C9B8]" size={18} />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm outline-none focus:border-[#3D3D29] transition-all"
                  placeholder="Ex: A Física Quântica no Cotidiano"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Categoria</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm outline-none focus:border-[#3D3D29] transition-all appearance-none"
              >
                <option value="Livro">Livro</option>
                <option value="TCC">TCC</option>
                <option value="Monografia">Monografia</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Páginas</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D1C9B8]" size={18} />
                <input
                  type="number"
                  value={pages}
                  onChange={(e) => setPages(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm outline-none focus:border-[#3D3D29] transition-all"
                  placeholder="100"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Ano de Publicação</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D1C9B8]" size={18} />
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm outline-none focus:border-[#3D3D29] transition-all"
                  placeholder="2024"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cover Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Capa (PNG, JPEG)</label>
              <div 
                onClick={() => coverInputRef.current?.click()}
                className="relative cursor-pointer group"
              >
                <input
                  type="file"
                  ref={coverInputRef}
                  onChange={handleCoverChange}
                  accept="image/png, image/jpeg"
                  className="hidden"
                />
                <div className="flex items-center gap-3 px-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm group-hover:border-[#3D3D29] transition-all">
                  {coverFileName ? (
                    <>
                      <CheckCircle2 className="text-emerald-500" size={18} />
                      <span className="text-[#3D3D29] truncate">{coverFileName}</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="text-[#D1C9B8]" size={18} />
                      <span className="text-[#D1C9B8]">Selecionar Capa</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Ficheiro (PDF, PPT, DOC)</label>
              <div 
                onClick={() => docInputRef.current?.click()}
                className="relative cursor-pointer group"
              >
                <input
                  type="file"
                  ref={docInputRef}
                  onChange={handleDocChange}
                  accept=".pdf, .ppt, .pptx, .doc, .docx"
                  className="hidden"
                />
                <div className="flex items-center gap-3 px-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm group-hover:border-[#3D3D29] transition-all">
                  {documentFile ? (
                    <>
                      <CheckCircle2 className="text-emerald-500" size={18} />
                      <span className="text-[#3D3D29] truncate">{documentFile.name}</span>
                    </>
                  ) : (
                    <>
                      <FileIcon className="text-[#D1C9B8]" size={18} />
                      <span className="text-[#D1C9B8]">Selecionar Ficheiro</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#D1C9B8]">Descrição / Sinopse</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 text-[#D1C9B8]" size={18} />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                className="w-full pl-12 pr-4 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-xl text-sm outline-none focus:border-[#3D3D29] transition-all min-h-[120px]"
                placeholder="Descreva brevemente o conteúdo do seu trabalho..."
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={!documentFile}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Publicar Agora
          </button>
        </form>
      </motion.div>
    </div>
  );
}
