function openMenu() {
  document.getElementById("drawer").classList.add("open");
}

function closeMenu() {
  document.getElementById("drawer").classList.remove("open");
}
const translations = {
  en: {
    title: "Racha Ghariani | Portfolio",
    home: "Home",
    about: "About",
    projects: "Projects",
    education: "Education",
    competence_Technique:"Technical Skills",
    contact: "Contact",
    subtitle: "I’m a Software Engineer",
    btnContact: "Get In Touch",
    btnProjects: "View My Work",
    aboutText: "Je m'appelle Racha Ghariani, j’ai 25 ans et je suis passionnée par le développement web et le cloud computing. Depuis mes débuts, je conçois des applications web performantes et évolutives, en mettant l’accent sur la qualité du code, l’expérience utilisateur et l’optimisation des infrastructures cloud. J’ai travaillé sur des projets variés, de la création de sites interactifs à l’implémentation de solutions cloud scalables, renforçant mes compétences. Mon objectif est de transformer des idées en solutions concrètes, fiables et innovantes. Toujours curieuse et proactive, j’aime relever des défis techniques et apprendre de nouvelles technologies",
    projectsText: "Here are some of my recent projects.",
    educationText: "My academic background and certifications.",
    contactText: "Feel free to contact me for any collaboration or questions.",
    name: "Your name",
    email: "Your email",
    message: "Your message",
    send: "Send message",
    footer: "© 2026 Racha Ghariani · All rights reserved"
  },

  fr: {
    title: "Racha Ghariani | Portfolio",
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    education: "Éducation",
    competence_Technique:"Compétence technique",
    contact: "Contact",
    subtitle: "Je suis ingénieure logiciel",
    btnContact: "Me contacter",
    btnProjects: "Voir mes projets",
    aboutText: "My name is Racha Ghariani, I'm 25 years old, and I'm passionate about web development and cloud computing. Since the beginning, I've been designing high-performance and scalable web applications, focusing on code quality, user experience, and cloud infrastructure optimization. I've worked on a variety of projects, from creating interactive websites to implementing scalable cloud solutions, strengthening my skills throughout the process. My goal is to transform ideas into concrete, reliable, and innovative solutions. Always curious and proactive, I enjoy tackling technical challenges and learning new technologies.",
    projectsText: "Voici quelques-uns de mes projets récents.",
    educationText: "Mon parcours académique et mes certifications.",
    contactText: "N'hésitez pas à me contacter pour toute collaboration ou question.",
    name: "Votre nom",
    email: "Votre email",
    message: "Votre message",
    send: "Envoyer le message",
    footer: "© 2026 Racha Ghariani · Tous droits réservés"
  },

  it: {
    title: "Racha Ghariani | Portfolio",
    home: "Home",
    about: "Chi sono",
    projects: "Progetti",
    education: "Formazione",
    competence_Technique:"Competenze Tecniche",
    contact: "Contatto",
    subtitle: "Sono un’ingegnera software",
    btnContact: "Contattami",
    btnProjects: "Guarda i miei lavori",
    aboutText: "My name is Racha Ghariani, I'm 25 years old, and I'm passionate about web development and cloud computing. Since the beginning, I've been designing high-performance and scalable web applications, focusing on code quality, user experience, and cloud infrastructure optimization. I've worked on a variety of projects, from creating interactive websites to implementing scalable cloud solutions, strengthening my skills throughout the process. My goal is to transform ideas into concrete, reliable, and innovative solutions. Always curious and proactive, I enjoy tackling technical challenges and learning new technologies.",
    projectsText: "Ecco alcuni dei miei progetti recenti.",
    educationText: "Il mio percorso accademico e le certificazioni.",
    contactText: "Sentiti libero di contattarmi per collaborazioni o domande.",
    name: "Il tuo nome",
    email: "La tua email",
    message: "Il tuo messaggio",
    send: "Invia messaggio",
    footer: "© 2026 Racha Ghariani · Tutti i diritti riservati"
  }
};

function setLang(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = translations[lang][el.dataset.i18n];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = translations[lang][el.dataset.i18nPlaceholder];
  });

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(localStorage.getItem("lang") || "en");
});
/*
const cards = document.querySelectorAll('.project-card.animate');

function revealCardsStagger() {
  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach((card, index) => {
    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < triggerBottom && !card.classList.contains('show')) {
      setTimeout(() => {
        card.classList.add('show');
      }, index * 200); // 200ms de décalage entre chaque carte
    }
  });
}
*/

/* =====================
   SCROLL ANIMATION
===================== */
const animatedCards = document.querySelectorAll('.project-card.animate');

function revealCardsStagger() {
  const triggerBottom = window.innerHeight * 0.85;

  animatedCards.forEach((card, index) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom && !card.classList.contains('show')) {
      setTimeout(() => {
        card.classList.add('show');
      }, index * 200);
    }
  });
}

window.addEventListener('scroll', revealCardsStagger);
window.addEventListener('load', revealCardsStagger);

/* =====================
   BOOK EFFECT
===================== */
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach(card => {
    const bookCover = card.querySelector('.book-cover');
    const pages = Array.from(card.querySelectorAll('.page'));
    const prevBtn = card.querySelector('.prev-page-btn');
    const nextBtn = card.querySelector('.next-page-btn');
    
    let currentPageIndex = 0;
    let isTurning = false;
    const totalPages = pages.length;
    
    // Initialiser
    updatePages();
    updateNavigation();
    
    // Ouvrir
    bookCover.addEventListener('click', () => {
      if (!card.classList.contains('open')) {
        card.classList.add('open');
        goToPage(0);
      }
    });
    
    // Navigation
    nextBtn.addEventListener('click', () => {
      if (!isTurning && currentPageIndex < totalPages - 1) {
        turnToNextPage();
      }
    });
    
    prevBtn.addEventListener('click', () => {
      if (!isTurning && currentPageIndex > 0) {
        turnToPrevPage();
      }
    });
    
    function turnToNextPage() {
      isTurning = true;
      const currentPage = pages[currentPageIndex];
      const nextPageIndex = currentPageIndex + 1;
      
      // Animer la page actuelle
      currentPage.classList.remove('active');
      currentPage.classList.add('turning');
      
      // Après animation
      setTimeout(() => {
        currentPage.classList.remove('turning');
        currentPage.classList.add('behind');
        
        // Activer page suivante
        pages[nextPageIndex].classList.remove('next');
        pages[nextPageIndex].classList.add('active');
        
        // Mettre à jour
        currentPageIndex = nextPageIndex;
        updatePages();
        updateNavigation();
        isTurning = false;
      }, 1000);
    }
    
    function turnToPrevPage() {
      isTurning = true;
      const currentPage = pages[currentPageIndex];
      const prevPageIndex = currentPageIndex - 1;
      const prevPage = pages[prevPageIndex];
      
      // La page précédente revient en avant
      prevPage.classList.remove('behind');
      prevPage.classList.add('turning');
      
      // Page actuelle devient "next"
      currentPage.classList.remove('active');
      currentPage.classList.add('next');
      
      setTimeout(() => {
        prevPage.classList.remove('turning');
        prevPage.classList.add('active');
        
        currentPageIndex = prevPageIndex;
        updatePages();
        updateNavigation();
        isTurning = false;
      }, 1000);
    }
    
    function updatePages() {
      pages.forEach((page, index) => {
        page.classList.remove('active', 'turning', 'behind', 'next');
        
        if (index === currentPageIndex) {
          page.classList.add('active');
        } else if (index < currentPageIndex) {
          page.classList.add('behind');
        } else if (index === currentPageIndex + 1) {
          page.classList.add('next');
        }
      });
    }
    
    function updateNavigation() {
      prevBtn.disabled = currentPageIndex === 0;
      nextBtn.disabled = currentPageIndex === totalPages - 1;
    }
    
    function goToPage(index) {
      currentPageIndex = index;
      updatePages();
      updateNavigation();
    }
    
    // Fermer
    document.addEventListener('click', (e) => {
      if (!card.contains(e.target) && card.classList.contains('open')) {
        card.classList.remove('open');
        setTimeout(() => goToPage(0), 300);
      }
    });
  });
});
/*Script boutton upload cv */
  document.addEventListener('DOMContentLoaded', function() {
            const button = document.getElementById('magicButton');
            const starsContainer = document.getElementById('starsContainer');
            const numberOfStars = 15;
            
            // Créer les étoiles
            for (let i = 0; i < numberOfStars; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                
                // Taille aléatoire entre 8px et 18px
                const size = Math.random() * 10 + 8;
                star.style.width = `${size}px`;
                star.style.height = `${size}px`;
                
                // Position de départ aléatoire autour du bouton
                const startX = Math.random() * 100;
                const startY = Math.random() * 100;
                star.style.left = `${startX}%`;
                star.style.top = `${startY}%`;
                
                // Direction aléatoire pour l'animation
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 50 + 30;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                star.style.setProperty('--tx', `${tx}px`);
                star.style.setProperty('--ty', `${ty}px`);
                
                // Délai d'animation aléatoire pour un effet plus naturel
                star.style.animationDelay = `${Math.random() * 0.5}s`;
                
                starsContainer.appendChild(star);
            }
            
            // Ajouter un effet sonore optionnel (commenté par défaut)
            button.addEventListener('mouseenter', function() {
                // Décommentez la ligne suivante si vous voulez un son d'étoiles
                // new Audio('https://assets.mixkit.co/sfx/preview/mixkit-magic-sparkles-300.mp3').play().catch(e => console.log("Audio non autorisé"));
            });
        });
      /*Script mode sombre et mode claire */
   /*     // Fonction pour basculer le thème
function toggleTheme() {
  const body = document.body;
  const btn = document.getElementById('theme-toggle-btn');
  const sunIcon = btn.querySelector('.fa-sun');
  const moonIcon = btn.querySelector('.fa-moon');
  
  // Basculer la classe dark-mode
  body.classList.toggle('dark-mode');
  
  // Vérifier si le mode sombre est activé
  const isDarkMode = body.classList.contains('dark-mode');
  
  // Basculer l'affichage des icônes
  if (isDarkMode) {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'inline-block';
  } else {
    sunIcon.style.display = 'inline-block';
    moonIcon.style.display = 'none';
  }
  
  // Sauvegarder la préférence dans localStorage
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// Charger le thème sauvegardé au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  const body = document.body;
  const btn = document.getElementById('theme-toggle-btn');
  const sunIcon = btn.querySelector('.fa-sun');
  const moonIcon = btn.querySelector('.fa-moon');
  
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'inline-block';
  }
});*/
// Fonction pour basculer le thème avec animation
function toggleTheme() {
  const button = document.getElementById('theme-toggle-btn');
  const body = document.body;
  
  // Ajouter l'animation de rotation
  button.classList.add('rotating');
  
  // Changer le thème après un petit délai (pour voir la rotation)
  setTimeout(() => {
    body.classList.toggle('dark-mode');
    
    // Sauvegarder la préférence
    if (body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  }, 150); // Délai plus court pour commencer la rotation avant le changement
  
  // Retirer l'animation après 500ms
  setTimeout(() => {
    button.classList.remove('rotating');
  }, 500);
}

// Vérifier le thème sauvegardé au chargement
document.addEventListener('DOMContentLoaded', function() {
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
});
/* SCRIPT Upload CV*/
function createStars() {
    const starsContainer = document.getElementById('starsContainer');
    const numberOfStars = 15;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        const size = Math.random() * 10 + 5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        star.style.animationDelay = `${Math.random() * 2}s`;
        
        starsContainer.appendChild(star);
    }
}

// Fonction pour télécharger le CV (version locale)
function downloadCV() {
    // IMPORTANT: Le fichier doit être dans le même dossier que votre HTML
    const cvUrl = 'Racha Ghariani.pdf';
    const fileName = 'CV_Racha_Ghariani.pdf'; // Nom personnalisé pour le téléchargement
    
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = fileName;
    
    // Retirer `link.target = '_blank'` car il interfère avec `download`
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function animateButton() {
    const button = document.getElementById('magicButton');
    button.classList.add('clicked');
    
    setTimeout(() => {
        button.classList.remove('clicked');
    }, 1000);
}

function handleButtonClick() {
    animateButton();
    
    setTimeout(() => {
        try {
            downloadCV();
        } catch (error) {
            console.error('Erreur lors du téléchargement:', error);
            alert('Le fichier cv.pdf est introuvable. Placez-le dans le même dossier que cette page.');
        }
    }, 300);
}

document.addEventListener('DOMContentLoaded', function() {
    createStars();
    
    const button = document.getElementById('magicButton');
    button.addEventListener('click', handleButtonClick);
});
/*Script partie competence technique */
  const box = document.getElementById('angularBox');

  box.addEventListener('click', () => {
    // Ajoute l'animation shine
    box.classList.add('shine');
    box.classList.add('show-text');

    // Supprime l'animation après sa fin pour pouvoir recliquer
    setTimeout(() => {
      box.classList.remove('shine');
    }, 800);
  });
/*
 // Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const notificationContainer = document.getElementById('notificationContainer');
    
    // Remplacer 'votre-id' par votre vrai ID Formspree
    const FORMSPREE_URL = 'https://formspree.io/f/mjgedezk';
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Désactiver le bouton pendant l'envoi
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Envoi en cours...';
        
        // Récupérer les données du formulaire
        const formData = new FormData(form);
        
        try {
            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                body: formData,
                headers: { 
                    'Accept': 'application/json' 
                }
            });
            
            if (response.ok) {
                // Notification de succès
                showNotification('✅ Succès', 'Message envoyé avec succès !', 'success');
                form.reset(); // Réinitialiser le formulaire
            } else {
                // Notification d'erreur
                showNotification('❌ Erreur', 'Une erreur est survenue lors de l\'envoi.', 'error');
            }
        } catch (error) {
            console.error('Erreur:', error);
            showNotification('❌ Erreur', 'Problème de connexion. Vérifiez votre réseau.', 'error');
        } finally {
            // Réactiver le bouton
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
    
    // Fonction pour afficher les notifications
    function showNotification(title, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Styles pour la notification
        notification.style.cssText = `
            background: white;
            border-radius: 8px;
            padding: 16px 20px;
            margin-bottom: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 300px;
            animation: slideIn 0.3s ease;
            border-left: 4px solid ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        `;
        
        // Icône selon le type
        const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
        
        notification.innerHTML = `
            <div style="
                width: 30px;
                height: 30px;
                border-radius: 50%;
                background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
            ">${icon}</div>
            <div style="flex:1">
                <div style="font-weight:600; margin-bottom:4px;">${title}</div>
                <div style="color:#666; font-size:14px;">${message}</div>
            </div>
            <button onclick="this.parentElement.remove()" style="
                background: none;
                border: none;
                color: #999;
                cursor: pointer;
                font-size: 18px;
                padding: 0 5px;
            ">×</button>
        `;
        
        notificationContainer.appendChild(notification);
        
        // Auto-suppression après 5 secondes
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // Ajouter les animations CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
*/
/*// Attendre que le DOM soit chargé
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.textContent;
    
    btn.textContent = 'Envoi...';
    btn.disabled = true;
    
    try {
        const response = await fetch('https://formspree.io/f/mjgedezk', {
            method: 'POST',
            body: new FormData(e.target),
            headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
            alert('✅ Message envoyé !');
            e.target.reset();
        } else {
            alert('❌ Erreur...');
        }
    } catch (error) {
        alert('❌ Erreur réseau');
    }
    
    btn.textContent = original;
    btn.disabled = false;
});
// Fonction pour initialiser le formulaire
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        // Éviter d'ajouter plusieurs fois le même événement
        form.removeEventListener('submit', handleSubmit);
        form.addEventListener('submit', handleSubmit);
        console.log('✅ Formulaire de contact prêt');
        return true;
    }
    return false;
}
*/
