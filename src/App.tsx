import React, { useState, useEffect } from 'react';
import { default as motion } from 'motion/react';
import { Droplet, Check, ShieldCheck, ArrowRight, Loader2, Star } from 'lucide-react';
import { productConfig } from './config';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'success'>('landing');

  useEffect(() => {
    // Controle simples de Rota via window.location para evitar deps extras, 
    // rodará no client-side como SPA.
    const path = window.location.pathname;
    if (path === '/success') {
      setCurrentPage('success');
    } else {
      setCurrentPage('landing');
    }
  }, []);

  if (currentPage === 'success') {
    return <SuccessPage />;
  }

  return <LandingPage />;
}

// === PÁGINA DE VENDAS ===
function LandingPage() {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: productConfig.name,
          price: productConfig.price,
          currency: productConfig.currency,
          image: productConfig.productImage,
          originUrl: window.location.origin,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Falha ao iniciar pagamento');
      }

      // Redireciona para o Stripe Checkout seguramrnte
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Houve um erro de conexão.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="bg-[#0F0F0F] text-[#E5E5E5] font-sans min-h-screen flex flex-col selection:bg-[#D4AF37] selection:text-black">
      
      {/* Header Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-8 border-b border-white/10 w-full z-10">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 bg-[#D4AF37] rounded-full"></div>
          <span className="font-serif italic text-2xl tracking-tighter">Mel D'Ouro</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium opacity-60">
          <a href="#" className="hover:opacity-100 transition-opacity">A Origem</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Colheitas</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Suporte</a>
        </div>
      </nav>

      {/* Main Section */}
      <main className="flex-1 flex flex-col lg:flex-row">
        
        {/* Product Info Section (Left) */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-4 inline-block self-start px-3 py-1 border border-[#D4AF37]/40 rounded-full">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">Edição da Semana</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-serif leading-[0.9] mb-6">
             {productConfig.name.split(' ')[0]} <br/> 
             <span className="italic text-[#D4AF37]">{productConfig.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          
          <p className="text-lg opacity-70 max-w-sm mb-10 leading-relaxed font-light">
            {productConfig.tagline} {productConfig.description}
          </p>

          <div className="flex items-end gap-6 mb-12">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Valor Único</span>
              <span className="text-4xl font-light">R$ {productConfig.price.toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="h-10 w-px bg-white/20 mb-1"></div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Entrega Imediata</span>
              <span className="text-sm italic">Acesso Exclusivo</span>
            </div>
          </div>

          <div className="space-y-4 max-w-sm">
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full py-5 flex items-center justify-center gap-3 bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs hover:bg-[#b8952b] transition-colors disabled:opacity-75"
            >
              {isCheckingOut ? (
                <><Loader2 className="w-4 h-4 animate-spin text-black" /> Conectando ao PIX / Card...</>
              ) : (
                'Garantir Minha Unidade'
              )}
            </button>
            {errorMsg && (
               <p className="text-red-400 text-xs text-center border border-red-500/30 bg-red-500/10 py-2">{errorMsg}</p>
            )}
            <div className="flex justify-between items-center px-2 opacity-40">
              <div className="flex gap-2 items-center">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[9px] uppercase tracking-tighter">Checkout Seguro PIX / Card</span>
              </div>
              <span className="text-[9px] uppercase tracking-tighter">Link via E-mail & WhatsApp</span>
            </div>
          </div>
          
          {/* Features */}
          <div className="mt-16 space-y-4 pt-4 border-t border-white/10 max-w-sm">
            {productConfig.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 pb-2">
                <span className="text-[#D4AF37] text-xs font-mono opacity-50">{(i+1).toString().padStart(2, '0')}</span>
                <span className="text-[11px] uppercase tracking-widest text-[#E5E5E5] opacity-80">{feature}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Weekly Art Canvas (Right) */}
        <div className="w-full lg:w-1/2 relative bg-[#1A1A1A] flex items-center justify-center p-8 md:p-12 min-h-[500px]">
          <div className="w-full h-full relative group">
            <div className="absolute inset-0 border border-white/5"></div>
            <div className="w-full h-full bg-gradient-to-tr from-[#121212] to-[#252525] flex items-center justify-center shadow-2xl relative overflow-hidden">
              
              {/* Product Image */}
              <div className="w-[85%] h-[85%] border border-[#D4AF37]/20 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-[#D4AF37]/40 transition-colors bg-[#111]">
                <img 
                  src={productConfig.productImage} 
                  alt="Arte do Produto" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:opacity-80 group-hover:mix-blend-normal transition-all duration-700"
                />
                 <div className="z-10 w-24 h-32 border-2 border-[#D4AF37]/40 mb-4 flex items-center justify-center bg-black/50 backdrop-blur-sm group-hover:scale-105 transition-transform duration-500">
                    <span className="text-[#D4AF37] text-4xl font-serif">M</span>
                 </div>
                 <span className="z-10 text-[10px] uppercase tracking-[0.4em] opacity-80 text-white bg-black/50 px-3 py-1 backdrop-blur-sm">Arte da Semana</span>
              </div>

              {/* Floating labels */}
              <div className="absolute top-8 left-8 bg-black/80 px-4 py-2 backdrop-blur-md border border-white/5">
                <span className="text-[11px] font-mono opacity-80">500G / PURA</span>
              </div>
              <div className="absolute bottom-8 right-8 bg-[#D4AF37] text-black px-4 py-2 shadow-lg">
                <span className="text-[11px] font-bold">100% ORGÂNICO</span>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer Bar */}
      <footer className="px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center border-t border-white/10 gap-4 mt-auto">
        <div className="text-[10px] opacity-40 uppercase tracking-widest text-center md:text-left">
          © {new Date().getFullYear()} Mel D'Ouro Boutique • Curadoria Semanal
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] opacity-40 uppercase tracking-widest">Sistema de Pagamento PIX/CARD Ativo</span>
        </div>
      </footer>

    </div>
  );
}

// === PÁGINA PÓS-COMPRA COM LIBERAÇÃO DA RECOMPENSA ===
function SuccessPage() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [customerEmail, setCustomerEmail] = useState('');

  useEffect(() => {
    // Ler session_id da URL enviada pelo Stripe
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');

    if (!sessionId) {
      setStatus('error');
      return;
    }

    // Verificar se a sessão é válida e foi paga no backend
    fetch(`/api/verify-session?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStatus('success');
          if (data.customer) setCustomerEmail(data.customer);
        } else {
          setStatus('error');
        }
      })
      .catch(() => {
        setStatus('error');
      });
  }, []);

  return (
    <div className="bg-[#0F0F0F] text-[#E5E5E5] font-sans min-h-screen flex items-center justify-center p-6 selection:bg-[#D4AF37] selection:text-black">
      <div className="bg-[#1A1A1A] max-w-lg w-full p-10 shadow-2xl border border-white/10 relative">
        
        {/* Accent Top Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

        {status === 'loading' && (
          <div className="flex flex-col items-center gap-4 py-8">
            <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
            <h2 className="text-2xl font-serif text-[#E5E5E5]">Localizando Registro...</h2>
            <p className="text-sm opacity-50 uppercase tracking-widest">Aguarde a validação</p>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="w-12 h-12 bg-red-900/20 text-red-500 border border-red-500/30 flex items-center justify-center mb-2">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif text-[#E5E5E5]">Registro Não Encontrado</h2>
            <p className="opacity-60 text-sm font-light leading-relaxed mb-4">
              Não conseguimos encontrar ou confirmar o pagamento no sistema.
              Por favor, verifique ou tente novamente.
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              className="border border-white/20 hover:bg-white/5 text-[#E5E5E5] px-6 py-3 text-xs uppercase tracking-widest transition-colors w-full"
            >
              Retornar ao Ínicio
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center gap-6 pt-4 text-center">
            <div className="w-16 h-16 border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.15)] bg-[#D4AF37]/5">
              <Check className="w-8 h-8" strokeWidth={2} />
            </div>
            
            <h2 className="text-3xl font-serif text-[#E5E5E5] italic">
              Acesso Liberado
            </h2>
            <p className="opacity-70 font-light leading-relaxed">
              Registro localizado e confirmado. Agradecemos sua curadoria da <span className="text-[#D4AF37] font-normal">{productConfig.name}</span>.
            </p>
            {customerEmail && (
              <p className="text-[10px] text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/10 py-1.5 px-4 mt-2 border border-[#D4AF37]/20">
                Reserva: {customerEmail}
              </p>
            )}

            <div className="w-full h-px bg-white/10 my-4"></div>
            
            <p className="text-sm opacity-50 font-light mb-2">
              Seu acesso especial e instruções pós-venda foram liberados:
            </p>

            <a 
              href={productConfig.postPurchaseLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#D4AF37] hover:bg-[#b8952b] text-black font-bold py-4 px-6 flex items-center justify-center gap-3 transition-colors text-xs uppercase tracking-widest"
            >
              <Star className="w-4 h-4" />
              {productConfig.postPurchaseActionText}
            </a>

          </div>
        )}

      </div>
    </div>
  );
}

