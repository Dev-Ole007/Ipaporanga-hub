import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, Truck, Newspaper, Home, Search, MapPin, User, Star, 
  MessageCircle, Zap, Store, Calendar, ChevronRight, PlusCircle, X, 
  Settings, Moon, Sun, Hammer, Scissors, ArrowRight, Package, LogOut, 
  Edit3, Camera, ShoppingCart, Trash2, Phone, Send
} from 'lucide-react';

// --- DADOS REAIS ---

const IPAPORANGA_LOCATIONS = [
  "Sede (Centro)", "Distrito de Água Branca", "Distrito de Mulungu", 
  "Distrito de Sítio Araras", "Distrito de Cajás", "Distrito de Sacramento", 
  "Zona Rural", "Visitante"
];

const REAL_NEWS = [
  {
    id: 1,
    title: "Prefeitura apresenta novo fardamento escolar 2026",
    category: "Educação",
    date: "Hoje, 09:30",
    summary: "Durante a Jornada Pedagógica, foi apresentado o novo material.",
    content: "A Prefeitura Municipal de Ipaporanga realizou a entrega simbólica do novo fardamento escolar para o ano letivo de 2026. O evento ocorreu no Ginásio Poliesportivo e contou com a presença de pais, alunos e professores. O kit inclui fardamento completo, mochila e material didático atualizado. O prefeito destacou que 'investir na educação é investir no futuro do nosso sertão'.",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Inauguração da nova praça no centro",
    category: "Lazer",
    date: "Ontem",
    summary: "Novo espaço de convivência conta com área para crianças.",
    content: "A nova praça da Matriz foi totalmente reformada. Agora com iluminação em LED, novos bancos de madeira rústica e um playground para as crianças. Os quiosques foram padronizados para receber os comerciantes de lanches da cidade, impulsionando a economia noturna.",
    image: "https://images.unsplash.com/photo-1596484552993-9dd7c7423e1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Campanha de vacinação estendida",
    category: "Saúde",
    date: "26 Jan",
    summary: "Postos de saúde estarão abertos neste sábado.",
    content: "A Secretaria de Saúde informa que o dia D de vacinação foi um sucesso, mas para alcançar a meta, os postos da Sede e de Mulungu estarão abertos neste fim de semana. O foco é a atualização da caderneta de crianças e idosos.",
    image: "https://images.unsplash.com/photo-1632053009664-9cb68b209c25?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Campeonato Municipal de Futsal começa nesta sexta",
    category: "Esporte",
    date: "25 Jan",
    summary: "As equipes locais se enfrentam no ginásio poliesportivo.",
    content: "O campeonato mais aguardado do ano vai começar! 12 times disputam a taça da cidade. A abertura terá jogo festivo entre veteranos de Ipaporanga e Ararendá.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Previsão de boas chuvas anima agricultores",
    category: "Agricultura",
    date: "24 Jan",
    summary: "Meteorologia aponta para uma quadra invernosa acima da média.",
    content: "Os profetas da chuva e a FUNCEME concordam: 2026 será um ano de fartura. Os agricultores já começaram o preparo da terra para o plantio de milho e feijão.",
    image: "https://images.unsplash.com/photo-1473643783392-18cb9b646c0d?auto=format&fit=crop&q=80&w=800"
  }
];

const VANS_SCHEDULE = [
  { id: 1, route: "Ipaporanga ➝ Crateús", time: "06:00", company: "Cooperativa Local", price: 15.00, type: "Topic", details: "Sai da Praça da Matriz. Ar condicionado." },
  { id: 2, route: "Ipaporanga ➝ Crateús", time: "08:55", company: "Princesa dos Inhamuns", price: 9.40, type: "Ônibus", details: "Rodoviária. Poltronas reclináveis." },
  { id: 3, route: "Ipaporanga ➝ Crateús", time: "13:00", company: "Topic do Zé", price: 15.00, type: "Topic", details: "Pega passageiros no caminho." },
  { id: 4, route: "Ipaporanga ➝ Fortaleza", time: "22:00", company: "Princesa dos Inhamuns", price: 85.00, type: "Ônibus Leito", details: "Direto para rodoviária de Fortaleza." }
];

const STORES = [
  { id: 1, name: "Mercado Campeão", type: "Supermercado", rating: 4.9, image: "https://images.unsplash.com/photo-1604719312566-b7cb0463d338?auto=format&fit=crop&q=80&w=200", verified: true, promo: "Ofertas de Terça!" },
  { id: 2, name: "Açaí Ponto Certo", type: "Lanches & Açaí", rating: 4.8, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=200", verified: true, promo: "Entrega Grátis" },
  { id: 3, name: "Drogaria Central", type: "Farmácia", rating: 4.7, image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=200", verified: true, promo: null },
  { id: 4, name: "ConstruNorte", type: "Material de Construção", rating: 4.5, image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&q=80&w=200", verified: true, promo: null }
];

const SERVICES = [
  { id: 1, name: "Moto Táxi Rápido", category: "Transporte", subCategory: "Moto Táxi", phone: "(88) 99999-0001", rating: 5.0, image: "https://images.unsplash.com/photo-1558981806-ec527fa84c3d?auto=format&fit=crop&q=80&w=200" },
  { id: 2, name: "Salão da Maria", category: "Beleza", subCategory: "Cabelo & Unhas", phone: "(88) 99999-0003", rating: 4.9, image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=200" },
  { id: 3, name: "Barbearia do João", category: "Beleza", subCategory: "Barbeiro", phone: "(88) 99999-0004", rating: 4.8, image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=200" },
  { id: 4, name: "Zé Encanador", category: "Manutenção", subCategory: "Encanador", phone: "(88) 99999-0005", rating: 4.7, image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=200" },
  { id: 5, name: "Mestre de Obras Silva", category: "Construção", subCategory: "Pedreiro", phone: "(88) 99999-0006", rating: 4.6, image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=200" }
];

const MARKETPLACE_ITEMS = [
  { id: 1, title: "Moto Honda Fan 160", category: "Veículos", price: 12500, seller: "João Vendas", type: "individual", description: "Moto em perfeito estado, ano 2024, documento ok.", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=400" },
  { id: 2, title: "Terreno no Centro", category: "Imóveis", price: 45000, seller: "Imobiliária Local", type: "store", description: "Terreno medindo 10x20m, próximo à igreja matriz. Escriturado.", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400" },
  { id: 3, title: "Celular Xiaomi Note 12", category: "Eletrônicos", price: 1200, seller: "Eletrônicos Ipa", type: "store", description: "128GB, 6GB RAM, Novo na caixa com garantia.", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff23?auto=format&fit=crop&q=80&w=400" },
  { id: 4, title: "Queijo Coalho (Kg)", category: "Alimentos", price: 35, seller: "Fazenda S. José", type: "store", description: "Queijo fresco feito hoje pela manhã. Entregamos a partir de 2kg.", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=400" },
  { id: 5, title: "Casa para Alugar", category: "Aluguel", price: 600, seller: "Maria Imóveis", type: "store", description: "2 quartos, sala, cozinha e quintal. Bairro tranquilo.", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=400" },
  { id: 6, title: "Bolo de Pote", category: "Alimentos", price: 8, seller: "Doces da Ana", type: "individual", description: "Sabores: Chocolate, Morango e Ninho. Feito com amor.", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=400" }
];

// --- COMPONENTES AUXILIARES ---

const SertaoVerifiedBadge = () => (
  <div className="relative inline-flex items-center justify-center w-4 h-4 ml-1" title="Verificado Oficial">
    <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
    </div>
  </div>
);

const SectionTitle = ({ title, action, isDark, onAction }) => (
  <div className="flex justify-between items-center mb-4 px-4 mt-6">
    <h2 className={`text-xl font-bold ${isDark ? 'text-stone-100' : 'text-stone-800'}`}>{title}</h2>
    {action && <button onClick={onAction} className="text-orange-600 text-sm font-medium flex items-center hover:underline">{action} <ChevronRight size={16} /></button>}
  </div>
);

const Card = ({ children, className = "", isDark, onClick }) => (
  <div onClick={onClick} className={`${isDark ? 'bg-stone-800 border-stone-700' : 'bg-white border-stone-200'} rounded-2xl shadow-sm border overflow-hidden transition-all duration-300 ${onClick ? 'cursor-pointer active:scale-95' : ''} ${className}`}>
    {children}
  </div>
);

const formatPrice = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// --- CHAT DONA MARIA (CLÁSSICA) ---
const DonaMariaChat = ({ isOpen, onClose, isDark }) => {
  const [messages, setMessages] = useState([
    { role: 'maria', text: 'Oi meu filho! Senta aqui um pedacinho. Tá procurando o quê? Ouvi dizer que tem promoção boa de carne no mercado...' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    // Lógica da Dona Maria (Versão Engraçada)
    setTimeout(() => {
      let response = "Eita, meu filho, isso aí eu não tô sabendo direito. Mas pergunta pro Zé da Bodega que ele sabe!";
      const lowerInput = userMsg.toLowerCase();
      let recs = null;

      if ((lowerInput.includes('namorada') || lowerInput.includes('julia') || lowerInput.includes('júlia')) && (lowerInput.includes('presente') || lowerInput.includes('comprar'))) {
        response = 'Ai meu filho, ouvi da Dona Chica e da Dona Francisca agorinha mesmo que a sua namorada Júlia tá doida num vestido novo! Elas viram ela olhando um na vitrine ontem.';
        recs = [
          { title: "Vestido Florido", price: 89.90, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=200" },
          { title: "Gloss Labial", price: 15.00, image: "https://images.unsplash.com/photo-1627293774026-b9b5d20942c7?auto=format&fit=crop&q=80&w=200" },
          { title: "Fone Bluetooth", price: 60.00, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200" }
        ];
      } else if (lowerInput.includes('fome') || lowerInput.includes('comer') || lowerInput.includes('almoço')) {
        response = "Menino, pois vá no Açaí Ponto Certo que o menino lá capricha. Ouvi dizer que o queijo coalho da Fazenda São José tá fresquinho também!";
      } else if (lowerInput.includes('van') || lowerInput.includes('ônibus') || lowerInput.includes('fortaleza')) {
        response = "A Topic sai às 06:00 em ponto da praça, viu? Não se atrase não que o motorista não espera!";
      } else if (lowerInput.includes('notícia') || lowerInput.includes('fofoca') || lowerInput.includes('aconteceu')) {
        response = "Menino, tu não soube? O prefeito entregou os fardamentos hoje cedo. E a praça nova ficou uma lindeza, cheia de menino brincando.";
      }

      setMessages(prev => [...prev, { role: 'maria', text: response, recommendations: recs }]);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className={`w-full max-w-md h-[600px] rounded-3xl shadow-2xl flex flex-col overflow-hidden ${isDark ? 'bg-stone-800' : 'bg-stone-50'}`}>
        <div className="bg-orange-600 p-4 flex justify-between items-center text-white shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 opacity-10"><Sun size={120} /></div>
           <div className="flex items-center gap-3 relative z-10">
             <div className="w-12 h-12 bg-white rounded-full border-2 border-orange-200 overflow-hidden p-1">
                <div className="w-full h-full bg-stone-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👵</span>
                </div>
             </div>
             <div>
               <h3 className="font-bold text-lg">Dona Maria</h3>
               <p className="text-xs text-orange-100 flex items-center gap-1"><span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Na calçada agora</p>
             </div>
           </div>
           <button onClick={onClose} className="relative z-10 hover:bg-white/20 p-2 rounded-full"><X size={24} /></button>
        </div>

        <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${isDark ? 'bg-stone-900' : 'bg-[#fdfbf7]'}`} style={{ backgroundImage: 'radial-gradient(#d6d3d1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm shadow-sm relative ${
                msg.role === 'user' 
                  ? 'bg-orange-600 text-white rounded-tr-none' 
                  : `${isDark ? 'bg-stone-700 text-stone-100' : 'bg-white text-stone-800'} rounded-tl-none border border-stone-200`
              }`}>
                {msg.role === 'maria' && <span className="absolute -top-2 -left-2 text-xl">👵</span>}
                {msg.text}
              </div>
              
              {msg.recommendations && (
                <div className="mt-3 flex gap-2 overflow-x-auto w-full pb-2 scrollbar-hide pl-2">
                   {msg.recommendations.map((rec, rIdx) => (
                     <div key={rIdx} className={`min-w-[120px] p-2 rounded-xl border ${isDark ? 'bg-stone-800 border-stone-600' : 'bg-white border-stone-200'} shadow-sm bg-white`}>
                        <img src={rec.image} className="w-full h-24 object-cover rounded-lg mb-2 bg-stone-200" />
                        <p className={`text-xs font-bold truncate text-stone-800`}>{rec.title}</p>
                        <p className="text-xs text-green-600 font-bold">{formatPrice(rec.price)}</p>
                     </div>
                   ))}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className={`p-4 border-t ${isDark ? 'border-stone-700 bg-stone-800' : 'border-stone-200 bg-white'}`}>
           <div className={`flex items-center gap-2 rounded-full p-2 border ${isDark ? 'bg-stone-900 border-stone-700' : 'bg-stone-50 border-stone-200'}`}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Pergunte à Dona Maria..." 
                className={`flex-1 bg-transparent px-3 outline-none text-sm ${isDark ? 'text-white' : 'text-stone-800'}`} 
              />
              <button onClick={handleSend} className="bg-orange-600 text-white p-2.5 rounded-full hover:scale-105 transition-transform">
                <Send size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTE PRINCIPAL ---

export default function App() {
  // ...existing code...
}
