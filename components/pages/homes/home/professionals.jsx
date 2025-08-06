import Link from 'next/link';
import professionalsData from '@/components/data/professionals-data';

const ProfessionalsSection = () => {
    // Pegar apenas os primeiros 3 profissionais para exibir na home
    const featuredProfessionals = professionalsData.slice(0, 3);

    return (
        <>
            <div className="professionals__home section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xl-6">
                            <div className="professionals__home-title text-center">
                                <span className="subtitle-one">Nossos Profissionais</span>
                                <h2>Conecte-se com <span className="highlighted-two">Especialistas</span> Qualificados</h2>
                                <p>Encontre profissionais experientes e confiáveis para seus projetos</p>
                            </div>
                        </div>
                    </div>
                    <div className="row gy-4 justify-content-center">
                        {featuredProfessionals.map((professional) => (
                            <div className="col-lg-4 col-md-6" key={professional.id}>
                                <div className="professional-card">
                                    <div className="professional-image">
                                        <img src={professional.image} alt={professional.name} />
                                        <div className="status-badge online">Online</div>
                                    </div>
                                    
                                    <div className="professional-info">
                                        <h3 className="professional-name">{professional.name}</h3>
                                        <p className="professional-title">{professional.profession}</p>
                                        
                                        <div className="rating-info">
                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <i key={i} className={`fas fa-star ${i < Math.floor(professional.rating) ? 'filled' : ''}`}></i>
                                                ))}
                                            </div>
                                            <span className="rating-text">{professional.rating} ({professional.reviews})</span>
                                        </div>
                                        
                                        <div className="location-info">
                                            <i className="fas fa-map-marker-alt"></i>
                                            <span>{professional.location}</span>
                                        </div>
                                        
                                        <div className="stats-row">
                                            <div className="stat-item">
                                                <span className="stat-number">{professional.projects}</span>
                                                <span className="stat-label">Projetos</span>
                                            </div>
                                            <div className="stat-item">
                                                <span className="stat-number">{professional.experience}</span>
                                                <span className="stat-label">Anos</span>
                                            </div>
                                            <div className="stat-item">
                                                <span className="stat-number">{professional.satisfaction}%</span>
                                                <span className="stat-label">Satisfação</span>
                                            </div>
                                        </div>
                                        
                                        <div className="price-info">
                                            <span className="price">{professional.price}</span>
                                            <span className="price-unit">{professional.priceUnit}</span>
                                        </div>
                                        
                                        <div className="specialties-preview">
                                            {professional.specialties?.slice(0, 2).map((specialty, index) => (
                                                <span key={index} className="specialty-tag">{specialty}</span>
                                            ))}
                                            {professional.specialties?.length > 2 && (
                                                <span className="specialty-tag more">+{professional.specialties.length - 2}</span>
                                            )}
                                        </div>
                                        
                                        <div className="card-actions">
                                            <Link href={`/professionals/${professional.id}`} className="btn-view-profile">
                                                Ver Perfil
                                            </Link>
                                            <button className="btn-contact">
                                                <i className="fas fa-phone"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="row">
                        <div className="col-12 text-center mt-4">
                            <Link href="/professionals" className="btn-two">
                                Ver Todos os Profissionais<i className="fas fa-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProfessionalsSection;