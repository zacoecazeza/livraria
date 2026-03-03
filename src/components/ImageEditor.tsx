import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Upload, Wand2, AlertCircle, Loader2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ImageEditor() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!image || !prompt) return;

    setIsProcessing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // Extract base64 data
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: `Edit this image based on the following request: ${prompt}. Return the edited image.`,
            },
          ],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setEditedImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        setError("A IA não retornou uma imagem editada. Tente um prompt diferente.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Ocorreu um erro ao processar a imagem.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section id="image-editor" className="py-20 bg-[#F5F2ED]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6E0D4] text-[#3D3D29] text-sm font-semibold mb-4">
            <Sparkles size={16} />
            <span>Ferramenta de IA</span>
          </div>
          <h2 className="text-4xl font-serif font-bold mb-4">Editor de Capas Inteligente</h2>
          <p className="text-[#5A5A40] max-w-2xl mx-auto">
            Personalize a capa do seu TCC ou Monografia usando nossa inteligência artificial. 
            Faça o upload de uma imagem e descreva as alterações que deseja.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Controls */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#E5E1D8]">
              <label className="block text-sm font-semibold text-[#3D3D29] mb-4">
                1. Upload da Imagem Base
              </label>
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="border-2 border-dashed border-[#D1C9B8] rounded-2xl p-8 text-center group-hover:border-[#3D3D29] transition-colors">
                  <Upload className="mx-auto mb-4 text-[#D1C9B8] group-hover:text-[#3D3D29] transition-colors" size={32} />
                  <p className="text-sm text-[#5A5A40]">
                    Clique ou arraste uma imagem aqui
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <label className="block text-sm font-semibold text-[#3D3D29] mb-4">
                  2. O que deseja alterar?
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: Adicione um filtro retrô, remova o fundo, adicione elementos acadêmicos..."
                  className="w-full p-4 rounded-xl border border-[#D1C9B8] focus:ring-2 focus:ring-[#3D3D29] focus:border-transparent outline-none min-h-[120px] text-sm"
                />
              </div>

              <button
                onClick={processImage}
                disabled={!image || !prompt || isProcessing}
                className="w-full mt-6 btn-primary flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Processando...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    Gerar Edição com IA
                  </>
                )}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-start gap-3"
                >
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p>{error}</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right: Preview */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#E5E1D8] flex flex-col">
            <label className="block text-sm font-semibold text-[#3D3D29] mb-4">
              Visualização
            </label>
            <div className="flex-1 min-h-[400px] bg-[#F9F8F6] rounded-2xl overflow-hidden relative border border-[#F0EDE8]">
              <AnimatePresence mode="wait">
                {!image && !editedImage && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-[#D1C9B8]"
                  >
                    <Sparkles size={48} className="mb-4 opacity-20" />
                    <p className="text-sm">Sua criação aparecerá aqui</p>
                  </motion.div>
                )}

                {image && !editedImage && (
                  <motion.div
                    key="original"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full w-full flex flex-col items-center justify-center p-4"
                  >
                    <img
                      src={image}
                      alt="Original"
                      className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <span className="mt-4 text-xs font-medium text-[#5A5A40] uppercase tracking-wider">Imagem Original</span>
                  </motion.div>
                )}

                {editedImage && (
                  <motion.div
                    key="edited"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full w-full flex flex-col items-center justify-center p-4"
                  >
                    <img
                      src={editedImage}
                      alt="Edited"
                      className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                    <div className="mt-4 flex items-center gap-4">
                      <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Editada por IA</span>
                      <a
                        href={editedImage}
                        download="capa-editada.png"
                        className="p-2 rounded-full bg-white border border-[#D1C9B8] hover:bg-[#F5F2ED] transition-colors"
                        title="Baixar imagem"
                      >
                        <Download size={16} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {isProcessing && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-20">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="animate-spin text-[#3D3D29]" size={40} />
                    <p className="text-sm font-medium text-[#3D3D29]">A IA está trabalhando...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
