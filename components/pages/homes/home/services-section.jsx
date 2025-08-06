'use client';
import Link from "next/link";

const ServicesSection = () => {
    return (
        <>
            {/* Services Cards Section */}
            <div className="services-cards-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-4 service-card">
                            <i className="fas fa-cog service-icon"></i>
                            <h4>Gestão de Sistemas</h4>
                            <p>Administração completa de infraestrutura tecnológica</p>
                            <Link href="/services" className="service-link">Saiba mais →</Link>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-4 service-card">
                            <i className="fas fa-shield-alt service-icon"></i>
                            <h4>Segurança Digital</h4>
                            <p>Proteção avançada para seus dados e sistemas</p>
                            <Link href="/services" className="service-link">Saiba mais →</Link>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-4 service-card">
                            <i className="fas fa-cloud service-icon"></i>
                            <h4>Soluções em Nuvem</h4>
                            <p>Migração e gestão de serviços cloud</p>
                            <Link href="/services" className="service-link">Saiba mais →</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Info Section with Image */}
            <div className="info-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 info-content">
                            <h3>Vamos nos conectar com seus clientes</h3>
                            <p>Nossa plataforma permite uma conexão direta e eficiente com seus clientes, oferecendo ferramentas avançadas de comunicação e gestão de relacionamento.</p>
                            <ul className="info-list">
                                <li><i className="fas fa-check"></i> Comunicação em tempo real</li>
                                <li><i className="fas fa-check"></i> Gestão de relacionamento</li>
                                <li><i className="fas fa-check"></i> Análise de dados</li>
                                <li><i className="fas fa-check"></i> Suporte 24/7</li>
                            </ul>
                            <div className="info-buttons">
                                <Link href="/contact" className="btn-info-primary">Começar agora</Link>
                                <Link href="/about" className="btn-info-secondary">Saiba mais</Link>
                            </div>
                        </div>
                        <div className="col-lg-6 info-image">
                            <img src="/assets/img/banner/banner-right-img.jpg" alt="Conecte-se com clientes" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="stats-section">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-lg-3 col-md-6 mb-4 stat-item">
                            <div className="stat-number">25,000+</div>
                            <div className="stat-label">Clientes Ativos</div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4 stat-item">
                            <div className="stat-number">3,200+</div>
                            <div className="stat-label">Projetos Concluídos</div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4 stat-item">
                            <div className="stat-number">20,000+</div>
                            <div className="stat-label">Horas de Suporte</div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4 stat-item">
                            <div className="stat-number">99.9%</div>
                            <div className="stat-label">Uptime Garantido</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ServicesSection;