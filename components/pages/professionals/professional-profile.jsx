'use client';
import { useState } from 'react';
import Link from 'next/link';
import servicesData from '../../data/services-data';

const ProfessionalProfile = ({ professional }) => {
    const [activeTab, setActiveTab] = useState('sobre');

    if (!professional) {
        return <div>Profissional não encontrado</div>;
    }

    // Função para mapear serviços relacionados baseado na profissão
    const getRelatedServices = (profession) => {
        const serviceMapping = {
            'Eletricista Profissional': ['app-development', 'network-analysis', 'software-planning'],
            'Encanadora Especialista': ['data-analytics', 'software-planning', 'network-analysis'],
            'Técnico em Ar Condicionado': ['network-analysis', 'app-development', 'cyber-security'],
            'Pintora Profissional': ['app-development', 'software-planning', 'data-analytics'],
            'Marceneiro Especialista': ['software-planning', 'app-development', 'data-analytics'],
            'Jardineiro Paisagista': ['data-analytics', 'network-analysis', 'app-development']
        };
        
        const relatedServiceIds = serviceMapping[profession] || ['data-analytics', 'app-development', 'network-analysis'];
        return servicesData.filter(service => relatedServiceIds.includes(service.id));
    };

    const relatedServices = getRelatedServices(professional.profession);

    return (
        <>
            <div className="professional-profile section-padding">
                <div className="container">
                    <div className="row">
                        {/* Header com botão voltar */}
                        <div className="col-12 mb-4">
                            <Link href="/professionals" className="back-button">
                                <i className="fas fa-arrow-left"></i> Voltar
                            </Link>
                        </div>
                        
                        {/* Perfil do profissional */}
                        <div className="col-lg-4">
                            <div className="professional-card">
                                <div className="professional-avatar">
                                    <img src={professional.image} alt={professional.name} />
                                    <div className="status-indicator online"></div>
                                </div>
                                
                                <div className="professional-info">
                                    <h2>{professional.name}</h2>
                                    <p className="profession">{professional.profession}</p>
                                    
                                    <div className="rating-section">
                                        <div className="stars">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className={`fas fa-star ${i < professional.rating ? 'filled' : ''}`}></i>
                                            ))}
                                        </div>
                                        <span className="rating-text">{professional.rating} • ({professional.reviews} avaliações)</span>
                                    </div>
                                    
                                    <div className="location">
                                        <i className="fas fa-map-marker-alt"></i>
                                        <span>{professional.location}</span>
                                    </div>
                                </div>
                                
                                <div className="stats-grid">
                                    <div className="stat-item">
                                        <div className="stat-number">{professional.projects}+</div>
                                        <div className="stat-label">Projetos</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-number">{professional.experience}</div>
                                        <div className="stat-label">Anos</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-number">{professional.satisfaction}%</div>
                                        <div className="stat-label">Satisfação</div>
                                    </div>
                                </div>
                                
                                <div className="pricing-info">
                                    <span className="price-label">A partir de</span>
                                    <div className="price">{professional.price}</div>
                                    <span className="price-unit">{professional.priceUnit}</span>
                                </div>
                                
                                <div className="action-buttons">
                                    <button className="btn-primary-full">
                                        <i className="fas fa-handshake"></i> Contratar
                                    </button>
                                    <button className="btn-secondary-full">
                                        <i className="fas fa-comments"></i> Chat
                                    </button>
                                    <button className="btn-tertiary-full">
                                        <i className="fas fa-video"></i> Videochamada
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {/* Conteúdo principal */}
                        <div className="col-lg-8">
                            <div className="professional-content">
                                {/* Tabs de navegação */}
                                <div className="content-tabs">
                                    <button 
                                        className={`tab-button ${activeTab === 'sobre' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('sobre')}
                                    >
                                        Sobre
                                    </button>
                                    <button 
                                        className={`tab-button ${activeTab === 'portfolio' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('portfolio')}
                                    >
                                        Portfólio
                                    </button>
                                    <button 
                                        className={`tab-button ${activeTab === 'avaliacoes' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('avaliacoes')}
                                    >
                                        Avaliações
                                    </button>
                                </div>
                                
                                {/* Conteúdo das tabs */}
                                <div className="tab-content">
                                    {activeTab === 'sobre' && (
                                        <div className="about-content">
                                            <h3>Sobre o Profissional</h3>
                                            <p>{professional.description}</p>
                                            
                                            <h4>Especialidades</h4>
                                            <div className="specialties">
                                                {professional.specialties?.map((specialty, index) => (
                                                    <span key={index} className="specialty-tag">{specialty}</span>
                                                ))}
                                            </div>
                                            
                                            <h4>Experiência</h4>
                                            <p>{professional.experience} anos de experiência em {professional.profession.toLowerCase()}</p>
                                        </div>
                                    )}
                                    
                                    {activeTab === 'portfolio' && (
                                        <div className="portfolio-content">
                                            <h3>Portfólio</h3>
                                            <div className="portfolio-grid">
                                                {professional.portfolio?.map((item, index) => (
                                                    <div key={index} className="portfolio-item">
                                                        <img src={item.image} alt={item.title} />
                                                        <div className="portfolio-overlay">
                                                            <h5>{item.title}</h5>
                                                            <p>{item.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {activeTab === 'avaliacoes' && (
                                        <div className="reviews-content">
                                            <h3>Avaliações dos Clientes</h3>
                                            <div className="reviews-list">
                                                {professional.clientReviews?.map((review, index) => (
                                                    <div key={index} className="review-item">
                                                        <div className="review-header">
                                                            <div className="client-info">
                                                                <img src={review.clientImage} alt={review.clientName} className="client-avatar" />
                                                                <div>
                                                                    <h5>{review.clientName}</h5>
                                                                    <span className="review-date">{review.date}</span>
                                                                </div>
                                                            </div>
                                                            <div className="review-rating">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <i key={i} className={`fas fa-star ${i < review.rating ? 'filled' : ''}`}></i>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <p className="review-text">{review.comment}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Seção de Serviços Relacionados */}
            <div className="related-services section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="section-title text-center mb-5">
                                <h2>Serviços Relacionados</h2>
                                <p>Explore outros serviços que podem interessar você</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {relatedServices.map((service, index) => {
                            // Mapear dados fictícios de profissionais para cada serviço
                            const serviceProfessionals = [
                                {
                                    name: 'João Silva',
                                    image: '/assets/img/team/team-1.jpg',
                                    rating: 4.8,
                                    reviews: 127,
                                    location: 'São Paulo, SP',
                                    price: 'R$ 150',
                                    category: 'Elétrica'
                                },
                                {
                                    name: 'Maria Santos',
                                    image: '/assets/img/team/team-2.jpg',
                                    rating: 4.9,
                                    reviews: 203,
                                    location: 'Rio de Janeiro, RJ',
                                    price: 'R$ 100',
                                    category: 'Hidráulica'
                                },
                                {
                                    name: 'Carlos Oliveira',
                                    image: '/assets/img/team/team-3.jpg',
                                    rating: 4.7,
                                    reviews: 89,
                                    location: 'Belo Horizonte, MG',
                                    price: 'R$ 200',
                                    category: 'Pintura'
                                }
                            ];
                            
                            const serviceProf = serviceProfessionals[index % serviceProfessionals.length];
                            
                            return (
                                <div key={service.id} className="col-lg-4 col-md-6 mb-4">
                                    <div className="service-professional-card">
                                        <div className="service-image-container">
                                            <img src={serviceProf.image} alt={serviceProf.name} className="service-professional-image" />
                                            <div className="service-category-tag">{serviceProf.category}</div>
                                        </div>
                                        <div className="service-professional-content">
                                            <h4 className="service-professional-name">{serviceProf.name}</h4>
                                            <div className="service-rating">
                                                <div className="stars">
                                                    {[...Array(5)].map((_, i) => (
                                                        <i key={i} className={`fas fa-star ${i < Math.floor(serviceProf.rating) ? 'filled' : ''}`}></i>
                                                    ))}
                                                </div>
                                                <span className="rating-text">{serviceProf.rating} ({serviceProf.reviews})</span>
                                            </div>
                                            <div className="service-location">
                                                <i className="fas fa-map-marker-alt"></i>
                                                <span>{serviceProf.location}</span>
                                            </div>
                                            <div className="service-price-section">
                                                <span className="service-price-label">A partir de</span>
                                                <div className="service-price">{serviceProf.price}</div>
                                            </div>
                                            <Link href={`/services/${service.id}`} className="btn-service-details">
                                                Ver Detalhes
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProfessionalProfile;