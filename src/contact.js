export function loadContact() {
    const content = document.getElementById('content');

    // En-tête de la page
    const headingContainer = document.createElement('div');
    headingContainer.classList.add('heading-container');
    headingContainer.innerHTML = "<div class='heading'><h1>Commander</h1></div>";
    content.appendChild(headingContainer);

    // Bloc principal contenant le formulaire
    const contactBlock = document.createElement('div');
    contactBlock.classList.add('block-outer');
    
    // Structure HTML du formulaire avec tes critères précis
    contactBlock.innerHTML = `
        <h3>Formulaire de Réservation — Calina Fruits</h3>
        <p style="margin-bottom: 20px; font-size: 0.95rem;">
            Remplissez ce formulaire pour planifier votre approvisionnement. Nous vous contacterons dès réception pour valider les modalités de livraison.
        </p>

        <form id="order-form" style="display: flex; flex-direction: column; gap: 15px;">
            
            <!-- Type de client -->
            <div>
                <label style="display: block; font-weight: bold; margin-bottom: 5px;">Vous êtes :</label>
                <div style="display: flex; gap: 20px;">
                    <label style="cursor: pointer;">
                        <input type="radio" name="client-type" value="particulier" checked style="accent-color: #ff8c32;"> Particulier
                    </label>
                    <label style="cursor: pointer;">
                        <input type="radio" name="client-type" value="entreprise" style="accent-color: #ff8c32;"> Entreprise / Grossiste
                    </label>
                </div>
            </div>

            <!-- Nom & Prénom -->
            <div>
                <label for="fullname" style="display: block; font-weight: bold; margin-bottom: 5px;">Nom et Prénoms :</label>
                <input type="text" id="fullname" required placeholder="Ex: Jean Dupont" 
                    style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box;">
            </div>

            <!-- Contact -->
            <div>
                <label for="phone" style="display: block; font-weight: bold; margin-bottom: 5px;">Numéro de téléphone (WhatsApp de préférence) :</label>
                <input type="tel" id="phone" required placeholder="Ex: +221 XX XXX XX XX" 
                    style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box;">
            </div>

            <!-- Adresse -->
            <div>
                <label for="address" style="display: block; font-weight: bold; margin-bottom: 5px;">Adresse exacte de livraison :</label>
                <input type="text" id="address" required placeholder="Ex: Quartier, Rue, Ville" 
                    style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box;">
            </div>

            <!-- Quantité (Kilos ou Unités) -->
            <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 150px;">
                    <label for="quantity" style="display: block; font-weight: bold; margin-bottom: 5px;">Quantité :</label>
                    <input type="number" id="quantity" min="1" required placeholder="Ex: 50" 
                        style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box;">
                </div>
                <div style="flex: 1; min-width: 150px;">
                    <label for="unit" style="display: block; font-weight: bold; margin-bottom: 5px;">Unité :</label>
                    <select id="unit" style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box; height: 41px;">
                        <option value="kilos">Kilogrammes (Kg)</option>
                        <option value="fruits">Nombre de papayes (Unités)</option>
                    </select>
                </div>
            </div>

            <!-- Date de livraison souhaitée -->
            <div>
                <label for="delivery-date" style="display: block; font-weight: bold; margin-bottom: 5px;">Date de livraison souhaitée :</label>
                <input type="date" id="delivery-date" required 
                    style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box;">
            </div>

            <!-- Bouton de validation -->
            <button type="submit" style="background-color: #1b4332; color: #f8f9fa; border: none; padding: 12px; font-size: 1.1rem; font-weight: bold; border-radius: 8px; cursor: pointer; margin-top: 10px; transition: background 0.3s;">
                Envoyer ma commande
            </button>

        </form>
    `;
    
    content.appendChild(contactBlock);

    // Logique de traitement du formulaire
    const form = document.getElementById('order-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche la page de se recharger

        // Récupération des données saisies
        const clientType = document.querySelector('input[name="client-type"]:checked').value;
        const fullname = document.getElementById('fullname').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const quantity = document.getElementById('quantity').value;
        const unit = document.getElementById('unit').value;
        const deliveryDate = document.getElementById('delivery-date').value;

        // Message de confirmation (Simulé pour l'instant)
        alert(`Merci ${fullname} ! Votre commande de ${quantity} ${unit} (Statut: ${clientType}) a bien été enregistrée pour le ${deliveryDate}. Nous vous contacterons au ${phone}.`);
        
        form.reset(); // Réinitialise le formulaire
    });
}