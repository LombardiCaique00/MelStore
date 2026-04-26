export const productConfig = {
  // Informações de Exibição do Produto
  name: "Mel Silvestre Ouro Prêmium",
  tagline: "Puro, Natural e Colhido com Amor",
  description: "Um mel silvestre 100% puro, colhido de forma artesanal e sustentável. Nosso Mel Ouro Prêmium possui uma textura aveludada e um sabor floral inconfundível, perfeito para fortalecer a imunidade, adoçar o seu dia a dia e cuidar de quem você ama.",
  
  // Imagens (Substitua as URLs para mudar a arte semanalmente)
  heroImage: "https://images.unsplash.com/photo-1587049352847-81a56d773c1c?q=80&w=1200&auto=format&fit=crop",
  productImage: "https://images.unsplash.com/photo-1620189507195-68309c04c4d0?q=80&w=600&auto=format&fit=crop",

  // Configuração de Pagamento
  price: 45.90, // Valor em reais (R$)
  currency: "brl", // Moeda 'brl' para Stripe (Pix, Cartão, Boleto)

  // Venda e Pós-Venda
  features: [
    "100% Natural, sem conservantes",
    "Colheita de floradas silvestres",
    "Rico em antioxidantes",
    "Produção ética e familiar"
  ],

  // Link que será liberado APÓS o pagamento ser confirmado
  // Exemplo: Pode ser um link para acompanhar o pedido, um PDF com receitas,
  // ou um formulário para coletar o endereço caso seja um delivery próprio.
  postPurchaseLink: "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20acabei%20de%20comprar%20o%20Mel%20Pr%C3%AAmium!%20Aqui%20est%C3%A1%20o%20meu%20comprovante.",
  postPurchaseActionText: "Falar com Atendimento no WhatsApp"
};
