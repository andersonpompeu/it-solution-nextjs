import banner1 from "../../../../public/assets/img/banner/banner-right-img.jpg";
import bannerShape from "../../../../public/assets/img/shape/banner-shape.png";
import Link from "next/link";

const BannerOne = () => {
    return (
            <>
            <div className="banner__one modern-banner"> 
                <div className="banner-shape">
                    <div className="shape banner-shape-1"></div>
                    <div className="shape banner-shape-2"></div>
                    <div className="shape banner-shape-3"></div>
                    <div className="shape banner-shape-4"></div>
                    <img className="shape banner-shape-5" src={bannerShape.src} alt="image" />
                    <div className="shape banner-shape-7"></div>
                    <div className="shape banner-shape-6"></div>
                    <div className="floating-elements">
                        <div className="floating-circle circle-1"></div>
                        <div className="floating-circle circle-2"></div>
                        <div className="floating-circle circle-3"></div>
                    </div>
                </div>
                <div className="container">
                    <div className="row align-items-center gy-4 justify-content-center">
                        <div className="col-xl-6 col-lg-6">
                            <div className="banner__one-content modern-content">
                                <span className="subtitle-one gradient-text">Nossos serviços essenciais</span>
                                <h2 className="modern-title">Dos serviços essenciais aos <span className="gradient-highlight">gestão</span><br/>oportunidades,<br/>aparelhos tudo-em-um</h2>
                                <p className="modern-description">Oferecemos soluções completas em tecnologia da informação, desde serviços básicos até gestão avançada de sistemas e oportunidades de negócio.</p>
                                <div className="cta-buttons">
                                    <Link href="/services" className="btn-primary-modern">Começar agora
                                        <i className="fas fa-arrow-right"></i>
                                    </Link>
                                    <Link href="/contact" className="btn-secondary-modern">Saiba mais
                                        <i className="fas fa-info-circle"></i>
                                    </Link>
                                </div>
                                <div className="stats-row">
                                    <div className="stat-item">
                                        <span className="stat-number">500+</span>
                                        <span className="stat-label">Projetos</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-number">98%</span>
                                        <span className="stat-label">Satisfação</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-number">24/7</span>
                                        <span className="stat-label">Suporte</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-5 offset-xl-1 col-lg-6 col-md-9 banner__one-image modern-image">
                            <div className="banner__one-image-wrapper-shapes animate-rotate">
                                <div className="shape shape-1"></div>
                                <div className="shape shape-2"></div>
                            </div>
                            <div className="image-overlay">
                                <div className="tech-badge badge-1">AI</div>
                                <div className="tech-badge badge-2">Cloud</div>
                                <div className="tech-badge badge-3">IoT</div>
                            </div>
                            <img src={banner1.src} alt="banner-image" className="main-image" />
                        </div>
                    </div>
                </div>
            </div>
        </>

    );
};

export default BannerOne;