import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  ShoppingBag, 
  Filter, 
  ChevronRight, 
  Star, 
  BookMarked, 
  FileText, 
  GraduationCap,
  Menu,
  X,
  ArrowRight,
  User as UserIcon,
  LogOut,
  Plus,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ACADEMIC_ITEMS as INITIAL_ITEMS } from './data';
import { AcademicItem, Category, User } from './types';
import ImageEditor from './components/ImageEditor';
import AuthModal from './components/AuthModal';
import PublishModal from './components/PublishModal';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [items, setItems] = useState<AcademicItem[]>(INITIAL_ITEMS);
  const [activeCategory, setActiveCategory] = useState<Category | 'Todos'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<AcademicItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Auth & Publish State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesCategory = activeCategory === 'Todos' || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, items]);

  const handlePublish = (newItem: AcademicItem) => {
    setItems(prev => [newItem, ...prev]);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const categories: (Category | 'Todos')[] = ['Todos', 'Livro', 'TCC', 'Monografia'];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#3D3D29] rounded-xl flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">Livraria Acadêmica</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-[#5A5A40] hover:text-[#3D3D29] transition-colors">Início</a>
            <a href="#catalogo" className="text-sm font-medium text-[#5A5A40] hover:text-[#3D3D29] transition-colors">Catálogo</a>
            <a href="#image-editor" className="text-sm font-medium text-[#5A5A40] hover:text-[#3D3D29] transition-colors">Editor IA</a>
            
            {user ? (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsPublishModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#3D3D29] text-white text-sm font-medium rounded-full hover:bg-[#2A2A1C] transition-all"
                >
                  <Plus size={16} /> Publicar
                </button>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F5F2ED] rounded-full border border-[#E5E1D8]">
                  <UserIcon size={16} className="text-[#3D3D29]" />
                  <span className="text-xs font-semibold text-[#3D3D29]">{user.name.split(' ')[0]}</span>
                  <button onClick={handleLogout} className="ml-2 text-[#D1C9B8] hover:text-red-500 transition-colors">
                    <LogOut size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="text-sm font-bold text-[#3D3D29] hover:underline underline-offset-4"
              >
                Entrar / Cadastrar
              </button>
            )}

            <button className="relative p-2 text-[#3D3D29] hover:bg-[#F5F2ED] rounded-full transition-colors">
              <ShoppingBag size={22} />
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#3D3D29] text-white text-[10px] flex items-center justify-center rounded-full">0</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-[#3D3D29]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-[#E5E1D8] overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <a href="#" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Início</a>
                <a href="#catalogo" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Catálogo</a>
                <a href="#image-editor" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Editor IA</a>
                {!user ? (
                  <button 
                    onClick={() => { setIsAuthModalOpen(true); setIsMenuOpen(false); }}
                    className="text-lg font-medium text-left"
                  >
                    Entrar / Cadastrar
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => { setIsPublishModalOpen(true); setIsMenuOpen(false); }}
                      className="text-lg font-medium text-left text-[#3D3D29]"
                    >
                      Publicar Trabalho
                    </button>
                    <button 
                      onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                      className="text-lg font-medium text-left text-red-500"
                    >
                      Sair
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-40">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-[#E6E0D4] rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-[#F5F2ED] rounded-full blur-[120px]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6E0D4] text-[#3D3D29] text-sm font-semibold mb-6">
                <BookMarked size={16} />
                <span>Excelência Acadêmica</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-serif font-bold leading-[1.1] mb-8">
                Sua jornada <br />
                <span className="italic text-[#5A5A40]">intelectual</span> começa aqui.
              </h1>
              <p className="text-xl text-[#5A5A40] mb-10 max-w-lg leading-relaxed">
                Acesse os melhores livros, TCCs e monografias para impulsionar sua carreira acadêmica e profissional.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#catalogo" className="btn-primary flex items-center gap-2">
                  Explorar Catálogo <ChevronRight size={18} />
                </a>
                <a href="#image-editor" className="btn-secondary flex items-center gap-2">
                  Editor de Capas IA
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/library/800/1000" 
                  alt="Library" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl border border-[#E5E1D8] max-w-[240px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <Star size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">4.9/5.0</p>
                    <p className="text-[10px] text-[#5A5A40] uppercase tracking-wider">Avaliação Média</p>
                  </div>
                </div>
                <p className="text-xs text-[#5A5A40] leading-relaxed">
                  "O melhor acervo acadêmico que já utilizei. Qualidade impecável."
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalogo" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h2 className="text-4xl font-serif font-bold mb-4">Nosso Acervo</h2>
                <p className="text-[#5A5A40]">Explore milhares de títulos selecionados para você.</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D1C9B8]" size={20} />
                  <input 
                    type="text"
                    placeholder="Buscar por título ou autor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-6 py-3 bg-[#F9F8F6] border border-[#E5E1D8] rounded-full w-full md:w-[320px] focus:ring-2 focus:ring-[#3D3D29] focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                        activeCategory === cat 
                        ? 'bg-[#3D3D29] text-white' 
                        : 'bg-[#F5F2ED] text-[#5A5A40] hover:bg-[#E6E0D4]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="academic-card group cursor-pointer"
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="aspect-[3/4] overflow-hidden relative">
                      <img 
                        src={item.coverImage} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-1 text-amber-500 mb-2">
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                      </div>
                      <h3 className="text-lg font-serif font-bold mb-1 line-clamp-1">{item.title}</h3>
                      <p className="text-sm text-[#5A5A40] mb-4">{item.author}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-emerald-600">Grátis</span>
                        <button className="p-2 rounded-full bg-[#F5F2ED] text-[#3D3D29] hover:bg-[#3D3D29] hover:text-white transition-colors">
                          <Download size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredItems.length === 0 && (
              <div className="py-20 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#F5F2ED] text-[#D1C9B8] mb-6">
                  <Search size={40} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2">Nenhum resultado encontrado</h3>
                <p className="text-[#5A5A40]">Tente ajustar seus filtros ou busca.</p>
              </div>
            )}
          </div>
        </section>

        {/* Image Editor Section (Gemini Feature) */}
        <ImageEditor />

        {/* Features Section */}
        <section className="py-24 bg-[#3D3D29] text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <FileText className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-serif font-bold">Qualidade Certificada</h3>
                <p className="text-white/60 leading-relaxed">
                  Todos os trabalhos acadêmicos passam por uma revisão rigorosa antes de serem publicados em nossa plataforma.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-serif font-bold">Apoio ao Estudante</h3>
                <p className="text-white/60 leading-relaxed">
                  Oferecemos ferramentas exclusivas para auxiliar na formatação e apresentação dos seus trabalhos científicos.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <ShoppingBag className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-serif font-bold">Compra Segura</h3>
                <p className="text-white/60 leading-relaxed">
                  Transações criptografadas e acesso imediato ao conteúdo digital após a confirmação do pagamento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E5E1D8] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#3D3D29] rounded-lg flex items-center justify-center text-white">
                  <GraduationCap size={18} />
                </div>
                <span className="text-lg font-serif font-bold tracking-tight">Livraria Acadêmica</span>
              </div>
              <p className="text-sm text-[#5A5A40] leading-relaxed">
                A maior plataforma de compartilhamento e venda de conhecimento acadêmico do Brasil.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Categorias</h4>
              <ul className="space-y-4 text-sm text-[#5A5A40]">
                <li><a href="#" className="hover:text-[#3D3D29]">Livros Didáticos</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Trabalhos de Conclusão</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Monografias</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Artigos Científicos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Suporte</h4>
              <ul className="space-y-4 text-sm text-[#5A5A40]">
                <li><a href="#" className="hover:text-[#3D3D29]">Como Comprar</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Venda seu Trabalho</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-[#3D3D29]">Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Newsletter</h4>
              <p className="text-sm text-[#5A5A40] mb-4">Receba novidades e descontos exclusivos.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Seu e-mail" 
                  className="flex-1 px-4 py-2 bg-[#F9F8F6] border border-[#E5E1D8] rounded-lg text-sm outline-none focus:border-[#3D3D29]"
                />
                <button className="p-2 bg-[#3D3D29] text-white rounded-lg hover:bg-[#2A2A1C]">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E5E1D8] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#D1C9B8]">© 2024 Livraria Acadêmica. Todos os direitos reservados.</p>
            <div className="flex gap-6 text-xs text-[#D1C9B8]">
              <a href="#" className="hover:text-[#3D3D29]">Instagram</a>
              <a href="#" className="hover:text-[#3D3D29]">LinkedIn</a>
              <a href="#" className="hover:text-[#3D3D29]">Twitter</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          // ... (keep existing modal code)
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-[#3D3D29] hover:bg-white transition-colors shadow-sm"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-2/5 bg-[#F5F2ED] p-12 flex items-center justify-center">
                <img 
                  src={selectedItem.coverImage} 
                  alt={selectedItem.title} 
                  className="w-full max-w-[280px] aspect-[3/4] object-cover rounded-xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="w-full md:w-3/5 p-12 overflow-y-auto max-h-[80vh] md:max-h-none">
                <div className="inline-block px-3 py-1 bg-[#F5F2ED] text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                  {selectedItem.category}
                </div>
                <h2 className="text-3xl font-serif font-bold mb-2 leading-tight">{selectedItem.title}</h2>
                <p className="text-lg text-[#5A5A40] mb-8">{selectedItem.author}</p>
                
                <div className="grid grid-cols-3 gap-8 mb-8 pb-8 border-b border-[#E5E1D8]">
                  <div>
                    <p className="text-[10px] text-[#D1C9B8] uppercase tracking-wider mb-1">Páginas</p>
                    <p className="font-bold">{selectedItem.pages}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#D1C9B8] uppercase tracking-wider mb-1">Ano</p>
                    <p className="font-bold">{selectedItem.year}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#D1C9B8] uppercase tracking-wider mb-1">Idioma</p>
                    <p className="font-bold">Português</p>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-sm font-bold mb-3">Sinopse</h4>
                  <p className="text-[#5A5A40] text-sm leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="text-[10px] text-[#D1C9B8] uppercase tracking-wider mb-1">Preço</p>
                    <p className="text-3xl font-bold text-emerald-600">Grátis</p>
                  </div>
                  <button 
                    onClick={() => {
                      if (!user) {
                        setIsAuthModalOpen(true);
                      } else {
                        setIsCheckoutModalOpen(true);
                      }
                    }}
                    className="btn-primary flex-grow flex items-center justify-center gap-2"
                  >
                    <Download size={20} />
                    Baixar Grátis
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Auth & Publish Modals */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={setUser} 
      />
      <PublishModal 
        isOpen={isPublishModalOpen} 
        onClose={() => setIsPublishModalOpen(false)} 
        onPublish={handlePublish} 
      />
      {selectedItem && (
        <CheckoutModal
          isOpen={isCheckoutModalOpen}
          onClose={() => setIsCheckoutModalOpen(false)}
          item={selectedItem}
        />
      )}
    </div>
  );
}
