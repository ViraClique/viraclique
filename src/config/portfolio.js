export const portfolioCases = [
  {
    slug: 'negocios-locais',
    title: 'Negocios Locais em Alta',
    segment: 'Comercio Local',
    cover: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=1200&q=80',
    summary: 'Reposicionamento digital para atrair clientes da regiao com funil simples e previsivel.',
    challenge: 'Baixo volume de contatos qualificados e pouca recorrencia de vendas no WhatsApp.',
    approach: [
      'Refino de proposta de valor e identidade visual para campanha local.',
      'Landing page focada em conversao com prova social e CTA unico.',
      'Sequencia de conteudo com foco em alcance regional e oferta sazonal.'
    ],
    results: [
      'Aumento de 132% em leads em 60 dias.',
      'Queda de 28% no custo por contato.',
      'Agenda comercial preenchida por 5 semanas seguidas.'
    ],
    metrics: [
      { label: 'Leads', value: '+132%' },
      { label: 'CPL', value: '-28%' },
      { label: 'Tempo', value: '60 dias' }
    ]
  },
  {
    slug: 'ecommerce-conversao',
    title: 'E-commerce com Conversao Escalavel',
    segment: 'E-commerce',
    cover: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1200&q=80',
    summary: 'Estrutura de paginas e campanhas para aumentar taxa de conversao sem inflar investimento.',
    challenge: 'Muito trafego frio e baixa taxa de checkout concluido.',
    approach: [
      'Reorganizacao da arquitetura da home e paginas de categoria.',
      'Criacao de paginas de produto com narrativa de beneficio.',
      'Teste A/B de criativos, ofertas e prova social.'
    ],
    results: [
      'Crescimento de 41% na conversao do carrinho.',
      'Aumento de 37% no ticket medio.',
      'ROAS estabilizado acima de 5,2 em midia paga.'
    ],
    metrics: [
      { label: 'Conversao', value: '+41%' },
      { label: 'Ticket', value: '+37%' },
      { label: 'ROAS', value: '5.2x' }
    ]
  },
  {
    slug: 'autonomos-presenca',
    title: 'Autonomos com Presenca de Autoridade',
    segment: 'Profissionais',
    cover: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80',
    summary: 'Construcao de posicionamento para gerar confianca e agenda recorrente.',
    challenge: 'Perfil social ativo, mas sem constancia de pedidos e sem previsibilidade de receita.',
    approach: [
      'Pilares editoriais com foco em autoridade pratica.',
      'Pagina de servico com oferta de entrada e qualificador.',
      'Roteiro de atendimento para acelerar fechamento via WhatsApp.'
    ],
    results: [
      'Aumento de 3,1x em mensagens qualificadas.',
      'Melhora de 64% na taxa de fechamento.',
      'Fila de espera para consultorias premium.'
    ],
    metrics: [
      { label: 'Mensagens', value: '3.1x' },
      { label: 'Fechamento', value: '+64%' },
      { label: 'Ticket', value: '+22%' }
    ]
  },
  {
    slug: 'marca-pessoal',
    title: 'Marca Pessoal com Posicionamento Forte',
    segment: 'Branding',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80',
    summary: 'Estrategia de marca e conteudo para transformar especialista em referencia.',
    challenge: 'Percepcao inconsistente da marca e baixa lembranca em publico-chave.',
    approach: [
      'Narrativa de marca com manifesto, ton of voice e direcao visual.',
      'Sistema de conteudo com serie autoral e distribuicao multicanal.',
      'Landing de autoridade com captação para comunidade privada.'
    ],
    results: [
      'Aumento de 4x no alcance organico medio.',
      'Convites para palestras e collabs de marca.',
      'Base de leads qualificados com crescimento semanal.'
    ],
    metrics: [
      { label: 'Alcance', value: '4x' },
      { label: 'Leads', value: '+89%' },
      { label: 'Tempo', value: '90 dias' }
    ]
  }
];

export function getPortfolioCase(slug) {
  return portfolioCases.find((item) => item.slug === slug);
}
