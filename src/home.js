export function loadHome() {
    const content = document.getElementById('content');
    content.innerHTML = ''; // Nettoie le contenu précédent

    // ==========================================================================
    // 1. HERO SECTION (Grande Bannière avec Logo en ligne)
    // ==========================================================================
    const heroSection = document.createElement('div');
    heroSection.classList.add('hero-section');
    heroSection.innerHTML = `
        <div class="hero-overlay">
            <div class="hero-logo-container">
                <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=300&q=80" alt="Logo Calina Fruits" class="hero-logo">
            </div>
            <h1>L'Excellence de la <span class="text-orange-accent">Papaye Premium</span></h1>
            <p>Une agriculture de précision moderne, rigoureuse et éco-responsable au service du goût.</p>
            <button class="hero-cta" id="btn-discover">Découvrir notre savoir-faire</button>
        </div>
    `;
    content.appendChild(heroSection);

    // Redirection du bouton CTA vers le deuxième onglet
    document.getElementById('btn-discover').addEventListener('click', () => {
        const navButtons = document.querySelectorAll('nav button');
        if (navButtons[1]) navButtons[1].click();
    });

    // ==========================================================================
    // 2. SECTION STATISTIQUES (Chiffres Clés)
    // ==========================================================================
    const statsContainer = document.createElement('div');
    statsContainer.classList.add('stats-container');
    statsContainer.innerHTML = `
        <div class="stat-card">
            <span class="stat-number">0.5 Ha</span>
            <span class="stat-label">Surface de Culture</span>
        </div>
        <div class="stat-card">
            <span class="stat-number">1 250</span>
            <span class="stat-label">Plants de Calina IBP9</span>
        </div>
        <div class="stat-card">
            <span class="stat-number">11-15%</span>
            <span class="stat-label">Taux de Sucre (°Brix)</span>
        </div>
    `;
    content.appendChild(statsContainer);

    // ==========================================================================
    // 3. SECTION "À PROPOS" (Texte + Image d'un Papayer)
    // ==========================================================================
    const aboutSection = document.createElement('section');
    aboutSection.classList.add('about-section-split');
    aboutSection.innerHTML = `
        <div class="about-text-content">
            <span class="section-badge">Qui sommes-nous</span>
            <h2>Une nouvelle vision de la <span class="text-orange-accent">production agricole</span></h2>
            <p>Né d’une passion pour la terre et d’une quête d’excellence, notre projet se structure autour de la culture de la variété <strong>Calina IBP9</strong>. Nous valorisons chaque mètre carré de notre exploitation pour produire des fruits d'exception au profil gustatif unique.</p>
            <p>En alliant techniques agronomiques rigoureures et suivi de précision, nous garantissons à nos partenaires une récolte régulière, cueillie à maturité optimale pour libérer toute sa douceur exotique.</p>
        </div>
        <div class="about-image-wrapper">
            <img src="https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80" alt="Arbre de papayer en plantation tropicale" class="about-featured-img">
        </div>
    `;
    content.appendChild(aboutSection);

    // ==========================================================================
    // 4. SECTION GALERIE (Photos de Papayes et Papayers)
    // ==========================================================================
    const gallerySection = document.createElement('section');
    gallerySection.classList.add('gallery-section');
    gallerySection.innerHTML = `
        <div class="gallery-header">
            <span class="section-badge">Galerie Photos</span>
            <h2>Immersion dans notre exploitation</h2>
            <p>Suivez l'évolution de nos cultures, du développement des arbres jusqu'à la récolte de nos précieux fruits.</p>
        </div>
        
        <div class="gallery-grid">
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=500&q=80" alt="Papayes fraîches">
                <div class="gallery-overlay-text">
                    <h3>Fruits en Maturation</h3>
                    <p>Richesse en sucre et chair ferme</p>
                </div>
            </div>
            
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1590004953392-5aba2e72269a?auto=format&fit=crop&w=500&q=80" alt="Papayes vertes sur l'arbre">
                <div class="gallery-overlay-text">
                    <h3>Suivi des Arbres</h3>
                    <p>Développement des fruits verts sur le tronc</p>
                </div>
            </div>
            
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=500&q=80" alt="Récolte de fruits tropicaux">
                <div class="gallery-overlay-text">
                    <h3>Sélection Calina</h3>
                    <p>Cueillette à maturité optimale</p>
                </div>
            </div>
        </div>
    `;
    content.appendChild(gallerySection);

    // ==========================================================================
    // 5. PIED DE PAGE (FOOTER)
    // ==========================================================================
    const footer = document.createElement('footer');
    footer.classList.add('main-footer');
    footer.innerHTML = `
        <p>&copy; 2026 Calina Fruits. Tous droits réservés.</p>
        <p>Agriculture durable de précision tropicale.</p>
    `;
    content.appendChild(footer);
}