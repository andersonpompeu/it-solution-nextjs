const professionalsData = [
    {
        id: 'carlos-silva',
        name: 'Carlos Silva',
        profession: 'Eletricista Profissional',
        image: '/assets/img/team/team-1.jpg',
        rating: 4.9,
        reviews: 127,
        location: 'São Paulo, SP',
        projects: 150,
        experience: 8,
        satisfaction: 98,
        price: 'R$ 80',
        priceUnit: '/hora',
        description: 'Eletricista profissional com mais de 8 anos de experiência em instalações residenciais e comerciais. Especializado em sistemas elétricos modernos, automação residencial e energia solar. Formado em Engenharia Elétrica e certificado pelo CREA-SP. Atendo com pontualidade, qualidade e garantia em todos os serviços.',
        specialties: ['Instalação Residencial', 'Painel Solar', 'Automação Residencial', 'Manutenção Elétrica', 'Sistemas Industriais'],
        portfolio: [
            {
                title: 'Instalação Residencial',
                description: 'Instalação completa em casa de 200m²',
                image: '/assets/img/portfolio/portfolio-1.jpg'
            },
            {
                title: 'Painel Solar',
                description: 'Sistema de energia solar residencial',
                image: '/assets/img/portfolio/portfolio-2.jpg'
            },
            {
                title: 'Automação Residencial',
                description: 'Sistema de automação completo',
                image: '/assets/img/portfolio/portfolio-3.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Maria Santos',
                clientImage: '/assets/img/team/team-2.jpg',
                rating: 5,
                date: 'há 2 semanas',
                comment: 'Excelente profissional! Muito pontual e trabalho de qualidade.'
            },
            {
                clientName: 'João Pedro',
                clientImage: '/assets/img/team/team-3.jpg',
                rating: 5,
                date: 'há 1 mês',
                comment: 'Recomendo! Resolveu meu problema elétrico rapidamente.'
            }
        ]
    },
    {
        id: 'ana-costa',
        name: 'Ana Costa',
        profession: 'Encanadora Especialista',
        image: '/assets/img/team/team-2.jpg',
        rating: 4.8,
        reviews: 89,
        location: 'Rio de Janeiro, RJ',
        projects: 120,
        experience: 6,
        satisfaction: 96,
        price: 'R$ 70',
        priceUnit: '/hora',
        description: 'Encanadora especialista com 6 anos de experiência em instalações hidráulicas residenciais e comerciais. Especializada em reparos de emergência, instalação de sistemas de aquecimento e tratamento de água. Certificada e com garantia em todos os serviços.',
        specialties: ['Instalação Hidráulica', 'Reparos de Emergência', 'Sistemas de Aquecimento', 'Tratamento de Água', 'Desentupimento'],
        portfolio: [
            {
                title: 'Instalação Hidráulica',
                description: 'Sistema completo de encanamento',
                image: '/assets/img/portfolio/portfolio-4.jpg'
            },
            {
                title: 'Sistema de Aquecimento',
                description: 'Instalação de aquecedor solar',
                image: '/assets/img/portfolio/portfolio-5.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Carlos Mendes',
                clientImage: '/assets/img/team/team-4.jpg',
                rating: 5,
                date: 'há 1 semana',
                comment: 'Profissional muito competente e prestativa.'
            }
        ]
    },
    {
        id: 'pedro-oliveira',
        name: 'Pedro Oliveira',
        profession: 'Técnico em Ar Condicionado',
        image: '/assets/img/team/team-3.jpg',
        rating: 4.7,
        reviews: 156,
        location: 'Belo Horizonte, MG',
        projects: 200,
        experience: 10,
        satisfaction: 94,
        price: 'R$ 90',
        priceUnit: '/hora',
        description: 'Técnico especializado em ar condicionado com 10 anos de experiência. Atendo instalação, manutenção e reparo de sistemas de climatização residencial e comercial. Trabalho com todas as marcas e modelos, oferecendo garantia e suporte técnico.',
        specialties: ['Instalação de Ar Condicionado', 'Manutenção Preventiva', 'Reparo de Sistemas', 'Limpeza de Dutos', 'Refrigeração Industrial'],
        portfolio: [
            {
                title: 'Instalação Residencial',
                description: 'Sistema multi-split residencial',
                image: '/assets/img/portfolio/portfolio-6.jpg'
            },
            {
                title: 'Manutenção Comercial',
                description: 'Manutenção em escritório corporativo',
                image: '/assets/img/portfolio/portfolio-1.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Lucia Ferreira',
                clientImage: '/assets/img/team/team-5.jpg',
                rating: 5,
                date: 'há 3 dias',
                comment: 'Serviço impecável! Muito profissional e pontual.'
            },
            {
                clientName: 'Roberto Silva',
                clientImage: '/assets/img/team/team-6.jpg',
                rating: 4,
                date: 'há 2 semanas',
                comment: 'Bom atendimento e preço justo.'
            }
        ]
    },
    {
        id: 'fernanda-santos',
        name: 'Fernanda Santos',
        profession: 'Pintora Profissional',
        image: '/assets/img/team/team-4.jpg',
        rating: 4.9,
        reviews: 203,
        location: 'Salvador, BA',
        projects: 180,
        experience: 7,
        satisfaction: 97,
        price: 'R$ 60',
        priceUnit: '/hora',
        description: 'Pintora profissional com 7 anos de experiência em pintura residencial e comercial. Especializada em técnicas decorativas, texturas e acabamentos especiais. Trabalho com tintas de alta qualidade e ofereço consultoria em cores e design.',
        specialties: ['Pintura Residencial', 'Pintura Comercial', 'Texturas Decorativas', 'Acabamentos Especiais', 'Consultoria em Cores'],
        portfolio: [
            {
                title: 'Pintura Residencial',
                description: 'Casa completa com texturas',
                image: '/assets/img/portfolio/portfolio-2.jpg'
            },
            {
                title: 'Escritório Corporativo',
                description: 'Pintura comercial moderna',
                image: '/assets/img/portfolio/portfolio-3.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Marcos Almeida',
                clientImage: '/assets/img/team/team-1.jpg',
                rating: 5,
                date: 'há 5 dias',
                comment: 'Trabalho excepcional! Superou minhas expectativas.'
            }
        ]
    },
    {
        id: 'ricardo-lima',
        name: 'Ricardo Lima',
        profession: 'Marceneiro Especialista',
        image: '/assets/img/team/team-5.jpg',
        rating: 4.8,
        reviews: 134,
        location: 'Curitiba, PR',
        projects: 95,
        experience: 12,
        satisfaction: 95,
        price: 'R$ 85',
        priceUnit: '/hora',
        description: 'Marceneiro com 12 anos de experiência em móveis sob medida e restauração. Especializado em móveis planejados, restauração de antiguidades e projetos personalizados. Trabalho com madeiras nobres e ofereço design exclusivo.',
        specialties: ['Móveis Sob Medida', 'Restauração', 'Móveis Planejados', 'Design Personalizado', 'Madeiras Nobres'],
        portfolio: [
            {
                title: 'Cozinha Planejada',
                description: 'Projeto completo em madeira maciça',
                image: '/assets/img/portfolio/portfolio-4.jpg'
            },
            {
                title: 'Restauração Antiga',
                description: 'Restauro de móvel centenário',
                image: '/assets/img/portfolio/portfolio-5.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Patricia Costa',
                clientImage: '/assets/img/team/team-2.jpg',
                rating: 5,
                date: 'há 1 semana',
                comment: 'Artista! Transformou minha cozinha em algo incrível.'
            }
        ]
    },
    {
        id: 'lucas-pereira',
        name: 'Lucas Pereira',
        profession: 'Jardineiro Paisagista',
        image: '/assets/img/team/team-6.jpg',
        rating: 4.6,
        reviews: 78,
        location: 'Brasília, DF',
        projects: 110,
        experience: 5,
        satisfaction: 92,
        price: 'R$ 55',
        priceUnit: '/hora',
        description: 'Jardineiro paisagista com 5 anos de experiência em design e manutenção de jardins. Especializado em paisagismo sustentável, jardins verticais e sistemas de irrigação. Formado em Agronomia com foco em paisagismo.',
        specialties: ['Paisagismo', 'Jardins Verticais', 'Irrigação Automática', 'Plantas Ornamentais', 'Manutenção de Jardins'],
        portfolio: [
            {
                title: 'Jardim Residencial',
                description: 'Projeto paisagístico completo',
                image: '/assets/img/portfolio/portfolio-6.jpg'
            },
            {
                title: 'Jardim Vertical',
                description: 'Parede verde em apartamento',
                image: '/assets/img/portfolio/portfolio-1.jpg'
            }
        ],
        clientReviews: [
            {
                clientName: 'Sandra Oliveira',
                clientImage: '/assets/img/team/team-3.jpg',
                rating: 5,
                date: 'há 4 dias',
                comment: 'Meu jardim ficou lindo! Muito criativo e cuidadoso.'
            }
        ]
    }
];

export default professionalsData;