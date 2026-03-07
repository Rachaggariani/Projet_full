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
    uploadcv:"Upload CV",
    educationandcertification:"Education & Certification",
    parcoursUniversitaire:"Academic path",
    formation:"Formation",
    certification :"Certification",
    about: "About",
    Frameworks:"Frameworks",
    Langage:"language",
    Securité:"Security",
    BD:"DataBases",
    TechCDL:"Technologie: JSF",
    devployandevops:"Deployment tools / DevOps",
    reporting:"Reporting tools",
    projects: "Projects",
    FinPage:"END",
    ouvreprojet:"View the project",
    stagePfe:"Final Year Project Internship",
    projet3:"Hotel management application",
    projet1:"Development of a web-based inventory management application",
    education: "Education",
    competence_Technique:"Technical Skills",
    contact: "Contact",
    subtitle: "I’m a Software Engineer",
    btnContact: "Get In Touch",
    btnProjects: "View My Work",
    ing:"Computer Engineering Program",
    lieuFac:"Sesame University",
    lieuLycee:"Ennasr High School",
    Licence:"Bachelor's degree in computer science and multimedia",
    Bac:"Bachelor's degree in Mathematics",
    certificationOCA:"OCA Certification",
    certificationCC:"Certification in cloud computing",
    certificationITS:"Certification in ITS",
    FormationOCAOCP:"OCA - OCP Training",
    FormationAngularSpringboot:"Angular/Spring Boot Training",
    FormationJEE:"JEE Training",
    FormationJS:"Full stack JS Training",
    certificationFullJs: "Certifying in full stack JS",
    aboutText: "My name is Racha Ghariani , I am 25 years old and a Software Engineer specialized in DevOps , with 4 years of experience in designing and developing web applications. I am passionate about web development, DevOps, and cloud computing, and I focus on building modern, high-performance, scalable, and reliable solutions . Throughout my experience, I have worked with various web development technologies as well as continuous integration and deployment (CI/CD) tools , which has allowed me to design efficient and maintainable systems. I have contributed to a variety of projects, ranging from interactive web applications to scalable cloud-based solutions, strengthening my technical and problem-solving skills along the way. Rigorous, autonomous, and motivated, I am particularly interested in microservices architectures, deployment pipeline automation, and the continuous improvement of application quality, security, and performance. My goal is to transform innovative ideas into concrete, reliable, and scalable solutions, while constantly learning new technologies and taking on technical challenges.",
    projectsText: "Here are some of my recent projects.",
    educationText: "My academic background and certifications.",
    contactText: "Feel free to contact me for any collaboration or questions.",
    takolorText:"Takolor is the research and development laboratory of the company SoWhen? It specializes in the development of new image technologies (IoT, machine learning, AI, AR, VR, web applications, etc.).",
    Page:"Page",
    EnvironnementTech:"Technical environment :",
    Tech:"Technologies : Angular , ExpressJs , NodeJs",
    BDMongo:"DataBases : MongoDB",
    stageEte:"Summer Internship",
    thanks:"Thank you for viewing this project!",
    TechReact:"Tecnologies: React redux , ExpressJs , NodeJs,JWT",
    BDMysql:"DataBases : MySql",
    TechEcommerce:"Technologies: Angular , spring boot , jwt , Docker , jenkins et kubernetes",
    TechGestionHotel:"Tecnologies: Angualr , Spring boot , jwt ",
    clediss:"CLEDISS is a company specializing in the development of web and mobile applications",
    projet:"Project",
    projet2:"Development of an ERP application for distribution management",
    Hebergement:"Accommodation : NGINX",
    projetGestionHotels:"This web application allows you to manage all of a hotel's operations, from room reservations to billing and staff management. It is designed to improve the efficiency of internal processes and offer a better customer experience.",
    GtiText:"GTI (Générale Tunisienne de l’Informatique), a subsidiary of the Attijariwafa bank group, is a company specializing in software development and IT services primarily for financial institutions.",
    PPG:"Academic project for validation of the year",
    ProjetAlternance:"work-study project",
    projet4:"E-commerce website",
    PFA:"Projet de fin d'année ",
    projet5:"CDL Web Application",
    fonctionnalités:"Features",
    EtablissementSesame:"SESAME University is a private institution with superior education recognized for the quality of its training in the domains of engineering, information technology, management and innovative technologies.",
    f1P2:"Product management: add, modify, delete, and track available quantities.",
    f3P2:"Automatic alerts: notifications for low stock or impending stockouts.",
    f2P2:"In and out tracking: history of stock movements with date and user.",
    DBOracle:"DataBase: ORACLE",
    HebergJBOSS:"Accommodation : Red Hate JBoss Web Server",
    ferp1p2:"User management: profiles with roles and permissions to secure access to various features.",
    ferp2p2:"Product and catalog management: adding, modifying, and tracking stock and prices.",
    ferp3p2:"Order management: creation, validation, shipping, and real-time tracking.",
    ferp4p2:"Customer and supplier management: detailed information, transaction history, and centralized communication.",
    ferp5p2:"Invoicing and payments: automatic invoice generation and payment tracking.",
    descritptionERP:"This project involves the development of a complete ERP application dedicated to distribution management. The main objective is to optimize logistics flows and order tracking.",
    f4P2:"User management: different access levels for administrators and employees.",
    fgh1p2: "User management: profiles with roles and permissions to secure access to different functionalities.",
    fgh2p2: "Room management: adding, modifying, checking availability, and cleaning.",
    fgh3p2: "Online bookings: creating, modifying, canceling, and tracking.",
    fgh4p2: "Guest management: stay history, personal information, and preferences.",
    fgh5p2: "Billing and payments: generating invoices, managing payment methods, and financial reporting.",
    projetperso1p2:"User management: Registration, login, profile, order history.",
    projetperso2p2:"Product catalog: Browse products with filters by category, price, popularity, etc.",
    projetperso3p2:"Shopping cart management: Add, remove, and modify products in your cart.",
    projetperso4p2:"Ordering and payment: Integration of secure payment methods (credit card, PayPal, etc.).",
    projetperso5p2:"Notifications: Emails or alerts for order confirmations, promotions, or delivery tracking.",
    fgh6p2: "Messaging system or contact form allowing guests to communicate directly with the administrator to ask questions, report problems, or request additional information.",
    DecriptionGestionStock:"This web application allows for efficient inventory management within a company, automating product tracking, inbound and outbound movements, and optimizing item availability. It aims to reduce human error and improve productivity.",
    DescriptionCDL:"Development of a CDL web application aimed at classifying clients according to risk calculation criteria. This project was developed for two WAEMU zones, including the subsidiaries CDS, BIM, SIB, BIAT and CEMAC, as well as for the subsidiaries SCB and CDCO.",
    DescriptionEcommerce:"This web application provides a complete online shopping platform, offering users an intuitive experience to browse, select and make purchases securely and efficiently.",
    name: "Your name",
    email: "Your email",
    message: "Your message",
    send: "Send message",
    footer: "© 2026 Racha Ghariani · All rights reserved",
    dateGomycode:"May 2022 - November 2022",
    dateSIP:"December 2024",
    dateSIPJanv:"January 2026",
    dateSIPMars:"March 2026",
    dateG:"May 2022 - November 2022",
    dateCIFOP:"March 2024",
    dateSIPAcad:"February 2025 - May 2025",
    dateSIPFevrier:"February 2026 - March 2026",
    dateBac:"June 2020",
    dateLicence:"September 2020 - July 2023",
    dateCycleIng:"Ongoing",
    dateProjet5:"October 2023 - Present",
    dateProjet4:"April 2025 - June 2025",
    dateProjet3:"April 2025 - June 2025",
    dateProjet2:"January 2023 - May 2023",
    dateProjet1:"July 2022 - August 2022"
  },

  fr: {
    title: "Racha Ghariani | Portfolio",
    home: "Accueil",
    f3P2:"Alertes automatiques : notifications en cas de stock faible ou rupture imminente.",
    uploadcv:"Télécharger le CV",
    ProjetAlternance:"Projet en alternance",
    about: "À propos",
    descritptionERP:"Ce projet consiste en la réalisation d’une application ERP complète dédiée à la gestion de la distribution. L’objectif principal est d’optimiser les flux logistiques, le suivi des commandes.",
    projects: "Projets",
    education: "Éducation",
    formation:"Formation",
    Frameworks:"Frameworks",
    f1P2:"Gestion des produits : ajout, modification, suppression et suivi des quantités disponibles.",
    Langage:"Lnagage",
    Securité:"Sécurité",
    BD:"Bases de données",
    projet4:"Site Web E-commerce",
    projet5:"Application WEB CDL",
    Page:"Page",
    TechCDL:" Téchnologie: JSF",
    DBOracle:"Base de données: ORACLE",
    projet:"Projet",
    TechEcommerce:"Téchnologies: Angular , spring boot , jwt , Docker , jenkins et kubernetes",
    projetGestionHotels:"Cette application web permet de gérer l’ensemble des opérations d’un hôtel, depuis la réservation des chambres jusqu’à la facturation et la gestion du personnel. Elle est conçue pour améliorer l’efficacité des processus internes et offrir une meilleure expérience aux clients.",
    projet3:"Application gestion des hotels",
    projet2:"Réalisation d'une application ERP de gestion de distribution",
    FinPage:"Fin",
    Tech:"Téchnologies :  Angular , ExpressJs , NodeJs",
    BDMongo:"Base de donnée : MongoDB",
    EnvironnementTech:"Environnement téchniques : ",
    devployandevops:"Outils de Déploiement / DevOps",
    reporting:"Rapport",
    certification:"Cértification",
    FormationOCAOCP:"Formation OCA - OCP",
    FormationAngularSpringboot:"Formation Angular/Spring Boot",
    FormationJEE:"Formation JEE",
    FormationJS:"Formation  en full stack JS ",
    competence_Technique:"Compétence technique",
    parcoursUniversitaire:"Parcours universitaire",
    contact: "Contact",
    subtitle: "Je suis ingénieure logiciel",
    btnContact: "Me contacter",
    btnProjects: "Voir mes projets",
    takolorText:"Takolor est le laboratoire de recherche et développement de la  société SoWhen? Elle est spécialisé dans le développement des nouvelles technologies de l’image (IoT, machine Learning, IA, AR, VR, appli web…).",
    educationandcertification:"Éducation & Cértification",
    ouvreprojet:"Consulter le projet",
    projet1:"Réalisation d'une application web de gestion de stock",
    ing:"Cycle ingénieur en informatique",
    lieuFac:"Université Sesame",
    PPG:"Projet académique de validation d'année",
    lieuLycee:"Ennasr High School",
    Licence:"Licence en informatique et multimédia",
    Bac:"Baccalauréat en Mathématique",
    TechGestionHotel:"Técnologies: Angualr , Spring boot , jwt ",
    aboutText: "Je m’appelle Racha Ghariani, j’ai 25 ans et je suis ingénieure en génie logiciel spécialisée en DevOps, avec 4 ans d’expérience dans la conception et le développement d’applications web.Je suis passionnée par le développement web, le DevOps et le cloud computing, et je me concentre sur la création de solutions modernes, performantes, évolutives et fiables. Au cours de mon expérience, j’ai travaillé avec différentes technologies de développement web ainsi qu’avec des outils d’intégration et de déploiement continus (CI/CD), ce qui m’a permis de concevoir des systèmes efficaces et maintenables. J’ai participé à divers projets, allant de sites web interactifs à des solutions cloud évolutives, renforçant ainsi mes compétences techniques et mon sens de la résolution de problèmes.Rigoureuse, autonome et motivée, je m’intéresse particulièrement aux architectures microservices, à l’automatisation des pipelines de déploiement, ainsi qu’à l’amélioration continue de la qualité, de la sécurité et des performances des applications. Mon objectif est de transformer des idées innovantes en solutions concrètes, fiables et évolutives, tout en apprenant continuellement de nouvelles technologies et en relevant des défis techniques.",
    projectsText: "Voici quelques-uns de mes projets récents.",
    educationText: "Mon parcours académique et mes certifications.",
    certificationOCA:"Certification OCA",
    certificationCC:"Certification en cloud computing",
    certificationITS:"Certification en ITS",
    certificationFullJs:" Certifiante en full stack JS",
    stageEte:"Stage D'été",
    thanks:"Merci d'avoir consulté ce projet !",
    BDMysql:"Base de donnée : MySql",
    TechReact:"Técnologies: React redux , ExpressJs , NodeJs,JWT",
    clediss:"CLEDISS est une société spécialisé dans le développement des applications web et mobile",
    contactText: "N'hésitez pas à me contacter pour toute collaboration ou question.",
    GtiText:"GTI (Générale Tunisienne de l’Informatique), filiale du groupe Attijariwafa bank, est une entreprise spécialisée dans le développement de logiciels et les services informatiques destinés principalement aux institutions financières.",
    stagePfe:"Stage PFE",
    Hebergement:"Hébergement : NGINX",
    PFA:"Projet de fin d'année",
    HebergJBOSS:"Hébergement: Red Hate JBoss Web Server",
    fonctionnalités:"Fonctionnalités",
    EtablissementSesame:"L’Université SESAME est un établissement privé d’enseignement supérieur reconnu pour la qualité de ses formations dans les domaines de l’ingénierie, de l’informatique, du management et des technologies innovantes.",
    fgh1p2:"Gestion des utilisateurs : profils avec rôles et permissions pour sécuriser l’accès aux différentes fonctionnalités.",
    fgh2p2:"Gestion des chambres : ajout, modification, disponibilité, nettoyage.",
    fgh3p2:"Réservations en ligne : création, modification, annulation et suivi.",
    fgh4p2:"Gestion des clients : historique des séjours, informations personnelles, préférences.",
    fgh5p2:"Facturation et paiements : génération de factures, gestion des méthodes de paiement et reporting financier.",
    fgh6p2:"système de messagerie ou formulaire de contact permettant aux clients de communiquer directement avec l’administrateur pour poser des questions, signaler des problèmes ou demander des informations supplémentaires.",
    ferp1p2:"Gestion des utilisateurs : profils avec rôles et permissions pour sécuriser l’accès aux différentes fonctionnalités.",
    ferp2p2:"Gestion des produits et catalogues : ajout, modification, suivi des stocks et des prix.",
    ferp3p2:"Gestion des commandes : création, validation, expédition et suivi en temps réel.",
    ferp4p2:"Gestion des clients et des fournisseurs : informations détaillées, historique des transactions et communication centralisée.",
    ferp5p2:"Facturation et paiements : génération automatique des factures et suivi des paiements.",
    f2P2:"Suivi des entrées et sorties : historique des mouvements de stock avec date et utilisateur.",
    f4P2:"Gestion des utilisateurs : différents niveaux d’accès pour les administrateurs et les employés.",
    projetperso1p2:"Gestion des utilisateurs : inscription, connexion, profil, historique des commandes.",
    projetperso2p2:"Catalogue produit : consultation des produits avec filtres par catégorie, prix, popularité, etc.",
    projetperso3p2:"Gestion du panier : ajout, suppression et modification des produits dans le panier.",
    projetperso4p2:"Commande et paiement : intégration de méthodes de paiement sécurisées",
    projetperso5p2:"Notifications : emails ou alertes pour confirmations de commandes, promotions ou suivi de livraison.",
    DecriptionGestionStock:"Cette application web permet de gérer efficacement les stocks d’une entreprise, en automatisant le suivi des produits, des entrées et sorties, et en optimisant la disponibilité des articles. Elle vise à réduire les erreurs humaines et à améliorer la productivité.",
    DescriptionCDL:"Réalisation d'une application web CDL visant à classifier les clients selon des critères de calcul de risque. Ce projet a été développé pour deux zones de l’UEMOA, incluant les filiales CDS , BIM , SIB, BIAT  et CEMAC, ainsi que pour les filiales SCB et CDCO.",
    DescriptionEcommerce:"Cette application web constitue une plateforme de commerce en ligne complète, offrant aux utilisateurs une expérience intuitive pour parcourir, sélectionner et effectuer leurs achats de manière sécurisée et efficace.",
    name: "Votre nom",
    email: "Votre email",
    message: "Votre message",
    send: "Envoyer le message",
    footer: "© 2026 Racha Ghariani · Tous droits réservés",
    dateGomycode:"Mai 2022 - Novembre 2022",
    dateSIP:"Décembre 2024",
    dateSIPJanv:"Janvier 2026",
    dateSIPMars:"Mars 2026",
    dateG:"Mai 2022 - Novembre 2022",
    dateCIFOP:"Mars 2024",
    dateSIPAcad:"Février 2025 - Mai 2025",
    dateSIPFevrier:"Février 2026 - Mars 2026",
    dateBac:"Juin 2020",
    dateLicence:"Septembre 2020 - Juillet 2023",
    dateCycleIng:"Encours",
    dateProjet5:"Octobre 2023 - Aujourd'hui",
    dateProjet4:"Avril 2025 - Juin 2025",
    dateProjet3:"Avril 2025 - Juin 2025",
    dateProjet2:"Janvier 2023 - Mai 2023",
    dateProjet1:"Juillet 2022 - Août 2022",
  },

  it: {
    title: "Racha Ghariani | Portfolio",
    home: "Benvenuto",
    about: "Chi sono",
    uploadcv:"Scarica il CV",
    projects: "Progetti",
    education: "Formazione",
    formation:"Formazione",
    EtablissementSesame:"La SESAME University è un istituto di istruzione superiore privato riconosciuto per la qualità della sua formazione nei settori dell'ingegneria, dell'informatica, della gestione e delle tecnologie innovative.",
    ferp1p2:"Gestione utenti: profili con ruoli e autorizzazioni per garantire l'accesso a diverse funzionalità.",
    ferp2p2:"Gestione prodotti e cataloghi: aggiunta, modifica e monitoraggio di scorte e prezzi.",
    ferp3p2:"Gestione ordini: creazione, convalida, spedizione e monitoraggio in tempo reale.",
    ferp4p2:"Gestione clienti e fornitori: informazioni dettagliate, cronologia delle transazioni e comunicazione centralizzata.",
    ferp5p2:"Fatturazione e pagamenti: generazione automatica delle fatture e monitoraggio dei pagamenti.",
    descritptionERP:"Questo progetto prevede lo sviluppo di un'applicazione ERP completa dedicata alla gestione della distribuzione. L'obiettivo principale è ottimizzare i flussi logistici e il tracciamento degli ordini.",
    fonctionnalités:"Caratteristiche",
    projetperso1p2:"Gestione utenti: registrazione, accesso, profilo, cronologia ordini.",
    projetperso2p2:"Catalogo prodotti: esplora i prodotti con filtri per categoria, prezzo, popolarità, ecc.",
    projetperso3p2:"Gestione carrello: aggiungi, rimuovi e modifica i prodotti nel carrello.",
    projetperso4p2:"Ordini e pagamenti: integrazione di metodi di pagamento sicuri (carta di credito, PayPal, ecc.).",
    projetperso5p2:"Notifiche: email o avvisi per conferme d'ordine, promozioni o monitoraggio delle consegne.",
    f2P2:"Monitoraggio entrate e uscite: storico dei movimenti di magazzino con data e utente.",
    f1P2:"Gestione prodotti: aggiungi, modifica, elimina e monitora le quantità disponibili.",
    f3P2:"Avvisi automatici: notifiche per scorte basse o imminenti rotture di stock.",
    f4P2:"Gestione utenti: diversi livelli di accesso per amministratori e dipendenti.",
    Frameworks:"quadri",
    ProjetAlternance:"progetto di studio-lavoro",
    Langage:"lingua",
    Securité:"sicurezza",
    Page:"Pagina",
    TechCDL:"Technologie: JSF",
    HebergJBOSS:"Alloggio : Red Hate JBoss Web Server",
    projet5:"Applicazione Web CDL",
    DescriptionCDL:"Sviluppo di un'applicazione web CDL volta a classificare i clienti in base a criteri di calcolo del rischio. Il progetto è stato sviluppato per due zone dell'UEMOA, tra cui le filiali CDS, BIM, SIB, BIAT e CEMAC, nonché per le filiali SCB e CDCO.",
    projet4:"Sito web di e-commerce",
    TechGestionHotel:"Tecnologie: Angualr , Spring boot , jwt ",
    projetGestionHotels:"Questa applicazione web consente di gestire tutte le attività di un hotel, dalla prenotazione delle camere alla fatturazione e alla gestione del personale. È progettata per migliorare l'efficienza dei processi interni e offrire un'esperienza migliore al cliente.",
    EnvironnementTech:"Ambiente tecnico :",
    BD:"Banche dati",
    BDMongo:"Banche dati : MongoDB",
    BDMysql:"Banche dati : MySql",
    DBOracle:"Banche dati : ORACLE",
    TechEcommerce:"Technologie: Angular , spring boot , jwt , Docker , jenkins et kubernetes",
    Hebergement:"Alloggio : NGINX",
    PFA:"Progetto dell'ultimo anno",
    PPG:"Progetto accademico per la convalida dell'anno",
    projet:"progetto",
    projet3:"Applicazione per la gestione alberghiera",
    stagePfe:"Tirocinio di progetto dell'ultimo anno",
    FinPage:"Fine",
    takolorText:"Takolor è il laboratorio di ricerca e sviluppo dell'azienda SoWhen? È specializzato nello sviluppo di nuove tecnologie di imaging (IoT, apprendimento automatico, intelligenza artificiale, realtà aumentata, realtà virtuale, applicazioni web, ecc.).",
    certificationOCA: "Certificazione OCA",
    certificationCC: "Certificazione in cloud computing",
    certificationITS: "Certificazione in ITS",
    certificationFullJs: "Certificazione in full stack JS",
    Licence:"Laurea triennale in Informatica e Multimedia",
    Bac:"Laurea triennale in Matematica",
    lieuLycee:"Scuola superiore Ennasr",
    lieuFac:"Università del Sesamo",
    FormationOCAOCP:"Formazione OCA - OCP",
    FormationAngularSpringboot:"Formazione Angular/Spring Boot",
    FormationJEE:"Formazione JEE",
    FormationJS:"Formazione Full stack JS ",
    devployandevops:"Strumenti di distribuzione / DevOps",
    reporting:"segnalazione",
    certification:"Certificazione",
    competence_Technique:"Competenze Tecniche",
    educationandcertification:"Istruzione & Certificazione",
    parcoursUniversitaire:"Percorso accademico",
    contact: "Contatto",
    subtitle: "Sono un’ingegnera software",
    GtiText:"GTI (Générale Tunisienne de l’Informatique), filiale del gruppo bancario Attijariwafa, è una società specializzata nello sviluppo di software e servizi IT principalmente per istituti finanziari.",
    btnContact: "Contattami",
    btnProjects: "Guarda i miei lavori",
    ing:"Programma di Ingegneria Informatica",
    aboutText: "Mi chiamo Racha Ghariani, ho 25 anni e sono ingegnere del software specializzata in DevOps, con 4 anni di esperienza nella progettazione e nello sviluppo di applicazioni web. Sono appassionata di sviluppo web, DevOps e cloud computing, e mi concentro sulla creazione di soluzioni moderne, performanti, scalabili e affidabili. Durante la mia esperienza, ho lavorato con diverse tecnologie di sviluppo web e con strumenti di integrazione e deployment continui (CI/CD), che mi hanno permesso di progettare sistemi efficienti e facilmente manutenibili. Ho contribuito a vari progetti, che vanno da siti web interattivi a soluzioni cloud scalabili, rafforzando le mie competenze tecniche e la capacità di risolvere problemi complessi. Rigida, autonoma e motivata, sono particolarmente interessata alle architetture a microservizi, all’automazione dei pipeline di deployment e al miglioramento continuo della qualità, della sicurezza e delle prestazioni delle applicazioni. Il mio obiettivo è trasformare idee innovative in soluzioni concrete, affidabili e scalabili, continuando ad apprendere nuove tecnologie e affrontare sfide tecniche.",
    projectsText: "Ecco alcuni dei miei progetti recenti.",
    educationText: "Il mio percorso accademico e le certificazioni.",
    ouvreprojet:"Visualizza il progetto",
    TechReact:"Tecnologie: React redux , ExpressJs , NodeJs,JWT",
    projet2:"Sviluppo di un'applicazione ERP per la gestione della distribuzione",
    clediss:"CLEDISS è un'azienda specializzata nello sviluppo di applicazioni web e mobile",
    stageEte:"Tirocinio estivo",
    thanks:"Grazie per aver visualizzato questo progetto!",
    projet1:"Sviluppo di un'applicazione web per la gestione dell'inventario Visualizza il progetto",
    contactText: "Sentiti libero di contattarmi per collaborazioni o domande.",
    Tech:"Tecnologie : Angular , ExpressJs , NodeJs",
    fgh1p2: "Gestione utenti: profili con ruoli e permessi per proteggere l'accesso a diverse funzionalità.",
    fgh2p2: "Gestione camere: aggiunta, modifica, verifica disponibilità e pulizia.",
    fgh3p2: "Prenotazioni online: creazione, modifica, cancellazione e monitoraggio.",
    fgh4p2: "Gestione ospiti: cronologia soggiorni, informazioni personali e preferenze.",
    fgh5p2: "Fatturazione e pagamenti: generazione fatture, gestione metodi di pagamento e rendicontazione finanziaria.",
    fgh6p2: "Sistema di messaggistica o modulo di contatto che consente agli ospiti di comunicare direttamente con l'amministratore per porre domande, segnalare problemi o richiedere informazioni aggiuntive.",
    DecriptionGestionStock:"Questa applicazione web consente una gestione efficiente dell'inventario all'interno di un'azienda, automatizzando il tracciamento dei prodotti, i movimenti in entrata e in uscita e ottimizzando la disponibilità degli articoli. Mira a ridurre l'errore umano e a migliorare la produttività.",
    DescriptionEcommerce:"Questa applicazione web fornisce una piattaforma completa per lo shopping online, offrendo agli utenti un'esperienza intuitiva per navigare, selezionare ed effettuare acquisti in modo sicuro ed efficiente.",
    name: "Il tuo nome",
    email: "La tua email",
    message: "Il tuo messaggio",
    send: "Invia messaggio",
    footer: "© 2026 Racha Ghariani · Tutti i diritti riservati",
    dateGomycode:"Maggio 2022 - Novembre 2022",
    dateSIP:"Dicembre 2024",
    dateSIPJanv:"Gennaio 2026",
    dateSIPMars:"Marzo 2026",
    dateG:"Maggio 2022 - Novembre 2022",
    dateCIFOP:"Marzo 2024",
    dateSIPAcad:"Febbraio 2025 - Maggio 2025",
    dateSIPFevrier:"Febbraio 2026 - Marzo 2026",
    dateBac:"Giugno 2020",
    dateLicence:"Settembre 2020 - Luglio 2023",
    dateCycleIng:"In corso",
    dateProjet5:"Ottobre 2023 - Oggi",
    dateProjet4:"Aprile 2025 - Giugno 2025",
    dateProjet3:"Aprile 2025 - Giugno 2025",
    dateProjet2:"Gennaio 2023 - Maggio 2023",
    dateProjet1:"Luglio 2022 - Agosto 2022",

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
