'use client';
import { useState } from 'react';
import Link from 'next/link';
import professionalsData from '@/components/data/professionals-data';

const ProfessionalsList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Filtrar profissionais baseado na busca e categoria
    const filteredProfessionals = professionalsData.filter(professional => {
        const matchesSearch = professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            professional.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            professional.location.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = selectedCategory === 'all' || 
                              professional.profession.toLowerCase().includes(selectedCategory.toLowerCase());
        
        return matchesSearch && matchesCategory;
    });

    // Categorias únicas dos profissionais
    const categories = ['all', ...new Set(professionalsData.map(p => p.profession.split(' ')[0].toLowerCase()))];

    return (
        <>
            <div className="professionals-list section-padding">
                <div className="container">
                    {/* Header da página */}
                    <div className="row mb-5">
                        <div className="col-12 text-center">
                            <h1 className="page-title">Nossos Profissionais</h1>
                            <p className="page-subtitle">Encontre o profissional ideal para seu projeto</p>
                        </div>
                    </div>

                    {/* Filtros e busca */}
                    <div className="row mb-4">
                        <div className="col-lg-8">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input 
                                    type="text" 
                                    placeholder="Buscar por nome, profissão ou localização..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <select 
                                className="category-filter"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="all">Todas as categorias</option>
                                {categories.slice(1).map(category => (
                                    <option key={category} value={category}>
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Lista de profissionais */}
                    <div className="row gy-4">
                        {filteredProfessionals.length > 0 ? (
                            filteredProfessionals.map((professional) => (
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
                                                <div className="stat">
                                                    <span className="stat-number">{professional.projects}+</span>
                                                    <span className="stat-label">Projetos</span>
                                                </div>
                                                <div className="stat">
                                                    <span className="stat-number">{professional.experience}</span>
                                                    <span className="stat-label">Anos</span>
                                                </div>
                                                <div className="stat">
                                                    <span className="stat-number">{professional.satisfaction}%</span>
                                                    <span className="stat-label">Satisfação</span>
                                                </div>
                                            </div>
                                            
                                            <div className="price-info">
                                                <span className="price">{professional.price}</span>
                                                <span className="price-unit">{professional.priceUnit}</span>
                                            </div>
                                            
                                            <div className="specialties-preview">
                                                {professional.specialties?.slice(0, 3).map((specialty, index) => (
                                                    <span key={index} className="specialty-tag">{specialty}</span>
                                                ))}
                                                {professional.specialties?.length > 3 && (
                                                    <span className="specialty-tag more">+{professional.specialties.length - 3}</span>
                                                )}
                                            </div>
                                            
                                            <div className="card-actions">
                                                <Link href={`/professionals/${professional.id}`} className="btn-view-profile">
                                                    Ver Perfil
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12">
                                <div className="no-results">
                                    <i className="fas fa-search"></i>
                                    <h3>Nenhum profissional encontrado</h3>
                                    <p>Tente ajustar os filtros ou termos de busca</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Estatísticas gerais */}
                    <div className="row mt-5">
                        <div className="col-12">
                            <div className="general-stats">
                                <div className="stat-item">
                                    <div className="stat-number">{professionalsData.length}+</div>
                                    <div className="stat-label">Profissionais Verificados</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">{professionalsData.reduce((acc, p) => acc + p.projects, 0)}+</div>
                                    <div className="stat-label">Projetos Realizados</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">{Math.round(professionalsData.reduce((acc, p) => acc + p.satisfaction, 0) / professionalsData.length)}%</div>
                                    <div className="stat-label">Satisfação Média</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">{professionalsData.reduce((acc, p) => acc + p.reviews, 0)}+</div>
                                    <div className="stat-label">Avaliações</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProfessionalsList;