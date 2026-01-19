-- Inserir planos padrão (você precisará substituir os stripe_price_id pelos IDs reais do Stripe)
-- IMPORTANTE: Antes de rodar esta migration, crie os produtos e preços no Stripe Dashboard
-- e substitua os valores 'price_...' abaixo pelos IDs reais

INSERT INTO subscription_plans (name, price, stripe_price_id, features)
VALUES 
  (
    'Básico',
    97.00,
    'price_basic_monthly', -- Substituir pelo ID real do Stripe
    '["Gestão de redes sociais", "Publicação de conteúdo", "Análise básica de métricas", "Suporte por email"]'::jsonb
  ),
  (
    'Premium',
    197.00,
    'price_premium_monthly', -- Substituir pelo ID real do Stripe
    '["Tudo do plano Básico", "Gestão completa de campanhas", "Análise avançada de métricas", "Suporte prioritário", "Estratégias personalizadas", "Relatórios mensais detalhados"]'::jsonb
  )
ON CONFLICT (stripe_price_id) DO NOTHING;
