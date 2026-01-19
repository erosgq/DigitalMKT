const testimonials = [
  {
    name: 'Maria Silva',
    role: 'CEO, TechStart',
    content:
      'O serviço de marketing digital transformou completamente a presença online da nossa empresa. Aumentamos nossas vendas em 300% em apenas 3 meses.',
    avatar: '👤',
  },
  {
    name: 'João Santos',
    role: 'Fundador, Loja Online',
    content:
      'Finalmente encontrei uma equipe que entende de verdade o que o meu negócio precisa. Os resultados falam por si só - clientes mais engajados e vendas crescendo.',
    avatar: '👤',
  },
  {
    name: 'Ana Costa',
    role: 'Diretora, Consultoria ABC',
    content:
      'A dedicação da equipe é impressionante. Eles não apenas gerenciam nossas redes sociais, mas criam estratégias personalizadas que realmente fazem a diferença.',
    avatar: '👤',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 sm:py-40 lg:py-52 bg-graphite w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-3xl w-full text-center mb-20 lg:mb-28 block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="mt-8 text-xl leading-8 text-ice-white/70">
            Centenas de empresas confiam nos nossos serviços para crescer online.
          </p>
        </div>
        <div className="mx-auto max-w-7xl w-full block">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {testimonials.map((testimonial, index) => (
              <figure
                key={index}
                className="flex flex-col bg-gray-lead/30 rounded-xl border border-gold/10 p-10 lg:p-12 shadow-card hover:border-gold/30 transition-all duration-300"
              >
                <div className="text-5xl mb-8">{testimonial.avatar}</div>
                <blockquote className="flex-1">
                  <p className="text-lg leading-7 text-ice-white/90 mb-10">
                    "{testimonial.content}"
                  </p>
                </blockquote>
                <figcaption className="border-t border-gold/20 pt-8">
                  <div className="font-bold text-ice-white text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-ice-white/60 mt-1">{testimonial.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
