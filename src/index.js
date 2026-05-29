import './style.css'; // Importation de la feuille de style tropicale
import { loadHome } from './home.js';
import { loadTech } from './tech.js';
import { loadContact } from './contact.js';

function clearContent() {
    document.getElementById('content').innerHTML = '';
}

function updateActiveTab(activeLi) {
    document.querySelectorAll('.tab-list li').forEach(li => li.classList.remove('active'));
    activeLi.classList.add('active');
}

function setupNavigation() {
    const homeBtn = document.getElementById('home-btn');
    const techBtn = document.getElementById('tech-btn');
    const contactBtn = document.getElementById('contact-btn');

    homeBtn.addEventListener('click', (e) => {
        clearContent();
        loadHome();
        updateActiveTab(e.target);
    });

    techBtn.addEventListener('click', (e) => {
        clearContent();
        loadTech();
        updateActiveTab(e.target);
    });

    contactBtn.addEventListener('click', (e) => {
        clearContent();
        loadContact();
        updateActiveTab(e.target);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadHome();
    setupNavigation();
});