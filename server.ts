import express from 'express';
import { createServer as createViteServer } from 'vite';
import Stripe from 'stripe';
import * as path from 'path';

// O backend inicializa o Stripe para pagamentos reais
// Se a chave não existir, inicializamos sem erro imediatamente, mas a rota de compra falhará
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || '';
const stripe = new Stripe(STRIPE_KEY, {
  apiVersion: '2025-01-27.acacia', // Usando latest api version fallback
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // === ROTAS DO GATEWAY DE PAGAMENTO ===

  // Rota para criar a sessão de checkout
  app.post('/api/checkout', async (req, res) => {
    try {
      if (!STRIPE_KEY || STRIPE_KEY.startsWith('sk_test_...')) {
        return res.status(400).json({ 
          error: 'Stripe não configurado! Por favor, adicione sua STRIPE_SECRET_KEY nos Secrets do ambiente.' 
        });
      }

      const { name, price, currency, image, originUrl } = req.body;

      // Conversão de valor para centavos (Stripe usa centavos/menor unidade)
      const unit_amount = Math.round(price * 100);

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card', 'boleto'], 
        // Nota: O Stripe permite habilitar Pix pelo dashboard deles.
        line_items: [
          {
            price_data: {
              currency,
              product_data: {
                name,
                images: [image],
              },
              unit_amount,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        // O cliente será redirecionado para esta página na sua aplicação se o pagamento faturar
        success_url: `${originUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${originUrl}/`,
      });

      res.json({ url: session.url });
    } catch (e: any) {
      console.error('Checkout error:', e);
      res.status(500).json({ error: e.message });
    }
  });

  // Rota para verificar o status do pagamento após o sucesso
  app.get('/api/verify-session', async (req, res) => {
    try {
      const { session_id } = req.query;
      if (!session_id) {
        return res.status(400).json({ error: 'Missing session_id' });
      }

      const session = await stripe.checkout.sessions.retrieve(session_id as string);
      
      if (session.payment_status === 'paid') {
        res.json({ success: true, customer: session.customer_details?.email });
      } else {
        res.json({ success: false, status: session.payment_status });
      }
    } catch (e: any) {
      console.error('Verify error:', e);
      res.status(500).json({ error: e.message });
    }
  });

  // === VITE MIDDLEWARE ===
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Para Deploy em Produção (Cloud Run / Vercel com Edge Proxy)
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
