export function loadTech() {
    const content = document.getElementById('content');

    // En-tête de la page
    const headingContainer = document.createElement('div');
    headingContainer.classList.add('heading-container');
    headingContainer.innerHTML = "<div class='heading'><h1>Fiche Technique</h1></div>";
    content.appendChild(headingContainer);

    // Bloc 1 : Caractéristiques de la variété (Spécificités Calina)
    const varBlock = document.createElement('div');
    varBlock.classList.add('block-outer');
    varBlock.innerHTML = `
        <h3>Variété d'Exception : Calina IBP9</h3>
        <p><strong>Population totale :</strong> 1 250 plants vigoureux sur 0,5 Hectare.</p>
        <p><strong>Qualité du fruit :</strong> Format idéal (solo/piriforme) très recherché sur le marché, offrant une chair ferme, d'un rouge-orange intense, avec une excellente tenue après récolte.</p>
        <p><strong>Taux de Sucre :</strong> Un taux de Brix optimal (entre 11% et 15%), garantissant une douceur exotique unique à chaque bouchée.</p>
    `;
    content.appendChild(varBlock);

    // Bloc 2 : Itinéraire Technique et Agro-climatique
    const agroBlock = document.createElement('div');
    agroBlock.classList.add('block-outer');
    agroBlock.style.marginTop = "20px";
    agroBlock.innerHTML = `
        <h3>Conditions de Culture & Rigueur</h3>
        <p><strong>Exigences climatiques :</strong> Cultivées sous un climat chaud et ensoleillé (idéalement entre 21°C et 30°C) pour maximiser le développement des arômes sucrés.</p>
        <p><strong>Gestion du sol :</strong> Plantation sur sols légers, profonds et parfaitement drainés (pH idéal entre 5,5 et 6,5) pour éviter tout excès d'humidité au niveau des racines.</p>
        <p><strong>Protection contre les vents :</strong> Préservation de l'intégrité des plants et des fleurs grâce à l'installation stratégique de brise-vents naturels autour de la parcelle.</p>
    `;
    content.appendChild(agroBlock);

    // Bloc 3 : Gestion de l'Eau et de la Nutrition
    const careBlock = document.createElement('div');
    careBlock.classList.add('block-outer');
    careBlock.style.marginTop = "20px";
    careBlock.innerHTML = `
        <h3>Irrigation & Fertilisation</h3>
        <p><strong>Système Goutte-à-Goutte :</strong> Irrigation moderne et régulée (adaptée de 90L à 240L par arbre/semaine selon la météo) permettant de maintenir la fraîcheur sans gorger les fruits d'eau.</p>
        <p><strong>Nutrition ciblée :</strong> Apports fractionnés et équilibrés en matière organique et en potassium pour soutenir une floraison continue et un calibrage homogène des papayes.</p>
        <p><strong>Suivi sanitaire :</strong> Désherbage soigné et paillage raisonné maintenant un sol sain et préservant le collet de chaque arbre.</p>
    `;
    content.appendChild(careBlock);

    // Bloc 4 : Rajeunissement et Taille (Nouvel ajout !)
    const pruneBlock = document.createElement('div');
    pruneBlock.classList.add('block-outer');
    pruneBlock.style.marginTop = "20px";
    pruneBlock.innerHTML = `
        <h3>Technique de Rajeunissement (Rabattage)</h3>
        <p><strong>Principe :</strong> Lorsque les papayers deviennent trop hauts pour une récolte confortable, le tronc est sectionné proprement à environ 1 mètre du sol.</p>
        <p><strong>Protection vitale :</strong> La section coupée est immédiatement recouverte d'un film plastique protecteur (de préférence noir) pour empêcher l'eau de pluie de stagner dans le tronc creux, évitant ainsi tout risque de pourriture.</p>
        <p><strong>Régénération rapide :</strong> Seules les deux pousses latérales les plus vigoureuses sont conservées. Cette méthode permet de relancer une production de fruits de haute qualité après seulement 3 mois, sans avoir à réinvestir dans de nouveaux plants.</p>
    `;
    content.appendChild(pruneBlock);
}