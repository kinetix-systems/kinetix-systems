/**
 * KINETIX CLOUD PWA, MULTI-DEVICE SECURITY GUARD & GLOBAL I18N ENGINE v5.5
 * Modelo Web / PWA en la Nube - Alojado en Servidores de Kinetix Systems
 * - Traducción integral en tiempo real (ES / EN / PT / FR) de encabezados,
 *   descripciones, subtítulos, botones, placeholders, tooltips y textos dinámicos
 * - Detección automática por región (USA/UK/CA -> EN, Brasil/Portugal -> PT, Francia -> FR, LATAM/España -> ES)
 * - Límite de dispositivos acorde a la cantidad de usuarios (5 en Gastro, 4 en POS/Gym/Med/CRM)
 * - Límite de 5 acciones en Modo Demo en Vivo con sincronización bidireccional Portal <-> Demo
 * - 100% Abierto a buscadores y crawlers internacionales (Cero bloqueo de bots)
 */
(function () {
  'use strict';

  // ============================================================================
  // 1. DETECCIÓN REGIONAL AUTOMÁTICA & MOTOR MULTI-IDIOMA (ES / EN / PT / FR)
  // ============================================================================
  const SUPPORTED_LANGS = ['es', 'en', 'pt', 'fr'];
  const LANG_STORAGE_KEY = 'KINETIX_GLOBAL_LANG';

  function detectVisitorLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(urlLang)) {
        localStorage.setItem(LANG_STORAGE_KEY, urlLang);
        return urlLang;
      }

      const saved = (localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }

      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      const navLangs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es'])
        .map(l => String(l || '').toLowerCase());
      const primaryNav = (navLangs[0] || 'es').slice(0, 2);

      const ptZones = [
        'america/sao_paulo', 'america/fortaleza', 'america/manaus', 'america/recife',
        'america/belem', 'america/bahia', 'america/cuiaba', 'america/campo_grande',
        'america/porto_velho', 'america/boa_vista', 'america/maceio', 'america/araguaina',
        'america/noronha', 'america/rio_branco', 'america/santarem',
        'europe/lisbon', 'atlantic/madeira', 'atlantic/azores'
      ];
      if (ptZones.includes(tz) || primaryNav === 'pt') return 'pt';

      const frZones = [
        'europe/paris', 'america/montreal', 'indian/reunion', 'africa/abidjan',
        'africa/dakar', 'america/guadeloupe', 'america/martinique', 'america/cayenne'
      ];
      if (frZones.includes(tz) || primaryNav === 'fr') return 'fr';

      const esZones = [
        'america/managua', 'america/costa_rica', 'america/mexico_city', 'america/cancun',
        'america/tijuana', 'america/merida', 'america/monterrey', 'america/chihuahua',
        'america/mazatlan', 'america/hermosillo', 'america/guatemala', 'america/el_salvador',
        'america/tegucigalpa', 'america/panama', 'america/santo_domingo', 'america/puerto_rico',
        'america/havana', 'america/bogota', 'america/lima', 'america/guayaquil',
        'america/caracas', 'america/la_paz', 'america/santiago', 'america/asuncion',
        'america/montevideo', 'america/argentina', 'europe/madrid', 'atlantic/canary'
      ];
      if (esZones.some(z => tz.startsWith(z))) return 'es';

      const enZones = [
        'america/new_york', 'america/chicago', 'america/denver', 'america/los_angeles',
        'america/phoenix', 'america/anchorage', 'pacific/honolulu', 'america/detroit',
        'america/indiana', 'america/kentucky', 'america/boise', 'america/toronto',
        'america/vancouver', 'america/edmonton', 'america/winnipeg', 'america/halifax',
        'europe/london', 'europe/dublin', 'australia/', 'pacific/auckland'
      ];
      if (enZones.some(z => tz.startsWith(z)) || primaryNav === 'en') return 'en';

      if (SUPPORTED_LANGS.includes(primaryNav)) return primaryNav;
    } catch (e) {}
    return 'es';
  }

  let currentLang = detectVisitorLanguage();

  const GUARD_UI_TEXTS = {
    es: {
      securityAlert: 'Se ha detectado un inicio de sesión en otro dispositivo. Se cerró la sesión anterior por seguridad.',
      cloudPill: (c, m) => `Cloud PWA · ${c}/${m} Equipos`,
      cloudPillTitle: (m) => `Protección Kinetix Cloud PWA: Límite de ${m} Dispositivos Autorizados (1 por Usuario)`,
      demoWord: 'Demo:',
      actionsWord: 'acciones',
      buyBtnShort: 'Comprar ($89)',
      demoLimitBadge: 'Límite de Prueba Alcanzado (Modo Demo)',
      demoLimitTitle: 'Has alcanzado el límite de 5 operaciones permitidas',
      demoLimitDesc: 'Este demo es únicamente para probar las funciones en el momento. Para registrar ventas, inventario, clientes y reportes <strong>ilimitados de por vida</strong> sin restricciones, activa tu Licencia Oficial.',
      demoBullet1: '✓ Acceso vitalicio sin suscripciones ni mensualidades',
      demoBullet2: '✓ Base de datos permanente protegida en la nube',
      demoBullet3: (m) => `✓ Hasta ${m} Dispositivos simultáneos (1 por Usuario)`,
      demoBuyCta: 'Comprar y Activar Licencia ($89 USD) →',
      demoCloseReadonly: 'Cerrar y continuar explorando en modo lectura',
      deviceModalSub: 'Servidores Kinetix Cloud · PWA Activa',
      licenseAssigned: 'Licencia Asignada:',
      architectureLbl: 'Arquitectura:',
      architectureVal: 'Web / PWA en la Nube (Cero Instaladores Locales)',
      updatesLbl: 'Actualizaciones:',
      updatesVal: '✓ Automáticas en Tiempo Real',
      langLbl: 'Idioma Activo:',
      authDevicesTitle: (c, m) => `Dispositivos Autorizados (${c}/${m})`,
      onePerUser: (m) => `1 Equipo por cada Usuario (${m} Usuarios)`,
      activeTag: 'ACTIVO',
      availableTag: 'DISPONIBLE',
      deviceWord: 'Equipo',
      availSlotDesc: 'Cupo disponible para abrir tu sistema en otra PC, tablet o móvil de tu equipo.',
      antiPiracyTitle: 'Regla Anti-Piratería Activa:',
      antiPiracyDesc: (m) => `Si se intenta abrir esta cuenta en un <strong>dispositivo #${m + 1} externo o no autorizado</strong>, el sistema cerrará inmediatamente la sesión anterior mostrando:`,
      testAlertBtn: (m) => `🔒 Probar Alerta de Seguridad al Exceder ${m} Equipos`,
      lockoutBadge: (m) => `Protección Cloud Anti-Uso Simultáneo (Máx. ${m} Equipos)`,
      lockoutLimitVal: (m) => `${m} Dispositivos (${m} Usuarios)`,
      lockoutTakenBy: 'Equipo que tomó la sesión:',
      lockoutFooter: (m) => `Para proteger tus datos empresariales en los servidores de <strong>Kinetix Systems</strong>, tu licencia permite mantener hasta <strong>${m} dispositivos activos simultáneos</strong> (1 por cada usuario autorizado).`,
      lockoutAckBtn: 'Entendido · Volver a Iniciar Sesión Aquí',
      settingsLangCardTitle: '🌐 Idioma del Sistema / System Language (Multi-Idioma Global)',
      settingsLangCardDesc: 'Cambia el idioma completo de la interfaz en tiempo real (Español, English, Português, Français).'
    },
    en: {
      securityAlert: 'A login was detected on another device. The previous session was closed for security.',
      cloudPill: (c, m) => `Cloud PWA · ${c}/${m} Devices`,
      cloudPillTitle: (m) => `Kinetix Cloud PWA Protection: Limit of ${m} Authorized Devices (1 per User)`,
      demoWord: 'Demo:',
      actionsWord: 'actions',
      buyBtnShort: 'Buy Now ($89)',
      demoLimitBadge: 'Trial Limit Reached (Live Demo Mode)',
      demoLimitTitle: 'You have reached the limit of 5 allowed trial actions',
      demoLimitDesc: 'This live demo is for testing features immediately. To record <strong>unlimited lifetime</strong> sales, inventory, clients, and reports without restrictions, activate your Official License.',
      demoBullet1: '✓ Lifetime access with zero monthly fees or subscriptions',
      demoBullet2: '✓ Permanent business database protected in the cloud',
      demoBullet3: (m) => `✓ Up to ${m} Simultaneous Devices (1 per User)`,
      demoBuyCta: 'Buy & Activate Cloud License ($89 USD) →',
      demoCloseReadonly: 'Close and continue exploring in read-only mode',
      deviceModalSub: 'Kinetix Cloud Servers · Active PWA',
      licenseAssigned: 'Assigned License:',
      architectureLbl: 'Architecture:',
      architectureVal: 'Cloud Web / PWA (Zero Local Installers)',
      updatesLbl: 'Updates:',
      updatesVal: '✓ Automatic in Real Time',
      langLbl: 'Active Language:',
      authDevicesTitle: (c, m) => `Authorized Devices (${c}/${m})`,
      onePerUser: (m) => `1 Device per User (${m} Users)`,
      activeTag: 'ACTIVE',
      availableTag: 'AVAILABLE',
      deviceWord: 'Device',
      availSlotDesc: 'Available slot to open your system on another PC, tablet, or phone for your team.',
      antiPiracyTitle: 'Active Anti-Piracy Rule:',
      antiPiracyDesc: (m) => `If someone tries to open this account on an <strong>unauthorized device #${m + 1}</strong>, the system will immediately close the oldest session displaying:`,
      testAlertBtn: (m) => `🔒 Test Security Alert When Exceeding ${m} Devices`,
      lockoutBadge: (m) => `Anti-Concurrent Use Cloud Protection (Max ${m} Devices)`,
      lockoutLimitVal: (m) => `${m} Devices (${m} Users)`,
      lockoutTakenBy: 'Device that took the session:',
      lockoutFooter: (m) => `To protect your business data on <strong>Kinetix Systems</strong> servers, your license allows up to <strong>${m} simultaneous active devices</strong> (1 per authorized user).`,
      lockoutAckBtn: 'Understood · Log In Here Again',
      settingsLangCardTitle: '🌐 System Language / Idioma del Sistema (Global Multi-Language)',
      settingsLangCardDesc: 'Switch the entire interface language in real time (Español, English, Português, Français).'
    },
    pt: {
      securityAlert: 'Foi detectado um login em outro dispositivo. A sessão anterior foi encerrada por segurança.',
      cloudPill: (c, m) => `Cloud PWA · ${c}/${m} Dispositivos`,
      cloudPillTitle: (m) => `Proteção Kinetix Cloud PWA: Limite de ${m} Dispositivos Autorizados (1 por Usuário)`,
      demoWord: 'Demo:',
      actionsWord: 'ações',
      buyBtnShort: 'Comprar ($89)',
      demoLimitBadge: 'Limite de Teste Atingido (Modo Demo)',
      demoLimitTitle: 'Você atingiu o limite de 5 operações permitidas no teste',
      demoLimitDesc: 'Esta demonstração serve apenas para testar os recursos no momento. Para registrar vendas, estoque, clientes e relatórios <strong>ilimitados vitalícios</strong> sem restrições, ative sua Licença Oficial.',
      demoBullet1: '✓ Acesso vitalício sem assinaturas ou mensalidades',
      demoBullet2: '✓ Banco de dados permanente protegido na nuvem',
      demoBullet3: (m) => `✓ Até ${m} Dispositivos simultâneos (1 por Usuário)`,
      demoBuyCta: 'Comprar e Ativar Licença ($89 USD) →',
      demoCloseReadonly: 'Fechar e continuar explorando em modo leitura',
      deviceModalSub: 'Servidores Kinetix Cloud · PWA Ativo',
      licenseAssigned: 'Licença Atribuída:',
      architectureLbl: 'Arquitetura:',
      architectureVal: 'Web / PWA na Nuvem (Zero Instaladores Locais)',
      updatesLbl: 'Atualizações:',
      updatesVal: '✓ Automáticas em Tempo Real',
      langLbl: 'Idioma Ativo:',
      authDevicesTitle: (c, m) => `Dispositivos Autorizados (${c}/${m})`,
      onePerUser: (m) => `1 Dispositivo por Usuário (${m} Usuários)`,
      activeTag: 'ATIVO',
      availableTag: 'DISPONÍVEL',
      deviceWord: 'Dispositivo',
      availSlotDesc: 'Vaga disponível para abrir seu sistema em outro PC, tablet ou celular da sua equipe.',
      antiPiracyTitle: 'Regra Antipirataria Ativa:',
      antiPiracyDesc: (m) => `Se alguém tentar abrir esta conta em um <strong>dispositivo #${m + 1} externo ou não autorizado</strong>, o sistema encerrará imediatamente a sessão anterior exibindo:`,
      testAlertBtn: (m) => `🔒 Testar Alerta de Segurança ao Exceder ${m} Dispositivos`,
      lockoutBadge: (m) => `Proteção Cloud Contra Uso Simultâneo (Máx. ${m} Dispositivos)`,
      lockoutLimitVal: (m) => `${m} Dispositivos (${m} Usuários)`,
      lockoutTakenBy: 'Dispositivo que assumiu a sessão:',
      lockoutFooter: (m) => `Para proteger seus dados empresariais nos servidores da <strong>Kinetix Systems</strong>, sua licença permite manter até <strong>${m} dispositivos ativos simultâneos</strong> (1 por usuário autorizado).`,
      lockoutAckBtn: 'Entendido · Fazer Login Aqui Novamente',
      settingsLangCardTitle: '🌐 Idioma do Sistema / System Language (Multi-Idioma Global)',
      settingsLangCardDesc: 'Altere o idioma completo da interface em tempo real (Español, English, Português, Français).'
    },
    fr: {
      securityAlert: 'Une connexion a été détectée sur un autre appareil. La session précédente a été fermée par sécurité.',
      cloudPill: (c, m) => `Cloud PWA · ${c}/${m} Appareils`,
      cloudPillTitle: (m) => `Protection Kinetix Cloud PWA : Limite de ${m} Appareils Autorisés (1 par Utilisateur)`,
      demoWord: 'Démo :',
      actionsWord: 'actions',
      buyBtnShort: 'Acheter (89 $)',
      demoLimitBadge: 'Limite d’Essai Atteinte (Mode Démo)',
      demoLimitTitle: 'Vous avez atteint la limite de 5 opérations autorisées',
      demoLimitDesc: 'Cette démo permet de tester les fonctionnalités en direct. Pour enregistrer des ventes, stocks, clients et rapports <strong>illimités à vie</strong> sans restriction, activez votre Licence Officielle.',
      demoBullet1: '✓ Accès à vie sans abonnement ni frais mensuels',
      demoBullet2: '✓ Base de données permanente protégée dans le cloud',
      demoBullet3: (m) => `✓ Jusqu’à ${m} Appareils simultanés (1 par Utilisateur)`,
      demoBuyCta: 'Acheter et Activer la Licence (89 $ USD) →',
      demoCloseReadonly: 'Fermer et continuer en mode lecture seule',
      deviceModalSub: 'Serveurs Kinetix Cloud · PWA Active',
      licenseAssigned: 'Licence Attribuée :',
      architectureLbl: 'Architecture :',
      architectureVal: 'Web / PWA dans le Cloud (Zéro Installateur Local)',
      updatesLbl: 'Mises à jour :',
      updatesVal: '✓ Automatiques en Temps Réel',
      langLbl: 'Langue Active :',
      authDevicesTitle: (c, m) => `Appareils Autorisés (${c}/${m})`,
      onePerUser: (m) => `1 Appareil par Utilisateur (${m} Utilisateurs)`,
      activeTag: 'ACTIF',
      availableTag: 'DISPONIBLE',
      deviceWord: 'Appareil',
      availSlotDesc: 'Emplacement disponible pour ouvrir votre système sur un autre PC, tablette ou mobile.',
      antiPiracyTitle: 'Règle Anti-Piratage Active :',
      antiPiracyDesc: (m) => `Si quelqu’un tente d’ouvrir ce compte sur un <strong>appareil #${m + 1} non autorisé</strong>, le système fermera immédiatement la session précédente en affichant :`,
      testAlertBtn: (m) => `🔒 Tester l’Alerte de Sécurité au-delà de ${m} Appareils`,
      lockoutBadge: (m) => `Protection Cloud Anti-Usage Simultané (Max. ${m} Appareils)`,
      lockoutLimitVal: (m) => `${m} Appareils (${m} Utilisateurs)`,
      lockoutTakenBy: 'Appareil ayant pris la session :',
      lockoutFooter: (m) => `Pour protéger vos données sur les serveurs <strong>Kinetix Systems</strong>, votre licence autorise jusqu’à <strong>${m} appareils actifs simultanés</strong> (1 par utilisateur autorisé).`,
      lockoutAckBtn: 'Compris · Se Reconnecter Ici',
      settingsLangCardTitle: '🌐 Langue du Système / System Language (Multilingue Global)',
      settingsLangCardDesc: 'Changez la langue complète de l’interface en temps réel (Español, English, Português, Français).'
    }
  };

  // Diccionario exhaustivo: encabezados, descripciones, subtítulos, botones, placeholders y tooltips
  // Formato: [Español, English, Português, Français]
  const UI_PHRASE_TABLE = [
    // === BARRA DEMO, TOP BAR & GLOBAL ===
    ['DEMO EN VIVO FUNCIONAL', 'LIVE FUNCTIONAL DEMO', 'DEMO AO VIVO FUNCIONAL', 'DÉMO EN DIRECT FONCTIONNELLE'],
    ['Sistema de Gestión Integral para Restaurantes & Cafeterías — Kinetix Gastro ERP + POS + KDS Pro', 'All-in-One Restaurant & Cafe Management System — Kinetix Gastro ERP + POS + KDS Pro', 'Sistema de Gestão Integral para Restaurantes e Cafeterias — Kinetix Gastro ERP + POS + KDS Pro', 'Système de Gestion Intégral pour Restaurants & Cafés — Kinetix Gastro ERP + POS + KDS Pro'],
    ['Sistema de Facturación, POS y Control de Inventarios Cloud v4.0', 'Cloud Invoicing, POS & Inventory Control System v4.0', 'Sistema de Faturamento, PDV e Controle de Estoque Cloud v4.0', 'Système de Facturation, PDV et Contrôle des Stocks Cloud v4.0'],
    ['Sistema de Expedientes Clínicos, Consultas, Citas y Recordatorios Cloud v4.0', 'Cloud Medical Records, Consultations, Appointments & Reminders System v4.0', 'Sistema de Prontuários Clínicos, Consultas, Agendamentos e Lembretes Cloud v4.0', 'Système de Dossiers Médicaux, Consultations, Rendez-vous et Rappels Cloud v4.0'],
    ['Sistema CRM, Cotizador PDF y Automatización de Clientes Cloud v4.0', 'Cloud CRM, PDF Quoter & Client Automation System v4.0', 'Sistema CRM, Orçamentos PDF e Automação de Clientes Cloud v4.0', 'Système CRM, Devis PDF et Automatisation Clients Cloud v4.0'],
    ['PIN de prueba Admin Principal:', 'Main Admin Trial PIN:', 'PIN de teste Admin Principal:', 'PIN d’essai Admin Principal :'],
    ['Comprar Este Sistema ($89 USD)', 'Buy This System ($89 USD)', 'Comprar Este Sistema ($89 USD)', 'Acheter Ce Système (89 $ USD)'],
    ['✕ Cerrar Demo', '✕ Close Demo', '✕ Fechar Demo', '✕ Fermer Démo'],
    ['Cerrar Demo', 'Close Demo', 'Fechar Demo', 'Fermer Démo'],
    ['Cerrar Sesión / Salir', 'Log Out / Exit', 'Sair / Encerrar Sessão', 'Déconnexion / Quitter'],
    ['Salir', 'Log Out', 'Sair', 'Quitter'],
    ['Modo Claro', 'Light Mode', 'Modo Claro', 'Mode Clair'],
    ['Modo Oscuro', 'Dark Mode', 'Modo Escuro', 'Mode Sombre'],
    ['← Volver al Catálogo', '← Back to Catalog', '← Voltar ao Catálogo', '← Retour au Catalogue'],
    ['Volver al Catálogo', 'Back to Catalog', 'Voltar ao Catálogo', 'Retour au Catalogue'],
    ['Alternar Modo Oscuro / Claro', 'Toggle Dark / Light Mode', 'Alternar Modo Escuro / Claro', 'Basculer Mode Sombre / Clair'],
    ['Conmutar Modo Oscuro / Modo Claro en tiempo real', 'Toggle Dark / Light Mode in real time', 'Alternar Modo Escuro / Claro em tempo real', 'Basculer Mode Sombre / Clair en temps réel'],
    ['Restaurar datos iniciales de demostración', 'Restore initial demo data', 'Restaurar dados iniciais da demonstração', 'Restaurer les données de démo initiales'],
    ['Reiniciar Datos Demo', 'Reset Demo Data', 'Reiniciar Dados Demo', 'Réinitialiser Démo'],
    ['Mostrar Barra Demo Kinetix ($89 USD)', 'Show Kinetix Demo Bar ($89 USD)', 'Mostrar Barra Demo Kinetix ($89 USD)', 'Afficher la Barre Démo Kinetix (89 $ USD)'],

    // === LOGIN SCREEN (GASTRO, POS, MED, CRM) ===
    ['Portal Corporativo de Acceso para Personal Autorizado', 'Corporate Access Portal for Authorized Staff', 'Portal Corporativo de Acesso para Pessoal Autorizado', 'Portail d’Accès Corporatif pour le Personnel Autorisé'],
    ['Restaurantes, Cafeterías de Especialidad, Bares & Food Trucks', 'Restaurants, Specialty Coffee Shops, Bars & Food Trucks', 'Restaurantes, Cafeterias Especiais, Bares e Food Trucks', 'Restaurants, Cafés de Spécialité, Bars & Food Trucks'],
    ['Abrir Portal del Menú Digital & QR (Vista Comensal)', 'Open Digital & QR Menu Portal (Guest View)', 'Abrir Portal do Cardápio Digital e QR (Visão Cliente)', 'Ouvrir le Portail Menu Numérique & QR (Vue Client)'],
    ['Conectividad integral en tiempo real entre', 'Full real-time connectivity between', 'Conectividade integral em tempo real entre', 'Connectivité intégrale en temps réel entre'],
    ['AUTOCOMPLETADO RÁPIDO — 5 ROLES DE PRUEBA (RBAC):', 'QUICK AUTOCOMPLETE — 5 TRIAL ROLES (RBAC):', 'PREENCHIMENTO RÁPIDO — 5 PERFIS DE TESTE (RBAC):', 'SAISIE RAPIDE — 5 RÔLES D’ESSAI (RBAC) :'],
    ['Autocompletado Rápido — 5 Roles de Prueba (RBAC):', 'Quick Autocomplete — 5 Trial Roles (RBAC):', 'Preenchimento Rápido — 5 Perfis de Teste (RBAC):', 'Saisie Rapide — 5 Rôles d’Essai (RBAC) :'],
    ['Toca un rol para autocompletar o doble clic para entrar', 'Tap a role to autocomplete or double-click to log in', 'Toque em um perfil para preencher ou clique duplo para entrar', 'Touchez un rôle pour remplir ou double-cliquez pour entrer'],
    ['CONTROL DE ACCESO RBAC', 'RBAC ACCESS CONTROL', 'CONTROLE DE ACESSO RBAC', 'CONTRÔLE D’ACCÈS RBAC'],
    ['CONTROL DE ACCESO POR ROLES (RBAC)', 'ROLE-BASED ACCESS CONTROL (RBAC)', 'CONTROLE DE ACESSO POR PERFIS (RBAC)', 'CONTRÔLE D’ACCÈS PAR RÔLES (RBAC)'],
    ['Ingresa tu Usuario/Correo y PIN asignado, o utiliza los botones de acceso rápido de demostración.', 'Enter your assigned Username/Email and PIN, or use the quick demo access buttons.', 'Digite seu Usuário/E-mail e PIN atribuído ou use os botões de acesso rápido da demo.', 'Saisissez votre Identifiant/E-mail et code PIN, ou utilisez les boutons d’accès rapide démo.'],
    ['Usuario o Correo Corporativo', 'Username or Corporate Email', 'Usuário ou E-mail Corporativo', 'Utilisateur ou E-mail Corporatif'],
    ['PIN / Contraseña de Acceso', 'Access PIN / Password', 'PIN / Senha de Acesso', 'PIN / Mot de Passe d’Accès'],
    ['Autocompletar Admin (1234)', 'Autocomplete Admin (1234)', 'Preencher Admin (1234)', 'Remplir Admin (1234)'],
    ['Ingresar al Sistema Kinetix Gastro ERP', 'Sign In to Kinetix Gastro ERP', 'Entrar no Sistema Kinetix Gastro ERP', 'Se Connecter à Kinetix Gastro ERP'],
    ['Acceso Rápido Demo (Autocompletar y Entrar en 1 Clic)', 'Quick Demo Access (Autocomplete & Enter in 1 Click)', 'Acesso Rápido Demo (Preencher e Entrar em 1 Clique)', 'Accès Rapide Démo (Saisie Auto & Entrer en 1 Clic)'],
    ['Ingresar al Sistema', 'Sign In to System', 'Entrar no Sistema', 'Se Connecter au Système'],
    ['Entrar al Sistema Cloud', 'Sign In to Cloud System', 'Entrar no Sistema Cloud', 'Accéder au Système Cloud'],
    ['📘 Descargar Manual Oficial Kinetix Gastro ERP (PDF)', '📘 Download Official Kinetix Gastro ERP Manual (PDF)', '📘 Baixar Manual Oficial Kinetix Gastro ERP (PDF)', '📘 Télécharger le Manuel Officiel Kinetix Gastro ERP (PDF)'],
    ['Entrar 1-Clic →', '1-Click Sign In →', 'Entrar 1-Clique →', 'Entrer en 1 Clic →'],
    ['Todas las Áreas & Gerencia', 'All Areas & Management', 'Todas as Áreas e Gerência', 'Tous Secteurs & Direction'],
    ['Caja Central & Barra Express', 'Main Cashier & Express Bar', 'Caixa Central e Bar Express', 'Caisse Centrale & Bar Express'],
    ['Salón Principal', 'Main Dining Room', 'Salão Principal', 'Salle Principale'],
    ['Terraza & Jardín', 'Terrace & Garden', 'Terraço e Jardim', 'Terrasse & Jardin'],
    ['Cocina Caliente & Barra de Café (KDS)', 'Hot Kitchen & Coffee Bar (KDS)', 'Cozinha Quente e Bar de Café (KDS)', 'Cuisine Chaude & Bar Café (KDS)'],
    ['Selecciona tu Usuario (1 Principal + 3 Roles)', 'Select Your User (1 Master + 3 Roles)', 'Selecione seu Usuário (1 Principal + 3 Perfis)', 'Sélectionnez votre Utilisateur (1 Principal + 3 Rôles)'],
    ['Demo / Inicial: PIN del Admin Principal es', 'Demo / Initial: Main Admin PIN is', 'Demo / Inicial: PIN do Admin Principal é', 'Démo / Initial : Le PIN de l’Admin Principal est'],
    ['Demo / Inicial: PIN del Director Principal es', 'Demo / Initial: Main Director PIN is', 'Demo / Inicial: PIN do Diretor Principal é', 'Démo / Initial : Le PIN du Directeur Principal est'],
    ['PIN incorrecto. Verifica tus credenciales.', 'Incorrect PIN. Please verify your credentials.', 'PIN incorreto. Verifique suas credenciais.', 'PIN incorrect. Vérifiez vos identifiants.'],
    ['Licencia Activa:', 'Active License:', 'Licença Ativa:', 'Licence Active :'],
    ['Licencia Corporativa · Máx. 4 Usuarios', 'Corporate License · Max 4 Users', 'Licença Corporativa · Máx. 4 Usuários', 'Licence Entreprise · Max 4 Utilisateurs'],
    ['LICENCIA PARA 4 USUARIOS CON ROLES', 'LICENSE FOR 4 ROLE-BASED USERS', 'LICENÇA PARA 4 USUÁRIOS COM PERFIS', 'LICENCE POUR 4 UTILISATEURS PAR RÔLES'],
    ['LICENCIA COMERCIAL 4 USUARIOS', '4-USER COMMERCIAL LICENSE', 'LICENÇA COMERCIAL 4 USUÁRIOS', 'LICENCE COMMERCIALE 4 UTILISATEURS'],

    // === NAVEGACIÓN & ROLES ===
    ['Dashboard Ejecutivo en Tiempo Real', 'Real-Time Executive Dashboard', 'Dashboard Executivo em Tempo Real', 'Tableau de Bord Exécutif en Temps Réel'],
    ['Mesas, Toma de Pedidos & Menú QR', 'Tables, Order Taking & QR Menu', 'Mesas, Pedidos e Cardápio QR', 'Tables, Prise de Commande & Menu QR'],
    ['POS & Facturación / Corte de Caja', 'POS & Billing / Cash Register Close', 'PDV e Faturamento / Fechamento de Caixa', 'PDV & Facturation / Clôture de Caisse'],
    ['Monitor de Cocina & Barra (KDS)', 'Kitchen & Bar Display Monitor (KDS)', 'Monitor de Cozinha e Bar (KDS)', 'Moniteur Cuisine & Bar (KDS)'],
    ['Inventario, Recetas (Escandallos) & Stock', 'Inventory, Recipes (Costing) & Stock', 'Estoque, Fichas Técnicas (Receitas) e Insumos', 'Inventaire, Recettes & Stock'],
    ['Finanzas (Diario Digital, CxC & CxP)', 'Finance (Daily Ledger, AR & AP)', 'Finanças (Diário Digital, Contas a Receber e Pagar)', 'Finances (Journal, Créances & Dettes)'],
    ['Proveedores Gastronómicos', 'Food & Beverage Suppliers', 'Fornecedores Gastronômicos', 'Fournisseurs Gastronomiques'],
    ['Control de 5 Usuarios & Roles (RBAC)', '5 Users & Roles Control (RBAC)', 'Controle de 5 Usuários e Perfis (RBAC)', 'Contrôle de 5 Utilisateurs & Rôles (RBAC)'],
    ['Personalizar Marca & Configuración', 'Customize Brand & Configuration', 'Personalizar Marca e Configuração', 'Personnaliser Marque & Configuration'],
    ['Manual de Uso & Procesos (PDF)', 'User Manual & Processes (PDF)', 'Manual de Uso e Processos (PDF)', 'Manuel d’Utilisation & Processus (PDF)'],
    ['📱 Portal Menú Digital & QR', '📱 Digital QR Menu Portal', '📱 Portal Cardápio Digital e QR', '📱 Portail Menu Numérique & QR'],
    ['ROL ACTIVO (AISLAMIENTO RBAC)', 'ACTIVE ROLE (RBAC ISOLATION)', 'PERFIL ATIVO (ISOLAMENTO RBAC)', 'RÔLE ACTIF (ISOLATION RBAC)'],
    ['Usuario 1 — Super Admin / Gerente General', 'User 1 — Super Admin / General Manager', 'Usuário 1 — Super Admin / Gerente Geral', 'Utilisateur 1 — Super Admin / Directeur Général'],
    ['Usuario 2 — Cajero / Encargado de Facturación', 'User 2 — Cashier / Billing Manager', 'Usuário 2 — Caixa / Faturamento', 'Utilisateur 2 — Caissier / Facturation'],
    ['Usuario 3 — Mesero Salón Principal', 'User 3 — Main Dining Server', 'Usuário 3 — Garçom Salão Principal', 'Utilisateur 3 — Serveur Salle Principale'],
    ['Usuario 4 — Mesero Terraza / Barra', 'User 4 — Terrace / Bar Server', 'Usuário 4 — Garçom Terraço / Bar', 'Utilisateur 4 — Serveur Terrasse / Bar'],
    ['Usuario 5 — Cocina & Barra (Operador KDS)', 'User 5 — Kitchen & Bar (KDS Operator)', 'Usuário 5 — Cozinha e Bar (Operador KDS)', 'Utilisateur 5 — Cuisine & Bar (Opérateur KDS)'],
    ['Probar Vista Rol:', 'Preview Role View:', 'Testar Visão do Perfil:', 'Tester Vue du Rôle :'],
    ['Flujo KDS:', 'KDS Flow:', 'Fluxo KDS:', 'Flux KDS :'],
    ['Paso a Cocina al Confirmar Pedido por Mesero', 'Send to Kitchen on Waiter Order Confirmation', 'Enviar à Cozinha ao Confirmar Pedido pelo Garçom', 'Envoyer en Cuisine dès Confirmation Serveur'],
    ['Paso a Cocina al Facturar en Caja POS', 'Send to Kitchen on POS Invoice Checkout', 'Enviar à Cozinha ao Faturar no Caixa PDV', 'Envoyer en Cuisine dès Facturation PDV'],
    ['Moneda:', 'Currency:', 'Moeda:', 'Devise :'],
    ['Menú QR', 'QR Menu', 'Cardápio QR', 'Menu QR'],
    ['Manual PDF', 'PDF Manual', 'Manual PDF', 'Manuel PDF'],
    ['Mesas/Menú', 'Tables/Menu', 'Mesas/Cardápio', 'Tables/Menu'],
    ['Caja POS', 'POS Cashier', 'Caixa PDV', 'Caisse PDV'],
    ['Cocina KDS', 'Kitchen KDS', 'Cozinha KDS', 'Cuisine KDS'],
    ['Recetas/Stock', 'Recipes/Stock', 'Receitas/Estoque', 'Recettes/Stock'],
    ['Finanzas', 'Finance', 'Finanças', 'Finances'],
    ['Proveedores', 'Suppliers', 'Fornecedores', 'Fournisseurs'],
    ['5 Usuarios', '5 Users', '5 Usuários', '5 Utilisateurs'],
    ['Marca/Config', 'Brand/Config', 'Marca/Config', 'Marque/Config'],
    ['En Vivo', 'Live', 'Ao Vivo', 'En Direct'],
    ['Salón', 'Dining', 'Salão', 'Salle'],

    // === DASHBOARD GASTRO ERP ===
    ['CENTRO DE COMANDO GASTRONÓMICO EN VIVO • ERP + POS + KDS', 'LIVE GASTRONOMIC COMMAND CENTER • ERP + POS + KDS', 'CENTRO DE COMANDO GASTRONÔMICO AO VIVO • ERP + PDV + KDS', 'CENTRE DE COMMANDE GASTRONOMIQUE EN DIRECT • ERP + PDV + KDS'],
    ['Monitoreo sincronizado entre salón, terraza, barra de café, facturación térmica POS, escandallos de inventario y pantallas KDS de cocina.', 'Synchronized monitoring across dining room, terrace, coffee bar, thermal POS billing, recipe inventory costing, and kitchen KDS screens.', 'Monitoramento sincronizado entre salão, terraço, bar de café, faturamento PDV térmico, fichas técnicas de estoque e telas KDS da cozinha.', 'Suivi synchronisé entre salle, terrasse, bar à café, facturation thermique PDV, fiches recettes et écrans cuisine KDS.'],
    ['Ir a Caja POS →', 'Go to POS Cashier →', 'Ir ao Caixa PDV →', 'Aller à la Caisse PDV →'],
    ['Monitor KDS →', 'KDS Monitor →', 'Monitor KDS →', 'Moniteur KDS →'],
    ['Ir al Mapa de Mesas', 'Go to Table Map', 'Ir ao Mapa de Mesas', 'Aller au Plan de Tables'],
    ['Ventas Facturadas Hoy', 'Invoiced Sales Today', 'Vendas Faturadas Hoje', 'Ventes Facturées Aujourd’hui'],
    ['Ticket Promedio POS', 'Average POS Ticket', 'Ticket Médio PDV', 'Ticket Moyen PDV'],
    ['Mesas Activas en Salón', 'Active Dining Tables', 'Mesas Ativas no Salão', 'Tables Actives en Salle'],
    ['Cocina KDS vs. Despachadas', 'Kitchen KDS vs. Delivered', 'Cozinha KDS vs. Entregues', 'Cuisine KDS vs. Livrées'],
    ['Ranking de Platillos Más Vendidos', 'Top-Selling Dishes & Drinks Ranking', 'Ranking de Pratos Mais Vendidos', 'Classement des Plats les Plus Vendus'],
    ['Rotación real en mesas, barra y delivery', 'Real turnover across tables, bar & delivery', 'Giro real em mesas, balcão e delivery', 'Rotation réelle sur tables, bar et livraison'],
    ['Últimas Facturas Térmicas Emitidas', 'Latest Issued Thermal Receipts', 'Últimos Cupons Térmicos Emitidos', 'Derniers Tickets Thermiques Émis'],
    ['Reimpresión térmica 58mm/80mm, envío WhatsApp y anulación auditada', '58mm/80mm thermal reprint, WhatsApp delivery & audited void', 'Reimpressão térmica 58mm/80mm, envio WhatsApp e cancelamento auditado', 'Réimpression thermique 58mm/80mm, envoi WhatsApp et annulation auditée'],
    ['Ver Ticket', 'View Receipt', 'Ver Cupom', 'Voir Ticket'],
    ['Alertas de Stock Mínimo por Receta', 'Minimum Stock Alerts by Recipe', 'Alertas de Estoque Mínimo por Receita', 'Alertes de Stock Minimum par Recette'],
    ['Insumos que requieren reposición inmediata', 'Ingredients requiring immediate restocking', 'Insumos que exigem reposição imediata', 'Ingrédients nécessitant un réapprovisionnement immédiat'],
    ['✓ Todos los insumos están por encima del punto de reorden.', '✓ All ingredients are above the reorder point.', '✓ Todos os insumos estão acima do ponto de reposição.', '✓ Tous les ingrédients sont au-dessus du seuil de réapprovisionnement.'],
    ['Bitácora de Auditoría (Anti-Robo Hormiga)', 'Audit Log (Anti-Shrinkage Security)', 'Auditoria (Segurança Anti-Desperdício)', 'Journal d’Audit (Sécurité Anti-Vol)'],
    ['Registro Secreto Exclusivo para Super Admin', 'Secret Log Exclusive to Super Admin', 'Registro Secreto Exclusivo do Super Admin', 'Journal Secret Exclusif au Super Admin'],
    ['Ver Bitácora Completa →', 'View Full Audit Log →', 'Ver Auditoria Completa →', 'Voir le Journal Complet →'],

    // === MESAS, MENÚ QR & TOMA DE ÓRDENES ===
    ['Toca cualquier mesa para abrir su comanda o facturarla en POS', 'Tap any table to open its order or bill it in POS', 'Toque em qualquer mesa para abrir a comanda ou faturar no PDV', 'Touchez une table pour ouvrir sa commande ou l’encaisser'],
    ['Estado del Salón, Terraza & Barra en Tiempo Real', 'Dining Room, Terrace & Bar Live Status', 'Status do Salão, Terraço e Bar em Tempo Real', 'État de la Salle, Terrasse & Bar en Temps Réel'],
    ['Estados por color, notas de alergia, fusión de mesas y división Split Bill.', 'Color-coded statuses, allergy notes, table merging & Split Bill.', 'Status por cor, notas de alergia, junção de mesas e divisão Split Bill.', 'Statuts par couleur, notes d’allergie, fusion de tables & Split Bill.'],
    ['Libre (Verde)', 'Available (Green)', 'Livre (Verde)', 'Libre (Vert)'],
    ['Ocupada / Cuenta (Ámbar)', 'Occupied / Bill (Amber)', 'Ocupada / Conta (Âmbar)', 'Occupée / Addition (Ambre)'],
    ['En Preparación (Azul)', 'In Preparation (Blue)', 'Em Preparo (Azul)', 'En Préparation (Bleu)'],
    ['¡Lista para Servir!', 'Ready to Serve!', 'Pronta para Servir!', 'Prête à Servir !'],
    ['Todas las Zonas', 'All Zones', 'Todas as Áreas', 'Toutes les Zones'],
    ['Para Llevar (Takeout)', 'Takeout Order', 'Para Viagem (Takeout)', 'À Emporter (Takeout)'],
    ['Delivery (Domicilio)', 'Home Delivery', 'Delivery (Entrega)', 'Livraison à Domicile'],
    ['En Mesa (Salón / Terraza)', 'Dine-In (Table / Terrace)', 'Na Mesa (Salão / Terraço)', 'Sur Place (Salle / Terrasse)'],
    ['Catálogo del Menú Digital (Toma Rápida de Pedido)', 'Digital Menu Catalog (Fast Order Taking)', 'Cardápio Digital (Lançamento Rápido de Pedido)', 'Catalogue du Menu Numérique (Prise de Commande Rapide)'],
    ['Toca cualquier platillo o café del catálogo izquierdo para añadirlo con sus modificadores.', 'Tap any dish or coffee from the catalog to add it with modifiers.', 'Toque em qualquer prato ou bebida do catálogo para adicionar com opcionais.', 'Touchez un plat ou une boisson du catalogue pour l’ajouter avec ses options.'],
    ['Buscar platillo, café de especialidad, corte o postre...', 'Search dish, specialty coffee, steak, or dessert...', 'Buscar prato, café especial, corte ou sobremesa...', 'Rechercher plat, café, viande ou dessert...'],
    ['Buscar plato o código...', 'Search dish or SKU...', 'Buscar prato ou código...', 'Rechercher plat ou code...'],
    ['Buscar café, bebida, postre...', 'Search coffee, drink, dessert...', 'Buscar café, bebida, sobremesa...', 'Rechercher café, boisson, dessert...'],
    ['Buscar producto o SKU...', 'Search product or SKU...', 'Buscar produto ou SKU...', 'Rechercher produit ou SKU...'],
    ['Todas las Categorías', 'All Categories', 'Todas as Categorias', 'Toutes Catégories'],
    ['Agregar al Pedido de la Mesa', 'Add to Table Order', 'Adicionar ao Pedido da Mesa', 'Ajouter à la Commande'],
    ['Personalizar Platillo / Modificadores', 'Customize Dish / Modifiers', 'Personalizar Prato / Adicionais', 'Personnaliser Plat / Modificateurs'],
    ['Elige 1 opción', 'Choose 1 option', 'Escolha 1 opção', 'Choisissez 1 option'],
    ['Opción múltiple', 'Multiple choice', 'Múltipla escolha', 'Choix multiple'],
    ['Nota Especial / Alergias', 'Special Note / Allergies', 'Observação Especial / Alergias', 'Note Spéciale / Allergies'],
    ['Ej: Sin cebolla, salsa aparte...', 'Ex: No onions, sauce on side...', 'Ex: Sem cebola, molho à parte...', 'Ex : Sans oignons, sauce à part...'],
    ['Nota especial de cocina (ej: sin cebolla, término medio...)', 'Special kitchen note (ex: no onions, medium rare...)', 'Nota especial de cozinha (ex: sem cebola, ao ponto...)', 'Note spéciale cuisine (ex : sans oignons, à point...)'],
    ['Confirmar Pedido a Mesa & Cocina (KDS)', 'Confirm Order to Table & Kitchen (KDS)', 'Confirmar Pedido para Mesa e Cozinha (KDS)', 'Confirmer Commande Table & Cuisine (KDS)'],
    ['🔥 Confirmar y Enviar Comanda a Cocina / Barra (KDS)', '🔥 Confirm & Send Ticket to Kitchen / Bar (KDS)', '🔥 Confirmar e Enviar Comanda para Cozinha / Bar (KDS)', '🔥 Confirmer & Envoyer Commande en Cuisine / Bar (KDS)'],
    ['💳 Pasar a Caja POS (Facturar Mesa o Dividir Cuenta)', '💳 Send to POS Cashier (Bill Table or Split Bill)', '💳 Ir para Caixa PDV (Faturar Mesa ou Dividir Conta)', '💳 Passer en Caisse PDV (Encaisser ou Diviser)'],
    ['Unir Mesas', 'Merge Tables', 'Juntar Mesas', 'Fusionner Tables'],
    ['Fusionar Mesas', 'Merge Tables', 'Unir Mesas', 'Fusionner les Tables'],
    ['Selecciona mesa a anexar...', 'Select table to merge...', 'Selecione a mesa para juntar...', 'Sélectionner la table à joindre...'],
    ['Generar QR de Mesa / Vista Cliente', 'Generate Table QR / Guest View', 'Gerar QR da Mesa / Visão Cliente', 'Générer QR Table / Vue Client'],
    ['+ Toca para abrir mesa', '+ Tap to open table', '+ Toque para abrir mesa', '+ Touchez pour ouvrir'],
    ['MENÚ DIGITAL INTERACTIVO & AUTO-PEDIDO QR', 'INTERACTIVE DIGITAL MENU & QR SELF-ORDER', 'CARDÁPIO DIGITAL INTERATIVO E AUTOATENDIMENTO QR', 'MENU NUMÉRIQUE INTERACTIF & COMMANDE QR'],
    ['ESCANEÁ Y PEDÍ DESDE TU MESA', 'SCAN & ORDER FROM YOUR TABLE', 'ESCANEIE E PEÇA DA SUA MESA', 'SCANNEZ & COMMANDEZ DEPUIS VOTRE TABLE'],
    ['Selecciona platillos o bebidas del menú digital para ordenar a tu mesa.', 'Select dishes or drinks from the digital menu to order to your table.', 'Selecione pratos ou bebidas do cardápio digital para pedir na sua mesa.', 'Sélectionnez plats ou boissons du menu pour commander à votre table.'],
    ['Oculta automáticamente platillos sin stock de insumos en su receta', 'Automatically hides dishes lacking ingredient stock in their recipe', 'Oculta automaticamente pratos sem estoque de ingredientes na receita', 'Masque automatiquement les plats en rupture de stock'],
    ['Pedir por WhatsApp', 'Order via WhatsApp', 'Pedir pelo WhatsApp', 'Commander par WhatsApp'],
    ['Tu Pedido en Mesa (QR)', 'Your Table Order (QR)', 'Seu Pedido na Mesa (QR)', 'Votre Commande à Table (QR)'],
    ['Cerrar Menú QR', 'Close QR Menu', 'Fechar Cardápio QR', 'Fermer le Menu QR'],

    // === POS & FACTURACIÓN / CORTE DE CAJA ===
    ['Facturar Mesa / Split Bill', 'Bill Table / Split Bill', 'Faturar Mesa / Split Bill', 'Encaisser Table / Split Bill'],
    ['Venta Directa en Barra (Cafetería Express / Mostrador)', 'Direct Bar Sale (Express Cafe / Counter)', 'Venda Direta no Balcão (Cafeteria Express)', 'Vente Directe au Comptoir (Café Express)'],
    ['Venta Directa en Barra (Cafetería Express)', 'Direct Bar Sale (Express Cafe)', 'Venda Direta no Balcão (Cafeteria Express)', 'Vente Directe au Comptoir (Café Express)'],
    ['Arqueo Ciego, Corte Z & Historial', 'Blind Cash Count, Z-Close & History', 'Conferência Cega, Fechamento Z e Histórico', 'Comptage Caisse, Clôture Z & Historique'],
    ['🔓 Abrir Gaveta (Auditado)', '🔓 Open Cash Drawer (Audited)', '🔓 Abrir Gaveta (Auditado)', '🔓 Ouvrir Tiroir-Caisse (Audité)'],
    ['Abrir Gaveta (Auditado)', 'Open Cash Drawer (Audited)', 'Abrir Gaveta (Auditado)', 'Ouvrir Tiroir-Caisse (Audité)'],
    ['1. Selecciona la Mesa u Orden Activa a Cobrar', '1. Select Active Table or Order to Bill', '1. Selecione a Mesa ou Pedido Ativo para Cobrar', '1. Sélectionnez la Table ou Commande Active'],
    ['Permite facturar la mesa completa o cobrar ítems individuales por comensal', 'Allows billing the entire table or charging individual items per guest', 'Permite faturar a mesa completa ou cobrar itens individuais por pessoa', 'Permet de facturer toute la table ou par articles (Split Bill)'],
    ['Activar Cobro por Ítems (Split Bill)', 'Enable Pay-by-Item Mode (Split Bill)', 'Ativar Cobrança por Itens (Split Bill)', 'Activer Paiement par Article (Split Bill)'],
    ['Modo Split Bill Activo (Por Ítems)', 'Split Bill Mode Active (By Items)', 'Modo Split Bill Ativo (Por Itens)', 'Mode Split Bill Actif (Par Articles)'],
    ['2. Liquidación, Impuestos, Propina & Pago', '2. Checkout, Taxes, Tip & Payment', '2. Liquidação, Impostos, Gorjeta e Pagamento', '2. Règlement, Taxes, Pourboire & Paiement'],
    ['Descuenta automáticamente los insumos de la receta al facturar', 'Automatically deducts recipe ingredients from stock upon billing', 'Baixa automaticamente os insumos da ficha técnica ao faturar', 'Déduit automatiquement les ingrédients du stock à la facturation'],
    ['Nombre Cliente / Razón Social', 'Customer Name / Business Name', 'Nome do Cliente / Razão Social', 'Nom du Client / Raison Sociale'],
    ['RUC / NIT / Cédula', 'Tax ID / EIN / National ID', 'CPF / CNPJ / Documento', 'SIRET / TVA / Identité'],
    ['Consumidor Final', 'Walk-in Customer', 'Consumidor Final', 'Client de Passage'],
    ['WhatsApp del Cliente (Para envío de ticket en 1 clic)', 'Customer WhatsApp (For 1-click receipt delivery)', 'WhatsApp do Cliente (Envio de cupom em 1 clique)', 'WhatsApp du Client (Envoi ticket en 1 clic)'],
    ['Ej: +50588889999', 'Ex: +1 555-234-5678', 'Ex: +55 11 99999-9999', 'Ex : +33 6 12 34 56 78'],
    ['Propina Sugerida (%)', 'Suggested Tip (%)', 'Gorjeta Sugerida (%)', 'Pourboire Suggéré (%)'],
    ['Descuento Autorizado (%)', 'Authorized Discount (%)', 'Desconto Autorizado (%)', 'Remise Autorisée (%)'],
    ['Método de Pago (Soporta Pagos Mixtos & CxC):', 'Payment Method (Supports Split Payment & Credit AR):', 'Forma de Pagamento (Suporta Misto e Fiado/AR):', 'Mode de Paiement (Mixte & Crédit Client) :'],
    ['Efectivo', 'Cash', 'Dinheiro', 'Espèces'],
    ['Tarjeta', 'Card', 'Cartão', 'Carte'],
    ['Transferencia', 'Transfer', 'Transferência', 'Virement'],
    ['Mixto', 'Split', 'Misto', 'Mixte'],
    ['Cargar a CxC', 'Charge to AR', 'Lançar em Conta', 'À Crédit'],
    ['Efectivo Recibido:', 'Cash Received:', 'Valor Recebido:', 'Espèces Reçues :'],
    ['VUELTO / CAMBIO A ENTREGAR:', 'CHANGE TO RETURN:', 'TROCO A DEVOLVER:', 'MONNAIE À RENDRE :'],
    ['VUELTO / CAMBIO:', 'CHANGE:', 'TROCO:', 'MONNAIE :'],
    ['Subtotal Mesa / Orden:', 'Table / Order Subtotal:', 'Subtotal Mesa / Pedido:', 'Sous-total Table / Commande :'],
    ['TOTAL A COBRAR:', 'TOTAL DUE:', 'TOTAL A COBRAR:', 'TOTAL À ENCAISSER :'],
    ['TOTAL A PAGAR:', 'TOTAL TO PAY:', 'TOTAL A PAGAR:', 'TOTAL À PAYER :'],
    ['Emitir Factura Térmica (58mm/80mm) & Descontar Receta', 'Issue Thermal Receipt (58mm/80mm) & Deduct Recipe Stock', 'Emitir Cupom Térmico (58mm/80mm) e Baixar Estoque', 'Émettre Ticket Thermique (58mm/80mm) & Déduire Stock'],
    ['Dividir Cuenta (Split Bill)', 'Split Bill', 'Dividir Conta (Split Bill)', 'Diviser l’Addition (Split Bill)'],
    ['División Rápida de Cuenta (Split Bill)', 'Quick Bill Splitting (Split Bill)', 'Divisão Rápida de Conta (Split Bill)', 'Division Rapide d’Addition (Split Bill)'],
    ['No hay mesas pendientes de cobro en este momento.', 'There are no tables pending checkout right now.', 'Não há mesas pendentes de pagamento no momento.', 'Aucune table en attente d’encaissement pour le moment.'],
    ['Toca los productos para facturar al instante y enviar a barra/cocina', 'Tap items to bill instantly and route to kitchen/bar KDS', 'Toque nos produtos para faturar na hora e enviar à cozinha/bar', 'Touchez les produits pour encaisser et envoyer en cuisine/bar'],
    ['CONTROL DE TURNO & CIERRE Z DEL DÍA', 'SHIFT CONTROL & DAILY Z-CLOSE', 'CONTROLE DE TURNO E FECHAMENTO Z DO DIA', 'CONTRÔLE DE ÉQUIPE & CLÔTURE Z'],
    ['Arqueo de Caja Ciego (Anti-Faltantes)', 'Blind Cash Count (Anti-Shortage)', 'Conferência Cega de Caixa', 'Comptage de Caisse Aveugle'],
    ['El cajero cuenta e ingresa el efectivo físico total en gaveta. El sistema calcula automáticamente la diferencia frente al saldo esperado (Fondo Inicial + Ventas Efectivo - Retiros).', 'Cashier counts and enters total physical cash in drawer. System calculates variance vs. expected balance (Opening Float + Cash Sales - Payouts).', 'O operador conta e digita o valor físico total na gaveta. O sistema calcula a diferença frente ao saldo esperado.', 'Le caissier compte et saisit les espèces réelles en caisse. Le système calcule l’écart par rapport au solde attendu.'],
    ['Ejecutar Arqueo Ciego & Emitir Cierre Z', 'Run Blind Cash Count & Issue Z-Close', 'Executar Conferência Cega e Emitir Fechamento Z', 'Exécuter Comptage & Émettre Clôture Z'],
    ['Fondo Inicial:', 'Opening Float:', 'Fundo Inicial:', 'Fond de Caisse :'],
    ['Ventas Efectivo:', 'Cash Sales:', 'Vendas em Dinheiro:', 'Ventes Espèces :'],
    ['Ventas Tarjeta POS:', 'POS Card Sales:', 'Vendas Cartão PDV:', 'Ventes Carte PDV :'],
    ['Transferencias:', 'Bank Transfers:', 'Transferências:', 'Virements :'],
    ['Retiros / Egresos:', 'Payouts / Withdrawals:', 'Sangrias / Retiradas:', 'Retraits / Dépenses :'],
    ['Efectivo Esperado:', 'Expected Cash:', 'Dinheiro Esperado:', 'Espèces Attendues :'],
    ['Cortes Z Emitidos en la Sesión:', 'Z-Reports Issued in Session:', 'Fechamentos Z Emitidos na Sessão:', 'Clôtures Z Émises dans la Session :'],

    // === KDS COCINA ===
    ['KDS • KITCHEN DISPLAY SYSTEM EN TIEMPO REAL', 'KDS • REAL-TIME KITCHEN DISPLAY SYSTEM', 'KDS • MONITOR DE COZINHA EM TEMPO REAL', 'KDS • MONITEUR CUISINE EN TEMPS RÉEL'],
    ['Monitor Táctil de Recepción y Preparación de Comandas', 'Touch Monitor for Order Reception & Preparation', 'Monitor Tátil de Recepção e Preparo de Comandas', 'Écran Tactile de Réception et Préparation des Commandes'],
    ['Alerta sonora, filtro Cocina vs. Barra, semáforo 10m/20m y aviso al mesero.', 'Sound chime, Kitchen vs. Bar filter, 10m/20m timer & waiter notification.', 'Alerta sonoro, filtro Cozinha vs. Bar, semáforo 10m/20m e aviso ao garçom.', 'Signal sonore, filtre Cuisine/Bar, minuteur 10m/20m et alerte serveur.'],
    ['Probar timbre sonoro de nueva comanda en cocina', 'Test new kitchen ticket chime', 'Testar campainha sonora da cozinha', 'Tester la sonnerie de nouvelle commande'],
    ['Cocina Caliente', 'Hot Kitchen', 'Cozinha Quente', 'Cuisine Chaude'],
    ['Barra Café & Bebidas', 'Coffee Bar & Drinks', 'Bar de Café e Bebidas', 'Bar Café & Boissons'],
    ['Barra Café / Bebidas', 'Coffee Bar / Drinks', 'Bar Café / Bebidas', 'Bar Café / Boissons'],
    ['Historial de Comandas Despachadas por Cocina & Barra', 'Completed Kitchen & Bar Orders History', 'Histórico de Comandas Despachadas pela Cozinha/Bar', 'Historique des Commandes Expédiées'],
    ['EDICIÓN PREVIA AL INICIO DE PREPARACIÓN', 'PRE-PREPARATION ORDER EDITING', 'EDIÇÃO ANTES DO INÍCIO DO PREPARO', 'ÉDITION AVANT PRÉPARATION'],
    ['Ajusta cantidades, agrega o edita notas de cocina, quita ítems en cola o añade un platillo adicional.', 'Adjust quantities, add or edit kitchen notes, remove queued items, or add another dish.', 'Ajuste quantidades, adicione ou edite notas da cozinha, remova itens na fila ou inclua novo prato.', 'Ajustez les quantités, modifiez les notes cuisine, retirez ou ajoutez un plat.'],
    ['+ Agregar Platillo Adicional a esta Comanda:', '+ Add Extra Dish to This Ticket:', '+ Adicionar Prato Extra a Esta Comanda:', '+ Ajouter un Plat Supplémentaire :'],
    ['Guardar Cambios en Comanda', 'Save Ticket Changes', 'Salvar Alterações na Comanda', 'Enregistrer les Modifications'],
    ['👨‍🍳 Iniciar Preparación', '👨‍🍳 Start Preparation', '👨‍🍳 Iniciar Preparo', '👨‍🍳 Démarrer Préparation'],
    ['Iniciar Preparación', 'Start Preparation', 'Iniciar Preparo', 'Démarrer Préparation'],
    ['✏️ Editar Orden (En Cola)', '✏️ Edit Order (Queued)', '✏️ Editar Pedido (Na Fila)', '✏️ Modifier (En Attente)'],
    ['Editar Orden', 'Edit Order', 'Editar Pedido', 'Modifier Commande'],
    ['✅ Marcar Orden Lista / Entregada', '✅ Mark Order Ready / Delivered', '✅ Marcar Pedido Pronto / Entregue', '✅ Marquer Commande Prête / Livrée'],
    ['Confirmar Retiro por Mesero / Despachada', 'Confirm Server Pickup / Delivered', 'Confirmar Retirada pelo Garçom / Entregue', 'Confirmer Retrait Serveur / Livrée'],
    ['En Cola (Editable)', 'Queued (Editable)', 'Na Fila (Editável)', 'En Attente (Modifiable)'],
    ['Ya en preparación/listo (Bloqueado)', 'Already preparing/ready (Locked)', 'Em preparo/pronto (Bloqueado)', 'En préparation/prêt (Verrouillé)'],
    ['¡Cocina y Barra al Día! Cero Comandas Pendientes', 'Kitchen & Bar Caught Up! Zero Pending Orders', 'Cozinha e Bar em Dia! Zero Comandas Pendentes', 'Cuisine & Bar à Jour ! Zéro Commande en Attente'],
    ['Tan pronto un mesero confirme una orden en mesa o un cliente ordene desde el Menú Digital QR, la comanda aparecerá aquí con alerta sonora instantánea.', 'As soon as a server confirms a table order or a guest orders from the QR Menu, the ticket will appear here with an instant chime.', 'Assim que um garçom confirmar um pedido ou um cliente pedir no Cardápio QR, a comanda aparecerá aqui.', 'Dès qu’un serveur confirme une commande ou qu’un client commande par QR, le bon apparaît ici.'],

    // === INVENTARIO, RECETAS & PROVEEDORES ===
    ['ESCANDALLO DE RECETA & DESCUENTO AUTOMÁTICO', 'RECIPE COSTING & AUTOMATIC STOCK DEDUCTION', 'FICHA TÉCNICA E BAIXA AUTOMÁTICA DE ESTOQUE', 'FICHES RECETTES & DÉDUCTION AUTOMATIQUE'],
    ['Controla insumos de cocina/café (g, ml) y bebidas embotelladas o productos listos para venta directa (und) con mínimos, máximos y datos del proveedor.', 'Manage kitchen/coffee ingredients (g, ml) and bottled drinks or retail goods (units) with min/max thresholds and supplier info.', 'Controle insumos de cozinha/café (g, ml) e bebidas engarrafadas ou venda direta (un) com mínimo, máximo e fornecedor.', 'Gérez ingrédients (g, ml) et boissons/produits finis (unités) avec seuils min/max et infos fournisseurs.'],
    ['Kardex Integral de Insumos & Productos de Venta al Público', 'Full Ingredients & Retail Goods Stock Kardex', 'Kardex Integral de Insumos e Produtos de Venda Direta', 'Kardex Complet Ingrédients & Vente Directe'],
    ['Nuevo Producto / Insumo', 'New Product / Ingredient', 'Novo Produto / Insumo', 'Nouveau Produit / Ingrédient'],
    ['Nuevo Plato', 'New Dish', 'Novo Prato', 'Nouveau Plat'],
    ['+ Editar categorías', '+ Edit Categories', '+ Editar Categorias', '+ Modifier Catégories'],
    ['Exportar Excel', 'Export Excel', 'Exportar Excel', 'Exporter Excel'],
    ['🥕 Insumo de Cocina / Receta', '🥕 Kitchen / Recipe Ingredient', '🥕 Insumo de Cozinha / Receita', '🥕 Ingrédient Cuisine / Recette'],
    ['🍾 Venta Directa al Público (Embotellado/Retail)', '🍾 Direct Retail Sale (Bottled/Packaged)', '🍾 Venda Direta ao Público (Bebida/Varejo)', '🍾 Vente Directe au Public (Bouteille/Détail)'],
    ['🔄 Mixto (Insumo y Venta)', '🔄 Hybrid (Ingredient & Retail)', '🔄 Misto (Insumo e Venda)', '🔄 Mixte (Ingrédient & Vente)'],
    ['Configuración de Escandallos (Recetas) y Rentabilidad en Vivo', 'Recipe Costing (BOM) & Live Margin Configuration', 'Configuração de Fichas Técnicas e Rentabilidade ao Vivo', 'Configuration des Recettes & Rentabilité en Direct'],
    ['Al facturar 1 unidad, el sistema descuenta automáticamente estos insumos o productos de bodega:', 'When billing 1 unit, the system automatically deducts these ingredients or items from stock:', 'Ao faturar 1 unidade, o sistema baixa automaticamente estes insumos ou produtos do estoque:', 'Lors de la facturation d’1 unité, le système déduit automatiquement ces articles du stock :'],
    ['Publicar automáticamente en Menú Digital QR & Caja POS para vender al público', 'Auto-publish on Digital QR Menu & POS Cashier for public sale', 'Publicar automaticamente no Cardápio Digital QR e Caixa PDV', 'Publier automatiquement sur le Menu QR & Caisse PDV'],
    ['Stock Actual', 'Current Stock', 'Estoque Atual', 'Stock Actuel'],
    ['Stock Mínimo', 'Minimum Stock', 'Estoque Mínimo', 'Stock Minimum'],
    ['Stock Máximo', 'Maximum Stock', 'Estoque Máximo', 'Stock Maximum'],
    ['Porciones Posibles:', 'Possible Servings:', 'Porções Possíveis:', 'Portions Possibles :'],
    ['Margen Rentabilidad:', 'Profit Margin:', 'Margem de Lucro:', 'Marge Bénéficiaire :'],
    ['Costo de Receta:', 'Recipe Cost:', 'Custo da Receita:', 'Coût Recette :'],
    ['Directorio de Proveedores, Historial de Compras & Comparativa de Costos', 'Suppliers Directory, Purchase History & Cost Comparison', 'Diretório de Fornecedores, Histórico de Compras e Custos', 'Annuaire Fournisseurs, Historique d’Achats & Coûts'],
    ['Registrar Nuevo Proveedor', 'Register New Supplier', 'Cadastrar Novo Fornecedor', 'Enregistrer Nouveau Fournisseur'],

    // === FINANZAS, USUARIOS Y BRANDING (GASTRO) ===
    ['Diario Digital del Día', 'Daily Digital Cash Ledger', 'Diário Digital do Dia', 'Journal de Caisse du Jour'],
    ['Cuentas por Cobrar (CxC)', 'Accounts Receivable (AR)', 'Contas a Receber (AR)', 'Créances Clients'],
    ['Cuentas por Pagar (CxP)', 'Accounts Payable (AP)', 'Contas a Pagar (AP)', 'Dettes Fournisseurs'],
    ['Exportar Libro Diario Excel', 'Export Cash Ledger to Excel', 'Exportar Livro Diário Excel', 'Exporter le Journal Excel'],
    ['Registrar Movimiento en Caja', 'Record Cash Movement', 'Registrar Movimento no Caixa', 'Enregistrer Mouvement Caisse'],
    ['Proveedor Asociado al Movimiento (Opcional)', 'Linked Supplier (Optional)', 'Fornecedor Associado (Opcional)', 'Fournisseur Associé (Optionnel)'],
    ['-- Movimiento Interno / Sin Proveedor --', '-- Internal Movement / No Supplier --', '-- Movimento Interno / Sem Fornecedor --', '-- Mouvement Interne / Sans Fournisseur --'],
    ['Administrar Categorías Contables de Finanzas', 'Manage Finance Accounting Categories', 'Gerenciar Categorias Contábeis', 'Gérer les Catégories Comptables'],
    ['Control Estricto de 5 Usuarios & Aislamiento de Vistas por Rol (RBAC)', 'Strict 5-User Control & Role-Based View Isolation (RBAC)', 'Controle Estrito de 5 Usuários e Isolamento por Perfil (RBAC)', 'Contrôle Strict de 5 Utilisateurs & Isolation par Rôle (RBAC)'],
    ['Cada usuario opera bajo aislamiento estricto de interfaz: los meseros solo visualizan el Portal del Menú y Mapa de Mesas; Cocina/Barra solo opera la pantalla táctil KDS; y Caja solo opera facturación, corte y CxC.', 'Each user operates under strict interface isolation: waiters only see Table Map & Menu; Kitchen/Bar only operates KDS; and Cashier only handles billing, Z-close, and AR.', 'Cada usuário opera sob isolamento rigoroso de interface: garçons veem Mesas e Cardápio; Cozinha/Bar opera o KDS; Caixa opera faturamento e fechamento.', 'Chaque utilisateur dispose d’une interface isolée selon son rôle : serveurs (Tables/Menu), cuisine (KDS), caisse (PDV/Clôture).'],
    ['PANEL WHITE-LABEL KINETIX.OPS • IDENTIDAD COMERCIAL', 'KINETIX.OPS WHITE-LABEL PANEL • BRAND IDENTITY', 'PAINEL WHITE-LABEL KINETIX.OPS • IDENTIDADE COMERCIAL', 'PANNEAU MARQUE BLANCHE KINETIX.OPS • IDENTITÉ'],
    ['Personalización del Sistema y Datos del Restaurante / Cafetería', 'System Customization & Restaurant / Cafe Profile', 'Personalização do Sistema e Dados do Restaurante / Cafeteria', 'Personnalisation du Système & Profil Restaurant / Café'],
    ['Actualiza instantáneamente encabezados, menú digital QR y tickets térmicos 58mm / 80mm.', 'Instantly updates headers, digital QR menu, and 58mm / 80mm thermal receipts.', 'Atualiza instantaneamente cabeçalhos, cardápio digital QR e cupons térmicos 58mm / 80mm.', 'Met à jour instantanément les en-têtes, le menu QR et les tickets 58mm / 80mm.'],
    ['Cargar Logo desde PC', 'Upload Logo from PC', 'Carregar Logo do PC', 'Importer Logo depuis PC'],
    ['Quitar Logo', 'Remove Logo', 'Remover Logo', 'Supprimer Logo'],
    ['Guardar Configuración', 'Save Configuration', 'Salvar Configuração', 'Enregistrer Configuration'],
    ['Columna Izquierda — Identidad Comercial y Facturación', 'Left Column — Brand Identity & Billing', 'Coluna Esquerda — Identidade Comercial e Faturamento', 'Colonne Gauche — Identité & Facturation'],
    ['Columna Derecha — Ubicación, Zona Horaria y Flujo de Cocina', 'Right Column — Location, Timezone & Kitchen Flow', 'Coluna Direita — Localização, Fuso Horário e Fluxo de Cozinha', 'Colonne Droite — Emplacement, Fuseau Horaire & Flux Cuisine'],
    ['Nombre Comercial del Restaurante / Cafetería *', 'Restaurant / Cafe Commercial Name *', 'Nome Comercial do Restaurante / Cafeteria *', 'Nom Commercial du Restaurant / Café *'],
    ['Eslogan / Lema de la Marca', 'Brand Slogan / Tagline', 'Slogan / Lema da Marca', 'Slogan de la Marque'],
    ['RUC / Identificación Fiscal', 'Tax ID / EIN / VAT', 'CNPJ / NIF / Documento Fiscal', 'SIRET / N° TVA / Fiscal'],
    ['Moneda del Sistema (Multi-Moneda)', 'System Currency (Multi-Currency)', 'Moeda do Sistema (Multi-Moeda)', 'Devise du Système (Multi-Devises)'],
    ['Símbolo Moneda', 'Currency Symbol', 'Símbolo da Moeda', 'Symbole Devise'],
    ['Porcentaje de Impuesto (IVA / ISC %)', 'Tax Percentage (VAT / Sales Tax %)', 'Porcentagem de Imposto (%)', 'Taux de Taxe / TVA (%)'],
    ['Propina Legal Sugerida (%)', 'Suggested Tip (%)', 'Gorjeta Sugerida (%)', 'Pourboire Suggéré (%)'],
    ['Mensaje al Pie del Ticket Térmico 58mm / 80mm (Clave Wi-Fi & Agradecimiento)', '58mm / 80mm Thermal Receipt Footer Message (Wi-Fi Password & Thank You)', 'Mensagem de Rodapé do Cupom Térmico (Senha Wi-Fi e Agradecimento)', 'Message Pied de Ticket Thermique (Code Wi-Fi & Remerciement)'],
    ['Dirección Física del Local', 'Business Street Address', 'Endereço Físico do Local', 'Adresse Physique de l’Établissement'],
    ['Ciudad / Departamento', 'City / State', 'Cidade / Estado', 'Ville / Département'],
    ['País', 'Country', 'País', 'Pays'],
    ['Zona Horaria del Sistema', 'System Timezone', 'Fuso Horário do Sistema', 'Fuseau Horaire du Système'],
    ['Correo Electrónico Oficial', 'Official Email', 'E-mail Oficial', 'E-mail Officiel'],
    ['WhatsApp Oficial (Pedidos & Tickets)', 'Official WhatsApp (Orders & Receipts)', 'WhatsApp Oficial (Pedidos e Cupons)', 'WhatsApp Officiel (Commandes & Tickets)'],
    ['Configuración de Flujo de Cocina (Paso Automático a Pantalla KDS):', 'Kitchen Workflow Rule (Automatic Routing to KDS Screen):', 'Regra de Fluxo da Cozinha (Envio Automático para Tela KDS):', 'Règle de Flux Cuisine (Envoi Auto vers KDS) :'],
    ['🔥 Al confirmar pedido por mesero (Restaurante con servicio en mesa)', '🔥 When server confirms order (Table-service restaurant)', '🔥 Ao confirmar pedido pelo garçom (Restaurante com mesas)', '🔥 Dès confirmation serveur (Restaurant avec service à table)'],
    ['💳 Al facturar en caja POS (Cafetería Express / Fast Casual / Food Truck)', '💳 When billed at POS cashier (Express Cafe / Fast Casual / Food Truck)', '💳 Ao faturar no caixa PDV (Cafeteria Express / Food Truck)', '💳 Dès encaissement PDV (Café Express / Food Truck)'],

    // === POS & INVENTARIOS (HTML) ===
    ['Diario & Balance del Día', 'Daily Ledger & Balance', 'Diário e Balanço do Dia', 'Journal & Bilan du Jour'],
    ['Punto de Venta (POS)', 'Point of Sale (POS)', 'Ponto de Venda (PDV)', 'Point de Vente (PDV)'],
    ['Inventario & Stock', 'Inventory & Stock', 'Estoque e Produtos', 'Inventaire & Stock'],
    ['Facturas & Corte Caja', 'Invoices & Cash Close', 'Faturas e Fechamento de Caixa', 'Factures & Clôture Caisse'],
    ['Gastos, Compras, CxC & CxP', 'Expenses, Purchases, AR & AP', 'Despesas, Compras, Contas a Receber e Pagar', 'Dépenses, Achats, Créances & Dettes'],
    ['4 Usuarios & Roles', '4 Users & Roles', '4 Usuários e Perfis', '4 Utilisateurs & Rôles'],
    ['Personalizar Marca', 'Customize Brand', 'Personalizar Marca', 'Personnaliser Marque'],
    ['4/4 Usuarios', '4/4 Users', '4/4 Usuários', '4/4 Utilisateurs'],
    ['OPERADOR ACTIVO:', 'ACTIVE OPERATOR:', 'OPERADOR ATIVO:', 'OPÉRATEUR ACTIF :'],
    ['LIBRO DIARIO DIGITAL · ARQUEO & BALANCE EN TIEMPO REAL', 'DIGITAL DAILY LEDGER · LIVE CASH BALANCE', 'LIVRO DIÁRIO DIGITAL · BALANÇO EM TEMPO REAL', 'JOURNAL QUOTIDIEN · BILAN EN TEMPS RÉEL'],
    ['Balance de Caja Diario', 'Daily Cash Register Balance', 'Balanço Diário de Caixa', 'Bilan de Caisse Quotidien'],
    ['Control de inicio de caja, ventas (efectivo y tarjeta), compras, egresos del día y utilidad neta histórica.', 'Track opening cash float, cash/card sales, purchases, daily expenses, and net historical profit.', 'Controle de abertura de caixa, vendas em dinheiro/cartão, compras, despesas e lucro líquido.', 'Suivi du fond de caisse, ventes espèces/carte, achats, dépenses du jour et bénéfice net.'],
    ['Inicio de Caja / Fondo de Apertura del Día', 'Opening Cash Float / Start-of-Day Drawer', 'Abertura de Caixa / Fundo Inicial do Dia', 'Ouverture de Caisse / Fond de Caisse'],
    ['Digita el monto en efectivo con el que abre la caja. Se guarda automáticamente en el historial de esta fecha.', 'Enter the opening cash amount in drawer. Saved automatically to today’s ledger history.', 'Digite o valor em dinheiro da abertura do caixa. Salvo automaticamente no histórico do dia.', 'Saisissez le montant initial en caisse. Enregistré automatiquement pour cette date.'],
    ['1. Fondo Inicio de Caja', '1. Opening Cash Float', '1. Fundo Inicial de Caixa', '1. Fond Initial Caisse'],
    ['2. Total Vendido del Día (+)', '2. Total Daily Sales (+)', '2. Total Vendido no Dia (+)', '2. Total Ventes du Jour (+)'],
    ['3. Compras & Egresos (-)', '3. Purchases & Expenses (-)', '3. Compras e Despesas (-)', '3. Achats & Dépenses (-)'],
    ['4. Total Caja del Día (=)', '4. Net Cash in Drawer (=)', '4. Saldo Total em Caixa (=)', '4. Total En Caisse (=)'],
    ['5. Utilidad Diaria Neta', '5. Daily Net Profit', '5. Lucro Líquido Diário', '5. Bénéfice Net Quotidien'],
    ['Histórico de Movimientos de la Fecha', 'Transactions History for Selected Date', 'Histórico de Movimentos da Data', 'Historique des Mouvements du Jour'],
    ['Historial de Movimientos de la Fecha', 'Transactions History for Selected Date', 'Histórico de Movimentos da Data', 'Historique des Mouvements du Jour'],
    ['TERMINAL DE FACTURACIÓN', 'BILLING TERMINAL (POS)', 'TERMINAL DE FATURAMENTO (PDV)', 'TERMINAL DE FACTURATION (PDV)'],
    ['Buscar por nombre, código o escanear código de barras...', 'Search by name, SKU, or scan barcode...', 'Buscar por nome, código ou código de barras...', 'Rechercher par nom, code ou code-barres...'],
    ['Comprobante / Orden Actual', 'Current Receipt / Cart', 'Cupom / Pedido Atual', 'Ticket / Commande Actuelle'],
    ['Vaciar Carrito', 'Empty Cart', 'Esvaziar Carrinho', 'Vider le Panier'],
    ['KARDEX & ALMACÉN EN TIEMPO REAL', 'LIVE KARDEX & WAREHOUSE STOCK', 'KARDEX E ESTOQUE EM TEMPO REAL', 'KARDEX & ENTREPÔT EN TEMPS RÉEL'],
    ['Control de Inventarios y Productos', 'Inventory & Products Control', 'Controle de Estoque e Produtos', 'Contrôle des Stocks et Produits'],
    ['Abastecimiento de mercancía, insumos y control de stock', 'Merchandise replenishment, supplies, and live stock tracking', 'Abastecimento de mercadorias, insumos e controle de estoque', 'Approvisionnement, fournitures et gestion des stocks'],
    ['Nuevo Producto / Servicio', 'New Product / Service', 'Novo Produto / Serviço', 'Nouveau Produit / Service'],
    ['DASHBOARD EJECUTIVO · ARQUEO, INVENTARIO & FINANZAS', 'EXECUTIVE DASHBOARD · CASH CLOSE, INVENTORY & FINANCE', 'DASHBOARD EXECUTIVO · CAIXA, ESTOQUE E FINANÇAS', 'TABLEAU DE BORD · CLÔTURE, STOCK & FINANCES'],
    ['Facturas, Corte de Caja y Reportes por Fechas', 'Invoices, Cash Close & Date Range Reports', 'Faturas, Fechamento de Caixa e Relatórios', 'Factures, Clôture de Caisse & Rapports'],
    ['MÓDULO FINANCIERO & CONTROL ADMINISTRATIVO', 'FINANCIAL MODULE & ADMINISTRATIVE CONTROL', 'MÓDULO FINANCEIRO E CONTROLE ADMINISTRATIVO', 'MODULE FINANCIER & CONTRÔLE ADMINISTRATIF'],
    ['Gastos, Compras, CxC y CxP', 'Expenses, Purchases, AR & AP', 'Despesas, Compras, Contas a Receber e Pagar', 'Dépenses, Achats, Créances & Dettes'],
    ['Deducción de caja operativa con proveedor vinculado por categoría', 'Operating cash deduction linked with category suppliers', 'Dedução de caixa operacional com fornecedor vinculado', 'Déduction de caisse liée au fournisseur par catégorie'],
    ['ABASTECIMIENTO & SOCIOS COMERCIALES', 'SUPPLY CHAIN & COMMERCIAL PARTNERS', 'ABASTECIMENTO E PARCEIROS COMERCIAIS', 'APPROVISIONNEMENT & FOURNISSEURS'],
    ['Directorio de Proveedores Comerciales', 'Commercial Suppliers Directory', 'Diretório de Fornecedores Comerciais', 'Annuaire des Fournisseurs Commerciaux'],
    ['Control centralizado de empresas proveedoras, datos de contacto WhatsApp, RUC fiscal y vinculación por categorías de productos y compras.', 'Centralized management of supplier companies, WhatsApp contacts, Tax IDs, and product/purchase categories.', 'Controle centralizado de fornecedores, WhatsApp, CNPJ e categorias de produtos.', 'Gestion centralisée des fournisseurs, contacts WhatsApp, SIRET et catégories.'],
    ['Administración de Usuarios de Licencia (Máx. 4)', 'License Users Management (Max 4)', 'Administração de Usuários da Licença (Máx. 4)', 'Gestion des Utilisateurs de Licence (Max 4)'],
    ['PERSONALIZACIÓN INTERNA WHITE-LABEL', 'INTERNAL WHITE-LABEL CUSTOMIZATION', 'PERSONALIZAÇÃO INTERNA WHITE-LABEL', 'PERSONNALISATION MARQUE BLANCHE'],
    ['Identidad de Marca, Logo y Parámetros del Negocio', 'Brand Identity, Logo & Business Settings', 'Identidade da Marca, Logo e Parâmetros do Negócio', 'Identité de Marque, Logo & Paramètres'],
    ['Personaliza el sistema con tu propio logo, nombre comercial y giro de negocio.', 'Customize the system with your own logo, business name, and store type.', 'Personalize o sistema com seu próprio logo, nome comercial e ramo de negócio.', 'Personnalisez le système avec votre logo, nom commercial et secteur.'],
    ['💾 Guardar Cambios Ahora', '💾 Save Changes Now', '💾 Salvar Alterações Agora', '💾 Enregistrer les Modifications'],

    // === CLÍNICAS & CITAS (HTML) ===
    ['Dashboard Clínico', 'Clinical Dashboard', 'Dashboard Clínico', 'Tableau de Bord Clinique'],
    ['Agenda de Citas & WhatsApp', 'Appointments & WhatsApp Reminders', 'Agenda de Consultas e WhatsApp', 'Agenda Rendez-vous & WhatsApp'],
    ['Pacientes & Expedientes', 'Patients & Medical Records', 'Pacientes e Prontuários', 'Patients & Dossiers Médicaux'],
    ['Consultas & Recetario PDF', 'Consultations & PDF Prescriptions', 'Consultas e Receituário PDF', 'Consultations & Ordonnances PDF'],
    ['Finanzas, Ingresos & Gastos', 'Finance, Income & Expenses', 'Finanças, Receitas e Despesas', 'Finances, Revenus & Dépenses'],
    ['PROFESIONAL ACTIVO:', 'ACTIVE PRACTITIONER:', 'PROFISSIONAL ATIVO:', 'PRATICIEN ACTIF :'],
    ['SISTEMA ANTI-AUSENTISMO, AGENDAMIENTO & REPORTES', 'ANTI-NO-SHOW BOOKING, REMINDERS & REPORTS', 'SISTEMA ANTI-FALTAS, AGENDAMENTO E RELATÓRIOS', 'SYSTÈME ANTI-ABSENCES, RENDEZ-VOUS & RAPPORTS'],
    ['Dashboard de Agenda, Consultas y Finanzas Clínicas', 'Appointments, Consultations & Clinic Finance Dashboard', 'Dashboard de Agenda, Consultas e Finanças da Clínica', 'Tableau de Bord Agenda, Consultations & Finances'],
    ['Agendar Nueva Cita / Reserva', 'Schedule New Appointment / Booking', 'Agendar Nova Consulta / Reserva', 'Planifier Nouveau Rendez-vous'],
    ['Centro de Recordatorios Automáticos (WhatsApp, SMS y Correo)', 'Automated Reminders Center (WhatsApp, SMS & Email)', 'Central de Lembretes Automáticos (WhatsApp, SMS e E-mail)', 'Centre de Rappels Automatiques (WhatsApp, SMS & E-mail)'],
    ['Personaliza la plantilla y dispara recordatorios automáticos con 1 clic a todos tus pacientes/clientes citados.', 'Customize the template and trigger automated 1-click reminders to all scheduled patients/clients.', 'Personalize o modelo e dispare lembretes automáticos em 1 clique para pacientes agendados.', 'Personnalisez le modèle et envoyez des rappels automatiques en 1 clic à vos patients.'],
    ['EXPEDIENTE DIGITAL INTEGRAL', 'INTEGRATED DIGITAL MEDICAL RECORD (EMR)', 'PRONTUÁRIO DIGITAL INTEGRAL', 'DOSSIER MÉDICAL NUMÉRIQUE INTÉGRAL'],
    ['Directorio de Expedientes e Historial Clínico', 'Medical Records & Clinical History Directory', 'Diretório de Prontuários e Histórico Clínico', 'Annuaire des Dossiers & Historique Clinique'],
    ['Crear Nuevo Expediente', 'Create New Patient Record', 'Criar Novo Prontuário', 'Créer Nouveau Dossier Patient'],
    ['ATENCIÓN DE CONSULTA & ÓRDENES', 'CONSULTATION CARE & ORDERS', 'ATENDIMENTO DE CONSULTA E RECEITAS', 'SOINS EN CONSULTATION & ORDONNANCES'],
    ['Registro de Consulta Multi-Especialidad y Receta', 'Multi-Specialty Consultation & Prescription Entry', 'Registro de Consulta Multiespecialidade e Receita', 'Saisie de Consultation Multispécialité & Ordonnance'],
    ['CONTROL FINANCIERO MÉDICO, CLÍNICO & DE SERVICIOS', 'CLINIC, MEDICAL & SERVICES FINANCIAL CONTROL', 'CONTROLE FINANCEIRO MÉDICO, CLÍNICO E DE SERVIÇOS', 'CONTRÔLE FINANCIER MÉDICAL & SERVICES'],
    ['Finanzas: Ingresos por Consultas, Gastos de Clínica y Cuentas', 'Finance: Consultation Revenue, Clinic Expenses & Accounts', 'Finanças: Receitas de Consultas, Despesas da Clínica e Contas', 'Finances : Recettes de Consultations, Dépenses & Comptes'],
    ['WHITE-LABEL CONFIG', 'WHITE-LABEL CONFIG', 'CONFIGURAÇÃO WHITE-LABEL', 'CONFIGURATION MARQUE BLANCHE'],
    ['Personalizar Logo, Nombre y Especialidad', 'Customize Logo, Name & Specialty', 'Personalizar Logo, Nome e Especialidade', 'Personnaliser Logo, Nom & Spécialité'],
    ['💾 Guardar Configuración', '💾 Save Configuration', '💾 Salvar Configuração', '💾 Enregistrer la Configuration'],

    // === CRM & COTIZADOR PDF (HTML) ===
    ['Embudo Kanban de Ventas', 'Kanban Sales Pipeline', 'Funil Kanban de Vendas', 'Pipeline Kanban des Ventes'],
    ['Clientes & Prospectos', 'Clients & Leads', 'Clientes e Leads', 'Clients & Prospects'],
    ['Cotizador Formal PDF', 'Formal PDF Quoter', 'Orçamentos Formais em PDF', 'Générateur de Devis PDF'],
    ['Seguimiento WhatsApp', 'WhatsApp Follow-up', 'Acompanhamento WhatsApp', 'Suivi WhatsApp'],
    ['EJECUTIVO ACTIVO:', 'ACTIVE EXECUTIVE:', 'EXECUTIVO ATIVO:', 'COMMERCIAL ACTIF :'],
    ['EMBUDO DE VENTAS, AUTOMATIZACIÓN & REPORTES COMERCIALES', 'SALES PIPELINE, AUTOMATION & COMMERCIAL REPORTS', 'FUNIL DE VENDAS, AUTOMAÇÃO E RELATÓRIOS COMERCIAIS', 'PIPELINE DE VENTES, AUTOMATISATION & RAPPORTS'],
    ['Dashboard de Pipeline, Cierres y Finanzas B2B', 'Pipeline, Closings & B2B Finance Dashboard', 'Dashboard de Funil, Fechamentos e Finanças B2B', 'Tableau de Bord Pipeline, Ventes & Finances B2B'],
    ['Captar Nuevo Lead / Prospecto', 'Capture New Lead / Prospect', 'Captar Novo Lead / Prospecto', 'Capturer Nouveau Prospect'],
    ['GENERADOR DE PROPUESTAS PDF', 'PDF PROPOSAL GENERATOR', 'GERADOR DE PROPOSTAS PDF', 'GÉNÉRATEUR DE DEVIS PDF'],
    ['Emitir Nueva Cotización Formal', 'Issue New Formal Quotation', 'Emitir Novo Orçamento Formal', 'Émettre un Nouveau Devis Formel'],
    ['Historial y Seguimiento de Cotizaciones', 'Quotations History & Follow-Up', 'Histórico e Acompanhamento de Orçamentos', 'Historique & Suivi des Devis'],
    ['DIRECTORIO & SEGUIMIENTO EN 1 CLIC', 'DIRECTORY & 1-CLICK FOLLOW-UP', 'DIRETÓRIO E ACOMPANHAMENTO EM 1 CLIQUE', 'ANNUAIRE & SUIVI EN 1 CLIC'],
    ['Base de Datos de Clientes y Plantillas de Automatización', 'Client Database & Automation Templates', 'Base de Clientes e Modelos de Automação', 'Base Clients & Modèles d’Automatisation'],
    ['CONTROL FINANCIERO B2B & AGENCIA', 'B2B & AGENCY FINANCIAL CONTROL', 'CONTROLE FINANCEIRO B2B E AGÊNCIA', 'CONTRÔLE FINANCIER B2B & AGENCE'],
    ['Ingresos por Cierres, Gastos Comerciales, CxC y CxP', 'Revenue from Deals, Commercial Expenses, AR & AP', 'Receitas de Fechamentos, Despesas Comerciais, AR e AP', 'Revenus des Ventes, Dépenses, Créances & Dettes'],
    ['WHITE-LABEL BRANDING', 'WHITE-LABEL BRANDING', 'IDENTIDADE WHITE-LABEL', 'MARQUE BLANCHE'],
    ['Personalizar Logo, Empresa y Datos de Cotización', 'Customize Logo, Company & Quotation Details', 'Personalizar Logo, Empresa e Dados de Orçamento', 'Personnaliser Logo, Entreprise & Détails des Devis'],

    // === SUBTÍTULOS / ETIQUETAS COMPARTIDAS & TABLAS ===
    ['Menú Digital QR', 'Digital QR Menu', 'Cardápio Digital QR', 'Menu Numérique QR'],
    ['Mapa de Mesas', 'Table Map', 'Mapa de Mesas', 'Plan de Tables'],
    ['Facturación POS & Recetas', 'POS Billing & Recipes', 'Faturamento PDV e Receitas', 'Facturation PDV & Recettes'],
    ['Monitor de Cocina (KDS)', 'Kitchen Display Monitor (KDS)', 'Monitor de Cozinha (KDS)', 'Moniteur Cuisine (KDS)'],
    ['Acciones', 'Actions', 'Ações', 'Actions'],
    ['Concepto', 'Concept', 'Conceito', 'Concept'],
    ['Categoría', 'Category', 'Categoria', 'Catégorie'],
    ['Proveedor', 'Supplier', 'Fornecedor', 'Fournisseur'],
    ['Cliente', 'Client', 'Cliente', 'Client'],
    ['Fecha y Hora', 'Date & Time', 'Data e Hora', 'Date & Heure'],
    ['Fecha', 'Date', 'Data', 'Date'],
    ['Monto Total', 'Total Amount', 'Valor Total', 'Montant Total'],
    ['Saldo Pendiente', 'Pending Balance', 'Saldo Pendente', 'Solde Dû'],
    ['Estado', 'Status', 'Status', 'Statut'],
    ['Cancelar', 'Cancel', 'Cancelar', 'Annuler'],
    ['Cerrar', 'Close', 'Fechar', 'Fermer'],
    ['Editar', 'Edit', 'Editar', 'Modifier'],
    ['Anular', 'Void', 'Cancelar', 'Annuler'],
    ['Hoy', 'Today', 'Hoje', 'Aujourd’hui'],
    ['Este Mes', 'This Month', 'Este Mês', 'Ce Mois'],
    ['Todo', 'All', 'Tudo', 'Tout'],
    ['Desde:', 'From:', 'De:', 'Du :'],
    ['Hasta:', 'To:', 'Até:', 'Au :'],
    ['Total', 'Total', 'Total', 'Total'],
    ['Subir Logo de tu Clínica / Negocio', 'Upload Clinic / Business Logo', 'Enviar Logo da Clínica / Negócio', 'Importer Logo Clinique / Entreprise'],
    ['Logo de tu Negocio', 'Your Business Logo', 'Logo do Seu Negócio', 'Logo de Votre Entreprise'],
    ['Logo de tu Empresa', 'Your Company Logo', 'Logo da Sua Empresa', 'Logo de Votre Entreprise'],
    ['Nombre Comercial de la Empresa', 'Business Commercial Name', 'Nome Comercial da Empresa', 'Nom Commercial de l’Entreprise'],
    ['Nombre de la Clínica / Salón / Taller', 'Clinic / Salon / Workshop Name', 'Nome da Clínica / Salão / Oficina', 'Nom de la Clinique / Salon / Atelier'],
    ['Nombre de tu Empresa / Agencia', 'Your Company / Agency Name', 'Nome da Sua Empresa / Agência', 'Nom de Votre Entreprise / Agence'],
    ['Especialidad o Giro Principal', 'Specialty or Main Industry', 'Especialidade ou Ramo Principal', 'Spécialité ou Secteur Principal'],
    ['Giro del Comercio (Plantilla Rápida)', 'Store Industry (Quick Template)', 'Ramo do Comércio (Modelo Rápido)', 'Secteur d’Activité (Modèle Rapide)'],
    ['Símbolo de Moneda', 'Currency Symbol', 'Símbolo da Moeda', 'Symbole Devise'],

    // === GESTIÓN DE TRANSPORTE, LOGÍSTICA & CASILLEROS (LOGISTICS ERP + TMS + WMS) ===
    ['Punto de Venta (POS) & Recepción / Guías', 'POS Billing, Receiving & Airway Bills', 'PDV, Recepção e Guias de Envio', 'PDV, Réception & Bordereaux'],
    ['Inventario Bodega, Casilleros & Stock (WMS)', 'Warehouse, Lockers & Stock (WMS)', 'Estoque Galpão, Lockers e Insumos (WMS)', 'Entrepôt, Casiers & Stock (WMS)'],
    ['Rastreo End-to-End & Última Milla (TMS)', 'End-to-End Tracking & Last Mile (TMS)', 'Rastreamento Ponta a Ponta e Última Milha (TMS)', 'Suivi Bout-en-Bout & Dernier Kilomètre (TMS)'],
    ['Facturas & Corte de Caja', 'Invoices & Cash Close', 'Faturas e Fechamento de Caixa', 'Factures & Clôture de Caisse'],
    ['Proveedores & Agentes de Carga', 'Carriers, Freight Forwarders & Agents', 'Fornecedores e Agentes de Carga', 'Fournisseurs & Transitaires'],
    ['4 Usuarios, Roles & 3 Sucursales', '4 Users, Roles & 3 Branches', '4 Usuários, Perfis e 3 Filiais', '4 Utilisateurs, Rôles & 3 Agences'],
    ['Personalizar Marca & Seguridad', 'Customize Brand & Security', 'Personalizar Marca e Segurança', 'Personnaliser Marque & Sécurité'],
    ['Manual del Sistema & Procesos (HD)', 'System & Operations Manual (HD)', 'Manual do Sistema e Processos (HD)', 'Manuel du Système & Processus (HD)'],
    ['Portal Público de Rastreo Rápido (Sin Login)', 'Public Fast Package Tracking Portal (No Login)', 'Portal Público de Rastreamento (Sem Login)', 'Portail Public de Suivi Colis (Sans Connexion)'],
    ['Rastreo Público', 'Public Tracking', 'Rastreio Público', 'Suivi Public'],
    ['ERP + TMS + WMS • Casillero Internacional & Última Milla', 'ERP + TMS + WMS • International Courier & Last Mile', 'ERP + TMS + WMS • Courier Internacional e Última Milha', 'ERP + TMS + WMS • Fret International & Dernier Kilomètre'],
    ['Powered by Kinetix.ops — Intelligent Logistics ERP Pro', 'Powered by Kinetix.ops — Intelligent Logistics ERP Pro', 'Powered by Kinetix.ops — Intelligent Logistics ERP Pro', 'Powered by Kinetix.ops — Intelligent Logistics ERP Pro'],
    ['Consolidado Global (3 Sedes)', 'Global Consolidated (3 Branches)', 'Consolidado Global (3 Filiais)', 'Consolidé Global (3 Agences)'],
    ['Acceso Rápido a los 4 Usuarios Licenciados (RBAC):', 'Quick Access to the 4 Licensed Users (RBAC):', 'Acesso Rápido aos 4 Usuários Licenciados (RBAC):', 'Accès Rapide aux 4 Utilisateurs Licenciés (RBAC) :'],
    ['Personalización del Sistema y Datos de la Empresa', 'System Customization & Logistics Company Profile', 'Personalização do Sistema e Dados da Transportadora', 'Personnalisation du Système & Profil Entreprise'],
    ['Actualiza instantáneamente encabezados, tickets térmicos 58mm/80mm, etiquetas QR y portal público.', 'Instantly updates headers, 58mm/80mm thermal receipts, QR labels, and public tracking portal.', 'Atualiza instantaneamente cabeçalhos, cupons 58mm/80mm, etiquetas QR e portal público.', 'Met à jour en-têtes, tickets 58mm/80mm, étiquettes QR et portail public en direct.'],
    ['Nombre Comercial de la Agencia de Envíos / Empresa *', 'Courier / Logistics Agency Commercial Name *', 'Nome Comercial da Transportadora / Agência *', 'Nom Commercial de l’Agence de Transport *'],
    ['Identidad Comercial y Facturación', 'Brand Identity & Billing Rates', 'Identidade Comercial e Tarifas', 'Identité Commerciale & Tarification'],
    ['Configuración White-Label & Identidad Corporativa', 'White-Label Config & Corporate Identity', 'Configuração White-Label e Identidade Corporativa', 'Configuration Marque Blanche & Identité'],
    ['Confirmación de Seguridad — Cerrar Sesión', 'Security Confirmation — Log Out', 'Confirmação de Segurança — Sair', 'Confirmation de Sécurité — Déconnexion'],
    ['Confirmar y Salir', 'Confirm & Log Out', 'Confirmar e Sair', 'Confirmer & Quitter'],
    ['Sistema de Reservas y Gestión para Barberías, Salones & Spas — Kinetix Salon & Barber ERP Pro', '24/7 Booking, POS & Commission ERP for Barbershops, Salons & Spas — Kinetix Salon & Barber ERP Pro', 'Sistema de Agendamento 24/7, PDV e Comissões para Barbearias, Salões e Spas — Kinetix Salon & Barber ERP Pro', 'Système de Réservation 24/7, PDV & Commissions pour Barbiers, Salons & Spas — Kinetix Salon & Barber ERP Pro'],
    ['Portal Corporativo de Acceso para Personal Autorizado', 'Corporate Access Portal for Authorized Staff', 'Portal Corporativo de Acesso para Equipe Autorizada', 'Portail d’Accès Corporatif pour le Personnel Autorisé'],
    ['Abrir Portal Público de Reservas 24/7 (Vista Cliente)', 'Open Public 24/7 Online Booking Portal (Client View)', 'Abrir Portal Público de Agendamento 24/7 (Visão Cliente)', 'Ouvrir le Portail Public de Réservation 24/7 (Vue Client)'],
    ['Ingresar al Sistema Kinetix Salon ERP', 'Sign In to Kinetix Salon ERP', 'Entrar no Sistema Kinetix Salon ERP', 'Se Connecter au Système Kinetix Salon ERP'],
    ['📘 Descargar Manual Oficial Kinetix Salon ERP (PDF)', '📘 Download Official Kinetix Salon ERP Manual (PDF)', '📘 Baixar Manual Oficial Kinetix Salon ERP (PDF)', '📘 Télécharger le Manuel Officiel Kinetix Salon ERP (PDF)'],
    ['Agenda 24/7 & Cola Walk-Ins', '24/7 Booking & Walk-In Queue', 'Agenda 24/7 e Fila Walk-Ins', 'Agenda 24/7 & File Walk-Ins'],
    ['Mi Agenda Personal del Día', 'My Personal Daily Schedule', 'Minha Agenda Pessoal do Dia', 'Mon Agenda Personnel du Jour'],
    ['Registro de Servicios & POS (Caja)', 'Service Registration & POS Cashier', 'Registro de Serviços e PDV (Caixa)', 'Enregistrement des Services & PDV (Caisse)'],
    ['Registro de Servicios & Silla', 'Chair Service Registration', 'Registro de Serviços e Cadeira', 'Enregistrement des Services & Fauteuil'],
    ['Clientes, Fichas Técnicas & Tarjetas VIP', 'Clients, Technical Sheets & VIP Stamp Cards', 'Clientes, Fichas Técnicas e Cartões VIP', 'Clients, Fiches Techniques & Cartes VIP'],
    ['Comisiones & Liquidación Personal', 'Staff Commissions & Payroll Settlement', 'Comissões e Liquidação da Equipe', 'Commissions & Règlement du Personnel'],
    ['Mis Comisiones Ganadas', 'My Earned Commissions', 'Minhas Comissões Ganhas', 'Mes Commissions Gagnées'],
    ['Catálogo Servicios, Retail & Insumos', 'Services Catalog, Retail & Cabin Supplies', 'Catálogo de Serviços, Varejo e Insumos', 'Catalogue Services, Vente & Fournitures'],
    ['Finanzas (Caja Día, Diario, CxC & CxP)', 'Finance (Daily Cash, Ledger, AR & AP)', 'Finanças (Caixa do Dia, Diário, Contas)', 'Finances (Caisse, Journal, Créances & Dettes)'],
    ['Proveedores Cosmética & Barbería', 'Cosmetics, Barber & Spa Suppliers', 'Fornecedores de Cosméticos e Barbearia', 'Fournisseurs Cosmétiques & Barbier'],
    ['Control Estricto 5 Usuarios & Roles (RBAC)', 'Strict 5 Users & Role Control (RBAC)', 'Controle Estrito de 5 Usuários e Perfis (RBAC)', 'Contrôle Strict 5 Utilisateurs & Rôles (RBAC)'],
    ['Personalizar Marca & Reglas VIP', 'Customize Brand & VIP Loyalty Rules', 'Personalizar Marca e Regras VIP', 'Personnaliser Marque & Règles VIP'],
    ['Manual de Uso & Procesos (PDF)', 'Operations Manual & SOP (PDF)', 'Manual de Uso e Processos (PDF)', 'Manuel d’Utilisation & Processus (PDF)'],
    ['▼ Ver Diario / Cuadre', '▼ View Daily Ledger / Balance', '▼ Ver Diário / Balanço', '▼ Voir Journal / Bilan'],
    ['▲ Ocultar Diario', '▲ Hide Daily Ledger', '▲ Ocultar Diário', '▲ Masquer le Journal'],
    ['Ver Diario / Cuadre', 'View Daily Ledger / Balance', 'Ver Diário / Balanço', 'Voir Journal / Bilan'],
    ['Ocultar Diario', 'Hide Daily Ledger', 'Ocultar Diário', 'Masquer le Journal'],
    ['💵 Inicio', '💵 Opening', '💵 Abertura', '💵 Ouverture'],
    ['🛒 Ventas (+)', '🛒 Sales (+)', '🛒 Vendas (+)', '🛒 Ventes (+)'],
    ['💸 Egresos (-)', '💸 Outflows (-)', '💸 Saídas (-)', '💸 Sorties (-)'],
    ['📥 En Caja (=)', '📥 In Drawer (=)', '📥 Em Caixa (=)', '📥 En Caisse (=)'],
    ['📈 Utilidad Neta', '📈 Net Profit', '📈 Lucro Líquido', '📈 Bénéfice Net'],
    ['Inicio', 'Opening', 'Abertura', 'Ouverture'],
    ['Ventas (+)', 'Sales (+)', 'Vendas (+)', 'Ventes (+)'],
    ['Egresos (-)', 'Outflows (-)', 'Saídas (-)', 'Sorties (-)'],
    ['En Caja (=)', 'In Drawer (=)', 'Em Caixa (=)', 'En Caisse (=)'],
    ['Utilidad Neta', 'Net Profit', 'Lucro Líquido', 'Bénéfice Net'],
    ['🗓️ Consultar Fecha:', '🗓️ Select Date:', '🗓️ Consultar Data:', '🗓️ Choisir la Date :'],
    ['Consultar Fecha:', 'Select Date:', 'Consultar Data:', 'Choisir la Date :'],
    ['Fecha Consultada:', 'Selected Date:', 'Data Consultada:', 'Date Consultée :'],
    ['⏪ Ayer', '⏪ Yesterday', '⏪ Ontem', '⏪ Hier'],
    ['Ayer', 'Yesterday', 'Ontem', 'Hier'],
    ['⏪ Día Anterior', '⏪ Previous Day', '⏪ Dia Anterior', '⏪ Jour Précédent'],
    ['Día Anterior', 'Previous Day', 'Dia Anterior', 'Jour Précédent'],
    ['📅 Hoy', '📅 Today', '📅 Hoje', '📅 Aujourd’hui'],
    ['🟢 Día de Hoy (En Vivo)', '🟢 Today (Live)', '🟢 Dia de Hoje (Ao Vivo)', '🟢 Aujourd’hui (En Direct)'],
    ['Día de Hoy', 'Today', 'Dia de Hoje', 'Aujourd’hui'],
    ['Día Siguiente ⏩', 'Next Day ⏩', 'Dia Seguinte ⏩', 'Jour Suivant ⏩'],
    ['Día Siguiente', 'Next Day', 'Dia Seguinte', 'Jour Suivant'],
    ['Ver día anterior', 'View previous day', 'Ver dia anterior', 'Voir jour précédent'],
    ['Ver día siguiente', 'View next day', 'Ver dia seguinte', 'Voir jour suivant'],
    ['Fondo Inicio ($):', 'Opening Float ($):', 'Fundo Inicial ($):', 'Fond Initial ($) :'],
    ['Modificar fondo inicial de caja', 'Edit opening cash float', 'Modificar fundo inicial de caixa', 'Modifier le fond de caisse initial'],
    ['💵 Ingresa el Fondo de Inicio de Caja para hoy ($):', '💵 Enter today’s Opening Cash Float ($):', '💵 Digite o Fundo Inicial de Caixa para hoje ($):', '💵 Saisissez le Fond de Caisse Initial du jour ($) :'],
    ['📥 Excel (CSV)', '📥 Excel (CSV)', '📥 Excel (CSV)', '📥 Excel (CSV)'],
    ['📥 Exportar Excel (CSV)', '📥 Export Excel (CSV)', '📥 Exportar Excel (CSV)', '📥 Exporter Excel (CSV)'],
    ['Exportar Excel (CSV)', 'Export Excel (CSV)', 'Exportar Excel (CSV)', 'Exporter Excel (CSV)'],
    ['📥 Descargar Diario del Día (Excel CSV)', '📥 Download Daily Ledger (Excel CSV)', '📥 Baixar Diário do Dia (Excel CSV)', '📥 Télécharger le Journal du Jour (Excel CSV)'],
    ['🖨️ Imprimir Cuadre', '🖨️ Print Balance', '🖨️ Imprimir Balanço', '🖨️ Imprimer le Bilan'],
    ['🖨️ Imprimir / PDF', '🖨️ Print / PDF', '🖨️ Imprimir / PDF', '🖨️ Imprimer / PDF'],
    ['🖨️ Imprimir / Guardar PDF', '🖨️ Print / Save PDF', '🖨️ Imprimir / Salvar PDF', '🖨️ Imprimer / Enregistrer PDF'],
    ['📑 Movimientos Registrados en la Fecha', '📑 Recorded Transactions for Selected Date', '📑 Movimentos Registrados na Data', '📑 Mouvements Enregistrés à la Date'],
    ['Movimientos Registrados en la Fecha', 'Recorded Transactions for Selected Date', 'Movimentos Registrados na Data', 'Mouvements Enregistrés à la Date'],
    ['📅 Diario del Balance y Movimientos del Día', '📅 Daily Cash Balance & Transactions Ledger', '📅 Diário de Balanço e Movimentos do Dia', '📅 Journal du Bilan et Mouvements du Jour'],
    ['📈 Desglose de Utilidad Diaria', '📈 Daily Profit Breakdown', '📈 Detalhamento do Lucro Diário', '📈 Détail du Bénéfice Quotidien'],
    ['(+) Inicio / Fondo de Apertura:', '(+) Opening Cash Float:', '(+) Abertura / Fundo Inicial:', '(+) Fond de Caisse Initial :'],
    ['(+) Ventas Cobradas en Efectivo:', '(+) Cash Sales Collected:', '(+) Vendas Recebidas em Dinheiro:', '(+) Ventes Encaissées en Espèces :'],
    ['(-) Gastos Pagados en Efectivo:', '(-) Cash Expenses Paid:', '(-) Despesas Pagas em Dinheiro:', '(-) Dépenses Payées en Espèces :'],
    ['(-) Compras al Contado (Caja):', '(-) Cash Purchases (Drawer):', '(-) Compras à Vista (Caixa):', '(-) Achats au Comptant (Caisse) :'],
    ['(+) Ganancia Bruta (Ventas - Costos):', '(+) Gross Profit (Sales - Cost):', '(+) Lucro Bruto (Vendas - Custos):', '(+) Marge Brute (Ventes - Coûts) :'],
    ['(-) Gastos Operativos del Día:', '(-) Daily Operating Expenses:', '(-) Despesas Operacionais do Dia:', '(-) Dépenses Opérationnelles du Jour :'],
    ['(=) Utilidad Neta Diaria:', '(=) Daily Net Profit:', '(=) Lucro Líquido Diário:', '(=) Bénéfice Net Quotidien :'],
    ['Rendimiento neto real del negocio después de descontar el costo de mercancía y los gastos.', 'True net business performance after deducting cost of goods sold and operating expenses.', 'Lucro líquido real do negócio após descontar o custo das mercadorias e despesas.', 'Performance nette réelle après déduction du coût des marchandises et des dépenses.'],
    ['Efectivo de apertura digitado', 'Entered opening cash float', 'Dinheiro de abertura digitado', 'Fond de caisse initial saisi'],
    ['Efectivo Físico en Gaveta', 'Physical Cash in Drawer', 'Dinheiro Físico na Gaveta', 'Espèces Physiques en Caisse'],
    ['💵 Efectivo Físico de Caja', '💵 Physical Drawer Cash', '💵 Dinheiro Físico do Caixa', '💵 Espèces en Caisse'],
    ['💳 Tarjetas & Pagos Digitales', '💳 Cards & Digital Payments', '💳 Cartões e Pagamentos Digitais', '💳 Cartes & Paiements Numériques'],
    ['Ventas con Tarjeta / Datáfono:', 'Card / Terminal Sales:', 'Vendas com Cartão / Maquininha:', 'Ventes par Carte / TPE :'],
    ['Comprobantes Tarjeta Emitidos:', 'Card Receipts Issued:', 'Comprovantes de Cartão Emitidos:', 'Tickets Carte Émis :'],
    ['Disponibilidad en Banco:', 'Bank Availability:', 'Disponibilidade Bancária:', 'Disponibilité en Banque :'],
    ['Total Facturación del Día:', 'Total Daily Billing:', 'Faturamento Total do Dia:', 'Facturation Totale du Jour :'],
    ['Ir al Módulo Financiero Completo →', 'Go to Full Finance Module →', 'Ir ao Módulo Financeiro Completo →', 'Aller au Module Financier Complet →'],
    ['Hora', 'Time', 'Hora', 'Heure'],
    ['Tipo', 'Type', 'Tipo', 'Type'],
    ['Tipo Movimiento', 'Movement Type', 'Tipo de Movimento', 'Type de Mouvement'],
    ['Comprobante / Detalle', 'Receipt / Detail', 'Comprovante / Detalhe', 'Justificatif / Détail'],
    ['Cliente / Proveedor', 'Client / Supplier', 'Cliente / Fornecedor', 'Client / Fournisseur'],
    ['Cliente / Proveedor / Responsable', 'Client / Supplier / Responsible', 'Cliente / Fornecedor / Responsável', 'Client / Fournisseur / Responsable'],
    ['Método', 'Method', 'Método', 'Méthode'],
    ['Método / Condición', 'Method / Terms', 'Método / Condição', 'Méthode / Condition'],
    ['Entrada', 'Inflow', 'Entrada', 'Entrée'],
    ['Entrada (+)', 'Inflow (+)', 'Entrada (+)', 'Entrée (+)'],
    ['Salida', 'Outflow', 'Saída', 'Sortie'],
    ['Salida (-)', 'Outflow (-)', 'Saída (-)', 'Sortie (-)'],
    ['Utilidad', 'Profit', 'Lucro', 'Bénéfice'],
    ['Utilidad ($)', 'Profit ($)', 'Lucro ($)', 'Bénéfice ($)'],
    ['Apertura', 'Opening', 'Abertura', 'Ouverture'],
    ['💵 Fondo Apertura', '💵 Opening Float', '💵 Fundo de Abertura', '💵 Fond d’Ouverture'],
    ['Fondo Apertura', 'Opening Float', 'Fundo de Abertura', 'Fond d’Ouverture'],
    ['APERTURA-CAJA', 'CASH-OPENING', 'ABERTURA-CAIXA', 'OUVERTURE-CAISSE'],
    ['Caja Principal', 'Main Cash Register', 'Caixa Principal', 'Caisse Principale'],
    ['🛒 Venta POS', '🛒 POS Sale', '🛒 Venda PDV', '🛒 Vente PDV'],
    ['Venta POS', 'POS Sale', 'Venda PDV', 'Vente PDV'],
    ['💸 Gasto Operativo', '💸 Operating Expense', '💸 Despesa Operacional', '💸 Dépense Opérationnelle'],
    ['Gasto Operativo', 'Operating Expense', 'Despesa Operacional', 'Dépense Opérationnelle'],
    ['📦 Compra Mercancía', '📦 Merchandise Purchase', '📦 Compra de Mercadoria', '📦 Achat Marchandise'],
    ['Compra Mercancía', 'Merchandise Purchase', 'Compra de Mercadoria', 'Achat Marchandise'],
    ['Compra Proveedor', 'Supplier Purchase', 'Compra de Fornecedor', 'Achat Fournisseur'],
    ['Contado', 'Paid / Cash', 'À Vista', 'Comptant'],
    ['💵 Contado (Pagado)', '💵 Paid in Full (Cash)', '💵 À Vista (Pago)', '💵 Comptant (Payé)'],
    ['Crédito', 'Credit', 'Crédito', 'Crédit'],
    ['📝 Crédito (CxC)', '📝 Credit (AR)', '📝 Crédito (Contas a Receber)', '📝 Crédit (Créance)'],
    ['Crédito (CxC)', 'Credit (AR)', 'Crédito (AR)', 'Crédit (Créance)'],
    ['Crédito (CxP)', 'Credit (AP)', 'Crédito (AP)', 'Crédit (Dette)'],
    ['📤 Crédito (Generar Cuenta por Pagar)', '📤 Credit (Create Accounts Payable)', '📤 Crédito (Gerar Conta a Pagar)', '📤 Crédit (Créer Dette Fournisseur)'],
    ['Cliente (Opcional / General)', 'Client (Optional / Walk-in)', 'Cliente (Opcional / Geral)', 'Client (Optionnel / Passage)'],
    ['WhatsApp / NIT / RUC', 'WhatsApp / Tax ID', 'WhatsApp / CPF / CNPJ', 'WhatsApp / SIRET / TVA'],
    ['Haz clic en cualquier producto del catálogo para agregarlo a la factura.', 'Click any product in the catalog to add it to the receipt.', 'Clique em qualquer produto do catálogo para adicioná-lo à fatura.', 'Cliquez sur un produit du catalogue pour l’ajouter au ticket.'],
    ['Descuento (%):', 'Discount (%):', 'Desconto (%):', 'Remise (%) :'],
    ['Descuento:', 'Discount:', 'Desconto:', 'Remise :'],
    ['Método Pago:', 'Pay Method:', 'Pagamento:', 'Paiement :'],
    ['Método de Pago:', 'Payment Method:', 'Forma de Pagamento:', 'Mode de Paiement :'],
    ['Método de Pago', 'Payment Method', 'Forma de Pagamento', 'Mode de Paiement'],
    ['💵 Efectivo', '💵 Cash', '💵 Dinheiro', '💵 Espèces'],
    ['💳 Tarjeta', '💳 Card', '💳 Cartão', '💳 Carte'],
    ['💳 Tarjeta POS', '💳 POS Card', '💳 Cartão PDV', '💳 Carte PDV'],
    ['💳 Tarjeta POS:', '💳 POS Card:', '💳 Cartão PDV:', '💳 Carte PDV :'],
    ['🏦 Transferencia', '🏦 Bank Transfer', '🏦 Transferência', '🏦 Virement'],
    ['🏦 Transferencia:', '🏦 Bank Transfer:', '🏦 Transferência:', '🏦 Virement :'],
    ['🏦 Transferencia Bancaria', '🏦 Bank Transfer', '🏦 Transferência Bancária', '🏦 Virement Bancaire'],
    ['Transferencia Bancaria', 'Bank Transfer', 'Transferência Bancária', 'Virement Bancaire'],
    ['💵 Efectivo en Caja:', '💵 Cash in Drawer:', '💵 Dinheiro em Caixa:', '💵 Espèces en Caisse :'],
    ['💵 Efectivo en Caja', '💵 Cash in Drawer', '💵 Dinheiro em Caixa', '💵 Espèces en Caisse'],
    ['📝 Ventas al Crédito (CxC):', '📝 Credit Sales (AR):', '📝 Vendas a Prazo (AR):', '📝 Ventes à Crédit (Créances) :'],
    ['📝 Ventas al Crédito (CxC)', '📝 Credit Sales (AR)', '📝 Vendas a Prazo (AR)', '📝 Ventes à Crédit (Créances)'],
    ['Cambio / Vuelto al Cliente:', 'Change Due to Customer:', 'Troco ao Cliente:', 'Monnaie à Rendre :'],
    ['Subtotal:', 'Subtotal:', 'Subtotal:', 'Sous-total :'],
    ['Impuesto (15%):', 'Tax (15%):', 'Imposto (15%):', 'Taxe (15%) :'],
    ['✅ COBRAR Y EMITIR FACTURA / TICKET', '✅ CHARGE & ISSUE RECEIPT / INVOICE', '✅ COBRAR E EMITIR FATURA / CUPOM', '✅ ENCAISSER & ÉMETTRE FACTURE / TICKET'],
    ['✅ VENTA REGISTRADA CON ÉXITO', '✅ SALE SUCCESSFULLY RECORDED', '✅ VENDA REGISTRADA COM SUCESSO', '✅ VENTE ENREGISTRÉE AVEC SUCCÈS'],
    ['Cerrar y Nueva Venta', 'Close & New Sale', 'Fechar e Nova Venda', 'Fermer & Nouvelle Vente'],
    ['📲 Enviar por WhatsApp', '📲 Send via WhatsApp', '📲 Enviar por WhatsApp', '📲 Envoyer par WhatsApp'],
    ['+ Agregar', '+ Add', '+ Adicionar', '+ Ajouter'],
    ['Agregar', 'Add', 'Adicionar', 'Ajouter'],
    ['+ Stock', '+ Stock', '+ Estoque', '+ Stock'],
    ['🏷️ Categorías / Conceptos', '🏷️ Categories / Concepts', '🏷️ Categorias / Conceitos', '🏷️ Catégories / Concepts'],
    ['Categorías / Conceptos de Productos', 'Product Categories & Concepts', 'Categorias e Conceitos de Produtos', 'Catégories & Concepts de Produits'],
    ['Registra conceptos para clasificar productos y vincular sus proveedores', 'Register categories to classify products and link their suppliers', 'Cadastre categorias para classificar produtos e vincular fornecedores', 'Enregistrez des catégories pour classer les produits et lier leurs fournisseurs'],
    ['Nueva Categoría o Concepto:', 'New Category or Concept:', 'Nova Categoria ou Conceito:', 'Nouvelle Catégorie ou Concept :'],
    ['Categorías Registradas:', 'Registered Categories:', 'Categorias Cadastradas:', 'Catégories Enregistrées :'],
    ['+ Nuevo Producto / Servicio', '+ New Product / Service', '+ Novo Produto / Serviço', '+ Nouveau Produit / Service'],
    ['Total Productos / SKUs', 'Total Products / SKUs', 'Total de Produtos / SKUs', 'Total Produits / SKUs'],
    ['Unidades en Almacén', 'Units in Warehouse', 'Unidades em Estoque', 'Unités en Entrepôt'],
    ['Valor Venta Inventario', 'Inventory Retail Value', 'Valor de Venda do Estoque', 'Valeur Vente du Stock'],
    ['Valor del Inventario', 'Inventory Value', 'Valor do Estoque', 'Valeur du Stock'],
    ['Alertas de Stock Bajo', 'Low Stock Alerts', 'Alertas de Estoque Baixo', 'Alertes de Stock Bas'],
    ['Alerta Mínimo', 'Min Stock Alert', 'Alerta Mínimo', 'Seuil d’Alerte'],
    ['SKU / Código', 'SKU / Code', 'SKU / Código', 'SKU / Code'],
    ['Código SKU / Barras', 'SKU / Barcode', 'Código SKU / Barras', 'Code SKU / Code-barres'],
    ['Producto / Servicio', 'Product / Service', 'Produto / Serviço', 'Produit / Service'],
    ['Nombre del Producto o Servicio', 'Product or Service Name', 'Nome do Produto ou Serviço', 'Nom du Produit ou Service'],
    ['Vencimiento', 'Expiration', 'Vencimento', 'Expiration'],
    ['Fecha de Vencimiento:', 'Expiration Date:', 'Data de Vencimento:', 'Date d’Expiration :'],
    ['Fecha Vencimiento:', 'Due / Expiry Date:', 'Data de Vencimento:', 'Date d’Échéance :'],
    ['No Vence (NA)', 'No Expiry (N/A)', 'Sem Validade (N/A)', 'Sans Expiration (N/A)'],
    ['Costo', 'Cost', 'Custo', 'Coût'],
    ['Costo Compra ($):', 'Purchase Cost ($):', 'Custo de Compra ($):', 'Coût d’Achat ($) :'],
    ['Precio Venta', 'Sale Price', 'Preço Venda', 'Prix Vente'],
    ['Precio Venta Final ($):', 'Final Sale Price ($):', 'Preço Final de Venda ($):', 'Prix de Vente Final ($) :'],
    ['Óptimo ✅', 'Optimal ✅', 'Ótimo ✅', 'Optimal ✅'],
    ['Stock Bajo ⚠️', 'Low Stock ⚠️', 'Estoque Baixo ⚠️', 'Stock Bas ⚠️'],
    ['Stock Bajo', 'Low Stock', 'Estoque Baixo', 'Stock Bas'],
    ['📥 Ventas en Excel (CSV)', '📥 Sales to Excel (CSV)', '📥 Vendas em Excel (CSV)', '📥 Ventes en Excel (CSV)'],
    ['📥 Gastos y Compras Excel', '📥 Expenses & Purchases Excel', '📥 Despesas e Compras Excel', '📥 Dépenses & Achats Excel'],
    ['📊 Corte de Caja Completo (Excel)', '📊 Full Cash Close Report (Excel)', '📊 Fechamento de Caixa Completo (Excel)', '📊 Clôture de Caisse Complète (Excel)'],
    ['📅 Filtrar por Fecha / Rango:', '📅 Filter by Date / Range:', '📅 Filtrar por Data / Período:', '📅 Filtrer par Date / Période :'],
    ['📅 Filtrar Dashboard por Fecha / Rango:', '📅 Filter Dashboard by Date / Range:', '📅 Filtrar Dashboard por Data / Período:', '📅 Filtrer le Tableau par Date / Période :'],
    ['📅 Rango de Fechas:', '📅 Date Range:', '📅 Período de Datas:', '📅 Plage de Dates :'],
    ['7 Días', '7 Days', '7 Dias', '7 Jours'],
    ['Últimos 7 Días', 'Last 7 Days', 'Últimos 7 Dias', '7 Derniers Jours'],
    ['Todo el Historial', 'All History', 'Todo o Histórico', 'Tout l’Historique'],
    ['Mostrando Todo el Historial', 'Showing All History', 'Exibindo Todo o Histórico', 'Affichage de Tout l’Historique'],
    ['Mostrando todas las fechas', 'Showing all dates', 'Exibindo todas as datas', 'Affichage de toutes les dates'],
    ['Todas las fechas', 'All dates', 'Todas as datas', 'Toutes les dates'],
    ['📊 Todo', '📊 All', '📊 Tudo', '📊 Tout'],
    ['Todos', 'All', 'Todos', 'Tous'],
    ['📋 Todas las Categorías', '📋 All Categories', '📋 Todas as Categorias', '📋 Toutes les Catégories'],
    ['🔍 Buscar folio, cliente o método...', '🔍 Search receipt #, client, or method...', '🔍 Buscar número, cliente ou método...', '🔍 Rechercher n° ticket, client ou méthode...'],
    ['🔍 Filtrar movimiento...', '🔍 Filter transaction...', '🔍 Filtrar movimento...', '🔍 Filtrer mouvement...'],
    ['Ventas del Día (Hoy)', 'Today’s Sales', 'Vendas do Dia (Hoje)', 'Ventes du Jour (Aujourd’hui)'],
    ['Ventas (Rango Filtrado)', 'Sales (Filtered Range)', 'Vendas (Período Filtrado)', 'Ventes (Période Filtrée)'],
    ['Gastos y Compras (Rango)', 'Expenses & Purchases (Range)', 'Despesas e Compras (Período)', 'Dépenses & Achats (Période)'],
    ['Gastos Operativos (Rango)', 'Operating Expenses (Range)', 'Despesas Operacionais (Período)', 'Dépenses Opérationnelles (Période)'],
    ['Compras de Mercancía / Stock', 'Merchandise / Stock Purchases', 'Compras de Mercadoria / Estoque', 'Achats de Marchandises / Stock'],
    ['Cuentas Cobrar / Pagar', 'Receivables / Payables (AR / AP)', 'Contas a Receber / Pagar', 'Créances / Dettes'],
    ['Cuentas por Cobrar (CxC Pendiente)', 'Accounts Receivable (Pending AR)', 'Contas a Receber (AR Pendente)', 'Créances Clients (En Attente)'],
    ['Cuentas por Pagar (CxP Pendiente)', 'Accounts Payable (Pending AP)', 'Contas a Pagar (AP Pendente)', 'Dettes Fournisseurs (En Attente)'],
    ['Ganancia / Flujo Neto', 'Net Profit / Cash Flow', 'Lucro / Fluxo Líquido', 'Bénéfice / Flux Net'],
    ['🧾 Facturas y Ventas en el Rango Seleccionado', '🧾 Invoices & Sales in Selected Date Range', '🧾 Faturas e Vendas no Período Selecionado', '🧾 Factures & Ventes sur la Période Sélectionnée'],
    ['💸 Gastos y Compras Registrados en el Rango del Corte', '💸 Expenses & Purchases Recorded in Close Range', '💸 Despesas e Compras Registradas no Período', '💸 Dépenses & Achats Enregistrés sur la Période'],
    ['Folio #', 'Receipt #', 'Fólio #', 'N° Ticket'],
    ['Folio / Fecha', 'Receipt # / Date', 'Fólio / Data', 'N° / Date'],
    ['Ref / Fecha', 'Ref / Date', 'Ref / Data', 'Réf / Date'],
    ['Factura / Fecha', 'Invoice / Date', 'Fatura / Data', 'Facture / Date'],
    ['Cajero / Usuario', 'Cashier / User', 'Caixa / Usuário', 'Caissier / Utilisateur'],
    ['Cajero / Operador:', 'Cashier / Operator:', 'Caixa / Operador:', 'Caissier / Opérateur :'],
    ['🧾 Ver', '🧾 View', '🧾 Ver', '🧾 Voir'],
    ['Ver', 'View', 'Ver', 'Voir'],
    ['✏️ Editar', '✏️ Edit', '✏️ Editar', '✏️ Modifier'],
    ['Editar Factura de Venta', 'Edit Sales Invoice', 'Editar Fatura de Venda', 'Modifier la Facture de Vente'],
    ['Modifica cliente, fecha, método de pago o montos facturados', 'Modify client, date, payment method, or billed amounts', 'Modifique cliente, data, forma de pagamento ou valores', 'Modifiez client, date, mode de paiement ou montants'],
    ['💾 Guardar Cambios Factura', '💾 Save Invoice Changes', '💾 Salvar Alterações da Fatura', '💾 Enregistrer la Facture'],
    ['💾 Guardar Cambios', '💾 Save Changes', '💾 Salvar Alterações', '💾 Enregistrer'],
    ['➕ Registrar Gasto', '➕ Record Expense', '➕ Registrar Despesa', '➕ Enregistrer Dépense'],
    ['Registrar Gasto', 'Record Expense', 'Registrar Despesa', 'Enregistrer Dépense'],
    ['Registrar Nuevo Gasto Operativo', 'Record New Operating Expense', 'Registrar Nova Despesa Operacional', 'Enregistrer Nouvelle Dépense Opérationnelle'],
    ['🛍️ Registrar Compra', '🛍️ Record Purchase', '🛍️ Registrar Compra', '🛍️ Enregistrer Achat'],
    ['Registrar Compra', 'Record Purchase', 'Registrar Compra', 'Enregistrer Achat'],
    ['Registrar Compra a Proveedor', 'Record Supplier Purchase', 'Registrar Compra de Fornecedor', 'Enregistrer Achat Fournisseur'],
    ['📥 + Cuenta por Cobrar', '📥 + Accounts Receivable (AR)', '📥 + Conta a Receber', '📥 + Créance Client'],
    ['+ Cuenta por Cobrar (Cliente)', '+ Accounts Receivable (Client)', '+ Conta a Receber (Cliente)', '+ Créance Client'],
    ['📤 + Cuenta por Pagar', '📤 + Accounts Payable (AP)', '📤 + Conta a Pagar', '📤 + Dette Fournisseur'],
    ['+ Cuenta por Pagar', '+ Accounts Payable (AP)', '+ Conta a Pagar', '+ Dette Fournisseur'],
    ['+ Nueva Compra', '+ New Purchase', '+ Nova Compra', '+ Nouvel Achat'],
    ['+ Nueva CxC', '+ New Receivable (AR)', '+ Nova Conta a Receber', '+ Nouvelle Créance'],
    ['+ Nueva CxP', '+ New Payable (AP)', '+ Nova Conta a Pagar', '+ Nouvelle Dette'],
    ['📥 Excel Gastos', '📥 Expenses Excel', '📥 Excel Despesas', '📥 Excel Dépenses'],
    ['📥 Excel Compras', '📥 Purchases Excel', '📥 Excel Compras', '📥 Excel Achats'],
    ['📥 Excel CxC', '📥 Receivables (AR) Excel', '📥 Excel a Receber', '📥 Excel Créances'],
    ['📥 Excel CxP', '📥 Payables (AP) Excel', '📥 Excel a Pagar', '📥 Excel Dettes'],
    ['📥 Excel Ingresos', '📥 Income Excel', '📥 Excel Receitas', '📥 Excel Revenus'],
    ['Vista General', 'Overview', 'Visão Geral', 'Vue d’Ensemble'],
    ['💸 Gastos', '💸 Expenses', '💸 Despesas', '💸 Dépenses'],
    ['🛍️ Compras', '🛍️ Purchases', '🛍️ Compras', '🛍️ Achats'],
    ['📥 Cuentas por Cobrar', '📥 Accounts Receivable (AR)', '📥 Contas a Receber', '📥 Créances Clients'],
    ['📤 Cuentas por Pagar', '📤 Accounts Payable (AP)', '📤 Contas a Pagar', '📤 Dettes Fournisseurs'],
    ['💸 Registro de Gastos Operativos y Caja Chica', '💸 Operating Expenses & Petty Cash Log', '💸 Registro de Despesas Operacionais e Caixa Pequeno', '💸 Registre des Dépenses Opérationnelles & Petite Caisse'],
    ['🛍️ Compras a Proveedores y Abastecimiento', '🛍️ Supplier Purchases & Replenishment', '🛍️ Compras de Fornecedores e Abastecimento', '🛍️ Achats Fournisseurs & Approvisionnement'],
    ['📥 Cuentas por Cobrar (Créditos de Clientes - CxC)', '📥 Accounts Receivable (Customer Credit - AR)', '📥 Contas a Receber (Créditos de Clientes)', '📥 Créances Clients (Crédits Clients)'],
    ['📤 Cuentas por Pagar (Facturas de Proveedores - CxP)', '📤 Accounts Payable (Supplier Invoices - AP)', '📤 Contas a Pagar (Faturas de Fornecedores)', '📤 Dettes Fournisseurs (Factures Fournisseurs)'],
    ['📥 Exportar Gastos a Excel (.CSV)', '📥 Export Expenses to Excel (.CSV)', '📥 Exportar Despesas para Excel (.CSV)', '📥 Exporter Dépenses vers Excel (.CSV)'],
    ['📥 Exportar Compras a Excel (.CSV)', '📥 Export Purchases to Excel (.CSV)', '📥 Exportar Compras para Excel (.CSV)', '📥 Exporter Achats vers Excel (.CSV)'],
    ['📥 Exportar CxC a Excel (.CSV)', '📥 Export AR to Excel (.CSV)', '📥 Exportar Contas a Receber (.CSV)', '📥 Exporter Créances vers Excel (.CSV)'],
    ['📥 Exportar CxP a Excel (.CSV)', '📥 Export AP to Excel (.CSV)', '📥 Exportar Contas a Pagar (.CSV)', '📥 Exporter Dettes vers Excel (.CSV)'],
    ['Concepto del Gasto', 'Expense Description', 'Descrição da Despesa', 'Description de la Dépense'],
    ['Concepto / Proveedor', 'Concept / Supplier', 'Conceito / Fornecedor', 'Concept / Fournisseur'],
    ['Concepto / Categoría', 'Concept / Category', 'Conceito / Categoria', 'Concept / Catégorie'],
    ['Proveedor Asignado', 'Assigned Supplier', 'Fornecedor Atribuído', 'Fournisseur Assigné'],
    ['Autorizado por', 'Authorized By', 'Autorizado por', 'Autorisé par'],
    ['Autorizado por:', 'Authorized By:', 'Autorizado por:', 'Autorisé par :'],
    ['Responsable', 'Responsible', 'Responsável', 'Responsable'],
    ['Monto', 'Amount', 'Valor', 'Montant'],
    ['Monto ($):', 'Amount ($):', 'Valor ($):', 'Montant ($) :'],
    ['Monto Total ($):', 'Total Amount ($):', 'Valor Total ($):', 'Montant Total ($) :'],
    ['Monto Total ($)', 'Total Amount ($)', 'Valor Total ($)', 'Montant Total ($)'],
    ['Monto Total Compra ($):', 'Total Purchase Amount ($):', 'Valor Total da Compra ($):', 'Montant Total d’Achat ($) :'],
    ['Acción', 'Action', 'Ação', 'Action'],
    ['Productos / Detalle', 'Products / Detail', 'Produtos / Detalhe', 'Produits / Détail'],
    ['Total Compra', 'Total Purchase', 'Total da Compra', 'Total Achat'],
    ['Cliente & Contacto', 'Client & Contact', 'Cliente e Contato', 'Client & Contact'],
    ['Abonado', 'Paid', 'Pago', 'Payé'],
    ['Saldo por Pagar', 'Balance to Pay', 'Saldo a Pagar', 'Solde à Payer'],
    ['Saldo Pendiente CxP', 'Pending AP Balance', 'Saldo Pendente a Pagar', 'Solde Fournisseurs Dû'],
    ['💵 Cobrar', '💵 Collect', '💵 Receber', '💵 Encaisser'],
    ['💳 Pagar', '💳 Pay', '💳 Pagar', '💳 Payer'],
    ['💵 Abonar', '💵 Add Payment', '💵 Abonar', '💵 Verser Acompte'],
    ['💳 Abonar', '💳 Add Payment', '💳 Abonar', '💳 Verser Acompte'],
    ['Pagado', 'Paid', 'Pago', 'Payé'],
    ['PAGADO', 'PAID', 'PAGO', 'PAYÉ'],
    ['Pendiente', 'Pending', 'Pendente', 'En Attente'],
    ['PENDIENTE', 'PENDING', 'PENDENTE', 'EN ATTENTE'],
    ['Por Pagar', 'To Pay', 'A Pagar', 'À Payer'],
    ['Abono Parcial', 'Partial Payment', 'Pagamento Parcial', 'Paiement Partiel'],
    ['🔍 Buscar proveedor, RUC o categoría...', '🔍 Search supplier, Tax ID, or category...', '🔍 Buscar fornecedor, CNPJ ou categoria...', '🔍 Rechercher fournisseur, SIRET ou catégorie...'],
    ['🔍 Filtrar proveedor o RUC...', '🔍 Filter supplier or Tax ID...', '🔍 Filtrar fornecedor ou CNPJ...', '🔍 Filtrer fournisseur ou SIRET...'],
    ['🔍 Buscar en lista de proveedores...', '🔍 Search suppliers list...', '🔍 Buscar na lista de fornecedores...', '🔍 Rechercher dans la liste des fournisseurs...'],
    ['🏢 + Registrar Proveedor', '🏢 + Register Supplier', '🏢 + Cadastrar Fornecedor', '🏢 + Ajouter Fournisseur'],
    ['+ Nuevo Proveedor', '+ New Supplier', '+ Novo Fornecedor', '+ Nouveau Fournisseur'],
    ['+ Registrar Nuevo Proveedor', '+ Register New Supplier', '+ Cadastrar Novo Fornecedor', '+ Enregistrer Nouveau Fournisseur'],
    ['🏢 Registrar Proveedor Comercial', '🏢 Register Commercial Supplier', '🏢 Cadastrar Fornecedor Comercial', '🏢 Enregistrer Fournisseur Commercial'],
    ['Registrar Proveedor Comercial', 'Register Commercial Supplier', 'Cadastrar Fornecedor Comercial', 'Enregistrer Fournisseur Commercial'],
    ['✏️ Editar Proveedor Comercial', '✏️ Edit Commercial Supplier', '✏️ Editar Fornecedor Comercial', '✏️ Modifier Fournisseur Commercial'],
    ['Proveedores Registrados', 'Registered Suppliers', 'Fornecedores Cadastrados', 'Fournisseurs Enregistrés'],
    ['Categorías Abastecidas', 'Supplied Categories', 'Categorias Abastecidas', 'Catégories Fournies'],
    ['Compras Realizadas', 'Completed Purchases', 'Compras Realizadas', 'Achats Réalisés'],
    ['Empresa / Proveedor', 'Company / Supplier', 'Empresa / Fornecedor', 'Entreprise / Fournisseur'],
    ['Nombre de la Empresa / Proveedor:', 'Company / Supplier Name:', 'Nome da Empresa / Fornecedor:', 'Nom de l’Entreprise / Fournisseur :'],
    ['Categoría Asignada', 'Assigned Category', 'Categoria Atribuída', 'Catégorie Assignée'],
    ['Categoría Asignada:', 'Assigned Category:', 'Categoria Atribuída:', 'Catégorie Assignée :'],
    ['RUC / NIT Fiscal', 'Tax ID / EIN', 'CNPJ / NIF Fiscal', 'SIRET / N° TVA'],
    ['RUC / NIT / RFC Fiscal', 'Tax ID / EIN / VAT', 'CNPJ / CPF / NIF Fiscal', 'SIRET / N° TVA Fiscal'],
    ['RUC / NIT / ID Fiscal:', 'Tax ID / EIN / VAT:', 'CNPJ / NIF Fiscal:', 'SIRET / N° TVA :'],
    ['Teléfono / WhatsApp', 'Phone / WhatsApp', 'Telefone / WhatsApp', 'Téléphone / WhatsApp'],
    ['Teléfono / WhatsApp:', 'Phone / WhatsApp:', 'Telefone / WhatsApp:', 'Téléphone / WhatsApp :'],
    ['WhatsApp / Teléfono', 'WhatsApp / Phone', 'WhatsApp / Telefone', 'WhatsApp / Téléphone'],
    ['Ejecutivo / Contacto', 'Account Executive / Contact', 'Executivo / Contato', 'Responsable / Contact'],
    ['Ejecutivo / Contacto:', 'Account Executive / Contact:', 'Executivo / Contato:', 'Responsable / Contact :'],
    ['Usuarios Activos: 4 / 4 (Límite de Licencia)', 'Active Users: 4 / 4 (License Limit)', 'Usuários Ativos: 4 / 4 (Limite da Licença)', 'Utilisateurs Actifs : 4 / 4 (Limite de Licence)'],
    ['Usuarios Activos: 4 / 4', 'Active Users: 4 / 4', 'Usuários Ativos: 4 / 4', 'Utilisateurs Actifs : 4 / 4'],
    ['El Usuario Principal (Master) puede otorgar acceso hasta a', 'The Master Admin User can grant access to up to', 'O Usuário Principal (Master) pode conceder acesso para até', 'L’Utilisateur Principal (Master) peut accorder l’accès jusqu’à'],
    ['3 usuarios adicionales', '3 additional users', '3 usuários adicionais', '3 utilisateurs supplémentaires'],
    ['con permisos específicos según su cargo.', 'with role-specific permissions.', 'com permissões específicas por função.', 'avec des permissions spécifiques selon leur rôle.'],
    ['👑 USUARIO PRINCIPAL (PROPIETARIO)', '👑 MASTER USER (OWNER)', '👑 USUÁRIO PRINCIPAL (PROPRIETÁRIO)', '👑 UTILISATEUR PRINCIPAL (PROPRIÉTAIRE)'],
    ['👑 USUARIO PRINCIPAL (DIRECTOR)', '👑 MASTER USER (DIRECTOR)', '👑 USUÁRIO PRINCIPAL (DIRETOR)', '👑 UTILISATEUR PRINCIPAL (DIRECTEUR)'],
    ['Siempre Activo', 'Always Active', 'Sempre Ativo', 'Toujours Actif'],
    ['Habilitado', 'Enabled', 'Habilitado', 'Activé'],
    ['Activo', 'Active', 'Ativo', 'Actif'],
    ['Nombre del Usuario', 'User Name', 'Nome do Usuário', 'Nom de l’Utilisateur'],
    ['Rol Asignado', 'Assigned Role', 'Perfil Atribuído', 'Rôle Assigné'],
    ['Rol y Permisos', 'Role & Permissions', 'Perfil e Permissões', 'Rôle & Permissions'],
    ['PIN de Acceso', 'Access PIN', 'PIN de Acesso', 'Code PIN d’Accès'],
    ['PIN Acceso', 'Access PIN', 'PIN de Acesso', 'Code PIN'],
    ['ADMIN (Control Total)', 'ADMIN (Full Access)', 'ADMIN (Controle Total)', 'ADMIN (Contrôle Total)'],
    ['CAJERO (Solo Ventas POS)', 'CASHIER (POS Sales Only)', 'CAIXA (Apenas Vendas PDV)', 'CAISSIER (Ventes PDV Uniquement)'],
    ['ALMACÉN (Inventario & Proveedores)', 'WAREHOUSE (Inventory & Suppliers)', 'ESTOQUE (Inventário e Fornecedores)', 'ENTREPÔT (Stock & Fournisseurs)'],
    ['INVENTARIO (Solo Stock)', 'INVENTORY (Stock Only)', 'ESTOQUE (Apenas Estoque)', 'INVENTAIRE (Stock Uniquement)'],
    ['SUPERVISOR (POS + Inventario + Cortes)', 'SUPERVISOR (POS + Inventory + Cash Close)', 'SUPERVISOR (PDV + Estoque + Fechamento)', 'SUPERVISEUR (PDV + Stock + Clôture)'],
    ['SUPERVISOR (POS + Stock)', 'SUPERVISOR (POS + Stock)', 'SUPERVISOR (PDV + Estoque)', 'SUPERVISEUR (PDV + Stock)'],
    ['Administrador Principal', 'Master Administrator', 'Administrador Principal', 'Administrateur Principal'],
    ['Administrador Principal (ADMIN)', 'Master Administrator (ADMIN)', 'Administrador Principal (ADMIN)', 'Administrateur Principal (ADMIN)'],
    ['Admin Principal', 'Master Admin', 'Admin Principal', 'Admin Principal'],
    ['Cajero Turno 1', 'Shift 1 Cashier', 'Caixa Turno 1', 'Caissier Équipe 1'],
    ['Cajero Turno 1 (CAJERO)', 'Shift 1 Cashier (CASHIER)', 'Caixa Turno 1 (CAIXA)', 'Caissier Équipe 1 (CAISSIER)'],
    ['Encargado Almacén', 'Warehouse Manager', 'Encarregado de Estoque', 'Responsable Entrepôt'],
    ['Encargado Almacén (INVENTARIO)', 'Warehouse Manager (INVENTORY)', 'Encarregado de Estoque (ESTOQUE)', 'Responsable Entrepôt (INVENTAIRE)'],
    ['Supervisor General', 'General Supervisor', 'Supervisor Geral', 'Superviseur Général'],
    ['Supervisor General (SUPERVISOR)', 'General Supervisor (SUPERVISOR)', 'Supervisor Geral (SUPERVISOR)', 'Superviseur Général (SUPERVISEUR)'],
    ['Restaurar icono original', 'Restore default icon', 'Restaurar ícone original', 'Restaurer l’icône par défaut'],
    ['Quitar logo', 'Remove logo', 'Remover logo', 'Supprimer le logo'],
    ['🛍️ Tienda / Minimarket / Retail', '🛍️ Retail Store / Minimarket', '🛍️ Loja / Minimercado / Varejo', '🛍️ Boutique / Supérette / Détail'],
    ['💊 Farmacia / Droguería', '💊 Pharmacy / Drugstore', '💊 Farmácia / Drogaria', '💊 Pharmacie / Parapharmacie'],
    ['🍔 Restaurante / Cafetería / Bar', '🍔 Restaurant / Cafe / Bar', '🍔 Restaurante / Cafeteria / Bar', '🍔 Restaurant / Café / Bar'],
    ['💈 Barbería / Salón de Belleza', '💈 Barbershop / Beauty Salon', '💈 Barbearia / Salão de Beleza', '💈 Barbier / Salon de Beauté'],
    ['⚡ Servicios & Suministros', '⚡ Services & Supplies', '⚡ Serviços e Suprimentos', '⚡ Services & Fournitures'],
    ['Tienda / Retail', 'Retail Store', 'Loja / Varejo', 'Boutique / Détail'],
    ['Tienda / Retail · Licencia 4 Usuarios', 'Retail Store · 4-User License', 'Loja / Varejo · Licença 4 Usuários', 'Boutique / Détail · Licence 4 Utilisateurs'],
    ['Moneda del Sistema (Global — USD Predeterminado)', 'System Currency (Global — USD Default)', 'Moeda do Sistema (Global — USD Padrão)', 'Devise du Système (Global — USD par Défaut)'],
    ['💵 Moneda del Sistema (USD Predeterminado)', '💵 System Currency (USD Default)', '💵 Moeda do Sistema (USD Padrão)', '💵 Devise du Système (USD par Défaut)'],
    ['Moneda del Sistema (Global — Predeterminado USD)', 'System Currency (Global — USD Default)', 'Moeda do Sistema (Global — USD Padrão)', 'Devise du Système (Global — USD par Défaut)'],
    ['Moneda Principal del Sistema (Predeterminado USD)', 'Primary System Currency (USD Default)', 'Moeda Principal do Sistema (USD Padrão)', 'Devise Principale du Système (USD par Défaut)'],
    ['$ USD — Dólar Estadounidense (Predeterminado)', '$ USD — US Dollar (Default)', '$ USD — Dólar Americano (Padrão)', '$ USD — Dollar Américain (Par défaut)'],
    ['🌎 País del Negocio', '🌎 Business Country', '🌎 País do Negócio', '🌎 Pays de l’Entreprise'],
    ['🌎 País de la Clínica', '🌎 Clinic Country', '🌎 País da Clínica', '🌎 Pays de la Clinique'],
    ['🌎 País de la Empresa', '🌎 Company Country', '🌎 País da Empresa', '🌎 Pays de l’Entreprise'],
    ['🏙️ Ciudad / Región', '🏙️ City / Region', '🏙️ Cidade / Região', '🏙️ Ville / Région'],
    ['⏰ Zona Horaria (Fecha & Hora)', '⏰ Timezone (Date & Time)', '⏰ Fuso Horário (Data e Hora)', '⏰ Fuseau Horaire (Date & Heure)'],
    ['⏰ Zona Horaria (Citas & Finanzas)', '⏰ Timezone (Appointments & Finance)', '⏰ Fuso Horário (Consultas e Finanças)', '⏰ Fuseau Horaire (Rendez-vous & Finances)'],
    ['⏰ Zona Horaria (Fecha & Leads)', '⏰ Timezone (Date & Leads)', '⏰ Fuso Horário (Data e Leads)', '⏰ Fuseau Horaire (Date & Prospects)'],
    ['% Impuesto (IVA / ISV / IGV)', '% Tax (VAT / Sales Tax)', '% Imposto (ICMS / IVA)', '% Taxe (TVA)'],
    ['Mensaje al Pie del Ticket / Factura', 'Receipt / Invoice Footer Message', 'Mensagem de Rodapé do Cupom / Fatura', 'Message de Pied de Ticket / Facture'],
    ['Copia de Seguridad Local (Offline Database)', 'Local Database Backup (Offline JSON)', 'Backup Local do Banco de Dados (JSON)', 'Sauvegarde Locale de la Base (JSON)'],
    ['Descarga o restaura todos tus productos, ventas y configuraciones en un archivo seguro.', 'Download or restore all your products, sales, and settings in a secure backup file.', 'Baixe ou restaure todos os seus produtos, vendas e configurações em um arquivo seguro.', 'Téléchargez ou restaurez tous vos produits, ventes et paramètres dans un fichier sécurisé.'],
    ['⬇️ Exportar Respaldo (.JSON)', '⬇️ Export Backup (.JSON)', '⬇️ Exportar Backup (.JSON)', '⬇️ Exporter Sauvegarde (.JSON)'],
    ['⬆️ Restaurar Respaldo', '⬆️ Restore Backup', '⬆️ Restaurar Backup', '⬆️ Restaurer Sauvegarde'],
    ['✓ Guardado automático', '✓ Auto-saved', '✓ Salvo automaticamente', '✓ Enregistrement automatique'],
    ['Bebidas', 'Beverages', 'Bebidas', 'Boissons'],
    ['Alimentos', 'Food & Meals', 'Alimentos', 'Alimentation'],
    ['Servicios', 'Services', 'Serviços', 'Services'],
    ['Salud & Cuidado', 'Health & Personal Care', 'Saúde e Cuidados', 'Santé & Soins'],
    ['Tecnología', 'Technology', 'Tecnologia', 'Technologie'],
    ['Tienda / Ropa', 'Apparel & Retail', 'Moda e Varejo', 'Vêtements & Détail'],
    ['Insumos', 'Supplies', 'Insumos', 'Fournitures'],
    ['Servicios Básicos', 'Utilities', 'Serviços Básicos', 'Services Publics'],
    ['Servicios (Luz/Agua/Internet)', 'Utilities (Power/Water/Internet)', 'Serviços (Luz/Água/Internet)', 'Services (Électricité/Eau/Internet)'],
    ['Alquiler / Local', 'Rent / Premises', 'Aluguel / Imóvel', 'Loyer / Local'],
    ['Nómina / Comisiones', 'Payroll / Commissions', 'Folha / Comissões', 'Paie / Commissions'],
    ['Nómina / Personal', 'Payroll / Staff', 'Folha / Pessoal', 'Paie / Personnel'],
    ['Caja Chica', 'Petty Cash', 'Caixa Pequeno', 'Petite Caisse'],
    ['Caja Chica / Servicios', 'Petty Cash / Utilities', 'Caixa Pequeno / Serviços', 'Petite Caisse / Services'],
    ['Mercancía / Proveedores', 'Merchandise / Suppliers', 'Mercadorias / Fornecedores', 'Marchandises / Fournisseurs'],
    ['📦 Mercancía / Inventario General', '📦 Merchandise / General Inventory', '📦 Mercadoria / Estoque Geral', '📦 Marchandise / Stock Général'],
    ['🧴 Insumos & Empaques', '🧴 Supplies & Packaging', '🧴 Insumos e Embalagens', '🧴 Fournitures & Emballages'],
    ['Insumos & Operación', 'Supplies & Operations', 'Insumos e Operação', 'Fournitures & Opérations'],
    ['Perecederos / Alimentos / Farmacia', 'Perishables / Food / Pharmacy', 'Perecíveis / Alimentos / Farmácia', 'Périssables / Alimentation / Pharmacie'],
    ['Perecederos', 'Perishables', 'Perecíveis', 'Périssables'],
    ['Farmacia', 'Pharmacy', 'Farmácia', 'Pharmacie'],
    ['Entrar al Sistema →', 'Sign In to System →', 'Entrar no Sistema →', 'Accéder au Système →'],
    ['Acceder a la Suite →', 'Sign In to Suite →', 'Acessar a Suíte →', 'Accéder à la Suite →'],
    ['Entrar al CRM →', 'Sign In to CRM →', 'Entrar no CRM →', 'Accéder au CRM →'],
    ['Ingresa tu PIN (Ej: 1234)', 'Enter your PIN (Ex: 1234)', 'Digite seu PIN (Ex: 1234)', 'Saisissez votre PIN (Ex : 1234)'],
    ['+ Agendar Nueva Cita / Reserva', '+ Schedule New Appointment', '+ Agendar Nova Consulta', '+ Planifier Nouveau Rendez-vous'],
    ['+ Nueva Consulta', '+ New Consultation', '+ Nova Consulta', '+ Nouvelle Consultation'],
    ['+ Nuevo Expediente', '+ New Medical Record', '+ Novo Prontuário', '+ Nouveau Dossier Patient'],
    ['🏥 + Registrar Proveedor Médico', '🏥 + Register Medical Supplier', '🏥 + Cadastrar Fornecedor Médico', '🏥 + Ajouter Fournisseur Médical'],
    ['+ Nuevo Proveedor Médico', '+ New Medical Supplier', '+ Novo Fornecedor Médico', '+ Nouveau Fournisseur Médical'],
    ['➕ Registrar Ingreso Clínico', '➕ Record Clinical Income', '➕ Registrar Receita Clínica', '➕ Enregistrer Revenu Clinique'],
    ['➕ Registrar Ingreso Clínico (Consulta / Procedimiento)', '➕ Record Clinical Income (Consultation / Procedure)', '➕ Registrar Receita Clínica (Consulta / Procedimento)', '➕ Enregistrer Revenu Clinique (Consultation / Acte)'],
    ['💸 Registrar Gasto / Compra Insumos', '💸 Record Expense / Supplies Purchase', '💸 Registrar Despesa / Compra de Insumos', '💸 Enregistrer Dépense / Achat Fournitures'],
    ['💸 Registrar Gasto / Compra de Insumos Clínicos', '💸 Record Clinical Supplies Expense / Purchase', '💸 Registrar Despesa / Compra de Insumos Clínicos', '💸 Enregistrer Dépense / Achat Médical'],
    ['📥 Descargar Agenda Excel', '📥 Download Schedule Excel', '📥 Baixar Agenda Excel', '📥 Télécharger l’Agenda Excel'],
    ['📊 Reporte Ingresos/Gastos Excel', '📊 Income/Expenses Excel Report', '📊 Relatório Receitas/Despesas Excel', '📊 Rapport Revenus/Dépenses Excel'],
    ['Citas en Rango', 'Appointments in Range', 'Consultas no Período', 'Rendez-vous sur la Période'],
    ['Citas Confirmadas', 'Confirmed Appointments', 'Consultas Confirmadas', 'Rendez-vous Confirmés'],
    ['En Sala / Pendientes', 'In Waiting Room / Pending', 'Na Sala / Pendentes', 'En Salle d’Attente / En Attente'],
    ['Recordatorios Enviados', 'Reminders Sent', 'Lembretes Enviados', 'Rappels Envoyés'],
    ['Recordatorios (WA/SMS/Mail)', 'Reminders (WA/SMS/Email)', 'Lembretes (WA/SMS/E-mail)', 'Rappels (WA/SMS/E-mail)'],
    ['Ingresos Clínicos (Rango)', 'Clinical Revenue (Range)', 'Receitas Clínicas (Período)', 'Revenus Cliniques (Période)'],
    ['Gastos (Insumos, Lab, Operación)', 'Expenses (Supplies, Lab, Ops)', 'Despesas (Insumos, Lab, Operação)', 'Dépenses (Fournitures, Labo, Opérations)'],
    ['Gastos / Balance Neto', 'Expenses / Net Balance', 'Despesas / Balanço Líquido', 'Dépenses / Solde Net'],
    ['Cuentas Pendientes (CxC / CxP)', 'Pending Accounts (AR / AP)', 'Contas Pendentes (AR / AP)', 'Comptes en Attente (Créances / Dettes)'],
    ['Utilidad Neta de la Clínica', 'Clinic Net Profit', 'Lucro Líquido da Clínica', 'Bénéfice Net de la Clinique'],
    ['Ingresos − Gastos', 'Income − Expenses', 'Receitas − Despesas', 'Revenus − Dépenses'],
    ['Ingresos - Gastos', 'Income - Expenses', 'Receitas - Despesas', 'Revenus - Dépenses'],
    ['Agenda, Citas & Reservas', 'Appointments & Bookings Schedule', 'Agenda, Consultas e Reservas', 'Agenda, Rendez-vous & Réservations'],
    ['Paciente / Cliente', 'Patient / Client', 'Paciente / Cliente', 'Patient / Client'],
    ['Especialidad / Servicio', 'Specialty / Service', 'Especialidade / Serviço', 'Spécialité / Service'],
    ['Profesional', 'Practitioner', 'Profissional', 'Praticien'],
    ['Profesional Asignado', 'Assigned Practitioner', 'Profissional Atribuído', 'Praticien Assigné'],
    ['Motivo de la Cita / Observación', 'Appointment Reason / Notes', 'Motivo da Consulta / Observação', 'Motif du Rendez-vous / Note'],
    ['Estado Cita', 'Status', 'Status', 'Statut'],
    ['Recordatorio', 'Reminder', 'Lembrete', 'Rappel'],
    ['Confirmada ✅', 'Confirmed ✅', 'Confirmada ✅', 'Confirmé ✅'],
    ['En Sala ⏳', 'In Waiting Room ⏳', 'Na Sala ⏳', 'En Salle ⏳'],
    ['Atendida 🩺', 'Completed 🩺', 'Atendida 🩺', 'Terminé 🩺'],
    ['Agendada', 'Scheduled', 'Agendada', 'Planifié'],
    ['✓ Enviado', '✓ Sent', '✓ Enviado', '✓ Envoyé'],
    ['📲 Recordar', '📲 Remind', '📲 Lembrar', '📲 Rappeler'],
    ['🩺 Pasar a Consulta', '🩺 Start Consultation', '🩺 Iniciar Consulta', '🩺 Passer en Consultation'],
    ['Plantilla Inteligente de Recordatorio', 'Smart Reminder Template', 'Modelo Inteligente de Lembrete', 'Modèle Intelligent de Rappel'],
    ['REDUCCIÓN DEL 90% DE AUSENTISMO', '90% NO-SHOW REDUCTION', 'REDUÇÃO DE 90% NAS FALTAS', 'RÉDUCTION DE 90 % DES ABSENCES'],
    ['Variables: {paciente}, {fecha}, {hora}, {especialidad}, {clinica}', 'Variables: {paciente}, {fecha}, {hora}, {especialidad}, {clinica}', 'Variáveis: {paciente}, {fecha}, {hora}, {especialidad}, {clinica}', 'Variables : {paciente}, {fecha}, {hora}, {especialidad}, {clinica}'],
    ['📲 WhatsApp', '📲 WhatsApp', '📲 WhatsApp', '📲 WhatsApp'],
    ['💬 SMS', '💬 SMS', '💬 SMS', '💬 SMS'],
    ['✉️ Correo', '✉️ Email', '✉️ E-mail', '✉️ E-mail'],
    ['💰 Ver Módulo de Finanzas Clínicas (Ingresos y Gastos) →', '💰 View Clinical Finance Module (Income & Expenses) →', '💰 Ver Módulo de Finanças Clínicas (Receitas e Despesas) →', '💰 Voir le Module Finances Cliniques (Revenus & Dépenses) →'],
    ['🔍 Buscar expediente por nombre, DNI o teléfono...', '🔍 Search patient record by name, ID, or phone...', '🔍 Buscar prontuário por nome, CPF ou telefone...', '🔍 Rechercher dossier par nom, ID ou téléphone...'],
    ['📄 Ver Historial / Receta', '📄 View History / Prescription', '📄 Ver Histórico / Receita', '📄 Voir Historique / Ordonnance'],
    ['Alergias / Alertas:', 'Allergies / Alerts:', 'Alergias / Alertas:', 'Allergies / Alertes :'],
    ['Alergias / Alertas Médicas o Notas Importantes', 'Medical Allergies / Alerts or Important Notes', 'Alergias / Alertas Médicos ou Notas Importantes', 'Allergies / Alertes Médicales ou Notes Importantes'],
    ['Ninguna conocida', 'None known', 'Nenhuma conhecida', 'Aucune connue'],
    ['Seleccionar Paciente / Expediente', 'Select Patient / Medical Record', 'Selecionar Paciente / Prontuário', 'Sélectionner Patient / Dossier'],
    ['Categoría / Especialidad', 'Category / Specialty', 'Categoria / Especialidade', 'Catégorie / Spécialité'],
    ['Presión Arterial / FC / Temp', 'Blood Pressure / HR / Temp', 'Pressão Arterial / FC / Temp', 'Tension Artérielle / FC / Temp'],
    ['Datos Específicos de Especialidad', 'Specialty-Specific Clinical Data', 'Dados Específicos da Especialidade', 'Données Spécifiques à la Spécialité'],
    ['Motivo de Consulta, Evolución y Examen Físico', 'Chief Complaint, Progress & Physical Exam', 'Motivo da Consulta, Evolução e Exame Físico', 'Motif de Consultation, Évolution & Examen Clinique'],
    ['Diagnóstico (CIE-10) / Evaluación Técnica', 'Diagnosis (ICD-10) / Technical Assessment', 'Diagnóstico (CID-10) / Avaliação Técnica', 'Diagnostic (CIM-10) / Évaluation Technique'],
    ['Rp / Receta Médica, Indicaciones y Tratamiento (Aparecerá en la Receta Imprimible)', 'Rx / Prescription, Instructions & Treatment (Appears on Printable Prescription)', 'Rx / Receita Médica, Indicações e Tratamento (Aparecerá na Receita Imprimível)', 'Ordonnance Médicale, Indications & Traitement (Apparaît sur l’Ordonnance Imprimable)'],
    ['🖨️ Guardar en Expediente y Generar Receta Imprimible', '🖨️ Save to Record & Generate Printable Prescription', '🖨️ Salvar no Prontuário e Gerar Receita Imprimível', '🖨️ Enregistrer au Dossier & Générer l’Ordonnance'],
    ['🩺 DOCUMENTO CLÍNICO / RECETA OFICIAL', '🩺 CLINICAL DOCUMENT / OFFICIAL PRESCRIPTION', '🩺 DOCUMENTO CLÍNICO / RECEITA OFICIAL', '🩺 DOCUMENT CLINIQUE / ORDONNANCE OFFICIELLE'],
    ['📋 Historial de Ingresos, Gastos y Cuentas por Fecha', '📋 Income, Expenses & Accounts History by Date', '📋 Histórico de Receitas, Despesas e Contas por Data', '📋 Historique des Revenus, Dépenses & Comptes par Date'],
    ['Todos los Movimientos', 'All Transactions', 'Todos os Movimentos', 'Tous les Mouvements'],
    ['Solo Ingresos (Consultas/Tratamientos)', 'Income Only (Consultations/Treatments)', 'Apenas Receitas (Consultas/Tratamentos)', 'Revenus Uniquement (Consultations/Soins)'],
    ['Solo Gastos (Insumos/Laboratorio/Operación)', 'Expenses Only (Supplies/Lab/Ops)', 'Apenas Despesas (Insumos/Laboratório/Operação)', 'Dépenses Uniquement (Fournitures/Labo/Opérations)'],
    ['Cuentas por Cobrar (Pacientes/Seguros)', 'Accounts Receivable (Patients/Insurance)', 'Contas a Receber (Pacientes/Seguros)', 'Créances Clients (Patients/Assurances)'],
    ['Cuentas por Pagar (Proveedores/Laboratorios)', 'Accounts Payable (Suppliers/Labs)', 'Contas a Pagar (Fornecedores/Laboratórios)', 'Dettes Fournisseurs (Fournisseurs/Labos)'],
    ['Concepto / Tratamiento / Insumo', 'Concept / Treatment / Supply', 'Conceito / Tratamento / Insumo', 'Concept / Traitement / Fourniture'],
    ['Paciente / Proveedor', 'Patient / Supplier', 'Paciente / Fornecedor', 'Patient / Fournisseur'],
    ['Categoría / Giro Clínico', 'Category / Clinical Area', 'Categoria / Área Clínica', 'Catégorie / Secteur Clinique'],
    ['Método / Estado', 'Method / Status', 'Método / Status', 'Méthode / Statut'],
    ['Monto / Saldo', 'Amount / Balance', 'Valor / Saldo', 'Montant / Solde'],
    ['INGRESO', 'INCOME', 'RECEITA', 'REVENU'],
    ['GASTO', 'EXPENSE', 'DESPESA', 'DÉPENSE'],
    ['🏥 Directorio de Proveedores Médicos, Laboratorios e Insumos', '🏥 Medical Suppliers, Labs & Supplies Directory', '🏥 Diretório de Fornecedores Médicos, Laboratórios e Insumos', '🏥 Annuaire des Fournisseurs Médicaux, Laboratoires & Fournitures'],
    ['Proveedores asignados por categoría clínica para selección rápida en Gastos, Compras y Cuentas por Pagar.', 'Suppliers assigned by clinical category for quick selection in Expenses, Purchases, and Accounts Payable.', 'Fornecedores atribuídos por categoria clínica para seleção rápida em Despesas, Compras e Contas a Pagar.', 'Fournisseurs classés par catégorie clinique pour sélection rapide dans Dépenses, Achats et Dettes.'],
    ['🔍 Buscar laboratorio, distribuidora o rubro...', '🔍 Search lab, distributor, or category...', '🔍 Buscar laboratório, distribuidora ou categoria...', '🔍 Rechercher laboratoire, distributeur ou catégorie...'],
    ['Proveedor Médico / Laboratorio', 'Medical Supplier / Lab', 'Fornecedor Médico / Laboratório', 'Fournisseur Médical / Laboratoire'],
    ['Categoría Clínica Asignada', 'Assigned Clinical Category', 'Categoria Clínica Atribuída', 'Catégorie Clinique Assignée'],
    ['RUC / Registro Sanitario', 'Tax ID / Health License', 'CNPJ / Registro Sanitário', 'SIRET / Agrément Sanitaire'],
    ['Visitador Médico / Contacto', 'Medical Rep / Contact', 'Representante Médico / Contato', 'Visiteur Médical / Contact'],
    ['Control de Accesos (1 Principal + 3 Secundarios)', 'Access Control (1 Master + 3 Secondary Users)', 'Controle de Acesso (1 Principal + 3 Secundários)', 'Contrôle d’Accès (1 Principal + 3 Secondaires)'],
    ['Nombre / Especialista', 'Name / Specialist', 'Nome / Especialista', 'Nom / Spécialiste'],
    ['ADMIN (Director Total)', 'ADMIN (Medical Director - Full Access)', 'ADMIN (Diretor Médico - Controle Total)', 'ADMIN (Directeur Médical - Accès Total)'],
    ['DOCTOR / ESPECIALISTA', 'DOCTOR / SPECIALIST', 'MÉDICO / ESPECIALISTA', 'MÉDECIN / SPÉCIALISTE'],
    ['RECEPCIÓN & CITAS', 'FRONT-DESK & APPOINTMENTS', 'RECEPÇÃO E AGENDAMENTO', 'RÉCEPTION & RENDEZ-VOUS'],
    ['ENFERMERÍA / ASISTENTE', 'NURSING / MEDICAL ASSISTANT', 'ENFERMAGEM / ASSISTENTE', 'SOINS INFIRMIERS / ASSISTANT'],
    ['🏥 Centro Médico Multiespecialidad', '🏥 Multi-Specialty Medical Center', '🏥 Centro Médico Multiespecialidade', '🏥 Centre Médical Multispécialité'],
    ['Centro Médico Multiespecialidad', 'Multi-Specialty Medical Center', 'Centro Médico Multiespecialidade', 'Centre Médical Multispécialité'],
    ['Centro Médico Multiespecialidad · Licencia 4 Usuarios', 'Multi-Specialty Medical Center · 4-User License', 'Centro Médico Multiespecialidade · Licença 4 Usuários', 'Centre Médical Multispécialité · Licence 4 Utilisateurs'],
    ['🦷 Clínica Dental / Odontología', '🦷 Dental Clinic / Dentistry', '🦷 Clínica Odontológica / Odontologia', '🦷 Clinique Dentaire / Dentisterie'],
    ['Clínica Dental', 'Dental Clinic', 'Clínica Odontológica', 'Clinique Dentaire'],
    ['👶 Clínica Pediátrica', '👶 Pediatric Clinic', '👶 Clínica Pediátrica', '👶 Clinique Pédiatrique'],
    ['👶 Pediatría', '👶 Pediatrics', '👶 Pediatria', '👶 Pédiatrie'],
    ['Pediatría', 'Pediatrics', 'Pediatria', 'Pédiatrie'],
    ['🤰 Ginecología y Obstetricia', '🤰 OB/GYN (Gynecology & Obstetrics)', '🤰 Ginecologia e Obstetrícia', '🤰 Gynécologie & Obstétrique'],
    ['Ginecología', 'Gynecology', 'Ginecologia', 'Gynécologie'],
    ['🩺 Medicina Interna & Oncología', '🩺 Internal Medicine & Oncology', '🩺 Medicina Interna e Oncologia', '🩺 Médecine Interne & Oncologie'],
    ['🩺 Medicina Interna / General', '🩺 Internal / General Medicine', '🩺 Medicina Interna / Geral', '🩺 Médecine Interne / Générale'],
    ['Medicina Interna', 'Internal Medicine', 'Medicina Interna', 'Médecine Interne'],
    ['🎗️ Oncología', '🎗️ Oncology', '🎗️ Oncologia', '🎗️ Oncologie'],
    ['Oncología', 'Oncology', 'Oncologia', 'Oncologie'],
    ['💇‍♀️ Salón de Belleza & Estética', '💇‍♀️ Beauty Salon & Aesthetics', '💇‍♀️ Salão de Beleza e Estética', '💇‍♀️ Salon de Beauté & Esthétique'],
    ['🔧 Taller Mecánico Automotriz', '🔧 Auto Repair Workshop', '🔧 Oficina Mecânica Automotiva', '🔧 Garage Automobile'],
    ['💼 Firma de Consultoría & Reservas', '💼 Consulting Firm & Bookings', '💼 Consultoria e Agendamentos', '💼 Cabinet de Conseil & Réservations'],
    ['Registro Sanitario / Colegiado / NIT', 'Health License / Medical Board / Tax ID', 'Registro Sanitário / CRM / CNPJ', 'N° RPPS / Agrément / SIRET'],
    ['Teléfono / WhatsApp de Citas', 'Appointments Phone / WhatsApp', 'Telefone / WhatsApp de Agendamento', 'Téléphone / WhatsApp des Rendez-vous'],
    ['Correo de Notificaciones', 'Notifications Email', 'E-mail de Notificações', 'E-mail de Notifications'],
    ['Dirección del Consultorio / Negocio', 'Clinic / Office Street Address', 'Endereço do Consultório / Clínica', 'Adresse du Cabinet / Clinique'],
    ['+ Captar Nuevo Lead / Trato', '+ Capture New Lead / Deal', '+ Captar Novo Lead / Negócio', '+ Capturer Nouveau Prospect'],
    ['📥 Descargar Leads Excel', '📥 Download Leads Excel', '📥 Baixar Leads Excel', '📥 Télécharger Prospects Excel'],
    ['Leads en Rango', 'Leads in Range', 'Leads no Período', 'Prospects sur la Période'],
    ['Valor en Negociación', 'Pipeline Value in Negotiation', 'Valor em Negociação', 'Valeur en Négociation'],
    ['Cotizaciones Emitidas', 'Issued Quotations', 'Orçamentos Emitidos', 'Devis Émis'],
    ['Tratos Ganados', 'Won Deals', 'Negócios Fechados', 'Affaires Gagnées'],
    ['Ingresos Cobrados (Rango)', 'Collected Revenue (Range)', 'Receitas Recebidas (Período)', 'Revenus Encaissés (Période)'],
    ['Gastos & Ads (Rango)', 'Expenses & Ads (Range)', 'Despesas e Anúncios (Período)', 'Dépenses & Publicité (Période)'],
    ['Gastos / Margen Neto', 'Expenses / Net Margin', 'Despesas / Margem Líquida', 'Dépenses / Marge Nette'],
    ['Por Cobrar (CxC)', 'Receivables (AR)', 'A Receber (AR)', 'À Encaisser (Créances)'],
    ['Por Pagar (CxP)', 'Payables (AP)', 'A Pagar (AP)', 'À Payer (Dettes)'],
    ['Margen Neto', 'Net Margin', 'Margem Líquida', 'Marge Nette'],
    ['Nuevo Lead', 'New Lead', 'Novo Lead', 'Nouveau Prospect'],
    ['Contactado', 'Contacted', 'Contatado', 'Contacté'],
    ['Cotización Enviada', 'Quotation Sent', 'Orçamento Enviado', 'Devis Envoyé'],
    ['En Negociación', 'In Negotiation', 'Em Negociação', 'En Négociation'],
    ['Cerrado Ganado', 'Closed Won', 'Fechado Ganho', 'Gagné'],
    ['📑 Cotizar', '📑 Quote', '📑 Orçar', '📑 Devis'],
    ['💰 Ver Módulo de Finanzas Comerciales (Ingresos y Gastos) →', '💰 View Commercial Finance Module (Income & Expenses) →', '💰 Ver Módulo de Finanças Comerciais (Receitas e Despesas) →', '💰 Voir le Module Finances Commerciales (Revenus & Dépenses) →'],
    ['📥 Exportar Base de Datos (CSV/Excel)', '📥 Export Database (CSV/Excel)', '📥 Exportar Base de Dados (CSV/Excel)', '📥 Exporter la Base Clients (CSV/Excel)'],
    ['Cliente / Empresa', 'Client / Company', 'Cliente / Empresa', 'Client / Entreprise'],
    ['Contacto (WA / Email)', 'Contact (WA / Email)', 'Contato (WA / E-mail)', 'Contact (WA / E-mail)'],
    ['Origen', 'Source', 'Origem', 'Origine'],
    ['Origen del Lead', 'Lead Source', 'Origem do Lead', 'Origine du Prospect'],
    ['Necesidad / Proyecto Solicitado', 'Requested Project / Need', 'Necessidade / Projeto Solicitado', 'Besoin / Projet Demandé'],
    ['Valor Estimado ($)', 'Estimated Value ($)', 'Valor Estimado ($)', 'Valeur Estimée ($)'],
    ['Etapa Actual', 'Current Stage', 'Etapa Atual', 'Étape Actuelle'],
    ['1. Bienvenida', '1. Welcome', '1. Boas-vindas', '1. Bienvenue'],
    ['2. Seguimiento', '2. Follow-Up', '2. Acompanhamento', '2. Relance'],
    ['3. Cierre', '3. Closing', '3. Fechamento', '3. Clôture'],
    ['Disparar Automatización WhatsApp', 'Trigger WhatsApp Automation', 'Disparar Automação WhatsApp', 'Lancer l’Automatisation WhatsApp'],
    ['Seleccionar Cliente / Lead', 'Select Client / Lead', 'Selecionar Cliente / Lead', 'Sélectionner Client / Prospect'],
    ['Validez de Oferta', 'Offer Validity', 'Validade da Proposta', 'Validité de l’Offre'],
    ['Concepto / Servicio / Productos Cotizados', 'Quoted Concept / Service / Products', 'Conceito / Serviço / Produtos Orçados', 'Concept / Service / Produits Devisés'],
    ['Monto Total Cotizado', 'Total Quoted Amount', 'Valor Total Orçado', 'Montant Total du Devis'],
    ['Notas / Garantía / Condiciones de Pago', 'Notes / Warranty / Payment Terms', 'Notas / Garantia / Condições de Pagamento', 'Notes / Garantie / Conditions de Paiement'],
    ['🖨️ Crear Cotización y Ver PDF Imprimible', '🖨️ Create Quotation & View Printable PDF', '🖨️ Criar Orçamento e Ver PDF Imprimível', '🖨️ Créer le Devis & Voir le PDF Imprimable'],
    ['📑 COTIZACIÓN OFICIAL LISTA', '📑 OFFICIAL QUOTATION READY', '📑 ORÇAMENTO OFICIAL PRONTO', '📑 DEVIS OFFICIEL PRÊT'],
    ['Cotización #', 'Quotation #', 'Orçamento #', 'Devis N°'],
    ['Valor', 'Value', 'Valor', 'Valeur'],
    ['Enviada', 'Sent', 'Enviado', 'Envoyé'],
    ['📄 Ver PDF / WA', '📄 View PDF / WA', '📄 Ver PDF / WA', '📄 Voir PDF / WA'],
    ['+ Registrar Ingreso / Cierre', '+ Record Income / Deal Closing', '+ Registrar Receita / Fechamento', '+ Enregistrer Revenu / Vente'],
    ['+ Registrar Gasto / Ads', '+ Record Expense / Ads', '+ Registrar Despesa / Anúncios', '+ Enregistrer Dépense / Pub'],
    ['+ Nuevo Proveedor B2B', '+ New B2B Supplier / Partner', '+ Novo Fornecedor B2B', '+ Nouveau Fournisseur B2B'],
    ['🏢 + Registrar Proveedor / Partner', '🏢 + Register B2B Supplier / Partner', '🏢 + Cadastrar Fornecedor / Parceiro', '🏢 + Ajouter Fournisseur / Partenaire'],
    ['Registra cobros de proyectos/igualas, inversión en Ads, comisiones de venta, software y saldos pendientes.', 'Record project/retainer collections, Ad spend, sales commissions, SaaS subscriptions, and pending balances.', 'Registre recebimentos de projetos/retainers, investimento em Ads, comissões, software e saldos pendentes.', 'Enregistrez encaissements projets, budget pub, commissions commerciales, logiciels SaaS et soldes.'],
    ['Desde Fecha', 'From Date', 'Data Inicial', 'Date Début'],
    ['Hasta Fecha', 'To Date', 'Data Final', 'Date Fin'],
    ['💵 Ingresos (Cierres / Igualas)', '💵 Income (Closings / Retainers)', '💵 Receitas (Fechamentos / Retainers)', '💵 Revenus (Ventes / Abonnements)'],
    ['💸 Gastos (Ads / Comisiones / SaaS)', '💸 Expenses (Ads / Commissions / SaaS)', '💸 Despesas (Ads / Comissões / SaaS)', '💸 Dépenses (Pub / Commissions / SaaS)'],
    ['📥 Cuentas por Cobrar (Clientes)', '📥 Accounts Receivable (Clients)', '📥 Contas a Receber (Clientes)', '📥 Créances Clients'],
    ['📤 Cuentas por Pagar (Proveedores)', '📤 Accounts Payable (Suppliers)', '📤 Contas a Pagar (Fornecedores)', '📤 Dettes Fournisseurs'],
    ['Concepto / Cliente / Proveedor', 'Concept / Client / Supplier', 'Conceito / Cliente / Fornecedor', 'Concept / Client / Fournisseur'],
    ['Categoría Comercial', 'Commercial Category', 'Categoria Comercial', 'Catégorie Commerciale'],
    ['Categoría Comercial Asignada', 'Assigned Commercial Category', 'Categoria Comercial Atribuída', 'Catégorie Commerciale Assignée'],
    ['🏢 Directorio de Proveedores B2B, Plataformas Ads, SaaS & Partners', '🏢 B2B Suppliers, Ad Platforms, SaaS & Partners Directory', '🏢 Diretório de Fornecedores B2B, Plataformas de Ads, SaaS e Parceiros', '🏢 Annuaire Fournisseurs B2B, Plateformes Pub, SaaS & Partenaires'],
    ['Proveedores asignados por categoría comercial para auto-completar al registrar Gastos, Compras de Licencias o Cuentas por Pagar.', 'Suppliers assigned by commercial category for autocomplete when recording Expenses, License Purchases, or Accounts Payable.', 'Fornecedores atribuídos por categoria comercial para preenchimento rápido em Despesas, Licenças e Contas a Pagar.', 'Fournisseurs classés par catégorie commerciale pour saisie rapide dans Dépenses, Licences et Dettes.'],
    ['🔍 Buscar proveedor, plataforma o RUC...', '🔍 Search supplier, platform, or Tax ID...', '🔍 Buscar fornecedor, plataforma ou CNPJ...', '🔍 Rechercher fournisseur, plateforme ou SIRET...'],
    ['Proveedor / Plataforma / Partner', 'Supplier / Platform / Partner', 'Fornecedor / Plataforma / Parceiro', 'Fournisseur / Plateforme / Partenaire'],
    ['ID Fiscal / RUC / VAT', 'Tax ID / EIN / VAT', 'CNPJ / NIF / VAT', 'SIRET / N° TVA'],
    ['Contacto / Ejecutivo', 'Contact / Account Executive', 'Contato / Executivo', 'Contact / Responsable'],
    ['Servicio / Suministro', 'Service / Supply', 'Serviço / Fornecimento', 'Service / Prestation'],
    ['Equipo de Ventas y Roles (1 Principal + 3 Ejecutivos)', 'Sales Team & Roles (1 Master + 3 Executives)', 'Equipe de Vendas e Perfis (1 Principal + 3 Executivos)', 'Équipe Commerciale & Rôles (1 Principal + 3 Commerciaux)'],
    ['Nombre del Ejecutivo', 'Executive Name', 'Nome do Executivo', 'Nom du Commercial'],
    ['Rol Comercial', 'Commercial Role', 'Perfil Comercial', 'Rôle Commercial'],
    ['ADMIN (Director Comercial)', 'ADMIN (Commercial Director)', 'ADMIN (Diretor Comercial)', 'ADMIN (Directeur Commercial)'],
    ['CLOSER (Ventas & Cierres)', 'CLOSER (Sales & Closings)', 'CLOSER (Vendas e Fechamentos)', 'CLOSER (Ventes & Signatures)'],
    ['SDR (Prospección)', 'SDR (Lead Prospecting)', 'SDR (Prospecção)', 'SDR (Prospection)'],
    ['SOPORTE & COTIZACIONES', 'SUPPORT & QUOTATIONS', 'SUPORTE E ORÇAMENTOS', 'SUPPORT & DEVIS'],
    ['Teléfono / Soporte', 'Phone / Support', 'Telefone / Suporte', 'Téléphone / Support'],
    ['Datos Bancarios / Pie de Cotización', 'Bank Details / Quotation Footer', 'Dados Bancários / Rodapé do Orçamento', 'Coordonnées Bancaires / Pied de Devis'],
    ['Sistema de Gestión Integral para Restaurantes & Cafeterías — Kinetix Gastro ERP Pro', 'All-in-One Restaurant & Cafe Management System — Kinetix Gastro ERP Pro', 'Sistema de Gestão Integral para Restaurantes e Cafeterias — Kinetix Gastro ERP Pro', 'Système de Gestion Intégral pour Restaurants & Cafés — Kinetix Gastro ERP Pro'],
    ['— Operación del Día', '— Daily Live Operations', '— Operação do Dia', '— Opérations du Jour'],
    ['Utilidad Bruta s/Receta:', 'Gross Profit on Recipe:', 'Lucro Bruto s/ Receita:', 'Marge Brute s/ Recette :'],
    ['Abrir Mapa Completo', 'Open Full Table Map', 'Abrir Mapa Completo', 'Ouvrir le Plan Complet'],
    ['LIBRE', 'AVAILABLE', 'LIVRE', 'LIBRE'],
    ['Libre', 'Available', 'Livre', 'Libre'],
    ['EN COCINA', 'IN KITCHEN', 'NA COZINHA', 'EN CUISINE'],
    ['En Cocina', 'In Kitchen', 'Na Cozinha', 'En Cuisine'],
    ['OCUPADA', 'OCCUPIED', 'OCUPADA', 'OCCUPÉE'],
    ['Ocupada', 'Occupied', 'Ocupada', 'Occupée'],
    ['¡LISTA SERVIR!', 'READY TO SERVE!', 'PRONTA P/ SERVIR!', 'PRÊTE À SERVIR !'],
    ['¡LISTA PARA SERVIR!', 'READY TO SERVE!', 'PRONTA PARA SERVIR!', 'PRÊTE À SERVIR !'],
    ['¡Lista Servir!', 'Ready to Serve!', 'Pronta p/ Servir!', 'Prête à Servir !'],
    ['PREPARANDO', 'PREPARING', 'PREPARANDO', 'EN PRÉPARATION'],
    ['EN COLA', 'QUEUED', 'NA FILA', 'EN ATTENTE'],
    ['En Cola KDS', 'Queued in KDS', 'Na Fila KDS', 'En Attente KDS'],
    ['✓ EN TIEMPO', '✓ ON TIME', '✓ NO PRAZO', '✓ À TEMPS'],
    ['⏱️ ATENCIÓN (+10 MIN)', '⏱️ WARNING (+10 MIN)', '⏱️ ATENÇÃO (+10 MIN)', '⏱️ ATTENTION (+10 MIN)'],
    ['⚠️ DEMORA (+20 MIN)', '⚠️ DELAYED (+20 MIN)', '⚠️ ATRASO (+20 MIN)', '⚠️ RETARD (+20 MIN)'],
    ['🍽️ EN MESA', '🍽️ DINE-IN', '🍽️ NA MESA', '🍽️ SUR PLACE'],
    ['🛵 DELIVERY', '🛵 DELIVERY', '🛵 DELIVERY', '🛵 LIVRAISON'],
    ['Para Llevar (Barra Express)', 'Takeout (Express Counter)', 'Para Viagem (Balcão Express)', 'À Emporter (Comptoir Express)'],
    ['🔥 Cocina Caliente', '🔥 Hot Kitchen', '🔥 Cozinha Quente', '🔥 Cuisine Chaude'],
    ['☕ Barra Café & Bebidas', '☕ Coffee Bar & Drinks', '☕ Bar de Café e Bebidas', '☕ Bar Café & Boissons'],
    ['Barra de Café / Bebidas', 'Coffee Bar / Drinks', 'Bar de Café / Bebidas', 'Bar Café / Boissons'],
    ['Barra & Cafetería', 'Bar & Coffee Counter', 'Bar e Cafeteria', 'Bar & Cafétéria'],
    ['Semáforo SLA: 🟢 <10m | 🟡 10-19m | 🔴 ≥20m', 'SLA Timer: 🟢 <10m | 🟡 10-19m | 🔴 ≥20m', 'Semáforo SLA: 🟢 <10m | 🟡 10-19m | 🔴 ≥20m', 'Indicateur SLA : 🟢 <10m | 🟡 10-19m | 🔴 ≥20m'],
    ['Entradas', 'Starters & Appetizers', 'Entradas', 'Entrées'],
    ['Platos Fuertes', 'Main Courses', 'Pratos Principais', 'Plats Principaux'],
    ['Cafetería / Bebidas Calientes', 'Coffee Shop / Hot Drinks', 'Cafeteria / Bebidas Quentes', 'Cafétéria / Boissons Chaudes'],
    ['Bebidas Frías', 'Cold Drinks', 'Bebidas Frias', 'Boissons Fraîches'],
    ['Postres', 'Desserts', 'Sobremesas', 'Desserts'],
    ['Extras', 'Add-ons & Extras', 'Adicionais e Extras', 'Suppléments'],
    ['Comensales', 'Guests', 'Clientes na Mesa', 'Couverts'],
    ['Mesero:', 'Server:', 'Garçom:', 'Serveur :'],
    ['Fusionar', 'Merge', 'Juntar', 'Fusionner'],
    ['Elegir', 'Select', 'Escolher', 'Choisir'],
    ['Comandar', 'Send Order', 'Comandar', 'Commander'],
    ['Exacto', 'Exact Cash', 'Valor Exato', 'Montant Exact'],
    ['Efectivo Recibido del Cliente:', 'Cash Received from Customer:', 'Dinheiro Recebido do Cliente:', 'Espèces Reçues du Client :'],
    ['Valorización Bodega:', 'Warehouse Valuation:', 'Valorização do Estoque:', 'Valorisation du Stock :'],
    ['🥕 Insumo Cocina', '🥕 Kitchen Ingredient', '🥕 Insumo de Cozinha', '🥕 Ingrédient Cuisine'],
    ['🍾 Venta Público', '🍾 Direct Retail', '🍾 Venda Direta', '🍾 Vente Directe'],
    ['✓ DISPONIBLE', '✓ AVAILABLE', '✓ DISPONÍVEL', '✓ DISPONIBLE'],
    ['⚠️ STOCK BAJO', '⚠️ LOW STOCK', '⚠️ ESTOQUE BAIXO', '⚠️ STOCK BAS'],
    ['✓ LISTO', '✓ READY', '✓ PRONTO', '✓ PRÊT'],
    ['Reabastecer', 'Restock', 'Reabastecer', 'Réapprovisionner'],
    ['- Merma', '- Spoilage / Waste', '- Perda / Desperdício', '- Perte'],
    ['Movimientos del Diario Digital en Tiempo Real', 'Real-Time Digital Cash Ledger Transactions', 'Movimentos do Diário Digital em Tempo Real', 'Mouvements du Journal de Caisse en Temps Réel'],
    ['Registrar Ingreso o Gasto Operativo en Diario', 'Record Operating Income or Expense in Ledger', 'Registrar Receita ou Despesa Operacional no Diário', 'Enregistrer Revenu ou Dépense dans le Journal'],
    ['Ingresos Operativos + Fondo', 'Operating Income + Opening Float', 'Receitas Operacionais + Fundo Inicial', 'Revenus Opérationnels + Fond Initial'],
    ['Egresos & Pagos del Día', 'Daily Outflows & Payments', 'Saídas e Pagamentos do Dia', 'Sorties & Paiements du Jour'],
    ['Balance Neto:', 'Net Balance:', 'Balanço Líquido:', 'Solde Net :'],
    ['Tipo de Movimiento', 'Transaction Type', 'Tipo de Movimento', 'Type de Mouvement'],
    ['Concepto / Descripción *', 'Concept / Description *', 'Conceito / Descrição *', 'Libellé / Description *'],
    ['Categoría Contable', 'Accounting Category', 'Categoria Contábil', 'Catégorie Comptable'],
    ['Asentar en Libro Diario', 'Post to Daily Ledger', 'Lançar no Livro Diário', 'Enregistrer au Journal'],
    ['Ingreso', 'Income', 'Receita', 'Revenu'],
    ['Egreso', 'Expense', 'Despesa', 'Dépense'],
    ['Fondo Inicial', 'Opening Float', 'Fundo Inicial', 'Fond Initial'],
    ['Venta Facturada POS', 'POS Billed Sale', 'Venda Faturada PDV', 'Vente Facturée PDV'],
    ['Egreso / Gasto Operativo', 'Operating Expense / Outflow', 'Saída / Despesa Operacional', 'Sortie / Dépense Opérationnelle'],
    ['Pago a Proveedor / Insumos', 'Supplier / Ingredients Payment', 'Pagamento a Fornecedor / Insumos', 'Paiement Fournisseur / Ingrédients'],
    ['Abono Cuenta por Cobrar (CxC)', 'Accounts Receivable (AR) Payment', 'Recebimento de Conta a Receber', 'Règlement Créance Client'],
    ['Retiro de Efectivo de Caja', 'Cash Drawer Withdrawal', 'Sangria / Retirada de Caixa', 'Retrait d’Espèces en Caisse'],
    ['Ingreso Extraordinario', 'Extraordinary Income', 'Receita Extraordinária', 'Revenu Extraordinaire'],
    ['CADENA DE SUMINISTRO GASTRONÓMICO', 'GASTRONOMIC SUPPLY CHAIN', 'CADEIA DE SUPRIMENTOS GASTRONÔMICA', 'CHAÎNE D’APPROVISIONNEMENT GASTRONOMIQUE'],
    ['CANDADO DE LICENCIA KINETIX.OPS: MÁXIMO 5 USUARIOS ACTIVOS (5/5)', 'KINETIX.OPS LICENSE LOCK: MAX 5 ACTIVE USERS (5/5)', 'TRAVA DE LICENÇA KINETIX.OPS: MÁXIMO 5 USUÁRIOS ATIVOS (5/5)', 'VERROU DE LICENCE KINETIX.OPS : MAX 5 UTILISATEURS ACTIFS (5/5)'],
    ['5 / 5 Slots Ocupados (Límite Codificado)', '5 / 5 Slots Occupied (Hardcoded Limit)', '5 / 5 Vagas Ocupadas (Limite Codificado)', '5 / 5 Emplacements Occupés (Limite Codée)'],
    ['SESIÓN ACTUAL', 'CURRENT SESSION', 'SESSÃO ATUAL', 'SESSION ACTUELLE'],
    ['Sesión Actual', 'Current Session', 'Sessão Atual', 'Session Actuelle'],
    ['Simular Rol', 'Simulate Role', 'Simular Perfil', 'Simuler ce Rôle'],
    ['Probar este Rol', 'Test This Role', 'Testar Este Perfil', 'Tester ce Rôle'],
    ['Probar Esta Vista →', 'Preview This View →', 'Testar Esta Visão →', 'Tester cette Vue →'],
    ['Editar PIN / Datos', 'Edit PIN / Profile', 'Editar PIN / Dados', 'Modifier PIN / Profil'],
    ['🖨️ Descargar / Imprimir Manual Oficial Completo (PDF)', '🖨️ Download / Print Full Official Manual (PDF)', '🖨️ Baixar / Imprimir Manual Oficial Completo (PDF)', '🖨️ Télécharger / Imprimer le Manuel Officiel Complet (PDF)'],
    ['Monitor en Tiempo Real • ERP + TMS + WMS', 'Real-Time Monitor • ERP + TMS + WMS', 'Monitor em Tempo Real • ERP + TMS + WMS', 'Moniteur en Temps Réel • ERP + TMS + WMS'],
    ['Diario Operativo & Balance Consolidado USA ↔ Nicaragua', 'Consolidated Daily Operations & Balance USA ↔ Destination', 'Diário Operacional e Balanço Consolidado EUA ↔ Destino', 'Journal Opérationnel & Bilan Consolidé USA ↔ Destination'],
    ['Visualizando:', 'Viewing:', 'Visualizando:', 'Affichage :'],
    ['Todas las 3 Sucursales Interconectadas', 'All 3 Interconnected Branches', 'Todas as 3 Filiais Interconectadas', 'Les 3 Agences Interconnectées'],
    ['Nueva Guía / Cobro POS', 'New Airway Bill / POS Billing', 'Nova Guia / Cobrança PDV', 'Nouveau Bordereau / Caisse PDV'],
    ['Hoja de Ruta Última Milla', 'Last-Mile Delivery Route Sheet', 'Roteiro de Entrega Última Milha', 'Feuille de Route Dernier Kilomètre'],
    ['Exportar Diario (Excel)', 'Export Daily Ledger (Excel)', 'Exportar Diário (Excel)', 'Exporter le Journal (Excel)'],
    ['Recibidos Miami / Pre-Alerta', 'Miami Received / Pre-Alert', 'Recebidos Miami / Pré-Alerta', 'Reçus Miami / Pré-Alerte'],
    ['Doral Hub FL 33198 • Etapas 1-2', 'Doral Hub FL 33198 • Stages 1-2', 'Doral Hub FL 33198 • Etapas 1-2', 'Doral Hub FL 33198 • Étapes 1-2'],
    ['En Tránsito Aéreo / Marítimo', 'In Air / Sea Transit', 'Em Trânsito Aéreo / Marítimo', 'En Transit Aérien / Maritime'],
    ['Manifiestos Activos • Etapas 3-4', 'Active Manifests • Stages 3-4', 'Manifestos Ativos • Etapas 3-4', 'Manifestes Actifs • Étapes 3-4'],
    ['En Aduana & Sucursales', 'In Customs & Branches', 'Na Alfândega e Filiais', 'En Douane & Agences'],
    ['Desaduanaje & Racks • Etapas 5-6', 'Customs Clearance & Racks • Stages 5-6', 'Desembaraço e Estantes • Etapas 5-6', 'Dédouanement & Rayons • Étapes 5-6'],
    ['En Ruta & Entregados (POD)', 'Out for Delivery & Delivered (POD)', 'Em Rota e Entregues (POD)', 'En Tournée & Livrés (POD)'],
    ['Última Milla Puerta a Puerta • Etapas 7-8', 'Door-to-Door Last Mile • Stages 7-8', 'Última Milha Porta a Porta • Etapas 7-8', 'Dernier Kilomètre Porte-à-Porte • Étapes 7-8'],
    ['Facturación + COD Activo', 'Billing + Active COD', 'Faturamento + COD Ativo', 'Facturation + COD Actif'],
    ['Cobrado POS:', 'POS Collected:', 'Recebido PDV:', 'Encaissé PDV :'],
    ['COD Ruta:', 'Route COD:', 'COD em Rota:', 'COD Tournée :'],
    ['COD en Ruta', 'Route COD', 'COD em Rota', 'COD en Tournée'],
    ['Facturado POS', 'POS Billed', 'Faturado PDV', 'Facturé PDV'],
    ['Paquetes', 'Packages', 'Pacotes', 'Colis'],
    ['Operativa', 'Operational', 'Operacional', 'Opérationnelle'],
    ['Trazabilidad de Guías Recientes (Amazon, Shein, eBay, Temu, Walmart)', 'Recent Airway Bills Traceability (Amazon, Shein, eBay, Temu, Walmart)', 'Rastreabilidade de Guias Recentes (Amazon, Shein, eBay, Temu, Walmart)', 'Traçabilité des Bordereaux Récents (Amazon, Shein, eBay, Temu, Walmart)'],
    ['Indexadas por Guía Interna ↔ Order ID de Tienda ↔ Tracking Carrier USA', 'Indexed by Internal AWB ↔ Store Order ID ↔ US Carrier Tracking', 'Indexadas por Guia Interna ↔ Order ID da Loja ↔ Tracking Transportadora EUA', 'Indexés par Bordereau Interne ↔ Order ID Boutique ↔ Suivi Transporteur USA'],
    ['Ver todas en TMS', 'View all in TMS', 'Ver todas no TMS', 'Tout voir dans le TMS'],
    ['Guía Interna', 'Internal AWB', 'Guia Interna', 'Bordereau Interne'],
    ['Tienda & Order ID', 'Store & Order ID', 'Loja e Order ID', 'Boutique & Order ID'],
    ['Cliente & Sede', 'Client & Branch', 'Cliente e Filial', 'Client & Agence'],
    ['Peso / Mod.', 'Weight / Mode', 'Peso / Mod.', 'Poids / Mode'],
    ['Estado (8 Etapas)', 'Status (8 Stages)', 'Status (8 Etapas)', 'Statut (8 Étapes)'],
    ['Balance Financiero Neto del Día', 'Daily Net Financial Balance', 'Balanço Financeiro Líquido do Dia', 'Bilan Financier Net du Jour'],
    ['(+) Ingresos Cobrados en POS:', '(+) POS Collected Revenue:', '(+) Receitas Recebidas no PDV:', '(+) Revenus Encaissés au PDV :'],
    ['(+) Cobros Contra Entrega (COD en Ruta):', '(+) Cash on Delivery (Route COD):', '(+) Cobranças na Entrega (COD em Rota):', '(+) Contre-Remboursement (COD Tournée) :'],
    ['(-) Fletes, Aduana & Gastos Operativos:', '(-) Freight, Customs & Operating Expenses:', '(-) Fretes, Alfândega e Despesas Operacionais:', '(-) Fret, Douane & Dépenses Opérationnelles :'],
    ['(=) Flujo Operativo Neto:', '(=) Net Operating Cash Flow:', '(=) Fluxo Operacional Líquido:', '(=) Flux Opérationnel Net :'],
    ['Bitácora Anti-Fraude Kinetix.ops', 'Kinetix.ops Anti-Fraud Audit Log', 'Auditoria Antifraude Kinetix.ops', 'Journal Anti-Fraude Kinetix.ops'],
    ['Ver Auditoría', 'View Audit Log', 'Ver Auditoria', 'Voir l’Audit'],
    ['Terminal POS & Liquidación', 'POS Billing & Settlement Terminal', 'Terminal PDV e Liquidação', 'Terminal PDV & Règlement'],
    ['Cobro ágil en ventanilla con soporte bimoneda (USD $ / NIO C$), impresión 58mm/80mm y cierre contable.', 'Fast counter checkout with dual-currency support (USD / Local), 58mm/80mm thermal printing, and cash close.', 'Cobrança ágil no balcão com suporte bimoeda, impressão térmica 58mm/80mm e fechamento contábil.', 'Encaissement rapide au guichet avec double devise, impression 58mm/80mm et clôture comptable.'],
    ['🛡️ Probar Bloqueo Anti-Duplicidad', '🛡️ Test Anti-Duplicate Order Lock', '🛡️ Testar Bloqueio Anti-Duplicidade', '🛡️ Tester le Blocage Anti-Doublon'],
    ['1. Captura Obligatoria de Origen E-Commerce & Anti-Duplicidad', '1. Mandatory E-Commerce Origin Capture & Anti-Duplication', '1. Captura Obrigatória de Origem E-Commerce e Anti-Duplicidade', '1. Saisie Obligatoire d’Origine E-Commerce & Anti-Doublon'],
    ['Plataforma de Compra *', 'E-Commerce Store / Platform *', 'Plataforma de Compra *', 'Plateforme d’Achat *'],
    ['Número de Pedido (Order ID) *', 'Store Order Number (Order ID) *', 'Número do Pedido (Order ID) *', 'Numéro de Commande (Order ID) *'],
    ['Carrier Original USA *', 'Original US Carrier *', 'Transportadora Original EUA *', 'Transporteur d’Origine USA *'],
    ['Tracking Number Carrier *', 'Carrier Tracking Number *', 'Código de Rastreio (Tracking) *', 'N° de Suivi Transporteur *'],
    ['Valor Declarado Factura (USD $) *', 'Declared Invoice Value (USD $) *', 'Valor Declarado na Fatura (USD $) *', 'Valeur Déclarée Facture (USD $) *'],
    ['Descripción del Contenido del Paquete *', 'Package Contents Description *', 'Descrição do Conteúdo do Pacote *', 'Description du Contenu du Colis *'],
    ['2. Cliente, Casillero Internacional & Sucursal Destino', '2. Client, International Locker & Destination Branch', '2. Cliente, Locker Internacional e Filial de Destino', '2. Client, Casier International & Agence de Destination'],
    ['Nombre Completo / Razón Social *', 'Full Name / Company Name *', 'Nome Completo / Razão Social *', 'Nom Complet / Raison Sociale *'],
    ['Teléfono / WhatsApp *', 'Phone / WhatsApp *', 'Telefone / WhatsApp *', 'Téléphone / WhatsApp *'],
    ['Cédula / RUC *', 'National ID / Tax ID *', 'CPF / CNPJ *', 'Pièce d’Identité / SIRET *'],
    ['Código Casillero *', 'Locker Code *', 'Código do Locker *', 'Code Casier *'],
    ['Categoría Tarifaria Cliente', 'Customer Rate Tier', 'Categoria Tarifária do Cliente', 'Catégorie Tarifaire Client'],
    ['Sucursal Destino', 'Destination Branch', 'Filial de Destino', 'Agence de Destination'],
    ['Dirección Exacta para Reparto Puerta a Puerta (Última Milla) *', 'Exact Street Address for Door-to-Door Last-Mile Delivery *', 'Endereço Exato para Entrega Porta a Porta (Última Milha) *', 'Adresse Exacte de Livraison Porte-à-Porte (Dernier Kilomètre) *'],
    ['3. Calculadora Inteligente por Peso (Libras / Volumen), Modalidad y Categoría', '3. Smart Freight Calculator by Weight (Lbs / Volumetric), Mode & Tier', '3. Calculadora Inteligente por Peso (Libras / Volume), Modalidade e Categoria', '3. Calculateur Intelligent au Poids (Livres / Volume), Mode & Catégorie'],
    ['Modalidad de Transporte', 'Transport Mode', 'Modalidade de Transporte', 'Mode de Transport'],
    ['Peso Real Báscula (Libras) *', 'Actual Scale Weight (Lbs) *', 'Peso Real na Balança (Libras) *', 'Poids Réel Balance (Livres) *'],
    ['Largo (pulgadas)', 'Length (inches)', 'Comprimento (pol)', 'Longueur (pouces)'],
    ['Ancho (pulgadas)', 'Width (inches)', 'Largura (pol)', 'Largeur (pouces)'],
    ['Alto (pulgadas)', 'Height (inches)', 'Altura (pol)', 'Hauteur (pouces)'],
    ['Seguro Mercadería (USD)', 'Cargo Insurance (USD)', 'Seguro de Carga (USD)', 'Assurance Marchandise (USD)'],
    ['Aforo / Impuesto Aduanal (USD)', 'Customs Duty / Tax (USD)', 'Imposto Alfandegário (USD)', 'Droits de Douane (USD)'],
    ['Cargo Última Milla (USD)', 'Last-Mile Delivery Fee (USD)', 'Taxa de Última Milha (USD)', 'Frais Dernier Kilomètre (USD)'],
    ['Descuento Autorizado (USD)', 'Authorized Discount (USD)', 'Desconto Autorizado (USD)', 'Remise Autorisée (USD)'],
    ['Modalidad de Pago / Ventanilla', 'Payment Method / Counter', 'Forma de Pagamento / Balcão', 'Mode de Paiement / Guichet'],
    ['Emitir Guía Única + Imprimir Etiqueta QR / Ticket', 'Issue Unique Airway Bill + Print QR Label / Receipt', 'Emitir Guia Única + Imprimir Etiqueta QR / Cupom', 'Émettre Bordereau Unique + Imprimer Étiquette QR / Ticket'],
    ['Iniciar Sesión Operativa', 'Operational Sign In', 'Iniciar Sessão Operacional', 'Connexion Opérationnelle'],
    ['Seleccione un rol a la izquierda o ingrese sus credenciales encriptadas.', 'Select a role on the left or enter your encrypted credentials.', 'Selecione um perfil à esquerda ou insira suas credenciais criptografadas.', 'Sélectionnez un rôle à gauche ou saisissez vos identifiants chiffrés.'],
    ['Nombre de Usuario (ID Licenciado)', 'Username (Licensed ID)', 'Nome de Usuário (ID Licenciado)', 'Nom d’Utilisateur (ID Licencié)'],
    ['Contraseña Encriptada', 'Encrypted Password', 'Senha Criptografada', 'Mot de Passe Chiffré'],
    ['Ingresar al Sistema ERP + TMS + WMS', 'Sign In to ERP + TMS + WMS System', 'Entrar no Sistema ERP + TMS + WMS', 'Se Connecter au Système ERP + TMS + WMS'],
    ['Candado Anti-Duplicidad de Guías & Order ID Activo', 'Anti-Duplicate Airway Bill & Order ID Lock Active', 'Trava Anti-Duplicidade de Guias e Order ID Ativa', 'Verrou Anti-Doublon Bordereaux & Order ID Actif'],
    ['PWA Instalable en Android, iOS y Desktop', 'Installable PWA on Android, iOS & Desktop', 'PWA Instalável em Android, iOS e Desktop', 'PWA Installable sur Android, iOS & Bureau'],
    ['CENTRO DE COMANDO EN VIVO • BARBERÍA, SALÓN & SPA', 'LIVE COMMAND CENTER • BARBERSHOP, SALON & SPA', 'CENTRO DE COMANDO AO VIVO • BARBEARIA, SALÃO E SPA', 'CENTRE DE COMMANDE EN DIRECT • BARBIER, SALON & SPA'],
    ['Control financiero en tiempo real: ingresos brutos, comisiones automáticas de especialistas, utilidad neta del negocio y radar de lealtad VIP.', 'Real-time financial control: gross revenue, automated specialist commissions, net salon profit, and VIP loyalty reactivation radar.', 'Controle financeiro em tempo real: receita bruta, comissões automáticas de especialistas, lucro líquido e radar de fidelidade VIP.', 'Contrôle financier en temps réel : chiffre d’affaires brut, commissions automatiques, bénéfice net et radar de fidélité VIP.'],
    ['Probar Portal Reservas 24/7', 'Test 24/7 Booking Portal', 'Testar Portal de Reservas 24/7', 'Tester le Portail de Réservation 24/7'],
    ['Abrir Portal Reservas Online 24/7', 'Open 24/7 Online Booking Portal', 'Abrir Portal de Reservas Online 24/7', 'Ouvrir le Portail de Réservation 24/7'],
    ['Portal 24/7', '24/7 Portal', 'Portal 24/7', 'Portail 24/7'],
    ['Registrar Servicio / Cobrar en POS', 'Register Service / Bill in POS', 'Registrar Serviço / Cobrar no PDV', 'Enregistrer Service / Encaisser au PDV'],
    ['Ingresos Brutos del Día (POS)', 'Daily Gross Revenue (POS)', 'Receita Bruta do Dia (PDV)', 'Chiffre d’Affaires Brut du Jour (PDV)'],
    ['Total Comisiones + Propinas', 'Total Commissions + Tips', 'Total de Comissões + Gorjetas', 'Total Commissions + Pourboires'],
    ['Calculado al instante por barbero/estilista (incluye 100% propinas)', 'Calculated instantly per barber/stylist (includes 100% tips)', 'Calculado na hora por barbeiro/estilista (inclui 100% gorjetas)', 'Calculé instantanément par barbier/styliste (inclut 100 % des pourboires)'],
    ['Utilidad Neta del Negocio', 'Net Business Profit', 'Lucro Líquido do Negócio', 'Bénéfice Net du Salon'],
    ['Ganancia limpia del salón/barbería tras descontar comisiones', 'Clean salon/barbershop profit after deducting commissions', 'Lucro limpo do salão/barbearia após descontar comissões', 'Bénéfice net du salon après déduction des commissions'],
    ['Citas Atendidas vs. En Cola', 'Completed vs. Queued Appointments', 'Agendamentos Atendidos vs. Na Fila', 'Rendez-vous Honorés vs. En File'],
    ['Ranking de Especialistas & Comisiones de Hoy', 'Specialists Ranking & Today’s Commissions', 'Ranking de Especialistas e Comissões de Hoje', 'Classement des Spécialistes & Commissions du Jour'],
    ['Productividad en tiempo real por silla o cabina', 'Real-time productivity by chair or spa cabin', 'Produtividade em tempo real por cadeira ou cabine', 'Productivité en temps réel par fauteuil ou cabine'],
    ['Ver Liquidaciones →', 'View Payroll Settlements →', 'Ver Liquidações →', 'Voir les Règlements →'],
    ['Citas Activas & Clientes en Silla / Recepción', 'Active Appointments & Clients in Chair / Front-Desk', 'Agendamentos Ativos e Clientes na Cadeira / Recepção', 'Rendez-vous Actifs & Clients au Fauteuil / Réception'],
    ['Pasa cualquier cita a facturación POS en 1 clic', 'Send any appointment to POS checkout in 1 click', 'Envie qualquer agendamento para o caixa PDV em 1 clique', 'Passez tout rendez-vous en caisse PDV en 1 clic'],
    ['Abrir Agenda 24/7 →', 'Open 24/7 Schedule →', 'Abrir Agenda 24/7 →', 'Ouvrir l’Agenda 24/7 →'],
    ['En Silla / Cabina', 'In Chair / Cabin', 'Na Cadeira / Cabine', 'Au Fauteuil / Cabine'],
    ['En Espera', 'Waiting', 'Em Espera', 'En Attente'],
    ['Completada', 'Completed', 'Concluída', 'Terminé'],
    ['📡 Radar de Reactivación Automática (+30 Días sin Visita)', '📡 Automated Reactivation Radar (+30 Days Without Visit)', '📡 Radar de Reativação Automática (+30 Dias sem Visita)', '📡 Radar de Réactivation Automatique (+30 Jours sans Visite)'],
    ['Envía una invitación personalizada por WhatsApp en 1 clic para recuperar su corte o sesión spa', 'Send a personalized 1-click WhatsApp invitation to win back their haircut or spa session', 'Envie um convite personalizado por WhatsApp em 1 clique para recuperar o cliente', 'Envoyez une invitation WhatsApp personnalisée en 1 clic pour relancer le client'],
    ['Ver Tarjetas VIP →', 'View VIP Stamp Cards →', 'Ver Cartões VIP →', 'Voir les Cartes VIP →'],
    ['Invitar WhatsApp', 'Invite via WhatsApp', 'Convidar via WhatsApp', 'Inviter par WhatsApp'],
    ['Reactivar Cliente por WhatsApp (1-Clic)', 'Reactivate Client via WhatsApp (1-Click)', 'Reativar Cliente por WhatsApp (1-Clique)', 'Réactiver Client par WhatsApp (1 Clic)'],
    ['Últimos Tickets Facturados en Caja POS', 'Latest Billed POS Receipts', 'Últimos Cupons Faturados no Caixa PDV', 'Derniers Tickets Facturés en Caisse PDV'],
    ['+ Registrar Walk-In (Sin Cita)', '+ Register Walk-In (No Appointment)', '+ Registrar Walk-In (Sem Hora Marcada)', '+ Enregistrer Walk-In (Sans Rendez-vous)'],
    ['Todos los Especialistas (3 Columnas)', 'All Specialists (3 Columns)', 'Todos os Especialistas (3 Colunas)', 'Tous les Spécialistes (3 Colonnes)'],
    ['Fecha de Agenda', 'Schedule Date', 'Data da Agenda', 'Date de l’Agenda'],
    ['Filtrar por Especialista', 'Filter by Specialist', 'Filtrar por Especialista', 'Filtrer par Spécialiste'],
    ['Pasar a POS →', 'Send to POS →', 'Enviar ao PDV →', 'Passer en Caisse →'],
    ['1. Selecciona Servicio(s) o Productos Retail', '1. Select Service(s) or Retail Products', '1. Selecione Serviço(s) ou Produtos de Varejo', '1. Sélectionnez Service(s) ou Produits de Vente'],
    ['Toca en 1 clic para agregar al ticket y calcular la comisión automática', 'Tap in 1 click to add to ticket and calculate automatic commission', 'Toque em 1 clique para adicionar ao cupom e calcular a comissão automática', 'Touchez en 1 clic pour ajouter au ticket et calculer la commission automatique'],
    ['Todos los Ítems', 'All Items', 'Todos os Itens', 'Tous les Articles'],
    ['✂️ Servicios (50% Com.)', '✂️ Services (50% Comm.)', '✂️ Serviços (50% Com.)', '✂️ Services (50 % Comm.)'],
    ['Servicios (50% Com.)', 'Services (50% Comm.)', 'Serviços (50% Com.)', 'Services (50 % Comm.)'],
    ['🛍️ Productos Retail Reventa (15% Com.)', '🛍️ Retail Products (15% Comm.)', '🛍️ Produtos de Varejo (15% Com.)', '🛍️ Produits de Vente (15 % Comm.)'],
    ['Productos Retail (15% Com.)', 'Retail Products (15% Comm.)', 'Produtos de Varejo (15% Com.)', 'Produits de Vente (15 % Comm.)'],
    ['🧴 Insumos de Cabina & Cuchillas', '🧴 Cabin Supplies & Blades', '🧴 Insumos de Cabine e Lâminas', '🧴 Fournitures Cabine & Lames'],
    ['2. Liquidación, Comisión & Sello VIP', '2. Checkout, Commission & VIP Stamp', '2. Liquidação, Comissão e Selo VIP', '2. Règlement, Commission & Tampon VIP'],
    ['Cálculo automático de comisión y utilidad en tiempo real', 'Automatic real-time commission and net profit calculation', 'Cálculo automático de comissão e lucro em tempo real', 'Calcul automatique de la commission et du bénéfice en temps réel'],
    ['Barbero / Estilista / Terapeuta que Realizó el Servicio', 'Barber / Stylist / Therapist Who Performed the Service', 'Barbeiro / Estilista / Terapeuta que Realizou o Serviço', 'Barbier / Styliste / Thérapeute ayant Réalisé le Service'],
    ['Cliente & Tarjeta VIP Digital', 'Client & Digital VIP Stamp Card', 'Cliente e Cartão VIP Digital', 'Client & Carte VIP Numérique'],
    ['👤 Cliente Casual / No Registrado (Mostrador)', '👤 Walk-In / Unregistered Guest (Counter)', '👤 Cliente Avulso / Não Cadastrado (Balcão)', '👤 Client de Passage / Non Enregistré'],
    ['Propina Especialista (100% Especialista)', 'Specialist Tip (100% to Specialist)', 'Gorjeta do Especialista (100% Especialista)', 'Pourboire Spécialiste (100 % Spécialiste)'],
    ['Acreditar +1 Sello en Tarjeta VIP Digital', 'Credit +1 Stamp on Digital VIP Card', 'Creditar +1 Selo no Cartão VIP Digital', 'Créditer +1 Tampon sur la Carte VIP Numérique'],
    ['PIN Autorización Caja + Ticket POS', 'Cashier Authorization PIN + POS Receipt', 'PIN de Autorização do Caixa + Cupom PDV', 'PIN d’Autorisation Caisse + Ticket PDV'],
    ['Monto Total a Cobrar:', 'Total Amount Due:', 'Valor Total a Cobrar:', 'Montant Total à Encaisser :'],
    ['Comisión Especialista + 100% Propina:', 'Specialist Commission + 100% Tip:', 'Comissão do Especialista + 100% Gorjeta:', 'Commission Spécialiste + 100 % Pourboire :'],
    ['Utilidad Neta del Salón / Barbería:', 'Net Salon / Barbershop Profit:', 'Lucro Líquido do Salão / Barbearia:', 'Bénéfice Net du Salon / Barbier :'],
    ['Método de Pago (Soporta Pagos Mixtos)', 'Payment Method (Supports Split Payments)', 'Forma de Pagamento (Suporta Pagamento Misto)', 'Mode de Paiement (Paiement Mixte Supporté)'],
    ['+ Nuevo Cliente & Tarjeta VIP', '+ New Client & VIP Card', '+ Novo Cliente e Cartão VIP', '+ Nouveau Client & Carte VIP'],
    ['Buscar cliente por nombre, teléfono o cédula...', 'Search client by name, phone, or ID...', 'Buscar cliente por nome, telefone ou CPF...', 'Rechercher client par nom, téléphone ou ID...'],
    ['Validar y Sumar +1 Sello', 'Validate & Add +1 Stamp', 'Validar e Somar +1 Selo', 'Valider & Ajouter +1 Tampon'],
    ['Ficha Técnica Personalizada (Corte, Fórmula de Tinte & Cabina Spa)', 'Custom Technical Sheet (Haircut, Color Formula & Spa Cabin)', 'Ficha Técnica Personalizada (Corte, Fórmula de Tintura e Cabine Spa)', 'Fiche Technique Personnalisée (Coupe, Formule Couleur & Cabine Spa)'],
    ['✂️ Número de Peine / Degradado (Fade)', '✂️ Guard Number / Fade Style', '✂️ Número do Pente / Degradê (Fade)', '✂️ Numéro de Sabot / Dégradé (Fade)'],
    ['🎨 Fórmula de Colorimetría / Tinte', '🎨 Hair Color / Dye Formula', '🎨 Fórmula de Colorimetria / Tintura', '🎨 Formule Colorimétrie / Teinture'],
    ['🧴 Alergias / Sensibilidad / Notas de Cabina', '🧴 Allergies / Sensitivity / Cabin Notes', '🧴 Alergias / Sensibilidade / Notas de Cabine', '🧴 Allergies / Sensibilité / Notes Cabine'],
    ['☕ Bebida de Cortesía Preferida', '☕ Preferred Complimentary Drink', '☕ Bebida de Cortesia Preferida', '☕ Boisson de Courtoisie Préférée'],
    ['🔐 Bitácora Inmutable de Sellos & Canjes (`Historial_Canjes`)', '🔐 Immutable VIP Stamps & Redemptions Audit Log (`Historial_Canjes`)', '🔐 Histórico Imutável de Selos e Resgates (`Historial_Canjes`)', '🔐 Journal Immuable des Tampons & Échanges (`Historial_Canjes`)'],
    ['Motor de Comisiones Automáticas & Liquidación de Especialistas', 'Automated Commissions Engine & Specialist Payroll Settlement', 'Motor de Comissões Automáticas e Liquidação de Especialistas', 'Moteur de Commissions Automatiques & Règlement des Spécialistes'],
    ['50% en cortes/servicios, 15% en productos retail y 100% de propinas para el barbero/estilista, con descuento automático de vales.', '50% on haircuts/services, 15% on retail products, and 100% of tips for the barber/stylist, with automatic cash advance deductions.', '50% em cortes/serviços, 15% em produtos de varejo e 100% das gorjetas para o barbeiro/estilista, com desconto automático de vales.', '50 % sur coupes/services, 15 % sur produits vente et 100 % des pourboires pour le spécialiste, avec déduction des acomptes.'],
    ['Exportar Nómina a Excel (CSV)', 'Export Payroll to Excel (CSV)', 'Exportar Folha para Excel (CSV)', 'Exporter la Paie vers Excel (CSV)'],
    ['Facturado en Silla/Cabina:', 'Billed in Chair/Cabin:', 'Faturado na Cadeira/Cabine:', 'Facturé au Fauteuil/Cabine :'],
    ['Comisión Bruta + Propinas:', 'Gross Commission + Tips:', 'Comissão Bruta + Gorjetas:', 'Commission Brute + Pourboires :'],
    ['Adelantos / Vales a Descontar:', 'Advances / Vouchers to Deduct:', 'Adiantamentos / Vales a Descontar:', 'Avances / Acomptes à Déduire :'],
    ['Neto a Pagar:', 'Net Payable:', 'Líquido a Pagar:', 'Net à Payer :'],
    ['Registrar Adelanto o Vale a Especialista', 'Record Cash Advance or Voucher for Specialist', 'Registrar Adiantamento ou Vale para Especialista', 'Enregistrer une Avance ou Acompte au Spécialiste'],
    ['Barbero / Estilista / Terapeuta', 'Barber / Stylist / Therapist', 'Barbeiro / Estilista / Terapeuta', 'Barbier / Styliste / Thérapeute'],
    ['Concepto del Adelanto', 'Advance Reason / Concept', 'Conceito do Adiantamento', 'Motif de l’Avance'],
    ['Registrar Vale (Se Descuenta al Liquidar)', 'Record Advance (Deducted Upon Settlement)', 'Registrar Vale (Descontado na Liquidação)', 'Enregistrer l’Avance (Déduite au Règlement)'],
    ['Historial de Liquidaciones de Comisiones Pagadas', 'Paid Commission Settlements History', 'Histórico de Liquidações de Comissões Pagas', 'Historique des Règlements de Commissions Payés'],
    ['+ Agregar Servicio / Producto', '+ Add Service / Product', '+ Adicionar Serviço / Produto', '+ Ajouter Service / Produit'],
    ['Exportar a Excel', 'Export to Excel', 'Exportar para Excel', 'Exporter vers Excel'],
    ['Fondo Apertura de Caja', 'Opening Cash Float', 'Fundo de Abertura de Caixa', 'Fond d’Ouverture de Caisse'],
    ['Total Ingresos del Día', 'Total Daily Income', 'Total de Receitas do Dia', 'Total des Revenus du Jour'],
    ['Egresos, Vales & Gastos', 'Outflows, Advances & Expenses', 'Saídas, Vales e Despesas', 'Sorties, Avances & Dépenses'],
    ['Efectivo Esperado en Gaveta', 'Expected Cash in Drawer', 'Dinheiro Esperado na Gaveta', 'Espèces Attendues en Caisse'],
    ['📒 Diario Digital & Caja del Día', '📒 Digital Daily Ledger & Cash Drawer', '📒 Diário Digital e Caixa do Dia', '📒 Journal Numérique & Caisse du Jour'],
    ['💳 Cuentas por Cobrar (Paquetes Spa) & CxP', '💳 Accounts Receivable (Spa Packages) & AP', '💳 Contas a Receber (Pacotes Spa) e Contas a Pagar', '💳 Créances Clients (Forfaits Spa) & Dettes'],
    ['🔒 Arqueo Ciego & Cierre Z Diario', '🔒 Blind Cash Count & Daily Z-Close', '🔒 Conferência Cega e Fechamento Z Diário', '🔒 Comptage Aveugle & Clôture Z Quotidienne'],
    ['Registrar Ingreso / Gasto de Caja', 'Record Cash Drawer Income / Expense', 'Registrar Entrada / Saída de Caixa', 'Enregistrer Entrée / Sortie de Caisse'],
    ['Egreso / Gasto', 'Outflow / Expense', 'Saída / Despesa', 'Sortie / Dépense'],
    ['Ingreso Extra', 'Extra Income', 'Receita Extra', 'Revenu Supplémentaire'],
    ['Categoría de Egreso *', 'Expense Category *', 'Categoria da Despesa *', 'Catégorie de Dépense *'],
    ['Administrar Categorías', 'Manage Categories', 'Gerenciar Categorias', 'Gérer les Catégories'],
    ['Proveedor / Acreedor', 'Supplier / Creditor', 'Fornecedor / Credor', 'Fournisseur / Créancier'],
    ['Ninguno / Gasto Directo sin Proveedor', 'None / Direct Expense Without Supplier', 'Nenhum / Despesa Direta sem Fornecedor', 'Aucun / Dépense Directe sans Fournisseur'],
    ['Guardar en Diario de Caja', 'Save to Cash Ledger', 'Salvar no Diário de Caixa', 'Enregistrer au Journal de Caisse'],
    ['⚡ Vista Super Admin (1234)', '⚡ Super Admin View (1234)', '⚡ Visão Super Admin (1234)', '⚡ Vue Super Admin (1234)'],
    ['✂️ Vista Barbero (5678)', '✂️ Barber / Stylist View (5678)', '✂️ Visão Barbeiro (5678)', '✂️ Vue Barbier / Styliste (5678)'],
    ['Front-Desk', 'Front-Desk', 'Recepção', 'Accueil'],
    ['Clientes & Vencimientos', 'Members & Expirations', 'Alunos e Vencimentos', 'Membres & Échéances'],
    ['POS & Caja', 'POS & Cashier', 'PDV e Caixa', 'PDV & Caisse'],
    ['Inventario', 'Inventory', 'Estoque', 'Inventaire'],
    ['Contabilidad & Excel', 'Accounting & Excel', 'Contabilidade e Excel', 'Comptabilité & Excel'],
    ['Antropometría & IA', 'Body Metrics & AI Workouts', 'Antropometria e IA', 'Anthropométrie & IA'],
    ['Staff', 'Staff & Roles', 'Equipe e Perfis', 'Personnel & Rôles'],
    ['Empresa & Config.', 'Gym Profile & Config', 'Empresa e Config.', 'Entreprise & Config.'],
    ['Cerrar Sesión', 'Log Out', 'Sair', 'Déconnexion'],
    ['Oscuro', 'Dark', 'Escuro', 'Sombre'],
    ['Claro', 'Light', 'Claro', 'Clair'],
    ['Validación de Acceso Diario & Alerta de Días Restantes', 'Daily Check-In Access Scanner & Remaining Days Alert', 'Validação de Acesso Diário e Alerta de Dias Restantes', 'Validation d’Accès Quotidien & Alerte Jours Restants'],
    ['Escanee código de carnet (ej. GFM-0001), digite Cédula, Teléfono o Nombre del cliente', 'Scan member ID card (ex. GFM-0001), or enter National ID, Phone, or Member Name', 'Escaneie o código do cartão (ex. GFM-0001) ou digite CPF, Telefone ou Nome do aluno', 'Scannez la carte membre (ex. GFM-0001) ou saisissez ID, Téléphone ou Nom'],
    ['Nuevo Cliente / Vencimientos', 'New Member / Expirations', 'Novo Aluno / Vencimentos', 'Nouveau Membre / Échéances'],
    ['Validar Acceso', 'Validate Check-In', 'Validar Acesso', 'Valider l’Accès'],
    ['PERMITIDO', 'ACCESS GRANTED', 'PERMITIDO', 'AUTORISÉ'],
    ['DÍAS RESTANTES', 'DAYS REMAINING', 'DIAS RESTANTES', 'JOURS RESTANTS'],
    ['Días Restantes', 'Days Remaining', 'Dias Restantes', 'Jours Restants'],
    ['Clases Grupales & Control de Cupos Hoy (Asignación de Clientes)', 'Today’s Group Classes & Capacity Control (Member Assignment)', 'Aulas em Grupo e Controle de Vagas Hoje (Inscrição de Alunos)', 'Cours Collectifs & Contrôle des Places Aujourd’hui'],
    ['Inscriba clientes a las diferentes clases del día y controle el aforo en tiempo real', 'Enroll members into today’s group classes and track live room capacity', 'Inscreva alunos nas aulas do dia e controle a lotação em tempo real', 'Inscrivez les membres aux cours du jour et gérez la capacité en direct'],
    ['Nueva Clase del Día', 'New Daily Class', 'Nova Aula do Dia', 'Nouveau Cours du Jour'],
    ['+ Asignar', '+ Assign', '+ Inscrever', '+ Inscrire'],
    ['+ Registrar Nuevo Cliente & Ficha Médica', '+ Register New Member & Medical Sheet', '+ Cadastrar Novo Aluno e Ficha Médica', '+ Enregistrer Nouveau Membre & Fiche Médicale'],
    ['🟢 SUSCRIPCIONES AL DÍA', '🟢 ACTIVE MEMBERSHIPS', '🟢 MATRÍCULAS EM DIA', '🟢 ABONNEMENTS À JOUR'],
    ['Más de 5 días vigentes', 'More than 5 days remaining', 'Mais de 5 dias vigentes', 'Plus de 5 jours restants'],
    ['🟡 PRÓXIMOS A VENCER (≤5 DÍAS)', '🟡 EXPIRING SOON (≤5 DAYS)', '🟡 PRÓXIMOS DO VENCIMENTO (≤5 DIAS)', '🟡 EXPIRENT BIENTÔT (≤5 JOURS)'],
    ['Dar seguimiento preventivo', 'Send preventive follow-up', 'Fazer acompanhamento preventivo', 'Effectuer un suivi préventif'],
    ['🔴 VENCIDOS / POR RENOVAR', '🔴 EXPIRED / TO RENEW', '🔴 VENCIDOS / PARA RENOVAR', '🔴 EXPIRÉS / À RENOUVELER'],
    ['Cobrar o enviar recordatorio', 'Collect payment or send reminder', 'Cobrar ou enviar lembrete', 'Encaisser ou envoyer un rappel'],
    ['TOTAL CLIENTES', 'TOTAL MEMBERS', 'TOTAL DE ALUNOS', 'TOTAL MEMBRES'],
    ['Buscar cliente por nombre, código (GFM-0001), cédula, teléfono o tipo de suscripción...', 'Search member by name, code (GFM-0001), ID, phone, or membership type...', 'Buscar aluno por nome, código (GFM-0001), CPF, telefone ou plano...', 'Rechercher membre par nom, code (GFM-0001), ID, téléphone ou abonnement...'],
    ['🟢 Al Día', '🟢 Active', '🟢 Em Dia', '🟢 À Jour'],
    ['🟡 Próximo a Vencer', '🟡 Expiring Soon', '🟡 Próximo a Vencer', '🟡 Expire Bientôt'],
    ['🟡 PRÓXIMO A VENCER', '🟡 EXPIRING SOON', '🟡 PRÓXIMO A VENCER', '🟡 EXPIRE BIENTÔT'],
    ['🔴 Vencido', '🔴 Expired', '🔴 Vencido', '🔴 Expiré'],
    ['Renovar', 'Renew', 'Renovar', 'Renouveler'],
    ['Abrir WhatsApp', 'Open WhatsApp', 'Abrir WhatsApp', 'Ouvrir WhatsApp'],
    ['Mensualidad Completa (30 Días)', 'Full Monthly Membership (30 Days)', 'Mensalidade Completa (30 Dias)', 'Abonnement Mensuel Complet (30 Jours)'],
    ['Suscripción Quincenal (15 Días)', 'Biweekly Membership (15 Days)', 'Plano Quinzenal (15 Dias)', 'Abonnement Quinzaine (15 Jours)'],
    ['Membresía Quincenal (15 Días)', 'Biweekly Membership (15 Days)', 'Plano Quinzenal (15 Dias)', 'Abonnement Quinzaine (15 Jours)'],
    ['Suscripción Semanal (7 Días)', 'Weekly Membership (7 Days)', 'Plano Semanal (7 Dias)', 'Abonnement Hebdomadaire (7 Jours)'],
    ['Membresía Semanal (7 Días)', 'Weekly Membership (7 Days)', 'Plano Semanal (7 Dias)', 'Abonnement Hebdomadaire (7 Jours)'],
    ['Pase por Día (Acceso General)', 'Day Pass (General Access)', 'Diária / Day Pass (Acesso Geral)', 'Pass Journée (Accès Général)'],
    ['Plan Trimestral Pro (90 Días)', 'Pro Quarterly Plan (90 Days)', 'Plano Trimestral Pro (90 Dias)', 'Forfait Trimestriel Pro (90 Jours)'],
    ['+ Nueva Suscripción', '+ New Membership Plan', '+ Novo Plano / Assinatura', '+ Nouvel Abonnement'],
    ['+ Agregar Producto', '+ Add Product', '+ Adicionar Produto', '+ Ajouter Produit'],
    ['📊 Corte X (Parcial)', '📊 X-Report (Partial Shift)', '📊 Relatório X (Parcial)', '📊 Rapport X (Partiel)'],
    ['🔒 Corte Z (Cierre)', '🔒 Z-Report (Register Close)', '🔒 Fechamento Z (Caixa)', '🔒 Clôture Z (Caisse)'],
    ['Diario Digital de Caja:', 'Digital Cash Drawer Ledger:', 'Diário Digital de Caixa:', 'Journal Numérique de Caisse :'],
    ['🟢 Día en Curso (Hoy)', '🟢 Current Day (Today)', '🟢 Dia Atual (Hoje)', '🟢 Jour en Cours (Aujourd’hui)'],
    ['Traslados Caja (+)', 'Cash Transfers In (+)', 'Transferências p/ Caixa (+)', 'Transferts Caisse (+)'],
    ['Ventas Efectivo (+)', 'Cash Sales (+)', 'Vendas em Dinheiro (+)', 'Ventes Espèces (+)'],
    ['Salidas Mostrador (-)', 'Counter Payouts (-)', 'Saídas do Balcão (-)', 'Sorties Comptoir (-)'],
    ['Efectivo Gaveta', 'Cash in Drawer', 'Dinheiro na Gaveta', 'Espèces en Caisse'],
    ['Ventas Tarjeta', 'Card Sales', 'Vendas no Cartão', 'Ventes par Carte'],
    ['Transferencias', 'Bank Transfers', 'Transferências', 'Virements'],
    ['🔍 Buscar suscripción o producto por nombre, SKU o categoría...', '🔍 Search membership or product by name, SKU, or category...', '🔍 Buscar plano ou produto por nome, SKU ou categoria...', '🔍 Rechercher abonnement ou produit par nom, SKU ou catégorie...'],
    ['Ticket en Curso', 'Current Receipt', 'Cupom em Andamento', 'Ticket en Cours'],
    ['Cliente Particular Mostrador (Consumidor Final)', 'Walk-In Counter Customer (General)', 'Cliente Avulso Balcão (Consumidor Final)', 'Client Comptoir (Passage)'],
    ['🏛️ + Factura Formal / Razón Social (RUC o Cédula)', '🏛️ + Formal Tax Invoice / Company Name (Tax ID)', '🏛️ + Fatura Formal / Razão Social (CNPJ ou CPF)', '🏛️ + Facture Formelle / Raison Sociale (SIRET)'],
    ['Ticket vacío. Haga clic en cualquier producto o suscripción.', 'Empty cart. Click any product or membership plan to add it.', 'Carrinho vazio. Clique em qualquer produto ou plano para adicionar.', 'Panier vide. Cliquez sur un produit ou un abonnement pour l’ajouter.'],
    ['Total a Cobrar', 'Total Due', 'Total a Cobrar', 'Total à Encaisser'],
    ['Facturar Venta', 'Complete Sale & Print Receipt', 'Faturar Venda', 'Facturer la Vente'],
    ['Arqueo de Turno y Cuadre de Caja', 'Shift Cash Count & Register Reconciliation', 'Conferência de Turno e Fechamento de Caixa', 'Comptage d’Équipe & Rapprochement de Caisse'],
    ['Cerrar Caja del Día', 'Close Daily Cash Register', 'Fechar Caixa do Dia', 'Clôturer la Caisse du Jour'],
    ['TOTAL PRODUCTOS & UNIDADES', 'TOTAL PRODUCTS & UNITS', 'TOTAL DE PRODUTOS E UNIDADES', 'TOTAL PRODUITS & UNITÉS'],
    ['unidades físicas en stock', 'physical units in stock', 'unidades físicas em estoque', 'unités physiques en stock'],
    ['VALORIZACIÓN AL COSTO', 'VALUATION AT COST', 'VALORIZAÇÃO A CUSTO', 'VALORISATION AU COÛT'],
    ['Capital invertido en inventario', 'Capital invested in inventory', 'Capital investido em estoque', 'Capital investi en stock'],
    ['VALORIZACIÓN A LA VENTA', 'RETAIL VALUATION', 'VALORIZAÇÃO A VENDA', 'VALORISATION À LA VENTE'],
    ['Valor proyectado de venta', 'Projected retail sales value', 'Valor projetado de venda', 'Valeur de vente projetée'],
    ['UTILIDAD PROYECTADA', 'PROJECTED PROFIT', 'LUCRO PROJETADO', 'BÉNÉFICE PROJETÉ'],
    ['Margen promedio estimado', 'Estimated average profit margin', 'Margem média estimada', 'Marge moyenne estimée'],
    ['+ Categoría', '+ Category', '+ Categoria', '+ Catégorie'],
    ['+ Nuevo Producto', '+ New Product', '+ Novo Produto', '+ Nouveau Produit'],
    ['Exportar CSV', 'Export CSV', 'Exportar CSV', 'Exporter CSV'],
    ['Buscar por producto, SKU, categoría o proveedor...', 'Search by product, SKU, category, or supplier...', 'Buscar por produto, SKU, categoria ou fornecedor...', 'Rechercher par produit, SKU, catégorie ou fournisseur...'],
    ['Todos los Proveedores', 'All Suppliers', 'Todos os Fornecedores', 'Tous les Fournisseurs'],
    ['Módulo de Proveedores, Facturas y Compras', 'Suppliers, Invoices & Purchases Module', 'Módulo de Fornecedores, Faturas e Compras', 'Module Fournisseurs, Factures & Achats'],
    ['Administre distribuidores de suplementos, bebidas, mantenimiento de máquinas e insumos', 'Manage supplement distributors, beverages, equipment maintenance, and gym supplies', 'Gerencie distribuidores de suplementos, bebidas, manutenção de equipamentos e insumos', 'Gérez les distributeurs de suppléments, boissons, maintenance machines et fournitures'],
    ['+ Registrar Compra / Factura', '+ Record Purchase / Invoice', '+ Registrar Compra / Fatura', '+ Enregistrer Achat / Facture'],
    ['Buscar proveedor por empresa, contacto, categoría de suministro, RUC o teléfono...', 'Search supplier by company, contact, supply category, Tax ID, or phone...', 'Buscar fornecedor por empresa, contato, categoria, CNPJ ou telefone...', 'Rechercher fournisseur par entreprise, contact, catégorie, SIRET ou téléphone...'],
    ['INGRESOS DEL PERÍODO', 'PERIOD INCOME', 'RECEITAS DO PERÍODO', 'REVENUS DE LA PÉRIODE'],
    ['Suscripciones, pases diarios y mostrador', 'Memberships, day passes, and counter sales', 'Mensalidades, diárias e vendas no balcão', 'Abonnements, pass journée et ventes comptoir'],
    ['GASTOS Y SALIDAS DEL PERÍODO', 'PERIOD EXPENSES & OUTFLOWS', 'DESPESAS E SAÍDAS DO PERÍODO', 'DÉPENSES & SORTIES DE LA PÉRIODE'],
    ['Proveedores, Servicios & Nómina', 'Suppliers, Utilities & Payroll', 'Fornecedores, Serviços e Folha', 'Fournisseurs, Services & Paie'],
    ['DISPONIBILIDAD / UTILIDAD NETA', 'NET AVAILABILITY / PROFIT', 'DISPONIBILIDADE / LUCRO LÍQUIDO', 'DISPONIBILITÉ / BÉNÉFICE NET'],
    ['Categorías y Conceptos (Gimnasio)', 'Gym Accounting Categories & Concepts', 'Categorias e Conceitos (Academia)', 'Catégories & Concepts (Salle de Sport)'],
    ['💸 Trasladar a Caja Chica (POS)', '💸 Transfer to Petty Cash (POS Drawer)', '💸 Transferir para Caixa Pequeno (PDV)', '💸 Transférer vers Petite Caisse (PDV)'],
    ['Descargar Reporte en Excel (CSV)', 'Download Excel Report (CSV)', 'Baixar Relatório em Excel (CSV)', 'Télécharger le Rapport Excel (CSV)'],
    ['Filtrar Rango de Fechas:', 'Filter Date Range:', 'Filtrar Período de Datas:', 'Filtrer par Plage de Dates :'],
    ['🟢 Ingresos', '🟢 Income', '🟢 Receitas', '🟢 Revenus'],
    ['🔴 Gastos', '🔴 Expenses', '🔴 Despesas', '🔴 Dépenses'],
    ['Registro Rápido de Ingresos y Gastos', 'Quick Income & Expense Entry', 'Registro Rápido de Receitas e Despesas', 'Saisie Rapide des Revenus & Dépenses'],
    ['🟢 + INGRESO', '🟢 + INCOME', '🟢 + RECEITA', '🟢 + REVENU'],
    ['🔴 - GASTO', '🔴 - EXPENSE', '🔴 - DESPESA', '🔴 - DÉPENSE'],
    ['Concepto / Detalle del Movimiento *', 'Transaction Concept / Detail *', 'Conceito / Detalhe do Movimento *', 'Libellé / Détail du Mouvement *'],
    ['Nº Factura / Comprobante (Opcional)', 'Invoice / Receipt # (Optional)', 'Nº da Fatura / Comprovante (Opcional)', 'N° Facture / Justificatif (Optionnel)'],
    ['Guardar Ingreso en Contabilidad', 'Save Income to Accounting', 'Salvar Receita na Contabilidade', 'Enregistrer le Revenu en Comptabilité'],
    ['Guardar Gasto en Contabilidad', 'Save Expense to Accounting', 'Salvar Despesa na Contabilidade', 'Enregistrer la Dépense en Comptabilité'],
    ['Seleccionar Cliente / Atleta', 'Select Member / Athlete', 'Selecionar Aluno / Atleta', 'Sélectionner Membre / Athlète'],
    ['Expediente Antropométrico', 'Body Composition & Anthropometry Record', 'Prontuário Antropométrico', 'Dossier Anthropométrique'],
    ['Peso Corporal (kg)', 'Body Weight (kg)', 'Peso Corporal (kg)', 'Poids Corporel (kg)'],
    ['% Grasa Corporal', 'Body Fat %', '% Gordura Corporal', '% Masse Grasse'],
    ['Masa Muscular (kg)', 'Muscle Mass (kg)', 'Massa Muscular (kg)', 'Masse Musculaire (kg)'],
    ['Medidas Corporales (Perímetros cm)', 'Body Measurements (Circumferences cm)', 'Medidas Corporais (Perímetros cm)', 'Mensurations Corporelles (Périmètres cm)'],
    ['Pecho / Tórax', 'Chest / Thorax', 'Peito / Tórax', 'Poitrine / Thorax'],
    ['Cintura Abdominal', 'Waist / Abdomen', 'Cintura Abdominal', 'Tour de Taille'],
    ['Brazo Contraído', 'Flexed Arm', 'Braço Contraído', 'Bras Contracté'],
    ['Pierna / Muslo', 'Leg / Thigh', 'Perna / Coxa', 'Jambe / Cuisse'],
    ['Objetivo Físico', 'Fitness Goal', 'Objetivo Físico', 'Objectif Physique'],
    ['Nivel de Entrenamiento', 'Training Experience Level', 'Nível de Treinamento', 'Niveau d’Entraînement'],
    ['Días Disponibles / Semana', 'Available Days / Week', 'Dias Disponíveis / Semana', 'Jours Disponibles / Semaine'],
    ['Lesiones o Padecimientos a Proteger en la Rutina', 'Injuries or Conditions to Protect in Workout Routine', 'Lesões ou Condições para Proteger no Treino', 'Blessures ou Pathologies à Protéger'],
    ['Guardar Medidas', 'Save Body Metrics', 'Salvar Medidas', 'Enregistrer les Mesures'],
    ['Regenerar Rutina con IA', 'Regenerate AI Workout Routine', 'Regenerar Treino com IA', 'Régénérer le Programme avec l’IA'],
    ['Ver JSON Gemini', 'View Gemini JSON', 'Ver JSON Gemini', 'Voir JSON Gemini'],
    ['Hipertrofia Muscular', 'Muscle Hypertrophy', 'Hipertrofia Muscular', 'Hypertrophie Musculaire'],
    ['Definición / Pérdida Grasa', 'Fat Loss / Cutting', 'Definição / Perda de Gordura', 'Sèche / Perte de Gras'],
    ['Fuerza Máxima Power', 'Max Strength / Powerlifting', 'Força Máxima / Power', 'Force Maximale / Power'],
    ['Rehabilitación Funcional', 'Functional Rehabilitation', 'Reabilitação Funcional', 'Rééducation Fonctionnelle'],
    ['Principiante', 'Beginner', 'Iniciante', 'Débutant'],
    ['Intermedio', 'Intermediate', 'Intermediário', 'Intermédiaire'],
    ['Avanzado / Atleta', 'Advanced / Athlete', 'Avançado / Atleta', 'Avancé / Athlète'],
    ['Adaptación Biomecánica & Seguridad Articular:', 'Biomechanical Adaptation & Joint Safety:', 'Adaptação Biomecânica e Segurança Articular:', 'Adaptation Biomécanique & Sécurité Articulaire :'],
    ['Personalice los nombres, correos, roles de acceso y asigne las contraseñas de su equipo de trabajo', 'Customize names, emails, access roles, and assign passwords for your team members', 'Personalize nomes, e-mails, perfis de acesso e defina as senhas da sua equipe', 'Personnalisez les noms, e-mails, rôles d’accès et mots de passe de votre équipe'],
    ['Nombre Completo del Personal', 'Staff Full Name', 'Nome Completo do Membro', 'Nom Complet du Personnel'],
    ['Usuario / Correo de Acceso', 'Login Username / Email', 'Usuário / E-mail de Acesso', 'Identifiant / E-mail de Connexion'],
    ['Rol y Nivel de Acceso', 'Role & Access Level', 'Perfil e Nível de Acesso', 'Rôle & Niveau d’Accès'],
    ['PIN / Contraseña de Seguridad', 'Security PIN / Password', 'PIN / Senha de Segurança', 'PIN / Mot de Passe de Sécurité'],
    ['Guardar Usuario y Contraseña', 'Save User & Password', 'Salvar Usuário e Senha', 'Enregistrer Utilisateur & Mot de Passe'],
    ['Cargue el logotipo oficial y personalice toda la información del gimnasio', 'Upload your official logo and customize all gym profile settings', 'Carregue o logotipo oficial e personalize todas as informações da academia', 'Importez le logo officiel et personnalisez toutes les informations du club'],
    ['Nombre Comercial del Gimnasio / Empresa *', 'Gym / Fitness Club Commercial Name *', 'Nome Comercial da Academia / Empresa *', 'Nom Commercial de la Salle de Sport / Entreprise *'],
    ['Dirección Física de la Sucursal', 'Branch Street Address', 'Endereço Físico da Unidade', 'Adresse Physique de l’Établissement'],
    ['Número de Teléfono / WhatsApp', 'Phone / WhatsApp Number', 'Número de Telefone / WhatsApp', 'Numéro de Téléphone / WhatsApp'],
    ['Acceso por Semáforo', 'Traffic-Light Access Control', 'Acesso por Semáforo', 'Contrôle d’Accès par Feu'],
    ['POS & Ticket 58mm', 'POS & 58mm Thermal Receipt', 'PDV e Cupom 58mm', 'PDV & Ticket 58mm'],
    ['Rutinas Gemini IA', 'Gemini AI Workouts', 'Treinos Gemini IA', 'Programmes Gemini IA'],
    ['Plataforma Cloud 2026 • 100% Gratuita', 'Cloud Platform 2026 • Active License', 'Plataforma Cloud 2026 • Licença Ativa', 'Plateforme Cloud 2026 • Licence Active'],
    ['Acceso Seguro • Personal Autorizado', 'Secure Access • Authorized Staff', 'Acesso Seguro • Pessoal Autorizado', 'Accès Sécurisé • Personnel Autorisé'],
    ['Usuario o Correo Electrónico', 'Username or Email Address', 'Usuário ou E-mail', 'Identifiant ou Adresse E-mail'],
    ['Descargar Manual Oficial Kinetix Gym ERP (PDF)', 'Download Official Kinetix Gym ERP Manual (PDF)', 'Baixar Manual Oficial Kinetix Gym ERP (PDF)', 'Télécharger le Manuel Officiel Kinetix Gym ERP (PDF)'],
    ['Categorías', 'Categories', 'Categorias', 'Catégories'],
    ['Conceptos', 'Concepts', 'Conceitos', 'Concepts'],
    ['Proveedores', 'Suppliers', 'Fornecedores', 'Fournisseurs'],
    ['Clientes', 'Clients', 'Clientes', 'Clients'],
    ['Pacientes', 'Patients', 'Pacientes', 'Patients'],
    ['Fechas', 'Dates', 'Datas', 'Dates'],
    ['Productos', 'Products', 'Produtos', 'Produits'],
    ['Servicios', 'Services', 'Serviços', 'Services'],
    ['Compras', 'Purchases', 'Compras', 'Achats'],
    ['Gastos', 'Expenses', 'Despesas', 'Dépenses'],
    ['Ventas', 'Sales', 'Vendas', 'Ventes'],
    ['Facturas', 'Invoices', 'Faturas', 'Factures'],
    ['Usuarios', 'Users', 'Usuários', 'Utilisateurs'],
    ['Insumos', 'Supplies', 'Insumos', 'Fournitures'],
    ['Movimientos', 'Transactions', 'Movimentos', 'Mouvements'],
    ['Sucursales', 'Branches', 'Filiais', 'Agences'],
    ['Especialistas', 'Specialists', 'Especialistas', 'Spécialistes'],
    ['Comisiones', 'Commissions', 'Comissões', 'Commissions'],
    ['Suscripciones', 'Memberships', 'Assinaturas', 'Abonnements'],
    ['Cotizaciones', 'Quotations', 'Orçamentos', 'Devis'],
    ['Consultas', 'Consultations', 'Consultas', 'Consultations'],
    ['Expedientes', 'Medical Records', 'Prontuários', 'Dossiers'],
    ['Recordatorios', 'Reminders', 'Lembretes', 'Rappels'],
    ['Ingresos', 'Income', 'Receitas', 'Revenus'],
    ['Egresos', 'Outflows', 'Saídas', 'Sorties'],
    ['Cuentas por Cobrar', 'Accounts Receivable (AR)', 'Contas a Receber', 'Créances Clients'],
    ['Cuentas por Pagar', 'Accounts Payable (AP)', 'Contas a Pagar', 'Dettes Fournisseurs'],
    ['Cuenta por Cobrar', 'Accounts Receivable (AR)', 'Conta a Receber', 'Créance Client'],
    ['Cuenta por Pagar', 'Accounts Payable (AP)', 'Conta a Pagar', 'Dette Fournisseur'],
    ['% Margen Ganancia:', '% Profit Margin:', '% Margem de Lucro:', '% Marge Bénéficiaire :'],
    ['% s/ costo', '% on cost', '% s/ custo', '% sur coût'],
    ['(Aplicar)', '(Apply)', '(Aplicar)', '(Appliquer)'],
    ['-- Compra General / Sin vincular a SKU específico --', '-- General Purchase / Not linked to specific SKU --', '-- Compra Geral / Sem vínculo com SKU específico --', '-- Achat Général / Non lié à un SKU spécifique --'],
    ['Abono Inicial ($):', 'Initial Down Payment ($):', 'Entrada / Abono Inicial ($):', 'Acompte Initial ($) :'],
    ['Abono Inicial ($)', 'Initial Down Payment ($)', 'Entrada / Abono Inicial ($)', 'Acompte Initial ($)'],
    ['Buscar Proveedor (Nombre o RUC):', 'Search Supplier (Name or Tax ID):', 'Buscar Fornecedor (Nome ou CNPJ):', 'Rechercher Fournisseur (Nom ou SIRET) :'],
    ['Categoría / Concepto', 'Category / Concept', 'Categoria / Conceito', 'Catégorie / Concept'],
    ['Categoría / Estado', 'Category / Status', 'Categoria / Status', 'Catégorie / Statut'],
    ['Categoría de Compra / Rubro:', 'Purchase Category / Line:', 'Categoria da Compra / Ramo:', 'Catégorie d’Achat :'],
    ['Categoría del Gasto:', 'Expense Category:', 'Categoria da Despesa:', 'Catégorie de Dépense :'],
    ['Concepto / Detalle:', 'Concept / Detail:', 'Conceito / Detalhe:', 'Concept / Détail :'],
    ['Concepto o Descripción:', 'Concept or Description:', 'Conceito ou Descrição:', 'Concept ou Description :'],
    ['Condición', 'Terms', 'Condição', 'Condition'],
    ['Condición de Pago:', 'Payment Terms:', 'Condição de Pagamento:', 'Condition de Paiement :'],
    ['Confirmar Gasto', 'Confirm Expense', 'Confirmar Despesa', 'Confirmer la Dépense'],
    ['Control de obligaciones, vencimientos y abonos a proveedores.', 'Track supplier obligations, due dates, and partial payments.', 'Controle de obrigações, vencimentos e pagamentos a fornecedores.', 'Suivi des échéances, obligations et acomptes fournisseurs.'],
    ['Cálculo de Margen, Ganancia y Precio de Venta', 'Profit Margin, Markup & Sale Price Calculator', 'Cálculo de Margem, Lucro e Preço de Venda', 'Calcul de Marge, Bénéfice et Prix de Vente'],
    ['Datos generales, categoría, proveedor relacionado y vencimiento', 'General details, category, linked supplier, and expiration date', 'Dados gerais, categoria, fornecedor vinculado e validade', 'Détails généraux, catégorie, fournisseur lié et expiration'],
    ['Descargar Reporte Financiero Completo', 'Download Full Financial Report', 'Baixar Relatório Financeiro Completo', 'Télécharger le Rapport Financier Complet'],
    ['Descargar solo Compras a Proveedores', 'Download Supplier Purchases Only', 'Baixar Apenas Compras de Fornecedores', 'Télécharger Uniquement les Achats Fournisseurs'],
    ['Descargar solo Cuentas por Cobrar', 'Download Accounts Receivable Only', 'Baixar Apenas Contas a Receber', 'Télécharger Uniquement les Créances Clients'],
    ['Descargar solo Cuentas por Pagar', 'Download Accounts Payable Only', 'Baixar Apenas Contas a Pagar', 'Télécharger Uniquement les Dettes Fournisseurs'],
    ['Descargar solo Gastos Operativos', 'Download Operating Expenses Only', 'Baixar Apenas Despesas Operacionais', 'Télécharger Uniquement les Dépenses Opérationnelles'],
    ['Descargar solo Gastos Médicos e Insumos', 'Download Medical Expenses & Supplies Only', 'Baixar Apenas Despesas Médicas e Insumos', 'Télécharger Uniquement les Dépenses Médicales'],
    ['Descargar solo Ingresos y Consultas', 'Download Income & Consultations Only', 'Baixar Apenas Receitas e Consultas', 'Télécharger Uniquement les Revenus & Consultations'],
    ['Descargar solo Gastos y Ads', 'Download Expenses & Ads Only', 'Baixar Apenas Despesas e Anúncios', 'Télécharger Uniquement les Dépenses & Pub'],
    ['Descargar solo Ingresos y Cierres', 'Download Revenue & Closings Only', 'Baixar Apenas Receitas e Fechamentos', 'Télécharger Uniquement les Revenus & Ventes'],
    ['Detalle de Productos / Observación:', 'Products Detail / Notes:', 'Detalhe dos Produtos / Observação:', 'Détail des Produits / Observation :'],
    ['Factura al crédito / Pedido pendiente de liquidar', 'Credit invoice / Order pending settlement', 'Fatura a prazo / Pedido pendente de quitação', 'Facture à crédit / Commande en attente de règlement'],
    ['Facturas de proveedores', 'Supplier invoices', 'Faturas de fornecedores', 'Factures fournisseurs'],
    ['Clientes con crédito activo', 'Clients with active credit', 'Clientes com crédito ativo', 'Clients avec crédit actif'],
    ['Fecha Emisión:', 'Issue Date:', 'Data de Emissão:', 'Date d’Émission :'],
    ['Fecha de Compra:', 'Purchase Date:', 'Data da Compra:', 'Date d’Achat :'],
    ['Fecha del Gasto:', 'Expense Date:', 'Data da Despesa:', 'Date de la Dépense :'],
    ['Fecha y Hora:', 'Date & Time:', 'Data e Hora:', 'Date & Heure :'],
    ['Filtrado por categoría', 'Filtered by category', 'Filtrado por categoria', 'Filtré par catégorie'],
    ['Folio / Referencia:', 'Receipt / Reference #:', 'Fólio / Referência:', 'N° / Référence :'],
    ['Folio Factura:', 'Invoice #:', 'Nº da Fatura:', 'N° de Facture :'],
    ['Ganancia Estimada ($):', 'Estimated Profit ($):', 'Lucro Estimado ($):', 'Bénéfice Estimé ($) :'],
    ['Guardar Compra', 'Save Purchase', 'Salvar Compra', 'Enregistrer l’Achat'],
    ['Guardar Cuenta', 'Save Account', 'Salvar Conta', 'Enregistrer le Compte'],
    ['Guardar Producto', 'Save Product', 'Salvar Produto', 'Enregistrer le Produit'],
    ['Guardar Proveedor', 'Save Supplier', 'Salvar Fornecedor', 'Enregistrer le Fournisseur'],
    ['Guardar Proveedor Médico', 'Save Medical Supplier', 'Salvar Fornecedor Médico', 'Enregistrer le Fournisseur Médical'],
    ['Guardar Expediente', 'Save Medical Record', 'Salvar Prontuário', 'Enregistrer le Dossier'],
    ['Guardar Consulta / Receta', 'Save Consultation / Prescription', 'Salvar Consulta / Receita', 'Enregistrer Consultation / Ordonnance'],
    ['Guardar Lead', 'Save Lead', 'Salvar Lead', 'Enregistrer le Prospect'],
    ['Guardar Registro', 'Save Record', 'Salvar Registro', 'Enregistrer'],
    ['Hacer clic para fijar precio sugerido', 'Click to apply suggested price', 'Clique para aplicar o preço sugerido', 'Cliquez pour appliquer le prix suggéré'],
    ['Incluye ventas al crédito desde el POS y créditos directos registrados.', 'Includes POS credit sales and directly recorded receivables.', 'Inclui vendas a prazo do PDV e créditos diretos registrados.', 'Inclut les ventes à crédit du PDV et les créances directes.'],
    ['Inmediata / Lote', 'Immediate / Batch', 'Imediata / Lote', 'Immédiate / Lot'],
    ['Manual o Sugerido', 'Manual or Suggested', 'Manual ou Sugerido', 'Manuel ou Suggéré'],
    ['Nombre del Cliente / Deudor:', 'Client / Debtor Name:', 'Nome do Cliente / Devedor:', 'Nom du Client / Débiteur :'],
    ['Nombre del Proveedor / Acreedor:', 'Supplier / Creditor Name:', 'Nome do Fornecedor / Credor:', 'Nom du Fournisseur / Créancier :'],
    ['Nombre del proveedor seleccionado o escribe uno...', 'Selected supplier name or type a new one...', 'Nome do fornecedor selecionado ou digite um...', 'Nom du fournisseur sélectionné ou saisissez-en un...'],
    ['N° Factura / Referencia:', 'Invoice / Reference #:', 'Nº Fatura / Referência:', 'N° Facture / Référence :'],
    ['Presets:', 'Presets:', 'Predefinições:', 'Préréglages :'],
    ['Sugerido:', 'Suggested:', 'Sugerido:', 'Suggéré :'],
    ['Proveedor / Categoría', 'Supplier / Category', 'Fornecedor / Categoria', 'Fournisseur / Catégorie'],
    ['Proveedor Asignado / Lista de Proveedores:', 'Assigned Supplier / Suppliers List:', 'Fornecedor Atribuído / Lista de Fornecedores:', 'Fournisseur Assigné / Liste des Fournisseurs :'],
    ['🏢 Proveedor Asignado / Seleccionar o Buscar:', '🏢 Assigned Supplier / Select or Search:', '🏢 Fornecedor Atribuído / Selecionar ou Buscar:', '🏢 Fournisseur Assigné / Sélectionner ou Rechercher :'],
    ['🏢 Proveedor Relacionado al Producto:', '🏢 Supplier Linked to Product:', '🏢 Fornecedor Vinculado ao Produto:', '🏢 Fournisseur Lié au Produit :'],
    ['🏢 Seleccionar Proveedor Registrado:', '🏢 Select Registered Supplier:', '🏢 Selecionar Fornecedor Cadastrado:', '🏢 Sélectionner un Fournisseur Enregistré :'],
    ['🏢 Selección de Categoría y Proveedor Registrado:', '🏢 Category & Registered Supplier Selection:', '🏢 Seleção de Categoria e Fornecedor Cadastrado:', '🏢 Sélection de Catégorie & Fournisseur Enregistré :'],
    ['Proveedor Confirmado:', 'Confirmed Supplier:', 'Fornecedor Confirmado:', 'Fournisseur Confirmé :'],
    ['Referencia / Comprobante', 'Reference / Receipt #', 'Referência / Comprovante', 'Référence / Justificatif'],
    ['Registrar Cuenta por Cobrar (CxC)', 'Record Accounts Receivable (AR)', 'Registrar Conta a Receber (AR)', 'Enregistrer Créance Client'],
    ['📥 Registrar Cuenta por Cobrar (Cliente)', '📥 Record Accounts Receivable (Client)', '📥 Registrar Conta a Receber (Cliente)', '📥 Enregistrer Créance Client'],
    ['📤 Registrar Cuenta por Pagar (Proveedor)', '📤 Record Accounts Payable (Supplier)', '📤 Registrar Conta a Pagar (Fornecedor)', '📤 Enregistrer Dette Fournisseur'],
    ['Total Facturado ($):', 'Total Billed ($):', 'Total Faturado ($):', 'Total Facturé ($) :'],
    ['Unidades Compradas:', 'Purchased Units:', 'Unidades Compradas:', 'Unités Achetées :'],
    ['Vinculado a categorías de productos, compras y gastos operativos', 'Linked to product categories, purchases, and operating expenses', 'Vinculado a categorias de produtos, compras e despesas operacionais', 'Lié aux catégories de produits, achats et dépenses opérationnelles'],
    ['Vincular a Producto de Inventario (Opcional - Suma al Stock):', 'Link to Inventory Product (Optional - Adds to Stock):', 'Vincular a Produto do Estoque (Opcional - Soma ao Estoque):', 'Lier à un Produit du Stock (Optionnel - Ajoute au Stock) :'],
    ['Acciones Rápidas', 'Quick Actions', 'Ações Rápidas', 'Actions Rapides'],
    ['Agendar Cita', 'Schedule Appointment', 'Agendar Consulta', 'Planifier Rendez-vous'],
    ['Confirmar y Agendar', 'Confirm & Schedule', 'Confirmar e Agendar', 'Confirmer & Planifier'],
    ['Registrar Paciente', 'Register Patient', 'Cadastrar Paciente', 'Enregistrer le Patient'],
    ['Registrar Ingreso Clínico', 'Record Clinical Income', 'Registrar Receita Clínica', 'Enregistrer Revenu Clinique'],
    ['Registrar Movimiento', 'Record Transaction', 'Registrar Movimento', 'Enregistrer Mouvement'],
    ['Registrar Movimiento Comercial', 'Record Commercial Transaction', 'Registrar Movimento Comercial', 'Enregistrer Mouvement Commercial'],
    ['Registrar Lead', 'Register Lead', 'Cadastrar Lead', 'Enregistrer le Prospect'],
    ['Crear Cotización', 'Create Quotation', 'Criar Orçamento', 'Créer un Devis'],
    ['Correo Electrónico', 'Email Address', 'E-mail', 'Adresse E-mail'],
    ['Edad / Fecha Nac.', 'Age / Birth Date', 'Idade / Data Nasc.', 'Âge / Date de Naissance'],
    ['Tipo Sangre / DNI', 'Blood Type / National ID', 'Tipo Sanguíneo / CPF', 'Groupe Sanguin / ID'],
    ['Nombre Completo del Paciente / Cliente', 'Patient / Client Full Name', 'Nome Completo do Paciente / Cliente', 'Nom Complet du Patient / Client'],
    ['Nombre del Paciente / Cliente:', 'Patient / Client Name:', 'Nome do Paciente / Cliente:', 'Nom du Patient / Client :'],
    ['Nombre del Laboratorio / Distribuidora Médica', 'Lab / Medical Distributor Name', 'Nome do Laboratório / Distribuidora Médica', 'Nom du Laboratoire / Distributeur Médical'],
    ['Visitador / Contacto', 'Medical Rep / Contact', 'Representante / Contato', 'Visiteur / Contact'],
    ['🏥 Proveedor Médico Asignado / Buscar en Lista:', '🏥 Assigned Medical Supplier / Search List:', '🏥 Fornecedor Médico Atribuído / Buscar na Lista:', '🏥 Fournisseur Médical Assigné / Rechercher :'],
    ['🏥 Registrar Proveedor Médico / Laboratorio', '🏥 Register Medical Supplier / Lab', '🏥 Cadastrar Fornecedor Médico / Laboratório', '🏥 Enregistrer Fournisseur Médical / Laboratoire'],
    ['📥 Registrar Cuenta por Cobrar (Paciente / Aseguradora)', '📥 Record Accounts Receivable (Patient / Insurer)', '📥 Registrar Conta a Receber (Paciente / Convênio)', '📥 Enregistrer Créance (Patient / Assurance)'],
    ['📤 Registrar Cuenta por Pagar (Proveedor Médico / Laboratorio)', '📤 Record Accounts Payable (Medical Supplier / Lab)', '📤 Registrar Conta a Pagar (Fornecedor Médico / Laboratório)', '📤 Enregistrer Dette (Fournisseur Médical / Labo)'],
    ['🩺 Consulta Médica', '🩺 Medical Consultation', '🩺 Consulta Médica', '🩺 Consultation Médicale'],
    ['Consulta Médica', 'Medical Consultation', 'Consulta Médica', 'Consultation Médicale'],
    ['🦷 Odontología / Estética', '🦷 Dentistry / Aesthetics', '🦷 Odontologia / Estética', '🦷 Dentisterie / Esthétique'],
    ['Odontología / Ortodoncia', 'Dentistry / Orthodontics', 'Odontologia / Ortodontia', 'Dentisterie / Orthodontie'],
    ['🔬 Procedimiento / Ecografía', '🔬 Procedure / Ultrasound', '🔬 Procedimento / Ultrassom', '🔬 Acte Médical / Échographie'],
    ['Procedimiento / Cirugía Menor', 'Procedure / Minor Surgery', 'Procedimento / Pequena Cirurgia', 'Acte / Petite Chirurgie'],
    ['🧪 Laboratorio Externo', '🧪 External Laboratory', '🧪 Laboratório Externo', '🧪 Laboratoire Externe'],
    ['Laboratorio Externo', 'External Laboratory', 'Laboratório Externo', 'Laboratoire Externe'],
    ['💉 Insumos Médicos & Material', '💉 Medical Supplies & Materials', '💉 Insumos Médicos e Materiais', '💉 Fournitures & Matériel Médical'],
    ['Insumos Médicos & Material', 'Medical Supplies & Materials', 'Insumos Médicos e Materiais', 'Fournitures & Matériel Médical'],
    ['💊 Medicamentos & Reactivos', '💊 Medications & Reagents', '💊 Medicamentos e Reagentes', '💊 Médicaments & Réactifs'],
    ['Medicamentos & Reactivos', 'Medications & Reagents', 'Medicamentos e Reagentes', 'Médicaments & Réactifs'],
    ['🔬 Equipos & Mantenimiento Médico', '🔬 Medical Equipment & Maintenance', '🔬 Equipamentos e Manutenção Médica', '🔬 Équipements & Maintenance Médicale'],
    ['Equipos & Mantenimiento Médico', 'Medical Equipment & Maintenance', 'Equipamentos e Manutenção Médica', 'Équipements & Maintenance Médicale'],
    ['🏥 Renta / Servicios / Nómina', '🏥 Rent / Utilities / Payroll', '🏥 Aluguel / Serviços / Folha', '🏥 Loyer / Services / Paie'],
    ['Renta / Servicios / Nómina', 'Rent / Utilities / Payroll', 'Aluguel / Serviços / Folha', 'Loyer / Services / Paie'],
    ['🏦 Transferencia / Seguro', '🏦 Bank Transfer / Insurance', '🏦 Transferência / Convênio', '🏦 Virement / Assurance'],
    ['Transferencia / Seguro', 'Bank Transfer / Insurance', 'Transferência / Convênio', 'Virement / Assurance'],
    ['📝 Crédito / Pendiente', '📝 Credit / Pending', '📝 Crédito / Pendente', '📝 Crédit / En Attente'],
    ['Crédito / Pendiente', 'Credit / Pending', 'Crédito / Pendente', 'Crédit / En Attente'],
    ['⏳ Crédito / Saldo Pendiente', '⏳ Credit / Pending Balance', '⏳ Crédito / Saldo Pendente', '⏳ Crédit / Solde en Attente'],
    ['👶 Parámetros Pediátricos (Peso, Talla, PC, Vacunas)', '👶 Pediatric Parameters (Weight, Height, HC, Vaccines)', '👶 Parâmetros Pediátricos (Peso, Estatura, PC, Vacinas)', '👶 Paramètres Pédiatriques (Poids, Taille, PC, Vaccins)'],
    ['🤰 Control Gineco-Obstétrico (FUM, Gestas, Semanas, FCF)', '🤰 OB/GYN Monitoring (LMP, Gravida, Weeks, FHR)', '🤰 Controle Gineco-Obstétrico (DUM, Gestas, Semanas, BCF)', '🤰 Suivi Gynéco-Obstétrique (DDR, Semaines, RCF)'],
    ['🩺 Medicina Interna (Glucemia, Función Renal, Riesgo CV)', '🩺 Internal Medicine (Glucose, Renal Function, CV Risk)', '🩺 Medicina Interna (Glicemia, Função Renal, Risco CV)', '🩺 Médecine Interne (Glycémie, Fonction Rénale, Risque CV)'],
    ['🎗️ Control Oncológico (Estadio, ECOG, Ciclo Quimio/Inmuno)', '🎗️ Oncology Monitoring (Stage, ECOG, Chemo/Immuno Cycle)', '🎗️ Controle Oncológico (Estágio, ECOG, Ciclo Quimio/Imuno)', '🎗️ Suivi Oncologique (Stade, ECOG, Cycle Chimio/Immuno)'],
    ['✨ Detalles Técnicos del Servicio / Orden de Trabajo', '✨ Service Technical Details / Work Order', '✨ Detalhes Técnicos do Serviço / Ordem de Serviço', '✨ Détails Techniques du Service / Ordre de Travail'],
    ['Nombre del Cliente o Empresa', 'Client or Company Name', 'Nome do Cliente ou Empresa', 'Nom du Client ou de l’Entreprise'],
    ['Teléfono Comercial', 'Business Phone', 'Telefone Comercial', 'Téléphone Commercial'],
    ['🏢 Proveedor / Plataforma Asignada o Buscar', '🏢 Assigned Supplier / Platform or Search', '🏢 Fornecedor / Plataforma Atribuída ou Buscar', '🏢 Fournisseur / Plateforme Assignée ou Rechercher'],
    ['🏢 Registrar Proveedor B2B / Plataforma / Partner', '🏢 Register B2B Supplier / Platform / Partner', '🏢 Cadastrar Fornecedor B2B / Plataforma / Parceiro', '🏢 Enregistrer Fournisseur B2B / Plateforme / Partenaire'],
    ['💵 Registrar Ingreso / Cierre Comercial', '💵 Record Revenue / Commercial Deal Closing', '💵 Registrar Receita / Fechamento Comercial', '💵 Enregistrer Revenu / Vente Commerciale'],
    ['💸 Registrar Gasto / Inversión en Ads / Compra SaaS', '💸 Record Expense / Ad Spend / SaaS Purchase', '💸 Registrar Despesa / Investimento em Ads / Compra SaaS', '💸 Enregistrer Dépense / Budget Pub / Achat SaaS'],
    ['📤 Registrar Cuenta por Pagar (Comisión / Proveedor)', '📤 Record Accounts Payable (Commission / Supplier)', '📤 Registrar Conta a Pagar (Comissão / Fornecedor)', '📤 Enregistrer Dette (Commission / Fournisseur)'],
    ['Publicidad Meta / Google Ads', 'Meta / Google Ads Advertising', 'Publicidade Meta / Google Ads', 'Publicité Meta / Google Ads'],
    ['Suscripciones Software / Servidores', 'Software Subscriptions / Cloud Servers', 'Assinaturas de Software / Servidores', 'Abonnements Logiciels / Serveurs'],
    ['Comisiones de Ventas (Closers)', 'Sales Commissions (Closers)', 'Comissões de Vendas (Closers)', 'Commissions Commerciales (Closers)'],
    ['Comisiones / Freelancers', 'Commissions / Freelancers', 'Comissões / Freelancers', 'Commissions / Freelances'],
    ['Producción & Marketing', 'Production & Marketing', 'Produção e Marketing', 'Production & Marketing'],
    ['Operación & Servicios Corporativos', 'Operations & Corporate Services', 'Operação e Serviços Corporativos', 'Opérations & Services Corporatifs'],
    ['Cierre de Proyecto / Licencia', 'Project Closing / License Sale', 'Fechamento de Projeto / Licença', 'Clôture de Projet / Licence'],
    ['Iguala Mensual / Retainer', 'Monthly Retainer', 'Retainer / Mensalidade B2B', 'Abonnement Mensuel / Retainer'],
    ['Anticipo 50% Cotización', '50% Quotation Down Payment', 'Adiantamento 50% Orçamento', 'Acompte 50 % sur Devis'],
    ['💳 Tarjeta / Link de Pago', '💳 Card / Payment Link', '💳 Cartão / Link de Pagamento', '💳 Carte / Lien de Paiement'],
    ['Tarjeta / Link', 'Card / Payment Link', 'Cartão / Link', 'Carte / Lien'],
    ['🏦 Transferencia Corporativa', '🏦 Corporate Bank Transfer', '🏦 Transferência Corporativa', '🏦 Virement Bancaire Entreprise'],
    ['🤝 Referido', '🤝 Referral', '🤝 Indicação', '🤝 Recommandation'],
    ['Referido', 'Referral', 'Indicação', 'Recommandation'],
    ['🌐 Landing Web', '🌐 Website Landing Page', '🌐 Landing Page Web', '🌐 Page Web / Landing'],
    ['Landing Web', 'Website Landing Page', 'Landing Page Web', 'Page Web'],
    ['Café Espresso Doble / Bebida', 'Double Espresso Coffee / Drink', 'Café Espresso Duplo / Bebida', 'Café Espresso Double / Boisson'],
    ['Combo Ejecutivo / Menú Especial', 'Executive Combo / Special Menu', 'Combo Executivo / Menu Especial', 'Menu Exécutif / Formule Spéciale'],
    ['Corte Clásico + Barba VIP', 'Classic Haircut + VIP Beard Trim', 'Corte Clássico + Barba VIP', 'Coupe Classique + Barbe VIP'],
    ['Kit Cuidado Personal / Farmacia', 'Personal Care / Pharmacy Kit', 'Kit Cuidados Pessoais / Farmácia', 'Kit Soins Personnels / Pharmacie'],
    ['Audífonos Inalámbricos Pro', 'Pro Wireless Headphones', 'Fones de Ouvido Sem Fio Pro', 'Écouteurs Sans Fil Pro'],
    ['Camiseta Algodón Premium', 'Premium Cotton T-Shirt', 'Camiseta de Algodão Premium', 'T-Shirt Coton Premium'],
    ['Pago de Suministros y Bolsas Empaque', 'Packaging Bags & Supplies Payment', 'Pagamento de Suprimentos e Sacolas', 'Paiement Fournitures et Sacs d’Emballage'],
    ['Pago Servicio de Internet y Energía', 'Internet & Electric Utility Bill Payment', 'Pagamento de Internet e Energia Elétrica', 'Paiement Facture Internet et Électricité'],
    ['Bolsas impresas con logo y papelería térmica', 'Custom printed bags & thermal paper rolls', 'Sacolas impressas com logo e bobinas térmicas', 'Sacs imprimés avec logo et rouleaux thermiques'],
    ['Servicio de fibra óptica empresarial y electricidad local', 'Business fiber internet & local electricity service', 'Internet fibra empresarial e energia elétrica', 'Fibre optique professionnelle et électricité'],
    ['Reabastecimiento Café Premium y Bebidas (25 uds)', 'Premium Coffee & Beverages Restock (25 units)', 'Reabastecimento Café Premium e Bebidas (25 un)', 'Réapprovisionnement Café Premium & Boissons (25 u)'],
    ['Lote Audífonos Inalámbricos y Accesorios', 'Wireless Headphones & Accessories Batch', 'Lote Fones Sem Fio e Acessórios', 'Lot Écouteurs Sans Fil et Accessoires'],
    ['Venta al crédito de productos seleccionados', 'Credit sale of selected products', 'Venda a prazo de produtos selecionados', 'Vente à crédit de produits sélectionnés'],
    ['Pedido empresarial al crédito 15 días', 'Corporate order on 15-day credit terms', 'Pedido corporativo a prazo 15 dias', 'Commande entreprise à crédit 15 jours'],
    ['Suministros & Empaques Comerciales S.A.', 'Commercial Supplies & Packaging Co.', 'Suprimentos e Embalagens Comerciais S.A.', 'Fournitures & Emballages Commerciaux SA'],
    ['🏢 Suministros & Empaques Comerciales S.A.', '🏢 Commercial Supplies & Packaging Co.', '🏢 Suprimentos e Embalagens Comerciais S.A.', '🏢 Fournitures & Emballages Commerciaux SA'],
    ['Distribuidora Mayorista Central', 'Central Wholesale Distributor', 'Distribuidora Atacadista Central', 'Distributeur Grossiste Central'],
    ['🏢 Distribuidora Mayorista Central', '🏢 Central Wholesale Distributor', '🏢 Distribuidora Atacadista Central', '🏢 Distributeur Grossiste Central'],
    ['Importadora Tecnológica Global', 'Global Tech Importers Inc.', 'Importadora Tecnológica Global', 'Importateur Technologique Global'],
    ['🏢 Importadora Tecnológica Global', '🏢 Global Tech Importers Inc.', '🏢 Importadora Tecnológica Global', '🏢 Importateur Technologique Global'],
    ['Empresa de Energía & Telecomunicaciones', 'Power & Telecom Utility Co.', 'Empresa de Energia e Telecomunicações', 'Compagnie d’Énergie & Télécoms'],
    ['🏢 Empresa de Energía & Telecomunicaciones', '🏢 Power & Telecom Utility Co.', '🏢 Empresa de Energia e Telecomunicações', '🏢 Compagnie d’Énergie & Télécoms'],
    ['Inmobiliaria Comercial Centro', 'Downtown Commercial Properties', 'Imobiliária Comercial Centro', 'Immobilier Commercial Centre'],
    ['🏢 Inmobiliaria Comercial Centro', '🏢 Downtown Commercial Properties', '🏢 Imobiliária Comercial Centro', '🏢 Immobilier Commercial Centre'],
    ['Planilla Interna & Comisiones de Venta', 'Internal Payroll & Sales Commissions', 'Folha Interna e Comissões de Venda', 'Paie Interne & Commissions de Vente'],
    ['🏢 Planilla Interna & Comisiones de Venta', '🏢 Internal Payroll & Sales Commissions', '🏢 Folha Interna e Comissões de Venda', '🏢 Paie Interne & Commissions de Vente'],
    ['Supermercado & Caja Chica Express', 'Express Supermarket & Petty Cash', 'Supermercado e Caixa Pequeno Express', 'Supermarché & Petite Caisse Express'],
    ['🏢 Supermercado & Caja Chica Express', '🏢 Express Supermarket & Petty Cash', '🏢 Supermercado e Caixa Pequeno Express', '🏢 Supermarché & Petite Caisse Express'],
    ['Atención Corporativa', 'Corporate Support', 'Atendimento Corporativo', 'Support Entreprise'],
    ['Administración Local', 'Property Management', 'Administração Predial', 'Administration Locale'],
    ['Recursos Humanos', 'Human Resources', 'Recursos Humanos', 'Ressources Humaines'],
    ['Sucursal Central', 'Main Branch', 'Unidade Central', 'Agence Centrale'],
    ['Empresa Corporativa Delta', 'Delta Corporate Group', 'Empresa Corporativa Delta', 'Entreprise Corporative Delta'],
    ['🇳🇮 Nicaragua', '🇳🇮 Nicaragua', '🇳🇮 Nicarágua', '🇳🇮 Nicaragua'],
    ['🇲🇽 México', '🇲🇽 Mexico', '🇲🇽 México', '🇲🇽 Mexique'],
    ['🇨🇴 Colombia', '🇨🇴 Colombia', '🇨🇴 Colômbia', '🇨🇴 Colombie'],
    ['🇨🇷 Costa Rica', '🇨🇷 Costa Rica', '🇨🇷 Costa Rica', '🇨🇷 Costa Rica'],
    ['🇵🇦 Panamá', '🇵🇦 Panama', '🇵🇦 Panamá', '🇵🇦 Panama'],
    ['🇬🇹 Guatemala', '🇬🇹 Guatemala', '🇬🇹 Guatemala', '🇬🇹 Guatemala'],
    ['🇸🇻 El Salvador', '🇸🇻 El Salvador', '🇸🇻 El Salvador', '🇸🇻 Salvador'],
    ['🇭🇳 Honduras', '🇭🇳 Honduras', '🇭🇳 Honduras', '🇭🇳 Honduras'],
    ['🇩🇴 República Dominicana', '🇩🇴 Dominican Republic', '🇩🇴 República Dominicana', '🇩🇴 République Dominicaine'],
    ['🇵🇪 Perú', '🇵🇪 Peru', '🇵🇪 Peru', '🇵🇪 Pérou'],
    ['🇪🇨 Ecuador', '🇪🇨 Ecuador', '🇪🇨 Equador', '🇪🇨 Équateur'],
    ['🇨🇱 Chile', '🇨🇱 Chile', '🇨🇱 Chile', '🇨🇱 Chili'],
    ['🇦🇷 Argentina', '🇦🇷 Argentina', '🇦🇷 Argentina', '🇦🇷 Argentine'],
    ['🇺🇾 Uruguay', '🇺🇾 Uruguay', '🇺🇾 Uruguai', '🇺🇾 Uruguay'],
    ['🇵🇾 Paraguay', '🇵🇾 Paraguay', '🇵🇾 Paraguai', '🇵🇾 Paraguay'],
    ['🇧🇴 Bolivia', '🇧🇴 Bolivia', '🇧🇴 Bolívia', '🇧🇴 Bolivie'],
    ['🇻🇪 Venezuela', '🇻🇪 Venezuela', '🇻🇪 Venezuela', '🇻🇪 Venezuela'],
    ['🇪🇸 España', '🇪🇸 Spain', '🇪🇸 Espanha', '🇪🇸 Espagne'],
    ['🇺🇸 Estados Unidos', '🇺🇸 United States', '🇺🇸 Estados Unidos', '🇺🇸 États-Unis'],
    ['🌐 Otro País / Internacional', '🌐 Other Country / International', '🌐 Outro País / Internacional', '🌐 Autre Pays / International'],
    ['+ Registrar', '+ Record', '+ Registrar', '+ Enregistrer'],
    ['Ej: Lote de mercancía y suministros para almacén', 'Ex: Merchandise batch and warehouse supplies', 'Ex: Lote de mercadorias e suprimentos para estoque', 'Ex : Lot de marchandises et fournitures d’entrepôt'],
    ['comprobantes', 'receipts', 'comprovantes', 'reçus'],
    ['¡Gracias por su compra! Comprobante emitido con Kinetix POS.', 'Thank you for your purchase! Receipt issued with Kinetix POS.', 'Obrigado pela sua compra! Comprovante emitido com Kinetix POS.', 'Merci pour votre achat ! Reçu émis avec Kinetix POS.'],
    ['Nueva Consulta & Receta', 'New Consultation & Prescription', 'Nova Consulta e Receita', 'Nouvelle Consultation & Ordonnance'],
    ['🔍 Buscar proveedor o lab...', '🔍 Search supplier or lab...', '🔍 Buscar fornecedor ou lab...', '🔍 Rechercher fournisseur ou labo...'],
    ['Base de Clientes & Seguimiento', 'Client Database & Follow-Up', 'Base de Clientes e Acompanhamento', 'Base Clients & Suivi'],
    ['Captación, Cotizaciones & Seguimiento · Máx. 4 Usuarios', 'Lead Capture, Quotations & Follow-Up · Max 4 Users', 'Captação, Orçamentos e Acompanhamento · Máx. 4 Usuários', 'Prospection, Devis & Suivi · Max 4 Utilisateurs'],
    ['Requiere sistema de citas y expedientes para 4 doctores.', 'Requires appointment & medical records system for 4 doctors.', 'Requer sistema de agendamento e prontuários para 4 médicos.', 'Nécessite un système de rendez-vous et dossiers pour 4 médecins.'],
    ['Sistema de facturación POS y control de inventario multi-bodega.', 'POS billing and multi-warehouse inventory control system.', 'Sistema de faturamento PDV e controle de estoque multi-depósito.', 'Système de facturation PDV et gestion de stock multi-entrepôts.'],
    ['Interesado en automatización y cotización...', 'Interested in automation and formal quotation...', 'Interessado em automação e orçamento...', 'Intéressé par l’automatisation et un devis...'],
    ['🔍 Buscar proveedor, Ads o RUC...', '🔍 Search supplier, Ads platform, or Tax ID...', '🔍 Buscar fornecedor, Ads ou CNPJ...', '🔍 Rechercher fournisseur, plateforme Pub ou SIRET...'],
    ['Salón de Belleza', 'Beauty Salon', 'Salão de Beleza', 'Salon de Beauté'],
    ['Salones de Belleza', 'Beauty Salons', 'Salões de Beleza', 'Salons de Beauté'],
    ['Tarjeta VIP Digital', 'Digital VIP Card', 'Cartão VIP Digital', 'Carte VIP Numérique'],
    ['Tarjetas VIP Digitales', 'Digital VIP Cards', 'Cartões VIP Digitais', 'Cartes VIP Numériques'],
    ['Tarjeta VIP', 'VIP Card', 'Cartão VIP', 'Carte VIP'],
    ['Tarjetas VIP', 'VIP Cards', 'Cartões VIP', 'Cartes VIP'],
    ['facturas', 'invoices', 'faturas', 'factures'],
    ['Contado Diario', 'Daily Cash', 'Pagamento Diário', 'Comptant Quotidien'],
    ['📅 1. Diario Digital / Caja del Día (', '📅 1. Digital Daily Ledger / Cash Drawer (', '📅 1. Diário Digital / Caixa do Dia (', '📅 1. Journal Numérique / Caisse du Jour ('],
    ['💳 2. Cuentas por Cobrar — CxC (', '💳 2. Accounts Receivable — AR (', '💳 2. Contas a Receber — AR (', '💳 2. Créances Clients — AR ('],
    ['🧾 3. Cuentas por Pagar & Gastos — CxP (', '🧾 3. Accounts Payable & Expenses — AP (', '🧾 3. Contas a Pagar e Despesas — AP (', '🧾 3. Dettes Fournisseurs & Dépenses — AP ('],
    ['🥕 Insumos de Receta (', '🥕 Recipe Ingredients (', '🥕 Insumos de Receita (', '🥕 Ingrédients de Recette ('],
    ['Insumos de Receta', 'Recipe Ingredients', 'Insumos de Receita', 'Ingrédients de Recette'],
    ['1. Registrar Insumos (Café en g, Leche en ml, Carne en g) → 2. Crear Platillo en Categoría y Estación KDS → 3. Vincular Escandallo (Receta por Porción) → 4. Cálculo Automático de Costo y Margen % → 5. Descuento Automático de Stock al Vender', '1. Register Ingredients (Coffee in g, Milk in ml, Meat in g) → 2. Create Dish in Category & KDS Station → 3. Link Recipe (BOM per Serving) → 4. Auto Cost & Margin % Calculation → 5. Auto Stock Deduction on Sale', '1. Cadastrar Insumos (Café em g, Leite em ml, Carne em g) → 2. Criar Prato na Categoria e Estação KDS → 3. Vincular Ficha Técnica → 4. Cálculo Automático de Custo e Margem % → 5. Baixa Automática de Estoque', '1. Enregistrer Ingrédients (g, ml) → 2. Créer Plat par Catégorie & Poste KDS → 3. Lier Fiche Recette → 4. Calcul Auto Coût & Marge % → 5. Déduction Auto du Stock'],
    ['Al finalizar el turno, abre la pestaña "Arqueo Ciego & Corte Z", cuenta el efectivo físico en gaveta e ingrésalo para generar el reporte de cuadre. En el módulo "💸 Finanzas" controla el Libro Diario Digital, las Cuentas por Cobrar (consumo corporativo) y las Cuentas por Pagar a proveedores.', 'At the end of the shift, open the "Blind Cash Count & Z-Close" tab, count physical cash in drawer, and enter it to generate the reconciliation report. In the "💸 Finance" module, manage the Digital Daily Ledger, Accounts Receivable (corporate accounts), and Accounts Payable to suppliers.', 'Ao final do turno, abra a aba "Conferência Cega e Fechamento Z", conte o dinheiro físico na gaveta e gere o relatório. No módulo "💸 Finanças" controle o Livro Diário Digital, Contas a Receber e Contas a Pagar.', 'En fin de service, ouvrez l’onglet "Comptage Aveugle & Clôture Z", saisissez les espèces comptées et générez le rapport. Dans "💸 Finances", gérez le Journal, les Créances et les Dettes.'],
    ['Aprende a personalizar la identidad White-Label del restaurante o cafetería, cargar tu logotipo corporativo, definir moneda local, porcentaje de IVA/ISC, propina legal sugerida y el flujo de disparo hacia Cocina (KDS).', 'Learn how to customize your restaurant or cafe White-Label identity, upload your corporate logo, set local currency, tax percentage, suggested tip, and KDS kitchen routing workflow.', 'Aprenda a personalizar a identidade White-Label do restaurante ou cafeteria, carregar seu logotipo, definir moeda local, impostos, gorjeta sugerida e fluxo para a Cozinha (KDS).', 'Apprenez à personnaliser l’identité White-Label du restaurant ou café, importer votre logo, définir la devise, la TVA, le pourboire suggéré et le flux vers la Cuisine (KDS).'],
    ['Arqueo de Caja Ciego (Cierre Z) y Finanzas Integrales (Diario, CxC y CxP)', 'Blind Cash Count (Z-Close) & Comprehensive Finance (Ledger, AR & AP)', 'Conferência Cega de Caixa (Fechamento Z) e Finanças Integrais (Diário, AR e AP)', 'Comptage de Caisse Aveugle (Clôture Z) & Finances Intégrales (Journal, Créances & Dettes)'],
    ['Cada tarjeta de comanda muestra un cronómetro segundo a segundo: permanece en Verde durante los primeros 10 minutos, cambia a Amarillo/Ámbar a los 10 minutos como alerta preventiva, y pasa a Rojo Coral parpadeante a los 20 minutos.', 'Each order ticket displays a live second-by-second timer: stays Green for the first 10 minutes, turns Amber at 10 minutes as a warning, and flashes Coral Red at 20 minutes.', 'Cada comanda exibe um cronômetro ao vivo: permanece Verde nos primeiros 10 minutos, muda para Âmbar aos 10 minutos e pisca em Vermelho aos 20 minutos.', 'Chaque bon affiche un minuteur en direct : Vert pendant 10 minutes, Ambre à 10 minutes en alerte, et Rouge clignotant à 20 minutes.'],
    ['Cada vez que ingresa una nueva comanda suena automáticamente la campana gastronómica KDS.', 'Whenever a new order arrives, the KDS kitchen bell chimes automatically.', 'Sempre que entra uma nova comanda, a campainha KDS toca automaticamente.', 'À chaque nouvelle commande, la cloche cuisine KDS retentit automatiquement.'],
    ['Configura tus insumos en gramos (g), mililitros (ml) y unidades (und), vincula el escandallo de cada platillo o bebida y activa el descuento automático de inventario en cada venta.', 'Configure ingredients in grams (g), milliliters (ml), and units (und), link each dish or drink recipe, and enable automatic inventory deduction on every sale.', 'Configure seus insumos em gramas (g), mililitros (ml) e unidades (un), vincule a ficha técnica de cada prato ou bebida e ative a baixa automática de estoque.', 'Configurez vos ingrédients en grammes (g), millilitres (ml) et unités, liez la fiche recette de chaque plat et activez la déduction automatique du stock.'],
    ['Define siempre el "Stock Mínimo" para que el Dashboard Ejecutivo te alerte en rojo antes de quedarte sin insumos clave.', 'Always set the "Minimum Stock" threshold so the Executive Dashboard alerts you in red before running out of key ingredients.', 'Defina sempre o "Estoque Mínimo" para que o Dashboard Executivo alerte em vermelho antes de faltar insumos.', 'Définissez toujours le "Stock Minimum" pour que le Tableau de Bord vous alerte avant toute rupture.'],
    ['El cocinero puede tocar cada platillo individualmente dentro de la tarjeta para marcarlo como listo a medida que emplata.', 'The chef can tap each dish individually inside the ticket card to mark it ready as it is plated.', 'O cozinheiro pode tocar em cada prato individualmente no cartão para marcá-lo como pronto.', 'Le cuisinier peut toucher chaque plat individuellement sur la carte pour le marquer prêt au dressage.'],
    ['El sistema calcula automáticamente el Costo de Receta, el Margen Bruto (%) y cuántas porciones exactas puedes preparar con el stock actual.', 'The system automatically calculates Recipe Cost, Gross Margin (%), and how many exact servings you can prepare with current stock.', 'O sistema calcula automaticamente o Custo da Receita, a Margem Bruta (%) e quantas porções exatas podem ser preparadas.', 'Le système calcule automatiquement le Coût de Recette, la Marge Brute (%) et le nombre exact de portions disponibles.'],
    ['En la Columna Derecha selecciona cuándo viaja la orden a la pantalla de cocina: "Al confirmar pedido por mesero" (ideal para restaurantes con servicio en salón) o "Al facturar en caja POS" (ideal para cafeterías express y food trucks). Luego visita "👥 Control de 5 Usuarios" para personalizar los nombres y PINs de tu Cajero, Mesero 1, Mesero 2 y Cocina KDS.', 'In the Right Column, choose when orders route to the kitchen screen: "When server confirms order" (ideal for full-service restaurants) or "When billed at POS cashier" (ideal for express cafes and food trucks). Then visit "👥 5 Users Control" to customize names and PINs for Cashier, Server 1, Server 2, and Kitchen KDS.', 'Na Coluna Direita escolha quando o pedido vai para a cozinha: "Ao confirmar pedido pelo garçom" ou "Ao faturar no caixa PDV". Depois acesse "👥 Controle de 5 Usuários" para definir nomes e PINs da equipe.', 'Dans la Colonne Droite, choisissez quand la commande part en cuisine : dès confirmation serveur ou dès facturation PDV. Puis configurez les 5 utilisateurs et leurs PINs.'],
    ['Exporta el Libro Diario Financiero a Excel al cierre de cada jornada para tu contabilidad.', 'Export the Financial Daily Ledger to Excel at the end of each day for your accounting.', 'Exporte o Livro Diário Financeiro para Excel ao final de cada dia para sua contabilidade.', 'Exportez le Journal Financier vers Excel à la clôture de chaque journée pour votre comptabilité.'],
    ['Oculta platos sin insumos y soporta modificadores de carne, leche y extras.', 'Hides out-of-stock dishes and supports meat doneness, milk type, and add-on modifiers.', 'Oculta pratos sem estoque e suporta modificadores de ponto da carne, leite e extras.', 'Masque les plats en rupture et gère les cuissons, types de lait et suppléments.'],
    ['Pago en efectivo de hielo cristalino y hierbabuena fresca para barra', 'Cash payment for crystal ice and fresh mint for the bar', 'Pagamento em dinheiro de gelo cristalino e hortelã fresca para o bar', 'Paiement en espèces de glace et menthe fraîche pour le bar'],
    ['Para cafeterías express o ventas de mostrador sin mesa, utiliza la pestaña "Venta Directa en Barra".', 'For express coffee shops or counter sales without a table, use the "Direct Bar Sale" tab.', 'Para cafeterias express ou vendas de balcão sem mesa, utilize a aba "Venda Direta no Balcão".', 'Pour les cafés express ou ventes au comptoir sans table, utilisez l’onglet "Vente Directe au Comptoir".'],
    ['Si necesitas eliminar un platillo que ya había sido enviado a cocina, el sistema solicitará el motivo y lo registrará en la bitácora del Super Admin.', 'If you need to remove a dish already sent to the kitchen, the system requires a reason and logs it in the Super Admin audit trail.', 'Se precisar remover um prato já enviado à cozinha, o sistema solicitará o motivo e registrará na auditoria do Super Admin.', 'Si vous devez supprimer un plat déjà envoyé en cuisine, le système demande un motif et l’enregistre dans l’audit Super Admin.'],
    ['Si un insumo obligatorio de la receta llega a cero, el Portal del Menú Digital QR oculta o bloquea automáticamente ese platillo en tiempo real para evitar que un mesero o cliente ordene un plato agotado.', 'If a required recipe ingredient reaches zero, the Digital QR Menu Portal automatically hides or locks that dish in real time to prevent ordering out-of-stock items.', 'Se um insumo obrigatório chegar a zero, o Portal do Cardápio Digital QR oculta ou bloqueia o prato automaticamente em tempo real.', 'Si un ingrédient obligatoire tombe à zéro, le Menu Numérique QR masque ou bloque automatiquement le plat en temps réel.'],
    ['. Control integral de pre-alertas Amazon/Shein/eBay, bodega Miami, manifiestos aéreos/marítimos, facturación térmica POS y reparto puerta a puerta con firma digital.', '. End-to-end management of Amazon/Shein/eBay pre-alerts, Miami warehouse, air/sea manifests, thermal POS billing, and door-to-door delivery with digital signature.', '. Controle integral de pré-alertas Amazon/Shein/eBay, galpão Miami, manifestos aéreos/marítimos, faturamento PDV térmico e entrega porta a porta com assinatura digital.', '. Gestion intégrale des pré-alertes Amazon/Shein/eBay, entrepôt Miami, manifestes aériens/maritimes, facturation PDV et livraison porte-à-porte avec signature.'],
    ['Acceso total a las 3 sucursales, finanzas, corte global, configuración White-Label y bitácora de auditoría.', 'Full access to all 3 branches, finances, global cash close, White-Label settings, and immutable audit log.', 'Acesso total às 3 filiais, finanças, fechamento global, configuração White-Label e auditoria.', 'Accès total aux 3 agences, finances, clôture globale, configuration Marque Blanche et journal d’audit.'],
    ['Aduana', 'Customs', 'Alfândega', 'Douane'],
    ['En Aduana', 'In Customs', 'Na Alfândega', 'En Douane'],
    ['🛃 En Aduana (DGA)', '🛃 In Customs Clearance (DGA)', '🛃 Na Alfândega (DGA)', '🛃 En Douane (DGA)'],
    ['Nicaragua (Aduana Aérea & Central)', 'Destination (Air & Central Customs)', 'Destino (Alfândega Aérea e Central)', 'Destination (Douane Aérienne & Centrale)'],
    ['Al finalizar el turno (Matutino, Vespertino o Jornada Completa), el cajero ingresa el efectivo físico contado. El sistema compara contra el saldo esperado y genera el Acta de Corte.', 'At the end of the shift (Morning, Afternoon, or Full Day), the cashier enters physical counted cash. The system compares it against expected balance and issues the Cash Close Report.', 'Ao final do turno, o operador informa o dinheiro físico contado. O sistema compara com o saldo esperado e emite a Ata de Fechamento.', 'En fin de service, le caissier saisit les espèces comptées. Le système compare au solde attendu et génère le Procès-Verbal de Clôture.'],
    ['Arqueo & Corte de Caja Diario', 'Daily Cash Count & Register Close', 'Conferência e Fechamento de Caixa Diário', 'Comptage & Clôture de Caisse Quotidienne'],
    ['Consolidación de Carga & Manifiestos (', 'Cargo Consolidation & Manifests (', 'Consolidação de Carga e Manifestos (', 'Consolidation de Fret & Manifestes ('],
    ['Control del corredor logístico USA ↔ Nicaragua, liberación en Aduana (DGA) y enrutamiento multi-sede.', 'Control of the USA ↔ Destination logistics corridor, Customs clearance, and multi-branch routing.', 'Controle do corredor logístico EUA ↔ Destino, desembaraço alfandegário e roteamento multi-filial.', 'Contrôle du corridor logistique USA ↔ Destination, dédouanement et routage multi-agences.'],
    ['Diario', 'Daily Ledger', 'Diário', 'Journal'],
    ['Direcciones de sede central en Nicaragua, casillero en Miami/USA y canales oficiales.', 'Headquarters address, Miami/USA locker shipping address, and official contact channels.', 'Endereços da sede central, locker em Miami/EUA e canais oficiais de atendimento.', 'Adresses du siège principal, casier à Miami/USA et canaux officiels.'],
    ['Dirección Oficial de Casillero en Miami / USA (Shipping Address)', 'Official Miami / USA Locker Shipping Address', 'Endereço Oficial do Locker em Miami / EUA (Shipping Address)', 'Adresse Officielle du Casier à Miami / USA (Shipping Address)'],
    ['El sistema aplica automáticamente la tarifa por libra según modalidad (Aéreo/Marítimo) y categoría (VIP/Regular), mostrando el total exacto en Dólares (USD) y Córdobas (NIO) junto con el cálculo de vuelto.', 'The system automatically applies the per-pound rate by mode (Air/Sea) and tier (VIP/Regular), displaying exact totals in USD and local currency with change calculation.', 'O sistema aplica automaticamente a tarifa por libra segundo modalidade (Aéreo/Marítimo) e categoria (VIP/Regular), exibindo o total em USD e moeda local com troco.', 'Le système applique automatiquement le tarif à la livre selon le mode (Aérien/Maritime) et la catégorie (VIP/Standard) en double devise.'],
    ['En "Personalizar Marca & Seguridad", se carga el logo desde la PC y se configuran los datos fiscales, dirección de casillero en Miami, tasas de cambio y pie de ticket térmico.', 'In "Customize Brand & Security", upload your logo from PC and configure tax details, Miami locker address, exchange rates, and thermal receipt footer.', 'Em "Personalizar Marca e Segurança", carregue o logo do PC e configure dados fiscais, endereço do locker em Miami, câmbio e rodapé do cupom.', 'Dans "Personnaliser Marque & Sécurité", importez le logo et configurez les données fiscales, l’adresse à Miami, le taux de change et le pied de ticket.'],
    ['En el módulo "4 Usuarios, Roles & 3 Sucursales", el Super Admin administra las credenciales, sucursales asignadas y estado operativo de los 4 roles sin exceder el límite de licencia.', 'In the "4 Users, Roles & 3 Branches" module, the Super Admin manages credentials, assigned branches, and operational status for all 4 roles within the license limit.', 'No módulo "4 Usuários, Perfis e 3 Filiais", o Super Admin gerencia credenciais, filiais atribuídas e status dos 4 perfis.', 'Dans le module "4 Utilisateurs, Rôles & 3 Agences", le Super Admin gère les identifiants, agences et statuts des 4 rôles.'],
    ['En la pestaña de Manifiestos del WMS, el operador agrupa múltiples guías en una valija aérea (AWB) o contenedor marítimo (BL), avanzando todas las guías a Etapa 3 en un solo clic.', 'In the WMS Manifests tab, the operator consolidates multiple airway bills into an air master bag (AWB) or sea container (BL), advancing all packages to Stage 3 in one click.', 'Na aba de Manifestos do WMS, o operador agrupa múltiplas guias em uma mala aérea (AWB) ou contêiner marítimo (BL), avançando para a Etapa 3 em 1 clique.', 'Dans l’onglet Manifestes du WMS, l’opérateur regroupe plusieurs colis dans un manifeste aérien (AWB) ou maritime (BL) en un clic.'],
    ['Escaneo de paquetes en Miami, pesaje digital, vinculación de Order ID de Amazon/Shein y despacho de manifiestos.', 'Package scanning in Miami, digital scale weighing, Amazon/Shein Order ID linking, and manifest dispatch.', 'Escaneamento de pacotes em Miami, pesagem digital, vinculação de Order ID Amazon/Shein e despacho de manifestos.', 'Scan des colis à Miami, pesée numérique, liaison Order ID Amazon/Shein et expédition des manifestes.'],
    ['Facturación térmica 58mm/80mm, atención en ventanilla, cobros bimoneda USD/NIO y corte de caja diario.', '58mm/80mm thermal billing, counter service, dual-currency collections, and daily cash register close.', 'Faturamento térmico 58mm/80mm, atendimento de balcão, cobrança bimoeda e fechamento de caixa diário.', 'Facturation thermique 58mm/80mm, service au guichet, encaissement double devise et clôture quotidienne.'],
    ['Guardar Movimiento Financiero', 'Save Financial Transaction', 'Salvar Movimento Financeiro', 'Enregistrer la Transaction Financière'],
    ['Guía & Casillero', 'AWB & Locker', 'Guia e Locker', 'Bordereau & Casier'],
    ['Guía visual paso a paso con infografías de alta resolución para el personal de bodega en Miami, cajeros POS, flota de reparto de última milla y gerencia general.', 'Step-by-step visual guide with high-resolution infographics for Miami warehouse staff, POS cashiers, last-mile delivery fleet, and general management.', 'Guia visual passo a passo com infográficos em alta definição para equipe de galpão em Miami, caixas PDV, frota de entrega e gerência.', 'Guide visuel pas à pas avec infographies HD pour l’entrepôt de Miami, les caissiers PDV, la flotte de livraison et la direction.'],
    ['Ir a Bodega WMS & Manifiestos', 'Go to WMS Warehouse & Manifests', 'Ir para Galpão WMS e Manifestos', 'Aller à l’Entrepôt WMS & Manifestes'],
    ['Ir a Control de Manifiestos', 'Go to Manifests Control', 'Ir para Controle de Manifestos', 'Aller au Contrôle des Manifestes'],
    ['Kinetix Cargo & Casillero Internacional Express', 'Kinetix Cargo & International Locker Express', 'Kinetix Cargo & Locker Internacional Express', 'Kinetix Cargo & Casier International Express'],
    ['Logística / Flota y Reparto (Última Milla)', 'Logistics / Fleet & Last-Mile Delivery', 'Logística / Frota e Entrega (Última Milha)', 'Logistique / Flotte & Livraison (Dernier Kilomètre)'],
    ['Logística / Flota y Reparto', 'Logistics / Fleet & Delivery', 'Logística / Frota e Entrega', 'Logistique / Flotte & Livraison'],
    ['Usuario 4 - Logística / Flota y Reparto (Última Milla)', 'User 4 - Logistics / Fleet & Last-Mile Delivery', 'Usuário 4 - Logística / Frota e Entrega (Última Milha)', 'Utilisateur 4 - Logistique / Flotte & Livraison'],
    ['Usuario 4 - Logística / Flota y Reparto', 'User 4 - Logistics / Fleet & Delivery', 'Usuário 4 - Logística / Frota e Entrega', 'Utilisateur 4 - Logistique / Flotte & Livraison'],
    ['Marcar como pagado/liquidado de inmediato', 'Mark as paid/settled immediately', 'Marcar como pago/quitado imediatamente', 'Marquer comme payé/réglé immédiatement'],
    ['Paso 4.3 — Ejecución del Corte de Caja Diario por Turno', 'Step 4.3 — Executing Daily Shift Cash Register Close', 'Passo 4.3 — Execução do Fechamento de Caixa Diário por Turno', 'Étape 4.3 — Exécution de la Clôture de Caisse par Équipe'],
    ['Pesaje digital en Doral, FL, impresión de etiqueta adhesiva 4x6" y armado de manifiestos aéreos y marítimos.', 'Digital weighing in Doral, FL, 4x6" adhesive thermal label printing, and air/sea manifest assembly.', 'Pesagem digital em Doral, FL, impressão de etiqueta adesiva 4x6" e montagem de manifestos aéreos e marítimos.', 'Pesée numérique à Doral, FL, impression d’étiquette 4x6" et création des manifestes aériens et maritimes.'],
    ['Proceso 4: Facturación en POS, Tarifas VIP/Regular y Corte de Caja Diario', 'Process 4: POS Billing, VIP/Regular Rates & Daily Cash Register Close', 'Processo 4: Faturamento no PDV, Tarifas VIP/Regular e Fechamento de Caixa Diário', 'Processus 4 : Facturation PDV, Tarifs VIP/Standard & Clôture de Caisse'],
    ['Proceso 5: Operación de Última Milla (Reparto Puerta a Puerta Mobile PWA)', 'Process 5: Last-Mile Operations (Mobile PWA Door-to-Door Delivery)', 'Processo 5: Operação de Última Milha (Entrega Porta a Porta Mobile PWA)', 'Processus 5 : Opérations Dernier Kilomètre (Livraison Porte-à-Porte Mobile PWA)'],
    ['Puede exportar en cualquier momento el historial de facturación y balance diario a Microsoft Excel (CSV) o PDF ejecutivo.', 'Export billing history and daily financial balance to Microsoft Excel (CSV) or executive PDF at any time.', 'Exporte a qualquer momento o histórico de faturamento e balanço diário para Microsoft Excel (CSV) ou PDF executivo.', 'Exportez à tout moment l’historique de facturation et le bilan quotidien vers Excel (CSV) ou PDF.'],
    ['Registrar Agente en Directorio', 'Register Carrier / Agent in Directory', 'Cadastrar Agente no Diretório', 'Enregistrer l’Agent dans l’Annuaire'],
    ['Registrar Entrega POD (Etapa 8)', 'Record POD Delivery (Stage 8)', 'Registrar Entrega POD (Etapa 8)', 'Enregistrer Livraison POD (Étape 8)'],
    ['Se imprime la etiqueta térmica 4x6" con el código QR, código de barras, casillero del cliente y Order ID de origen, asignando el paquete a un estante físico (ej. MIA-RACK-A1-08).', 'Prints the 4x6" thermal label with QR code, barcode, customer locker, and origin Order ID, assigning the package to a physical warehouse rack (e.g., MIA-RACK-A1-08).', 'Imprime a etiqueta térmica 4x6" com QR Code, código de barras, locker do cliente e Order ID, atribuindo o pacote a uma estante física.', 'Imprime l’étiquette thermique 4x6" avec QR code, code-barres, casier client et Order ID en assignant le colis à un rayon WMS.'],
    ['Se ingresa el código de seguimiento del transportista estadounidense (USPS, UPS, FedEx, Amazon Logistics TBA o DHL) junto con la factura comercial adjunta y el valor declarado en dólares.', 'Enter the US carrier tracking number (USPS, UPS, FedEx, Amazon Logistics TBA, or DHL) along with the attached commercial invoice and declared USD value.', 'Insira o código de rastreamento da transportadora dos EUA (USPS, UPS, FedEx, Amazon TBA ou DHL) com a fatura comercial e valor declarado.', 'Saisissez le numéro de suivi du transporteur américain (USPS, UPS, FedEx, Amazon TBA ou DHL) avec la facture commerciale et la valeur déclarée.'],
    ['Si el paquete tiene saldo "Pendiente COD", la tarjeta muestra en alerta ámbar el monto exacto a cobrar en Dólares o Córdobas antes de entregar el paquete.', 'If the package has a "Pending COD" balance, the card highlights in amber the exact amount to collect before handing over the package.', 'Se o pacote tiver saldo "Pendente COD", o cartão destaca em âmbar o valor exato a cobrar antes da entrega.', 'Si le colis a un solde "COD en Attente", la carte affiche en ambre le montant exact à encaisser à la livraison.'],
    ['Todo paquete viaja asegurado hasta por $100 USD declarados en pre-alerta. Prohibido el transporte de aerosoles, armas, efectivo o sustancias inflamables según regulaciones TSA/DGA.', 'Every package is insured up to $100 USD declared in pre-alert. Transport of aerosols, weapons, cash, or flammable substances is prohibited under TSA/Customs regulations.', 'Todo pacote viaja segurado até $100 USD declarados. Proibido o transporte de aerossóis, armas, dinheiro ou inflamáveis segundo normas TSA/Alfândega.', 'Tout colis est assuré jusqu’à 100 $ USD déclarés. Transport d’aérosols, armes, espèces ou produits inflammables interdit selon les règles TSA/Douane.'],
    ['Utilice el selector superior del Header para filtrar el inventario y balance financiero por cualquiera de las 3 sucursales o ver el consolidado global.', 'Use the top Header selector to filter inventory and financial balance by any of the 3 branches or view the global consolidated report.', 'Use o seletor superior do cabeçalho para filtrar o estoque e balanço financeiro por qualquer uma das 3 filiais ou ver o consolidado global.', 'Utilisez le sélecteur supérieur pour filtrer le stock et le bilan par agence ou afficher le consolidé global.'],
    ['Vincular Nuevo Proveedor / Agente', 'Link New Carrier / Freight Agent', 'Vincular Novo Fornecedor / Agente', 'Lier Nouveau Transporteur / Agent'],
    ['Buscar en tiempo real en el manual (ej: Amazon, Order ID, Miami, Manifiesto, POS, Corte, PIN, Firma, RBAC)...', 'Search manual in real time (e.g., Amazon, Order ID, Miami, Manifest, POS, Close, PIN, Signature, RBAC)...', 'Buscar em tempo real no manual (ex: Amazon, Order ID, Miami, Manifesto, PDV, Fechamento, PIN, Assinatura, RBAC)...', 'Rechercher en temps réel dans le manuel (ex : Amazon, Order ID, Miami, Manifeste, PDV, Clôture, PIN, Signature, RBAC)...'],
    ['Buscar por Teléfono/Cédula, Order ID Amazon o Guía...', 'Search by Phone/ID, Amazon Order ID, or Internal AWB...', 'Buscar por Telefone/CPF, Order ID Amazon ou Guia...', 'Rechercher par Téléphone/ID, Order ID Amazon ou Bordereau...'],
    ['Ubicación opcional (ej: Aduana Central Managua)', 'Optional location (e.g., Central Customs Hub)', 'Localização opcional (ex: Alfândega Central)', 'Emplacement optionnel (ex : Douane Centrale)'],
    ['¡Gracias por confiar sus compras de Amazon, Shein y eBay con nosotros! Revise su mercadería al recibir. Reclamos máximo 24h con factura comercial adjunta.', 'Thank you for trusting us with your Amazon, Shein, and eBay purchases! Please inspect your merchandise upon receipt. Claims within 24h with commercial invoice.', 'Obrigado por confiar suas compras da Amazon, Shein e eBay conosco! Confira sua mercadoria ao receber.', 'Merci de nous confier vos achats Amazon, Shein et eBay ! Vérifiez votre marchandise à la réception.'],
    ['. Finanzas globales, caja del día, ingresos de otros compañeros, inventarios y proveedores están 100% ocultos.', '. Global finances, daily cash register, other staff earnings, inventory, and suppliers are 100% hidden.', '. Finanças globais, caixa do dia, ganhos de colegas, estoques e fornecedores ficam 100% ocultos.', '. Les finances globales, la caisse du jour, les revenus des collègues, les stocks et fournisseurs sont 100 % masqués.'],
    ['2. Atención en Silla / Cabina', '2. Chair / Cabin Service', '2. Atendimento na Cadeira / Cabine', '2. Service au Fauteuil / Cabine'],
    ['ARQUITECTURA DE LICENCIA KINETIX.OPS — LÍMITE ESTRICTO 5 USUARIOS', 'KINETIX.OPS LICENSE ARCHITECTURE — STRICT 5-USER LIMIT', 'ARQUITETURA DE LICENÇA KINETIX.OPS — LIMITE ESTRITO DE 5 USUÁRIOS', 'ARCHITECTURE DE LICENCE KINETIX.OPS — LIMITE STRICTE 5 UTILISATEURS'],
    ['Actualiza logo, moneda, hitos de Tarjeta VIP (6 y 12 sellos), comisión base y horarios del Portal 24/7 al instante.', 'Instantly updates logo, currency, VIP Card milestones (6 & 12 stamps), base commission, and 24/7 Portal hours.', 'Atualiza logo, moeda, metas do Cartão VIP (6 e 12 selos), comissão base e horários do Portal 24/7 na hora.', 'Met à jour instantanément logo, devise, paliers Carte VIP (6 et 12 tampons), commission de base et horaires 24/7.'],
    ['Barbero/Estilista:', 'Barber/Stylist:', 'Barbeiro/Estilista:', 'Barbier/Styliste :'],
    ['Candado Anti-Fraude en Sellos y Canjes (Exige PIN Supervisor 1234 u OTP del Cliente #', 'Anti-Fraud Lock on Stamps & Redemptions (Requires Supervisor PIN 1234 or Client OTP #', 'Trava Antifraude em Selos e Resgates (Exige PIN Supervisor 1234 ou OTP do Cliente #', 'Verrou Anti-Fraude Tampons & Échanges (Exige PIN Superviseur 1234 ou OTP Client #'],
    ['Capítulo 2: Uso del Portal Público de Reservas Online 24/7 y Gestión de Citas + Walk-Ins en Recepción', 'Chapter 2: Using the 24/7 Public Online Booking Portal & Managing Appointments + Walk-Ins at Front-Desk', 'Capítulo 2: Uso do Portal Público de Reservas Online 24/7 e Gestão de Agenda + Walk-Ins na Recepção', 'Chapitre 2 : Utilisation du Portail Public de Réservation 24/7 & Gestion des Rendez-vous + Walk-Ins'],
    ['Capítulo 4: Operación de Tarjetas VIP Digitales (6 y 12 Sellos), Candado Anti-Fraude y Radar de Reactivación 30 Días', 'Chapter 4: Operating Digital VIP Cards (6 & 12 Stamps), Anti-Fraud Lock & 30-Day Reactivation Radar', 'Capítulo 4: Operação de Cartões VIP Digitais (6 e 12 Selos), Trava Antifraude e Radar de Reativação 30 Dias', 'Chapitre 4 : Cartes VIP Numériques (6 et 12 Tampons), Verrou Anti-Fraude & Radar de Réactivation 30 Jours'],
    ['Ciclo administrativo diario: cobro multimoneda en caja, liquidación de comisiones descontando vales, arqueo ciego y control de paquetes spa en cuotas.', 'Daily administrative cycle: multi-currency POS checkout, commission settlement deducting advances, blind cash count, and spa package installments.', 'Ciclo administrativo diário: cobrança multimoeda no caixa, liquidação de comissões descontando vales, conferência cega e pacotes spa.', 'Cycle administratif quotidien : encaissement multidevise, règlement des commissions, comptage caisse et suivi des forfaits spa.'],
    ['Cola Rápida de Recepción (Walk-Ins & Clientes en Silla / Cabina:', 'Front-Desk Fast Queue (Walk-Ins & Clients in Chair / Cabin:', 'Fila Rápida da Recepção (Walk-Ins e Clientes na Cadeira / Cabine:', 'File Rapide de Réception (Walk-Ins & Clients au Fauteuil / Cabine :'],
    ['Dirección del local, todas las zonas horarias globales, apertura/cierre de citas y WhatsApp de confirmaciones.', 'Studio address, all global timezones, booking opening/closing hours, and confirmations WhatsApp.', 'Endereço do local, todos os fusos horários globais, abertura/fechamento da agenda e WhatsApp de confirmação.', 'Adresse du salon, tous les fuseaux horaires, heures d’ouverture/fermeture et WhatsApp de confirmation.'],
    ['El cliente abre el "Portal Público de Reservas 24/7", elige categoría y servicio(s) (viendo duración y precio).', 'The client opens the "24/7 Public Booking Portal", selects category and service(s) (viewing duration and price).', 'O cliente abre o "Portal Público de Reservas 24/7", escolhe categoria e serviço(s) (vendo duração e preço).', 'Le client ouvre le "Portail Public de Réservation 24/7", choisit la catégorie et le(s) service(s) avec durée et tarif.'],
    ['El especialista ingresa con su PIN personal (ej. Usuario 3 Barbero: PIN 5678). Por regla crítica RBAC, el sistema oculta finanzas globales, caja del día, ingresos de compañeros, costos y proveedores.', 'The specialist signs in with their personal PIN (e.g., User 3 Barber: PIN 5678). Under strict RBAC isolation, global finances, daily cash, peer earnings, costs, and suppliers are hidden.', 'O especialista entra com seu PIN pessoal (ex. Usuário 3 Barbeiro: PIN 5678). Por regra RBAC, finanças globais, caixa, ganhos de colegas e fornecedores ficam ocultos.', 'Le spécialiste se connecte avec son PIN personnel (ex. Utilisateur 3 Barbier : PIN 5678). Par règle RBAC, finances globales, caisse et fournisseurs sont masqués.'],
    ['En "Clientes, Fichas Técnicas & Tarjetas VIP", selecciona al cliente para ver su Ficha Técnica (número de peine/degradado, fórmula de tinte, alergias y bebida de cortesía) y su Tarjeta VIP de 12 sellos.', 'In "Clients, Technical Sheets & VIP Stamp Cards", select a client to view their Technical Sheet (guard/fade number, hair dye formula, allergies, complimentary drink) and their 12-stamp VIP Card.', 'Em "Clientes, Fichas Técnicas e Cartões VIP", selecione o cliente para ver sua Ficha Técnica (pente/degradê, fórmula de tintura, alergias e bebida) e seu Cartão VIP de 12 selos.', 'Dans "Clients, Fiches Techniques & Cartes VIP", sélectionnez le client pour voir sa Fiche Technique (sabot/dégradé, formule couleur, allergies) et sa Carte VIP 12 tampons.'],
    ['En "Finanzas Completas", administra el Diario Digital, cobra cuotas pendientes de paquetes Spa en Cuentas por Cobrar (CxC), paga facturas de distribuidores en CxP y ejecuta el Arqueo Ciego / Cierre Z al final de la jornada.', 'In "Full Finance", manage the Digital Daily Ledger, collect pending Spa package installments in Accounts Receivable (AR), pay distributor invoices in AP, and run the Blind Cash Count / Z-Close at end of day.', 'Em "Finanças Completas", gerencie o Diário Digital, receba parcelas de pacotes Spa em Contas a Receber, pague faturas em Contas a Pagar e execute o Fechamento Z.', 'Dans "Finances Complètes", gérez le Journal Numérique, encaissez les échéances Spa dans Créances Clients, réglez les fournisseurs et exécutez la Clôture Z.'],
    ['En "Comisiones & Liquidación Personal", registra adelantos o vales de efectivo durante la semana; al hacer clic en "Liquidar y Pagar", el sistema descuenta los vales y registra el egreso neto en caja.', 'In "Staff Commissions & Payroll Settlement", record cash advances or vouchers during the week; clicking "Settle & Pay" automatically deducts advances and posts the net payout to the cash ledger.', 'Em "Comissões e Liquidação da Equipe", registre adiantamentos ou vales na semana; ao clicar em "Liquidar e Pagar", o sistema desconta os vales e lança a saída líquida no caixa.', 'Dans "Commissions & Règlement du Personnel", enregistrez les avances durant la semaine ; cliquez sur "Régler & Payer" pour déduire les acomptes et enregistrer le paiement net.'],
    ['En Recepción ("Agenda 24/7 & Cola Walk-Ins"), el personal visualiza las 3 columnas de especialistas, registra clientes sin cita ("+ Registrar Walk-In") y cambia estados (Agendada -> En Espera -> En Silla / Cabina -> Pasar a POS).', 'At Front-Desk ("24/7 Booking & Walk-In Queue"), staff view all 3 specialist columns, register walk-in guests ("+ Register Walk-In"), and update statuses (Scheduled -> Waiting -> In Chair / Cabin -> Send to POS).', 'Na Recepção ("Agenda 24/7 e Fila Walk-Ins"), a equipe visualiza as 3 colunas de especialistas, registra clientes sem hora marcada ("+ Registrar Walk-In") e atualiza status.', 'À la Réception ("Agenda 24/7 & File Walk-Ins"), l’équipe visualise les 3 colonnes de spécialistes, inscrit les clients sans rendez-vous et met à jour les statuts.'],
    ['Fidelización de clientes con tarjeta digital de sellos vinculada a su teléfono/cédula, validación por PIN/OTP y recuperación automática de clientes inactivos.', 'Client loyalty with digital stamp card linked to phone/ID, PIN/OTP anti-fraud validation, and automated inactive client reactivation.', 'Fidelização de clientes com cartão digital de selos vinculado ao telefone/CPF, validação por PIN/OTP e recuperação automática de inativos.', 'Fidélisation client par carte numérique de tampons liée au téléphone/ID, validation PIN/OTP et relance automatique des clients inactifs.'],
    ['Frasco Cabina', 'Cabin Bottle', 'Frasco Cabine', 'Flacon Cabine'],
    ['Hito 1 (Sellos)', 'Milestone 1 (Stamps)', 'Meta 1 (Selos)', 'Palier 1 (Tampons)'],
    ['Hito 2 Mayor (Sellos)', 'Major Milestone 2 (Stamps)', 'Meta Maior 2 (Selos)', 'Palier Majeur 2 (Tampons)'],
    ['Ingresa tu Usuario/Correo y PIN asignado, o utiliza los botones de 1 clic para probar Super Admin (`1234`) o Barbero/Estilista (`5678`).', 'Enter your assigned Username/Email and PIN, or use the 1-click buttons to test Super Admin (`1234`) or Barber/Stylist (`5678`).', 'Digite seu Usuário/E-mail e PIN ou use os botões de 1 clique para testar Super Admin (`1234`) ou Barbeiro/Estilista (`5678`).', 'Saisissez votre Identifiant/E-mail et PIN, ou utilisez les boutons 1 clic pour tester Super Admin (`1234`) ou Barbier/Styliste (`5678`).'],
    ['Intervalo Citas', 'Booking Slot Interval', 'Intervalo de Agendamento', 'Intervalle des Créneaux'],
    ['Los usuarios 3, 4 y 5 (Barberos, Estilistas y Terapeutas) operan en Vista Ultra-Restringida: solo ven su Registro de Servicios, su Agenda del Día y su contador personal de comisiones.', 'Users 3, 4, and 5 (Barbers, Stylists, and Therapists) operate in Ultra-Restricted View: they only see their Service Registration, Daily Schedule, and personal commission counter.', 'Os usuários 3, 4 e 5 (Barbeiros, Estilistas e Terapeutas) operam em Visão Ultra-Restrita: veem apenas seu Registro de Serviços, Agenda do Dia e comissões pessoais.', 'Les utilisateurs 3, 4 et 5 (Barbiers, Stylistes et Thérapeutes) opèrent en Vue Ultra-Restreinte : uniquement leurs services, agenda du jour et commissions personnelles.'],
    ['Modelo Lealtad VIP 6 y 12 Sellos + Radar 30 Días', '6 & 12 Stamps VIP Loyalty Model + 30-Day Radar', 'Modelo Fidelidade VIP 6 e 12 Selos + Radar 30 Dias', 'Modèle Fidélité VIP 6 & 12 Tampons + Radar 30 Jours'],
    ['Nombre del salón/barbería, multi-moneda global, hitos de sellos VIP y pie de ticket térmico.', 'Salon/barbershop name, global multi-currency, VIP stamp milestones, and thermal receipt footer.', 'Nome do salão/barbearia, multimoeda global, metas de selos VIP e rodapé do cupom térmico.', 'Nom du salon/barbier, multidevise globale, paliers de tampons VIP et pied de ticket thermique.'],
    ['Operación desde el celular del especialista bajo aislamiento estricto: registro de servicios realizados y consulta de comisiones propias sin acceso a finanzas del negocio.', 'Mobile operation from the specialist’s smartphone under strict isolation: record completed chair services and check personal commissions with zero access to business finances.', 'Operação pelo celular do especialista sob isolamento estrito: registro de serviços realizados e consulta das próprias comissões sem acesso às finanças.', 'Opération mobile depuis le smartphone du spécialiste sous isolation stricte : saisie des prestations et suivi des commissions personnelles.'],
    ['POS / Silla', 'POS / Chair', 'PDV / Cadeira', 'PDV / Fauteuil'],
    ['Personaliza la identidad corporativa de tu Barbería, Salón de Belleza o Spa, define tu moneda local, los hitos de 6 y 12 sellos de tu Tarjeta VIP Digital y los horarios de tu Portal Público de Reservas 24/7.', 'Customize the corporate identity of your Barbershop, Beauty Salon, or Spa, set your local currency, the 6 & 12 stamp milestones of your Digital VIP Card, and your 24/7 Public Booking Portal hours.', 'Personalize a identidade da sua Barbearia, Salão de Beleza ou Spa, defina sua moeda local, as metas de 6 e 12 selos do Cartão VIP Digital e os horários do Portal 24/7.', 'Personnalisez l’identité de votre Barbier, Salon de Beauté ou Spa, définissez votre devise, les paliers 6 et 12 tampons de la Carte VIP et les horaires du Portail 24/7.'],
    ['Registra cada cobro POS, acreditación o canje de sellos VIP, liquidación de comisiones y cierre Z.', 'Logs every POS checkout, VIP stamp credit or redemption, commission payroll settlement, and Z-close.', 'Registra cada cobrança PDV, crédito ou resgate de selos VIP, liquidação de comissões e fechamento Z.', 'Enregistre chaque encaissement PDV, crédit ou échange de tampons VIP, règlement de commissions et clôture Z.'],
    ['Registrar Proveedor de Barbería / Cosmética / Spa', 'Register Barbershop / Cosmetics / Spa Supplier', 'Cadastrar Fornecedor de Barbearia / Cosméticos / Spa', 'Enregistrer Fournisseur Barbier / Cosmétique / Spa'],
    ['Selecciona a su Barbero, Estilista o Terapeuta preferido (o "Cualquier disponible") y escoge fecha y bloque horario libre (el sistema bloquea descansos y citas ocupadas).', 'Selects their preferred Barber, Stylist, or Therapist (or "Any available") and picks a date and open time slot (the system automatically blocks breaks and booked slots).', 'Seleciona seu Barbeiro, Estilista ou Terapeuta preferido (ou "Qualquer disponível") e escolhe data e horário livre.', 'Sélectionne son Barbier, Styliste ou Thérapeute préféré (ou "Tout disponible") et choisit une date et un créneau libre.'],
    ['Sellos (Premio Intermedio)', 'Stamps (Mid-Tier Reward)', 'Selos (Prêmio Intermediário)', 'Tampons (Récompense Intermédiaire)'],
    ['Sellos (Premio Mayor VIP)', 'Stamps (Major VIP Reward)', 'Selos (Prêmio Maior VIP)', 'Tampons (Récompense Majeure VIP)'],
    ['Sellos Acumulados', 'Accumulated Stamps', 'Selos Acumulados', 'Tampons Cumulés'],
    ['Sofía Altamirano (Colorista & Estilista)', 'Sofía Altamirano (Colorist & Stylist)', 'Sofía Altamirano (Colorista e Estilista)', 'Sofía Altamirano (Coloriste & Styliste)'],
    ['Sérum Ácido Hialurónico & Vitamina C Cabina Facial 250ml', 'Hyaluronic Acid & Vitamin C Facial Cabin Serum 250ml', 'Sérum Ácido Hialurônico e Vitamina C Cabine Facial 250ml', 'Sérum Acide Hyaluronique & Vitamine C Cabine Visage 250ml'],
    ['TARJETA VIP DIGITAL DE LEALTAD • ANTI-FRAUDE OTP #', 'DIGITAL VIP LOYALTY STAMP CARD • ANTI-FRAUD OTP #', 'CARTÃO VIP DIGITAL DE FIDELIDADE • ANTIFRAUDE OTP #', 'CARTE VIP NUMÉRIQUE DE FIDÉLITÉ • ANTI-FRAUDE OTP #'],
    ['Tarjetas VIP de Sellos Anti-Fraude', 'Anti-Fraud VIP Loyalty Stamp Cards', 'Cartões VIP de Selos Antifraude', 'Cartes VIP de Tampons Anti-Fraude'],
    ['Tiene 12 sellos acumulados en Tarjeta VIP.', 'Has 12 accumulated stamps on VIP Card.', 'Possui 12 selos acumulados no Cartão VIP.', 'Possède 12 tampons cumulés sur sa Carte VIP.'],
    ['Usuario 3 — Barbero / Estilista 1 (Vista Ultra-Restringida)', 'User 3 — Barber / Stylist 1 (Ultra-Restricted View)', 'Usuário 3 — Barbeiro / Estilista 1 (Visão Ultra-Restrita)', 'Utilisateur 3 — Barbier / Styliste 1 (Vue Ultra-Restreinte)'],
    ['Usuario 4 — Barbero / Estilista 2 (Vista Ultra-Restringida)', 'User 4 — Barber / Stylist 2 (Ultra-Restricted View)', 'Usuário 4 — Barbeiro / Estilista 2 (Visão Ultra-Restrita)', 'Utilisateur 4 — Barbier / Styliste 2 (Vue Ultra-Restreinte)'],
    ['Usuario 5 — Terapeuta Facial / Spa 3 (Vista Ultra-Restringida)', 'User 5 — Facial / Spa Therapist 3 (Ultra-Restricted View)', 'Usuário 5 — Terapeuta Facial / Spa 3 (Visão Ultra-Restrita)', 'Utilisateur 5 — Thérapeute Visage / Spa 3 (Vue Ultra-Restreinte)'],
    ['Vale de efectivo a Alejandro Rivas (se descuenta en liquidación)', 'Cash advance to Alejandro Rivas (deducted upon settlement)', 'Vale em dinheiro para Alejandro Rivas (descontado na liquidação)', 'Avance en espèces à Alejandro Rivas (déduite au règlement)'],
    ['Vale de efectivo por $5.00 registrado a Alejandro Rivas.', '$5.00 cash advance recorded for Alejandro Rivas.', 'Adiantamento de $5.00 registrado para Alejandro Rivas.', 'Avance de 5,00 $ enregistrée pour Alejandro Rivas.'],
    ['Walk-in en recepción lista para pasar a Cabina Spa 1.', 'Walk-in guest at front-desk ready for Spa Cabin 1.', 'Cliente walk-in na recepção pronta para a Cabine Spa 1.', 'Client walk-in à la réception prêt pour la Cabine Spa 1.'],
    ['Ej: Compra café espresso clientes, factura insumos...', 'Ex: Guest espresso coffee purchase, supplies invoice...', 'Ex: Compra de café espresso para clientes, fatura de insumos...', 'Ex : Achat café espresso clients, facture fournitures...'],
    ['citas', 'appointments', 'agendamentos', 'rendez-vous'],
    ['sellos VIP', 'VIP stamps', 'selos VIP', 'tampons VIP'],
    ['sellos', 'stamps', 'selos', 'tampons'],
    ['Última visita:', 'Last visit:', 'Última visita:', 'Dernière visite :'],
    ['¡Gracias por tu visita a Kinetix Barber & Spa Studio! Suma sellos en tu Tarjeta VIP Digital en cada servicio. Reserva 24/7 online.', 'Thank you for visiting Kinetix Barber & Spa Studio! Earn stamps on your Digital VIP Card with every service. Book 24/7 online.', 'Obrigado pela visita ao Kinetix Barber & Spa Studio! Acumule selos no seu Cartão VIP Digital a cada serviço. Agende 24/7 online.', 'Merci de votre visite chez Kinetix Barber & Spa Studio ! Cumulez des tampons sur votre Carte VIP à chaque prestation. Réservez 24/7 en ligne.'],
    ['🏆 Reglas de Tarjeta VIP de Sellos & Comisión Base', '🏆 VIP Stamp Card Rules & Base Commission', '🏆 Regras do Cartão VIP de Selos e Comissão Base', '🏆 Règles de la Carte VIP & Commission de Base'],
    ['🔒 Vista Restringida (Solo Silla/Comisión)', '🔒 Restricted View (Chair/Commission Only)', '🔒 Visão Restrita (Apenas Cadeira/Comissão)', '🔒 Vue Restreinte (Fauteuil/Commission Uniquement)'],
    ['EFECTIVO', 'CASH', 'DINHEIRO', 'ESPÈCES'],
    ['TRANSFERENCIA', 'TRANSFER', 'TRANSFERÊNCIA', 'VIREMENT'],
    ['TARJETA', 'CARD', 'CARTÃO', 'CARTE'],
    ['Listado de Clientes, Suscripciones y Seguimiento de Vencimientos (', 'Members, Subscriptions & Expirations Directory (', 'Lista de Alunos, Assinaturas e Vencimentos (', 'Liste des Membres, Abonnements & Échéances ('],
    ['Registro de ingresos y gastos, categorías contables, inventario y arqueos de caja.', 'Record income and expenses, accounting categories, inventory, and cash register counts.', 'Registro de receitas e despesas, categorias contábeis, estoque e fechamento de caixa.', 'Saisie des revenus et dépenses, catégories comptables, inventaire et comptages de caisse.'],
    ['Ver todos los expedientes', 'View all records', 'Ver todos os prontuários', 'Voir tous les dossiers'],
    // --- NUEVAS FUNCIONES MODO PRO EJECUTIVO (POS, CLÍNICA, CRM, GYM & BACKUP) ---
    ['Acceso Rápido Demo (1 Clic por Rol):', 'Quick Demo Access (1-Click by Role):', 'Acesso Rápido Demo (1 Clique por Perfil):', 'Accès Rapide Démo (1 Clic par Rôle) :'],
    ['⚡ Admin Principal (1234)', '⚡ Main Admin (1234)', '⚡ Admin Principal (1234)', '⚡ Admin Principal (1234)'],
    ['🛒 Cajero POS (1111)', '🛒 POS Cashier (1111)', '🛒 Caixa PDV (1111)', '🛒 Caissier PDV (1111)'],
    ['📦 Almacén / Stock (2222)', '📦 Warehouse / Stock (2222)', '📦 Estoque / Almoxarifado (2222)', '📦 Entrepôt / Stock (2222)'],
    ['🛡️ Supervisor (3333)', '🛡️ Shift Supervisor (3333)', '🛡️ Supervisor (3333)', '🛡️ Superviseur (3333)'],
    ['⚡ Director Médico (1234)', '⚡ Medical Director (1234)', '⚡ Diretor Médico (1234)', '⚡ Directeur Médical (1234)'],
    ['🗓️ Recepción / Citas (1111)', '🗓️ Front-Desk / Booking (1111)', '🗓️ Recepção / Agenda (1111)', '🗓️ Réception / RDV (1111)'],
    ['🩺 Doctor Especialista (2222)', '🩺 Specialist Doctor (2222)', '🩺 Médico Especialista (2222)', '🩺 Médecin Spécialiste (2222)'],
    ['💉 Enfermería / Triaje (3333)', '💉 Nursing / Triage (3333)', '💉 Enfermagem / Triagem (3333)', '💉 Infirmerie / Triage (3333)'],
    ['⚡ Director Comercial (1234)', '⚡ Sales Director (1234)', '⚡ Diretor Comercial (1234)', '⚡ Directeur Commercial (1234)'],
    ['🎯 Closer B2B (1111)', '🎯 B2B Closer (1111)', '🎯 Closer B2B (1111)', '🎯 Closer B2B (1111)'],
    ['📞 Especialista SDR (2222)', '📞 SDR Specialist (2222)', '📞 Especialista SDR (2222)', '📞 Spécialiste SDR (2222)'],
    ['📄 Soporte & Cotizaciones (3333)', '📄 Support & Quotes (3333)', '📄 Suporte e Cotações (3333)', '📄 Support & Devis (3333)'],
    ['📘 Descargar Manual Oficial Kinetix POS ERP (PDF)', '📘 Download Official Kinetix POS ERP Manual (PDF)', '📘 Baixar Manual Oficial Kinetix PDV ERP (PDF)', '📘 Télécharger le Manuel Officiel Kinetix PDV ERP (PDF)'],
    ['📘 Descargar Manual Oficial Kinetix Clínica ERP (PDF)', '📘 Download Official Kinetix Clinic ERP Manual (PDF)', '📘 Baixar Manual Oficial Kinetix Clínica ERP (PDF)', '📘 Télécharger le Manuel Officiel Kinetix Clinique ERP (PDF)'],
    ['📘 Descargar Manual Oficial Kinetix CRM ERP (PDF)', '📘 Download Official Kinetix CRM ERP Manual (PDF)', '📘 Baixar Manual Oficial Kinetix CRM ERP (PDF)', '📘 Télécharger le Manuel Officiel Kinetix CRM ERP (PDF)'],
    ['🔒 Arqueo Ciego / Corte Z', '🔒 Blind Cash Count / Z-Close', '🔒 Conferência Cega / Fechamento Z', '🔒 Comptage Aveugle / Clôture Z'],
    ['🔒 Arqueo Ciego & Corte Z de Caja', '🔒 Blind Cash Count & Daily Z-Close', '🔒 Conferência Cega e Fechamento Z de Caixa', '🔒 Comptage Aveugle & Clôture Z de Caisse'],
    ['Efectivo Físico Contado en Gaveta ($)', 'Physical Counted Cash in Drawer ($)', 'Dinheiro Físico Contado na Gaveta ($)', 'Espèces Physiques Comptées en Caisse ($)'],
    ['Efectivo Esperado por Sistema', 'System Expected Cash', 'Dinheiro Esperado pelo Sistema', 'Espèces Attendues par le Système'],
    ['Diferencia / Descuadre de Caja', 'Cash Variance / Difference', 'Diferença / Quebra de Caixa', 'Écart de Caisse'],
    ['Cuadre Exacto (Sin Diferencias)', 'Exact Match (Zero Variance)', 'Fechamento Exato (Sem Diferenças)', 'Compte Exact (Aucun Écart)'],
    ['Sobrante de Caja (+)', 'Cash Overage (+)', 'Sobra de Caixa (+)', 'Excédent de Caisse (+)'],
    ['Faltante de Caja (-)', 'Cash Shortage (-)', 'Falta de Caixa (-)', 'Manquant de Caisse (-)'],
    ['Ejecutar Corte Z e Imprimir Acta', 'Execute Z-Close & Print Report', 'Executar Fechamento Z e Imprimir Ata', 'Exécuter Clôture Z & Imprimer PV'],
    ['Historial de Cortes Z Ejecutados', 'Executed Z-Close History', 'Histórico de Fechamentos Z Executados', 'Historique des Clôtures Z Exécutées'],
    ['Mixto (Efectivo + Tarjeta/Transf.)', 'Split Payment (Cash + Card/Transfer)', 'Misto (Dinheiro + Cartão/Transf.)', 'Mixte (Espèces + Carte/Virement)'],
    ['🔀 Pago Mixto', '🔀 Split Payment', '🔀 Pagamento Misto', '🔀 Paiement Mixte'],
    ['Pago:', 'Payment:', 'Pagto:', 'Paiement :'],
    ['Monto en Efectivo ($)', 'Cash Portion ($)', 'Valor em Dinheiro ($)', 'Montant en Espèces ($)'],
    ['Resto en Tarjeta / Transf.:', 'Remainder via Card / Transfer:', 'Restante no Cartão / Transf.:', 'Reste par Carte / Virement :'],
    ['Visor de Ticket Térmico POS (58mm / 80mm)', 'POS Thermal Receipt Viewer (58mm / 80mm)', 'Visualizador de Cupom Térmico PDV (58mm / 80mm)', 'Aperçu du Ticket Thermique PDV (58mm / 80mm)'],
    ['Formato 58mm (Estándar)', '58mm Format (Standard)', 'Formato 58mm (Padrão)', 'Format 58mm (Standard)'],
    ['Formato 80mm (Ejecutivo)', '80mm Format (Executive)', 'Formato 80mm (Executivo)', 'Format 80mm (Exécutif)'],
    ['🖨️ Imprimir Ticket Térmico', '🖨️ Print Thermal Receipt', '🖨️ Imprimir Cupom Térmico', '🖨️ Imprimer Ticket Thermique'],
    ['📲 Enviar Ticket por WhatsApp', '📲 Send Receipt via WhatsApp', '📲 Enviar Cupom por WhatsApp', '📲 Envoyer Ticket par WhatsApp'],
    ['Atajos Rápidos: [F2] Cobrar · [F4] Buscar SKU · [ESC] Cerrar', 'Shortcuts: [F2] Charge · [F4] Search SKU · [ESC] Close', 'Atalhos: [F2] Cobrar · [F4] Buscar SKU · [ESC] Fechar', 'Raccourcis : [F2] Encaisser · [F4] Chercher SKU · [ESC] Fermer'],
    ['🌐 Portal Citas 24/7', '🌐 24/7 Booking Portal', '🌐 Portal Consultas 24/7', '🌐 Portail RDV 24/7'],
    ['🌐 Portal Público de Citas Médicas Online 24/7', '🌐 24/7 Public Online Medical Appointment Portal', '🌐 Portal Público de Agendamento Médico Online 24/7', '🌐 Portail Public de Prise de Rendez-vous Médical 24/7'],
    ['Reserve su consulta médica o valoración especializada en tiempo real sin crear contraseña.', 'Book your medical consultation or specialist evaluation in real time without creating a password.', 'Agende sua consulta médica ou avaliação especializada em tempo real sem criar senha.', 'Réservez votre consultation médicale ou évaluation spécialisée en temps réel sans mot de passe.'],
    ['1. Especialidad / Servicio Clínico', '1. Specialty / Clinical Service', '1. Especialidade / Serviço Clínico', '1. Spécialité / Service Clinique'],
    ['2. Médico Especialista Asignado', '2. Assigned Medical Specialist', '2. Médico Especialista Designado', '2. Médecin Spécialiste Assigné'],
    ['3. Fecha de Consulta', '3. Consultation Date', '3. Data da Consulta', '3. Date de Consultation'],
    ['4. Bloque Horario Disponible', '4. Available Time Slot', '4. Horário Disponível', '4. Créneau Horaire Disponible'],
    ['5. Nombre Completo del Paciente *', '5. Patient Full Name *', '5. Nome Completo do Paciente *', '5. Nom Complet du Patient *'],
    ['6. WhatsApp / Teléfono de Contacto *', '6. Contact WhatsApp / Phone *', '6. WhatsApp / Telefone de Contato *', '6. WhatsApp / Téléphone de Contact *'],
    ['Confirmar Cita Médica Online 24/7', 'Confirm 24/7 Online Medical Appointment', 'Confirmar Consulta Médica Online 24/7', 'Confirmer le Rendez-vous Médical 24/7'],
    ['Constructor Multi-Ítem de Propuesta Comercial', 'Multi-Item Commercial Proposal Builder', 'Construtor Multi-Item de Proposta Comercial', 'Constructeur Multi-Articles de Proposition Commerciale'],
    ['+ Añadir Partida / Ítem', '+ Add Line Item', '+ Adicionar Item', '+ Ajouter Ligne / Article'],
    ['✅ Aprobar → Ganado + Finanzas', '✅ Approve → Won + Finance', '✅ Aprovar → Ganho + Finanças', '✅ Approuver → Gagné + Finances'],
    ['Aprobada', 'Approved', 'Aprovada', 'Approuvé'],
    ['📱 Portal Atleta QR', '📱 Athlete QR Portal', '📱 Portal Atleta QR', '📱 Portail Athlète QR'],
    ['📱 Portal Público del Atleta & Carnet Digital QR', '📱 Public Athlete Portal & Digital QR Membership ID', '📱 Portal Público do Aluno e Cartão Digital QR', '📱 Portail Public de l’Athlète & Carte Numérique QR'],
    ['Consulte su estado de membresía, días restantes, carnet QR de acceso y rutina IA desde su celular.', 'Check your membership status, remaining days, QR access pass, and AI workout routine from your phone.', 'Consulte o status da sua matrícula, dias restantes, cartão QR de acesso e treino IA pelo celular.', 'Consultez votre abonnement, jours restants, carte QR d’accès et routine IA depuis votre mobile.'],
    ['💾 Copia de Seguridad Local & Cloud (.JSON)', '💾 Local & Cloud Database Backup (.JSON)', '💾 Backup Local e Cloud do Banco de Dados (.JSON)', '💾 Sauvegarde Locale & Cloud (.JSON)'],
    ['Exporte toda la base de datos operativa a un archivo seguro (.JSON) o restaure un respaldo previo en 1 clic.', 'Export your entire operational database to a secure (.JSON) file or restore a previous backup in 1 click.', 'Exporte todo o banco de dados operacional para um arquivo seguro (.JSON) ou restaure um backup em 1 clique.', 'Exportez toute la base de données opérationnelle vers un fichier (.JSON) ou restaurez une sauvegarde en 1 clic.'],
    ['⬇️ Exportar Respaldo (.JSON)', '⬇️ Export Backup (.JSON)', '⬇️ Exportar Backup (.JSON)', '⬇️ Exporter Sauvegarde (.JSON)'],
    ['⬆️ Restaurar Respaldo (.JSON)', '⬆️ Restore Backup (.JSON)', '⬆️ Restaurar Backup (.JSON)', '⬆️ Restaurer Sauvegarde (.JSON)']
  ];

  // Ordenar por longitud descendente para que frases largas se reemplacen antes que subfrases
  UI_PHRASE_TABLE.sort((a, b) => b[0].length - a[0].length);

  const EXACT_TRANSLATION_MAP = { en: new Map(), pt: new Map(), fr: new Map() };
  UI_PHRASE_TABLE.forEach(row => {
    const [esText, enText, ptText, frText] = row;
    EXACT_TRANSLATION_MAP.en.set(esText, enText);
    EXACT_TRANSLATION_MAP.pt.set(esText, ptText);
    EXACT_TRANSLATION_MAP.fr.set(esText, frText);
  });

  const WORD_CHAR_RE = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/;

  function replaceWholePhraseWithToken(text, search, tokenFn) {
    let pos = 0;
    let idx = text.indexOf(search, pos);
    if (idx === -1) return text;
    const checkStart = WORD_CHAR_RE.test(search.charAt(0));
    const checkEnd = WORD_CHAR_RE.test(search.charAt(search.length - 1));
    let result = '';
    while (idx !== -1) {
      const prevChar = idx > 0 ? text.charAt(idx - 1) : '';
      const nextChar = (idx + search.length < text.length) ? text.charAt(idx + search.length) : '';
      const startOk = !checkStart || !prevChar || !WORD_CHAR_RE.test(prevChar);
      const endOk = !checkEnd || !nextChar || !WORD_CHAR_RE.test(nextChar);
      if (startOk && endOk) {
        result += text.slice(pos, idx) + tokenFn();
      } else {
        result += text.slice(pos, idx + search.length);
      }
      pos = idx + search.length;
      idx = text.indexOf(search, pos);
    }
    result += text.slice(pos);
    return result;
  }

  function applyDynamicPatterns(text, targetLang) {
    if (targetLang === 'es' || !text) return text;
    let out = text;

    if (targetLang === 'en') {
      out = out
        .replace(/\bMesa\s+(\d+|VIP|QR)/g, 'Table $1')
        .replace(/\bMesas\b/g, 'Tables')
        .replace(/\bUsuario #(\d+\s*\/\s*\d+)/gi, 'User #$1')
        .replace(/\bUSUARIO ADICIONAL #(\d+)/gi, 'ADDITIONAL USER #$1')
        .replace(/\bEJECUTIVO ADICIONAL #(\d+)/gi, 'ADDITIONAL EXECUTIVE #$1')
        .replace(/\bUsuario (\d+)\s*[—\-]/g, 'User $1 —')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)\s*\(Límite de Licencia\)/gi, 'Active Users: $1 (License Limit)')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)/gi, 'Active Users: $1')
        .replace(/\bCupos:\s*(\d+\s*\/\s*\d+)/gi, 'Slots: $1')
        .replace(/(\d+\s*\/\s*\d+)\s+Usuarios\b/gi, '$1 Users')
        .replace(/(\d+\s*\/\s*\d+)\s+Cupos\b/gi, '$1 Spots')
        .replace(/(\d+)\s+Abiertas\b/g, '$1 Open')
        .replace(/(\d+)\s+Activas\b/g, '$1 Active')
        .replace(/(\d+)\s+Alertas\b/g, '$1 Alerts')
        .replace(/(\d+)\s+¡Listas!/g, '$1 Ready!')
        .replace(/(\d+\/\d+)\s+Sellos\b/gi, '$1 Stamps')
        .replace(/(\d+)\s+facturas?\s+emitidas?\s+hoy\b/gi, '$1 invoices issued today')
        .replace(/(\d+)\s+facturas?\s+hoy\b/gi, '$1 invoices today')
        .replace(/(\d+)\s+facturas?\s+pendientes?\s+de\s+pago\b/gi, '$1 pending payable invoices')
        .replace(/(\d+)\s+cuentas?\s+pendientes?\s+de\s+cobro\b/gi, '$1 pending receivable accounts')
        .replace(/(\d+)\s+compras?\s+registradas?\b/gi, '$1 recorded purchases')
        .replace(/(\d+)\s+gastos?\s+registrados?\b/gi, '$1 recorded expenses')
        .replace(/(\d+)\s+gastos?\s*\+\s*(\d+)\s+compras?\b/gi, '$1 expenses + $2 purchases')
        .replace(/(\d+)\s+comprobantes?(\s+emitidos?)?\b/gi, '$1 receipts')
        .replace(/(\d+)\s+transacciones?(\s+registradas?)?\b/gi, '$1 transactions')
        .replace(/(\d+)\s+movimientos?\b/gi, '$1 movements')
        .replace(/(\d+)\s+registros?(\s+de\s+gasto)?\b/gi, '$1 records')
        .replace(/(\d+)\s+órdenes?\s+de\s+compra\b/gi, '$1 purchase orders')
        .replace(/(\d+)\s+guías\b/gi, '$1 airway bills')
        .replace(/(\d+)\s+unidades\s+despachadas\b/gi, '$1 units served')
        .replace(/(\d+)\s+comandas\b/gi, '$1 kitchen orders')
        .replace(/\blistas\s+o\s+entregadas\s+hoy\b/gi, 'ready or delivered today')
        .replace(/\bmesa\(s\)\s+lista\(s\)\s+para\s+servir\b/gi, 'table(s) ready to serve')
        .replace(/(\d+)\s+en\s+Cocina\b/g, '$1 in Kitchen')
        .replace(/\bBasado en\b/g, 'Based on')
        .replace(/\bemitidas\b/g, 'issued')
        .replace(/(\d+)\s+tickets\s+cobrados\s+hoy\s*•\s*Bimoneda/gi, '$1 tickets billed today • Dual-Currency')
        .replace(/(\d+)\s+atendidas\b/gi, '$1 completed')
        .replace(/(\d+)\s+servicios\b/gi, '$1 services')
        .replace(/\bTop Servicio:/gi, 'Top Service:')
        .replace(/\bFacturado:/gi, 'Billed:')
        .replace(/\bComisión:/gi, 'Commission:')
        .replace(/\bCosto Almacén:/gi, 'Warehouse Cost:')
        .replace(/\bFlujo Caja Neto:/gi, 'Net Cash Flow:')
        .replace(/\bCaja Chica\s*\/\s*Insumos:/gi, 'Petty Cash / Supplies:')
        .replace(/\bCaja Neta:/gi, 'Net Cash:')
        .replace(/\bGastos:\s*([^|]+)\|\s*Compras:/gi, 'Expenses: $1| Purchases:')
        .replace(/\bEf:\s*([^|]+)\|\s*Tarj:/gi, 'Cash: $1| Card:')
        .replace(/\((\d+)\s*vtas\)/gi, '($1 sales)')
        .replace(/\bEfectivo en gaveta\s*\(([^)]+)\)\s*\+\s*Tarjeta\s*\(([^)]+)\)/gi, 'Cash in drawer ($1) + Card ($2)')
        .replace(/\bMargen Neto Real:\s*([^\s]+)\s*s\/\s*ventas/gi, 'Actual Net Margin: $1 on sales')
        .replace(/\bMargen Neto:/gi, 'Net Margin:')
        .replace(/\bGanancia:/gi, 'Profit:')
        .replace(/\bPor Cobrar \(Pacientes\):/gi, 'Receivables (Patients):')
        .replace(/\bPor Pagar \(Proveedores\):/gi, 'Payables (Suppliers):')
        .replace(/\bIngresos de Hoy:/gi, 'Today’s Income:')
        .replace(/\bAbonado:/gi, 'Paid:')
        .replace(/\bNeto:/gi, 'Net:')
        .replace(/\bHoy:/gi, 'Today:')
        .replace(/\bGastos:/gi, 'Expenses:')
        .replace(/\bCosto:/gi, 'Cost:')
        .replace(/\bVenta:/gi, 'Sale:')
        .replace(/\bMargen:/gi, 'Margin:')
        .replace(/\bVence en\s+(\d+)\s*d(?:ías)?\b/gi, 'Expires in $1d')
        .replace(/\bVencido hace\s+(\d+)\s*d(?:ías)?\b/gi, 'Expired $1d ago')
        .replace(/\bHora actual en\s+([^:]+):/gi, 'Current time in $1:')
        .replace(/\bAtletas Inscritos Hoy\s*\((\d+)\):/gi, 'Enrolled Athletes Today ($1):')
        .replace(/\bCatálogo de Inventario & Márgenes\s*\((\d+)\s*ítems?\)/gi, 'Inventory & Margins Catalog ($1 items)')
        .replace(/\bMovimientos Contables del Período\s*\((\d+)\)/gi, 'Period Accounting Transactions ($1)')
        .replace(/\bListado de Clientes, Suscripciones y Seguimiento de Vencimientos\s*\((\d+)\)/gi, 'Members, Subscriptions & Expirations Directory ($1)')
        .replace(/\bHistorial de Compras \/ Facturas a Proveedores\s*\((\d+)\)/gi, 'Supplier Purchases / Invoices History ($1)')
        .replace(/\bAdministración de Usuarios del Sistema y Contraseñas\s*\(([^)]+)\)/gi, 'System Users & Passwords Administration ($1)')
        .replace(/\bSuscripciones Disponibles\s*\((\d+)\)/gi, 'Available Memberships ($1)')
        .replace(/\bProductos de Mostrador\s*\((\d+)\)/gi, 'Counter Products ($1)')
        .replace(/\bCobrar y Renovar\s*\(([^)]+)\)/gi, 'Collect & Renew ($1)')
        .replace(/\bCobrar POS\s*\(([^)]+)\)/gi, 'Bill in POS ($1)')
        .replace(/\(Hoy\)/gi, '(Today)')
        .replace(/\b(lun|lunes),\s*/gi, 'Mon, ')
        .replace(/\b(mar|martes),\s*/gi, 'Tue, ')
        .replace(/\b(mié|mie|miércoles),\s*/gi, 'Wed, ')
        .replace(/\b(jue|jueves),\s*/gi, 'Thu, ')
        .replace(/\b(vie|viernes),\s*/gi, 'Fri, ')
        .replace(/\b(sáb|sab|sábado),\s*/gi, 'Sat, ')
        .replace(/\b(dom|domingo),\s*/gi, 'Sun, ')
        .replace(/\b(\d+)\s+de\s+noviembre\s+de\s+(\d{4})/gi, 'November $1, $2')
        .replace(/(\d+)\s+años\s*·\s*Sangre:/gi, '$1 yrs · Blood:')
        .replace(/\((\d+)\s+años\)/gi, '($1 yrs)')
        .replace(/ÚLTIMA CONSULTA\s*\(([^)]+)\):/gi, 'LAST CONSULTATION ($1):')
        .replace(/Detalle de Consumo en /g, 'Order Details for ')
        .replace(/\bSaldo Mesa:/g, 'Table Balance:')
        .replace(/\bPersonaliza también el Mensaje al Pie/g, 'Also customize the Footer Message');
    } else if (targetLang === 'pt') {
      out = out
        .replace(/\bUsuario #(\d+\s*\/\s*\d+)/gi, 'Usuário #$1')
        .replace(/\bUSUARIO ADICIONAL #(\d+)/gi, 'USUÁRIO ADICIONAL #$1')
        .replace(/\bEJECUTIVO ADICIONAL #(\d+)/gi, 'EXECUTIVO ADICIONAL #$1')
        .replace(/\bUsuario (\d+)\s*[—\-]/g, 'Usuário $1 —')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)\s*\(Límite de Licencia\)/gi, 'Usuários Ativos: $1 (Limite da Licença)')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)/gi, 'Usuários Ativos: $1')
        .replace(/(\d+\s*\/\s*\d+)\s+Usuarios\b/gi, '$1 Usuários')
        .replace(/(\d+\s*\/\s*\d+)\s+Cupos\b/gi, '$1 Vagas')
        .replace(/(\d+)\s+Abiertas\b/g, '$1 Abertas')
        .replace(/(\d+)\s+Activas\b/g, '$1 Ativas')
        .replace(/(\d+)\s+Alertas\b/g, '$1 Alertas')
        .replace(/(\d+)\s+¡Listas!/g, '$1 Prontas!')
        .replace(/(\d+\/\d+)\s+Sellos\b/gi, '$1 Selos')
        .replace(/(\d+)\s+facturas?\s+emitidas?\s+hoy\b/gi, '$1 faturas emitidas hoje')
        .replace(/(\d+)\s+facturas?\s+hoy\b/gi, '$1 faturas hoje')
        .replace(/(\d+)\s+facturas?\s+pendientes?\s+de\s+pago\b/gi, '$1 faturas pendentes de pagamento')
        .replace(/(\d+)\s+cuentas?\s+pendientes?\s+de\s+cobro\b/gi, '$1 contas pendentes de recebimento')
        .replace(/(\d+)\s+compras?\s+registradas?\b/gi, '$1 compras registradas')
        .replace(/(\d+)\s+gastos?\s*\+\s*(\d+)\s+compras?\b/gi, '$1 despesas + $2 compras')
        .replace(/(\d+)\s+comprobantes?(\s+emitidos?)?\b/gi, '$1 comprovantes')
        .replace(/(\d+)\s+transacciones?(\s+registradas?)?\b/gi, '$1 transações')
        .replace(/(\d+)\s+movimientos?\b/gi, '$1 movimentos')
        .replace(/\bCosto Almacén:/gi, 'Custo Estoque:')
        .replace(/\bFlujo Caja Neto:/gi, 'Fluxo de Caixa Líquido:')
        .replace(/\bCaja Chica\s*\/\s*Insumos:/gi, 'Caixa Pequeno / Insumos:')
        .replace(/\bVence en\s+(\d+)\s*d(?:ías)?\b/gi, 'Vence em $1d')
        .replace(/\bVencido hace\s+(\d+)\s*d(?:ías)?\b/gi, 'Vencido há $1d')
        .replace(/\bHora actual en\s+([^:]+):/gi, 'Hora atual em $1:')
        .replace(/\(Hoy\)/gi, '(Hoje)')
        .replace(/Detalle de Consumo en /g, 'Detalhes do Consumo na ');
    } else if (targetLang === 'fr') {
      out = out
        .replace(/\bMesa\s+(\d+|VIP|QR)/g, 'Table $1')
        .replace(/\bMesas\b/g, 'Tables')
        .replace(/\bUsuario #(\d+\s*\/\s*\d+)/gi, 'Utilisateur #$1')
        .replace(/\bUSUARIO ADICIONAL #(\d+)/gi, 'UTILISATEUR SUPPLÉMENTAIRE #$1')
        .replace(/\bEJECUTIVO ADICIONAL #(\d+)/gi, 'COMMERCIAL SUPPLÉMENTAIRE #$1')
        .replace(/\bUsuario (\d+)\s*[—\-]/g, 'Utilisateur $1 —')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)\s*\(Límite de Licencia\)/gi, 'Utilisateurs Actifs : $1 (Limite de Licence)')
        .replace(/\bUsuarios Activos:\s*(\d+\s*\/\s*\d+)/gi, 'Utilisateurs Actifs : $1')
        .replace(/(\d+\s*\/\s*\d+)\s+Usuarios\b/gi, '$1 Utilisateurs')
        .replace(/(\d+\s*\/\s*\d+)\s+Cupos\b/gi, '$1 Places')
        .replace(/(\d+)\s+Abiertas\b/g, '$1 Ouvertes')
        .replace(/(\d+)\s+Activas\b/g, '$1 Actives')
        .replace(/(\d+)\s+Alertas\b/g, '$1 Alertes')
        .replace(/(\d+)\s+¡Listas!/g, '$1 Prêtes !')
        .replace(/(\d+\/\d+)\s+Sellos\b/gi, '$1 Tampons')
        .replace(/(\d+)\s+facturas?\s+emitidas?\s+hoy\b/gi, '$1 factures émises aujourd’hui')
        .replace(/(\d+)\s+facturas?\s+hoy\b/gi, '$1 factures aujourd’hui')
        .replace(/(\d+)\s+facturas?\s+pendientes?\s+de\s+pago\b/gi, '$1 factures en attente de paiement')
        .replace(/(\d+)\s+cuentas?\s+pendientes?\s+de\s+cobro\b/gi, '$1 créances en attente')
        .replace(/(\d+)\s+compras?\s+registradas?\b/gi, '$1 achats enregistrés')
        .replace(/(\d+)\s+gastos?\s*\+\s*(\d+)\s+compras?\b/gi, '$1 dépenses + $2 achats')
        .replace(/(\d+)\s+comprobantes?(\s+emitidos?)?\b/gi, '$1 reçus')
        .replace(/(\d+)\s+transacciones?(\s+registradas?)?\b/gi, '$1 transactions')
        .replace(/(\d+)\s+movimientos?\b/gi, '$1 mouvements')
        .replace(/\bCosto Almacén:/gi, 'Coût Entrepôt :')
        .replace(/\bFlujo Caja Neto:/gi, 'Flux de Trésorerie Net :')
        .replace(/\bCaja Chica\s*\/\s*Insumos:/gi, 'Petite Caisse / Fournitures :')
        .replace(/\bVence en\s+(\d+)\s*d(?:ías)?\b/gi, 'Expire dans $1j')
        .replace(/\bVencido hace\s+(\d+)\s*d(?:ías)?\b/gi, 'Expiré il y a $1j')
        .replace(/\bHora actual en\s+([^:]+):/gi, 'Heure actuelle à $1 :')
        .replace(/\(Hoy\)/gi, '(Aujourd’hui)')
        .replace(/Detalle de Consumo en /g, 'Détails de Commande ')
        .replace(/\bSaldo Mesa:/g, 'Solde Table :');
    }
    return out;
  }

  function translateTextString(origEsText, targetLang) {
    if (!origEsText || targetLang === 'es') return origEsText;
    const trimmed = origEsText.trim();
    if (!trimmed) return origEsText;

    const map = EXACT_TRANSLATION_MAP[targetLang];
    if (!map) return origEsText;

    if (map.has(trimmed)) {
      return origEsText.replace(trimmed, map.get(trimmed));
    }

    // Aplicar patrones dinámicos primero (contadores, fechas, montos compuestos)
    let out = applyDynamicPatterns(origEsText, targetLang);
    const outTrimmed = out.trim();
    if (map.has(outTrimmed)) {
      return out.replace(outTrimmed, map.get(outTrimmed));
    }

    // Reemplazo protegido por tokens y límites de palabra Unicode (de mayor a menor longitud)
    const idx = targetLang === 'en' ? 1 : targetLang === 'pt' ? 2 : 3;
    const tokens = [];
    for (let i = 0; i < UI_PHRASE_TABLE.length; i++) {
      const esPhrase = UI_PHRASE_TABLE[i][0];
      if (esPhrase.length >= 3 && out.indexOf(esPhrase) !== -1) {
        const targetText = UI_PHRASE_TABLE[i][idx];
        out = replaceWholePhraseWithToken(out, esPhrase, function () {
          const tIdx = tokens.length;
          tokens.push(targetText);
          return '\x01' + tIdx + '\x02';
        });
      }
    }

    if (tokens.length > 0) {
      out = out.replace(/\x01(\d+)\x02/g, function (_, n) {
        return tokens[parseInt(n, 10)];
      });
    }

    return applyDynamicPatterns(out, targetLang);
  }

  function translateAttribute(el, attrName) {
    if (!el || !el.hasAttribute(attrName)) return;
    const storeKey = '__kinetixOrigAttr_' + attrName;
    const lastKey = '__kinetixLastAttr_' + attrName;
    const cur = el.getAttribute(attrName) || '';

    if (typeof el[storeKey] === 'undefined' || cur !== el[lastKey]) {
      el[storeKey] = cur;
    }

    const baseEs = el[storeKey];
    const nextVal = currentLang === 'es' ? baseEs : translateTextString(baseEs, currentLang);
    el[lastKey] = nextVal;
    if (cur !== nextVal) {
      el.setAttribute(attrName, nextVal);
    }
  }

  function translateDOMTree(root) {
    if (!root) return;

    // 1. Nodos de texto (respetando actualizaciones dinámicas de React)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      if (parent.closest && (parent.closest('#kinetix-cloud-guard-bar') || parent.closest('#kinetix-settings-i18n-card') || parent.closest('#kinetix-cloud-device-modal') || parent.closest('#kinetix-demo-limit-modal') || parent.closest('#kinetix-security-lockout-modal'))) {
        continue;
      }
      if (parent.tagName === 'OPTION' && parent.value && /^[A-Z]{3}$/.test(parent.value) && (node.nodeValue || '').indexOf('—') !== -1) {
        if (typeof node.__kinetixOrigEs === 'undefined') node.__kinetixOrigEs = node.nodeValue;
        if (currentLang === 'es') {
          if (node.nodeValue !== node.__kinetixOrigEs) node.nodeValue = node.__kinetixOrigEs;
        } else {
          try {
            const dn = new Intl.DisplayNames([currentLang], { type: 'currency' });
            const cname = dn.of(parent.value) || parent.value;
            const prefix = node.__kinetixOrigEs.split('—')[0];
            const defSuffix = parent.value === 'USD' ? (currentLang === 'en' ? ' (Default)' : currentLang === 'pt' ? ' (Padrão)' : ' (Par défaut)') : '';
            const nextOpt = prefix + '— ' + cname.charAt(0).toUpperCase() + cname.slice(1) + defSuffix;
            if (node.nodeValue !== nextOpt) node.nodeValue = nextOpt;
          } catch (e) {}
        }
        continue;
      }
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'TEXTAREA') continue;

      const curVal = node.nodeValue || '';
      if (!curVal.trim()) continue;

      // Si React modificó el texto desde nuestra última escritura, actualizar la base original
      if (typeof node.__kinetixOrigEs === 'undefined' || curVal !== node.__kinetixLastOut) {
        node.__kinetixOrigEs = curVal;
      }

      const nextVal = currentLang === 'es'
        ? node.__kinetixOrigEs
        : translateTextString(node.__kinetixOrigEs, currentLang);

      node.__kinetixLastOut = nextVal;
      if (curVal !== nextVal) {
        node.nodeValue = nextVal;
      }
    }

    // 2. Placeholders, tooltips (title) y aria-label
    root.querySelectorAll('input[placeholder], textarea[placeholder], [title], [aria-label]').forEach(el => {
      if (el.hasAttribute('placeholder')) translateAttribute(el, 'placeholder');
      if (el.hasAttribute('title')) translateAttribute(el, 'title');
      if (el.hasAttribute('aria-label')) translateAttribute(el, 'aria-label');
    });

    // 3. Sincronizar todos los selectores de idioma
    document.querySelectorAll('[data-kinetix-lang-select]').forEach(sel => {
      if (sel.value !== currentLang) {
        sel.value = currentLang;
      }
    });
  }

  function setGlobalLanguage(newLang) {
    const clean = String(newLang || '').toLowerCase().slice(0, 2);
    if (!SUPPORTED_LANGS.includes(clean)) return;
    currentLang = clean;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, clean);
      document.documentElement.lang = clean;
    } catch (e) {}

    if (window.KinetixGlobalIntl) {
      ['set-currency-code', 'set-clinic-currency-code', 'set-crm-currency-code'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) window.KinetixGlobalIntl.populateCurrencySelect(el, null, el.value, true);
      });
    }
    translateDOMTree(document.body);
    updateBadgeUI();
    if (isDemo) {
      updateDemoFloatingBadge(getDemoActionCount());
    }
    injectSettingsLanguageSelector();

    // Sincronizar con la ventana padre del portal si está dentro de un iframe
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'KINETIX_LANG_SYNC', lang: clean }, '*');
      }
    } catch (e) {}

    try {
      window.dispatchEvent(new CustomEvent('kinetix:langchange', { detail: { lang: clean } }));
    } catch (e) {}
  }

  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'KINETIX_SET_LANG' && e.data.lang) {
      setGlobalLanguage(e.data.lang);
    }
  });

  function injectSettingsLanguageSelector() {
    const settingsTab = document.getElementById('tab-settings');
    if (!settingsTab) return;
    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;

    let existingCard = document.getElementById('kinetix-settings-i18n-card');
    if (existingCard) {
      const titleEl = existingCard.querySelector('[data-i18n-card-title]');
      const descEl = existingCard.querySelector('[data-i18n-card-desc]');
      const selEl = existingCard.querySelector('select');
      if (titleEl) titleEl.textContent = t.settingsLangCardTitle;
      if (descEl) descEl.textContent = t.settingsLangCardDesc;
      if (selEl && selEl.value !== currentLang) selEl.value = currentLang;
    } else {
      const container = settingsTab.querySelector('.glass') || settingsTab;
      const card = document.createElement('div');
      card.id = 'kinetix-settings-i18n-card';
      card.className = 'p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4';
      card.innerHTML = `
        <div class="space-y-1">
          <span data-i18n-card-title class="text-xs sm:text-sm font-extrabold text-emerald-400 block">${t.settingsLangCardTitle}</span>
          <p data-i18n-card-desc class="text-[11px] text-slate-300">${t.settingsLangCardDesc}</p>
        </div>
        <div class="shrink-0">
          <select data-kinetix-lang-select class="bg-slate-950 border border-emerald-500/50 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-white cursor-pointer focus:outline-none">
            <option value="es">🇪🇸 Español (Latinoamérica & España)</option>
            <option value="en">🇺🇸 English (USA, UK, Canada & Global)</option>
            <option value="pt">🇧🇷 Português (Brasil & Portugal)</option>
            <option value="fr">🇫🇷 Français (France, Canada & Europe)</option>
          </select>
        </div>
      `;
      const sel = card.querySelector('select');
      sel.value = currentLang;
      sel.addEventListener('change', function () {
        setGlobalLanguage(this.value);
      });

      const headerDiv = container.firstElementChild;
      if (headerDiv && headerDiv.nextSibling) {
        container.insertBefore(card, headerDiv.nextSibling);
      } else {
        container.appendChild(card);
      }
      existingCard = card;
    }

    // E4: Inyectar Tarjeta Universal de Copia de Seguridad & Restauración (.JSON) si el módulo aún no la tiene
    const hasNativeBackup = settingsTab.innerHTML.indexOf('exportBackupJSON') !== -1;
    if (!hasNativeBackup && !document.getElementById('kinetix-settings-backup-card')) {
      const container = settingsTab.querySelector('.glass') || settingsTab;
      const bCard = document.createElement('div');
      bCard.id = 'kinetix-settings-backup-card';
      bCard.className = 'p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3';
      bCard.innerHTML = `
        <div class="space-y-1">
          <span class="text-xs sm:text-sm font-extrabold text-cyan-400 block">💾 Copia de Seguridad Local & Cloud (.JSON)</span>
          <p class="text-[11px] text-slate-300">Exporte toda la base de datos operativa a un archivo seguro (.JSON) o restaure un respaldo previo en 1 clic.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" onclick="window.KinetixBackup && window.KinetixBackup.exportJSON()" class="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold cursor-pointer transition">
            ⬇️ Exportar Respaldo (.JSON)
          </button>
          <button type="button" onclick="window.KinetixBackup && window.KinetixBackup.triggerImport()" class="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-extrabold cursor-pointer transition">
            ⬆️ Restaurar Respaldo (.JSON)
          </button>
          <button type="button" onclick="window.KinetixCloudSync && window.KinetixCloudSync.openModal()" class="px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-xs font-extrabold cursor-pointer transition">
            ☁️ Sync Cloud Multi-Sucursal
          </button>
        </div>
      `;
      if (existingCard && existingCard.nextSibling) {
        container.insertBefore(bCard, existingCard.nextSibling);
      } else {
        container.appendChild(bCard);
      }
      if (currentLang !== 'es') {
        translateDOMTree(bCard);
      }
    }
  }

  // ============================================================================
  // E1. MOTOR UNIVERSAL DE COMPRESIÓN AUTOMÁTICA DE LOGOS (<canvas> <= 320x320)
  // Evita QuotaExceededError en localStorage al subir imágenes pesadas (2MB-8MB)
  // ============================================================================
  function compressImageDataUrl(dataUrl, maxDim, callback) {
    try {
      if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.indexOf('data:image/') !== 0 || dataUrl.indexOf('data:image/svg') === 0) {
        callback(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = function () {
        try {
          let w = img.naturalWidth || img.width || 320;
          let h = img.naturalHeight || img.height || 320;
          const limit = maxDim || 320;
          if (w > limit || h > limit) {
            if (w >= h) {
              h = Math.max(1, Math.round((h * limit) / w));
              w = limit;
            } else {
              w = Math.max(1, Math.round((w * limit) / h));
              h = limit;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', 0.85);
          if (!out || out.indexOf('data:image/webp') !== 0 || out.length > dataUrl.length) {
            const pngOut = canvas.toDataURL('image/png');
            if (pngOut && pngOut.length < dataUrl.length) out = pngOut;
          }
          callback(out && out.length < dataUrl.length ? out : dataUrl);
        } catch (err) {
          callback(dataUrl);
        }
      };
      img.onerror = function () {
        callback(dataUrl);
      };
      img.src = dataUrl;
    } catch (e) {
      callback(dataUrl);
    }
  }

  window.KinetixCompressLogo = function (fileOrDataUrl, callback) {
    if (!fileOrDataUrl) {
      if (callback) callback('');
      return;
    }
    if (typeof fileOrDataUrl === 'string') {
      compressImageDataUrl(fileOrDataUrl, 320, callback);
      return;
    }
    try {
      const reader = new FileReader();
      reader._kinetixBypass = true;
      reader.onload = function (ev) {
        compressImageDataUrl(ev.target.result, 320, callback);
      };
      reader.onerror = function () {
        if (callback) callback('');
      };
      reader.readAsDataURL(fileOrDataUrl);
    } catch (e) {
      if (callback) callback('');
    }
  };

  // Interceptar FileReader.prototype.readAsDataURL para comprimir automáticamente logos en React y HTML
  try {
    const origReadAsDataURL = FileReader.prototype.readAsDataURL;
    FileReader.prototype.readAsDataURL = function (blob) {
      const self = this;
      if (
        !self._kinetixBypass &&
        blob &&
        typeof blob.type === 'string' &&
        blob.type.indexOf('image/') === 0 &&
        blob.type.indexOf('svg') === -1 &&
        blob.size > 28000
      ) {
        const helper = new FileReader();
        helper._kinetixBypass = true;
        helper.onload = function (ev) {
          compressImageDataUrl(ev.target.result, 320, function (compressedDataUrl) {
            try {
              const parts = compressedDataUrl.split(',');
              const mimeMatch = parts[0].match(/:(.*?);/);
              const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
              const bstr = atob(parts[1]);
              let n = bstr.length;
              const u8arr = new Uint8Array(n);
              while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
              }
              const smallBlob = new Blob([u8arr], { type: mime });
              origReadAsDataURL.call(self, smallBlob);
            } catch (err) {
              origReadAsDataURL.call(self, blob);
            }
          });
        };
        helper.onerror = function () {
          origReadAsDataURL.call(self, blob);
        };
        origReadAsDataURL.call(helper, blob);
        return;
      }
      return origReadAsDataURL.call(self, blob);
    };
  } catch (e) {}

  window.KinetixI18n = {
    getLang: function () { return currentLang; },
    setLang: setGlobalLanguage,
    detectLang: detectVisitorLanguage,
    translateDOM: function () { translateDOMTree(document.body); }
  };

  // ============================================================================
  // 2. IDENTIFICACIÓN DEL SISTEMA Y LÍMITE DE DISPOSITIVOS ACORDE A USUARIOS
  // ============================================================================
  const pathName = window.location.pathname.toLowerCase();
  let appKey = 'pos';
  let appTitle = 'Kinetix POS & Inventario Cloud';
  if (pathName.includes('gastro') || pathName.includes('restaurante')) {
    appKey = 'gastro';
    appTitle = 'Kinetix Gastro ERP + POS + KDS Pro Cloud';
  } else if (pathName.includes('clinica')) {
    appKey = 'med';
    appTitle = 'Kinetix Clínica & Citas Cloud';
  } else if (pathName.includes('crm')) {
    appKey = 'crm';
    appTitle = 'Kinetix CRM & Cotizador Cloud';
  } else if (pathName.includes('gym') || window.location.hostname.toLowerCase().includes('gym') || (document.title && document.title.toLowerCase().includes('gym'))) {
    appKey = 'gym';
    appTitle = 'Kinetix Gym ERP Pro Cloud';
  } else if (pathName.includes('logistics') || pathName.includes('transporte') || pathName.includes('courier')) {
    appKey = 'logistics';
    appTitle = 'Kinetix Logistics ERP + TMS + WMS Pro Cloud';
  } else if (pathName.includes('salon') || pathName.includes('barber')) {
    appKey = 'salon';
    appTitle = 'Kinetix Salon & Barber ERP Pro Cloud';
  }

  const MAX_DEVICES_BY_APP = {
    gastro: 5,
    salon: 5,
    pos: 4,
    logistics: 4,
    gym: 4,
    med: 4,
    crm: 4
  };
  const MAX_AUTHORIZED_DEVICES = MAX_DEVICES_BY_APP[appKey] || 4;

  // E2: Todos los enlaces apuntan directamente a su pasarela oficial PayPal NCP
  const OFFICIAL_CHECKOUT_URLS = {
    gastro: 'https://www.paypal.com/ncp/payment/U6STW4GVVER82',
    salon: 'https://www.paypal.com/ncp/payment/5YHHHD49C3Q7L',
    pos: 'https://www.paypal.com/ncp/payment/6N33BA6V5CXM4',
    logistics: 'https://www.paypal.com/ncp/payment/GN7TCJN7XJKSC',
    gym: 'https://www.paypal.com/ncp/payment/F9BEG5X5AJWR8',
    med: 'https://www.paypal.com/ncp/payment/D7L3CB8AWY75Y',
    crm: 'https://www.paypal.com/ncp/payment/5LX3ZS2TR4A22'
  };

  const MAIN_STORAGE_KEYS = {
    gastro: 'kinetix_gastro_erp_pro_v5_state',
    salon: 'kinetix_salon_barber_erp_pro_v6_state',
    pos: 'KINETIX_POS_SUITE_V3',
    logistics: 'kinetix_ops_erp_pro_v4_state',
    gym: 'kinetix_gym_erp_pro_v1',
    med: 'KINETIX_MED_SUITE_V3',
    crm: 'KINETIX_CRM_SUITE_V3'
  };

  // E4: Motor Universal de Copia de Seguridad & Restauración (.JSON)
  window.KinetixBackup = {
    exportJSON: function () {
      try {
        const mainKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
        const rawMain = localStorage.getItem(mainKey);
        let parsedMain = null;
        try { parsedMain = rawMain ? JSON.parse(rawMain) : null; } catch (e) { parsedMain = rawMain; }

        const snapshot = {
          __kinetix_backup: true,
          version: '5.5-PRO',
          appKey: appKey,
          appTitle: appTitle,
          storageKey: mainKey,
          exportedAt: new Date().toISOString(),
          data: parsedMain,
          extraKeys: {}
        };
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k !== mainKey && (k.toLowerCase().indexOf('kinetix') !== -1 || k.toLowerCase().indexOf(appKey) !== -1)) {
            snapshot.extraKeys[k] = localStorage.getItem(k);
          }
        }
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = 'Kinetix_Backup_' + appKey.toUpperCase() + '_' + dateStr + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        alert('Error al exportar respaldo JSON: ' + err.message);
      }
    },
    importJSON: function (file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || typeof parsed !== 'object') {
            alert('❌ Archivo JSON inválido.');
            return;
          }
          const mainKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
          if (parsed.__kinetix_backup && typeof parsed.data !== 'undefined') {
            const targetKey = parsed.storageKey || mainKey;
            if (parsed.data !== null) {
              localStorage.setItem(targetKey, typeof parsed.data === 'string' ? parsed.data : JSON.stringify(parsed.data));
            }
            if (parsed.extraKeys && typeof parsed.extraKeys === 'object') {
              Object.keys(parsed.extraKeys).forEach(function (k) {
                if (typeof parsed.extraKeys[k] === 'string') {
                  localStorage.setItem(k, parsed.extraKeys[k]);
                }
              });
            }
          } else {
            localStorage.setItem(mainKey, JSON.stringify(parsed));
          }
          alert('✅ Copia de seguridad restaurada correctamente. El sistema se recargará ahora.');
          window.location.reload();
        } catch (err) {
          alert('❌ No se pudo procesar el archivo JSON de respaldo.');
        }
      };
      reader.readAsText(file);
    },
    triggerImport: function () {
      let inp = document.getElementById('kinetix-universal-backup-input');
      if (!inp) {
        inp = document.createElement('input');
        inp.type = 'file';
        inp.id = 'kinetix-universal-backup-input';
        inp.accept = '.json,application/json';
        inp.style.display = 'none';
        inp.addEventListener('change', function () {
          if (this.files && this.files[0]) {
            window.KinetixBackup.importJSON(this.files[0]);
            this.value = '';
          }
        });
        document.body.appendChild(inp);
      }
      inp.click();
    }
  };

  // ============================================================================
  // E6. MOTOR UNIVERSAL DE SINCRONIZACIÓN CLOUD MULTI-SUCURSAL (FIREBASE / SUPABASE)
  // Permite conectar 2+ PCs/sucursales usando tu propio proyecto gratuito REST
  // ============================================================================
  const CLOUD_SYNC_CFG_KEY = 'KINETIX_CLOUD_SYNC_CFG_' + appKey.toUpperCase();
  window.KinetixCloudSync = (function () {
    let syncTimer = null;

    function getConfig() {
      try {
        const raw = localStorage.getItem(CLOUD_SYNC_CFG_KEY);
        return raw ? JSON.parse(raw) : { provider: 'firebase', endpoint: '', apiKey: '', syncId: 'SUCURSAL-01', autoSync: false, lastSyncAt: '' };
      } catch (e) {
        return { provider: 'firebase', endpoint: '', apiKey: '', syncId: 'SUCURSAL-01', autoSync: false, lastSyncAt: '' };
      }
    }

    function saveConfig(cfg) {
      try {
        localStorage.setItem(CLOUD_SYNC_CFG_KEY, JSON.stringify(cfg));
      } catch (e) {}
    }

    async function pushNow(silent) {
      const cfg = getConfig();
      if (!cfg.endpoint || !cfg.syncId) {
        if (!silent) alert('Configura primero la URL de tu base de datos Firebase o Supabase y el ID de Sincronización.');
        return false;
      }
      const mainKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
      const raw = localStorage.getItem(mainKey);
      let parsed = null;
      try { parsed = raw ? JSON.parse(raw) : null; } catch (e) { parsed = raw; }
      const payload = {
        appKey: appKey,
        syncId: cfg.syncId,
        updatedAt: new Date().toISOString(),
        data: parsed
      };

      try {
        const cleanUrl = cfg.endpoint.replace(/\/+$/, '');
        if (cfg.provider === 'supabase') {
          const url = `${cleanUrl}/rest/v1/kinetix_sync?on_conflict=sync_id`;
          const res = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': cfg.apiKey || '',
              'Authorization': 'Bearer ' + (cfg.apiKey || ''),
              'Prefer': 'resolution=merge-duplicates'
            },
            body: JSON.stringify({ sync_id: cfg.syncId + '_' + appKey, payload: payload, updated_at: payload.updatedAt })
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        } else {
          const safeId = encodeURIComponent(cfg.syncId + '_' + appKey);
          const authQ = cfg.apiKey ? `?auth=${encodeURIComponent(cfg.apiKey)}` : '';
          const url = `${cleanUrl}/kinetix_sync/${safeId}.json${authQ}`;
          const res = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        }
        cfg.lastSyncAt = payload.updatedAt;
        saveConfig(cfg);
        if (!silent) alert('✅ Datos sincronizados y respaldados en la Nube correctamente.');
        return true;
      } catch (err) {
        if (!silent) alert('❌ Error al sincronizar con la nube: ' + err.message);
        return false;
      }
    }

    async function pullNow() {
      const cfg = getConfig();
      if (!cfg.endpoint || !cfg.syncId) {
        alert('Configura primero la URL de tu base de datos Firebase o Supabase y el ID de Sincronización.');
        return false;
      }
      const mainKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
      try {
        const cleanUrl = cfg.endpoint.replace(/\/+$/, '');
        let remotePayload = null;
        if (cfg.provider === 'supabase') {
          const sid = encodeURIComponent(cfg.syncId + '_' + appKey);
          const url = `${cleanUrl}/rest/v1/kinetix_sync?sync_id=eq.${sid}&select=payload`;
          const res = await fetch(url, {
            headers: {
              'apikey': cfg.apiKey || '',
              'Authorization': 'Bearer ' + (cfg.apiKey || '')
            }
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const rows = await res.json();
          remotePayload = rows && rows[0] ? rows[0].payload : null;
        } else {
          const safeId = encodeURIComponent(cfg.syncId + '_' + appKey);
          const authQ = cfg.apiKey ? `?auth=${encodeURIComponent(cfg.apiKey)}` : '';
          const url = `${cleanUrl}/kinetix_sync/${safeId}.json${authQ}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          remotePayload = await res.json();
        }
        if (!remotePayload || typeof remotePayload.data === 'undefined' || remotePayload.data === null) {
          alert('ℹ️ No se encontraron datos previos en la nube para el ID "' + cfg.syncId + '".');
          return false;
        }
        localStorage.setItem(mainKey, typeof remotePayload.data === 'string' ? remotePayload.data : JSON.stringify(remotePayload.data));
        cfg.lastSyncAt = remotePayload.updatedAt || new Date().toISOString();
        saveConfig(cfg);
        alert('✅ Datos descargados desde la Nube. El sistema se recargará ahora.');
        window.location.reload();
        return true;
      } catch (err) {
        alert('❌ Error al descargar desde la nube: ' + err.message);
        return false;
      }
    }

    function openModal() {
      const existing = document.getElementById('kinetix-cloud-sync-modal');
      if (existing) existing.remove();
      const cfg = getConfig();
      const modal = document.createElement('div');
      modal.id = 'kinetix-cloud-sync-modal';
      modal.className = 'fixed inset-0 z-[99995] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto';
      modal.innerHTML = `
        <div class="max-w-lg w-full rounded-3xl bg-slate-950 border-2 border-indigo-500/50 p-6 text-left shadow-2xl space-y-4 relative my-auto text-xs">
          <button type="button" onclick="document.getElementById('kinetix-cloud-sync-modal').remove()" class="absolute top-4 right-5 text-slate-400 hover:text-white text-2xl leading-none cursor-pointer">&times;</button>
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-xl">☁️</div>
            <div>
              <span class="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold block">CONECTOR MULTI-SUCURSAL EN TIEMPO REAL</span>
              <h3 class="text-base sm:text-lg font-black text-white">Sincronización Cloud (Firebase / Supabase)</h3>
            </div>
          </div>
          <p class="text-[11px] text-slate-300 leading-relaxed">
            Conecta gratuitamente tu proyecto de <strong>Firebase Realtime DB</strong> o <strong>Supabase</strong> para sincronizar ventas, inventario y citas entre varias sucursales o computadoras.
          </p>
          <div class="space-y-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-slate-300 font-bold block mb-1">Proveedor Cloud</label>
                <select id="kcs-provider" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold">
                  <option value="firebase" ${cfg.provider === 'firebase' ? 'selected' : ''}>🔥 Firebase Realtime DB</option>
                  <option value="supabase" ${cfg.provider === 'supabase' ? 'selected' : ''}>⚡ Supabase REST</option>
                </select>
              </div>
              <div>
                <label class="text-slate-300 font-bold block mb-1">ID de Empresa / Sucursal</label>
                <input id="kcs-sync-id" type="text" value="${cfg.syncId || 'SUCURSAL-01'}" placeholder="MI-EMPRESA-01" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-mono font-bold">
              </div>
            </div>
            <div>
              <label class="text-slate-300 font-bold block mb-1">URL del Proyecto (Endpoint)</label>
              <input id="kcs-endpoint" type="url" value="${cfg.endpoint || ''}" placeholder="https://tu-proyecto-default-rtdb.firebaseio.com" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono">
            </div>
            <div>
              <label class="text-slate-300 font-bold block mb-1">Anon Key / Secret Token (Opcional en Firebase)</label>
              <input id="kcs-apikey" type="password" value="${cfg.apiKey || ''}" placeholder="eyJhbGciOi..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono">
            </div>
            <label class="flex items-center gap-2 cursor-pointer pt-1">
              <input id="kcs-autosync" type="checkbox" ${cfg.autoSync ? 'checked' : ''} class="accent-emerald-400 w-4 h-4">
              <span class="text-slate-200 font-semibold">Auto-sincronizar en segundo plano al guardar cambios</span>
            </label>
            ${cfg.lastSyncAt ? `<div class="text-[10px] text-emerald-400 font-mono">Última sincronización: ${cfg.lastSyncAt}</div>` : ''}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button type="button" id="kcs-save-btn" class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer">💾 Guardar Config</button>
            <button type="button" id="kcs-push-btn" class="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black cursor-pointer">☁️ Subir a Nube</button>
            <button type="button" id="kcs-pull-btn" class="py-2.5 px-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black cursor-pointer">⬇️ Bajar de Nube</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      function persistForm() {
        const next = {
          provider: document.getElementById('kcs-provider').value,
          syncId: document.getElementById('kcs-sync-id').value.trim() || 'SUCURSAL-01',
          endpoint: document.getElementById('kcs-endpoint').value.trim(),
          apiKey: document.getElementById('kcs-apikey').value.trim(),
          autoSync: document.getElementById('kcs-autosync').checked,
          lastSyncAt: getConfig().lastSyncAt || ''
        };
        saveConfig(next);
        return next;
      }

      document.getElementById('kcs-save-btn').onclick = function () {
        persistForm();
        alert('✅ Configuración de Sincronización Cloud guardada.');
      };
      document.getElementById('kcs-push-btn').onclick = function () {
        persistForm();
        pushNow(false);
      };
      document.getElementById('kcs-pull-btn').onclick = function () {
        persistForm();
        pullNow();
      };
    }

    // Auto-sync debounced cuando el sistema guarda en MAIN_STORAGE_KEYS[appKey]
    try {
      const origSetItem = Storage.prototype.setItem;
      const targetMainKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
      Storage.prototype.setItem = function (k, v) {
        origSetItem.apply(this, arguments);
        if (k === targetMainKey) {
          const cfg = getConfig();
          if (cfg.autoSync && cfg.endpoint && cfg.syncId) {
            clearTimeout(syncTimer);
            syncTimer = setTimeout(function () {
              pushNow(true);
            }, 2500);
          }
        }
      };
    } catch (e) {}

    return {
      getConfig: getConfig,
      saveConfig: saveConfig,
      pushNow: pushNow,
      pullNow: pullNow,
      openModal: openModal
    };
  })();

  const STORAGE_SESSIONS_KEY = 'KINETIX_CLOUD_SESSIONS_' + appKey.toUpperCase();
  const STORAGE_LICENSE_KEY = 'KINETIX_CLOUD_LICENSE_' + appKey.toUpperCase();
  const STORAGE_DEVICE_ID_KEY = 'KINETIX_DEVICE_FINGERPRINT_ID';

  function isValidSignedLicense(code) {
    if (!code || typeof code !== 'string') return false;
    const clean = code.trim().toUpperCase();
    if (clean === 'PAID_ACTIVE' || clean === 'VITALICIA') return true;
    if (clean.indexOf('KX-PRO-') === 0 && clean.length >= 11) return true;
    if (/^KNX-CLOUD-\d+U-[A-Z0-9]{4,10}-KTX9$/.test(clean)) return true;
    return false;
  }

  function detectDeviceInfo() {
    const ua = navigator.userAgent || '';
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    let os = 'Windows PC';
    if (/iPhone|iPad|iPod/i.test(ua)) os = 'iPhone / iOS';
    else if (/Android/i.test(ua)) os = 'Android Mobile';
    else if (/Mac/i.test(ua)) os = 'MacOS';
    else if (/Linux/i.test(ua)) os = 'Linux PC';

    let browser = 'Chrome';
    if (/Edg/i.test(ua)) browser = 'Edge';
    else if (/Firefox/i.test(ua)) browser = 'Firefox';
    else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';

    return {
      type: isMobile ? 'Mobile / Tablet' : 'Desktop PC',
      icon: isMobile ? '📱' : '💻',
      label: `${os} (${browser})`,
      isMobile: isMobile
    };
  }

  function getOrCreateDeviceId() {
    let devId = localStorage.getItem(STORAGE_DEVICE_ID_KEY);
    if (!devId) {
      const info = detectDeviceInfo();
      const prefix = info.isMobile ? 'MOV' : 'PC';
      devId = prefix + '-' + Math.random().toString(36).substring(2, 8).toUpperCase() + '-' + Date.now().toString(36).slice(-4).toUpperCase();
      localStorage.setItem(STORAGE_DEVICE_ID_KEY, devId);
    }
    return devId;
  }

  function getOrCreateInstanceToken() {
    let token = sessionStorage.getItem('KINETIX_INSTANCE_SESSION_TOKEN');
    if (!token) {
      token = 'SES-' + Math.random().toString(36).substring(2, 10).toUpperCase() + '-' + Date.now();
      sessionStorage.setItem('KINETIX_INSTANCE_SESSION_TOKEN', token);
    }
    return token;
  }

  function getOrCreateLicense() {
    const params = new URLSearchParams(window.location.search);
    const urlLic = params.get('licencia');
    if (urlLic && isValidSignedLicense(urlLic)) {
      const cleanLic = urlLic.trim().toUpperCase();
      localStorage.setItem(STORAGE_LICENSE_KEY, cleanLic);
      return cleanLic;
    }
    let saved = localStorage.getItem(STORAGE_LICENSE_KEY);
    if (!saved) {
      saved = `KNX-DEMO-${MAX_AUTHORIZED_DEVICES}U-` + Math.random().toString(36).substring(2, 7).toUpperCase();
      localStorage.setItem(STORAGE_LICENSE_KEY, saved);
    }
    return saved;
  }

  const currentDeviceId = getOrCreateDeviceId();
  const currentInstanceToken = getOrCreateInstanceToken();
  const currentDeviceInfo = detectDeviceInfo();
  const currentLicense = getOrCreateLicense();

  let guardChannel = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      guardChannel = new BroadcastChannel('kinetix_cloud_guard_' + appKey);
    }
  } catch (e) {}

  function getActiveSessions() {
    try {
      const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveActiveSessions(list) {
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function registerDeviceSessionOnLogin() {
    let sessions = getActiveSessions();
    const now = Date.now();
    sessions = sessions.filter(s => (now - (s.lastSeen || 0)) < 24 * 60 * 60 * 1000);

    const existingIdx = sessions.findIndex(s => s.instanceToken === currentInstanceToken);
    if (existingIdx !== -1) {
      sessions[existingIdx].lastSeen = now;
      saveActiveSessions(sessions);
      updateBadgeUI();
      return;
    }

    const revokedTokens = [];
    while (sessions.length >= MAX_AUTHORIZED_DEVICES) {
      const oldest = sessions.shift();
      if (oldest && oldest.instanceToken) {
        revokedTokens.push(oldest.instanceToken);
      }
    }

    const newSession = {
      instanceToken: currentInstanceToken,
      deviceId: currentDeviceId,
      deviceType: currentDeviceInfo.type,
      deviceIcon: currentDeviceInfo.icon,
      deviceLabel: currentDeviceInfo.label,
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      lastSeen: now
    };

    sessions.push(newSession);
    saveActiveSessions(sessions);
    updateBadgeUI();

    if (revokedTokens.length > 0) {
      const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
      const payload = {
        type: 'SESSION_REVOKED',
        revokedTokens: revokedTokens,
        newDevice: newSession,
        reason: t.securityAlert,
        timestamp: now
      };
      try {
        localStorage.setItem('KINETIX_LAST_REVOKED_EVENT_' + appKey.toUpperCase(), JSON.stringify(payload));
      } catch (e) {}
      if (guardChannel) {
        try { guardChannel.postMessage(payload); } catch (e) {}
      }
    }
  }

  function enforceAutomaticSessionLogout(newDeviceData) {
    try {
      if (typeof window.logout === 'function') {
        window.logout();
      } else {
        const appContainer = document.getElementById('app-container');
        const loginScreen = document.getElementById('login-screen');
        if (appContainer && loginScreen) {
          appContainer.classList.add('hidden');
          loginScreen.classList.remove('hidden');
        }
      }
    } catch (e) {}

    showSecurityLockoutModal(newDeviceData);
  }

  function showSecurityLockoutModal(newDeviceData) {
    let existing = document.getElementById('kinetix-security-lockout-modal');
    if (existing) existing.remove();

    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    const devInfoText = newDeviceData && newDeviceData.deviceLabel
      ? `${newDeviceData.deviceIcon || '💻'} ${newDeviceData.deviceType || 'Device'} — ${newDeviceData.deviceLabel}`
      : `#${MAX_AUTHORIZED_DEVICES + 1}`;

    const modal = document.createElement('div');
    modal.id = 'kinetix-security-lockout-modal';
    modal.className = 'fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="max-w-md w-full rounded-3xl bg-slate-950 border-2 border-red-500/80 p-6 sm:p-8 text-center shadow-2xl space-y-5 animate-fade-in" style="box-shadow: 0 0 60px -10px rgba(239, 68, 68, 0.45);">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-red-400">
          <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
        </div>

        <div class="space-y-2">
          <span class="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 font-mono text-[11px] font-bold uppercase tracking-wider">
            ${t.lockoutBadge(MAX_AUTHORIZED_DEVICES)}
          </span>
          <h3 class="text-xl font-black text-white leading-snug pt-1">
            ${t.securityAlert}
          </h3>
        </div>

        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-left text-xs space-y-2">
          <div class="flex items-center justify-between text-slate-400">
            <span>${t.licenseAssigned}</span>
            <strong class="font-mono text-emerald-400">${currentLicense}</strong>
          </div>
          <div class="flex items-center justify-between text-slate-400">
            <span>Max:</span>
            <strong class="text-white">${t.lockoutLimitVal(MAX_AUTHORIZED_DEVICES)}</strong>
          </div>
          <div class="pt-1.5 border-t border-slate-800 text-[11px] text-amber-300">
            <strong>${t.lockoutTakenBy}</strong> ${devInfoText}
          </div>
        </div>

        <p class="text-xs text-slate-400 leading-relaxed">
          ${t.lockoutFooter(MAX_AUTHORIZED_DEVICES)}
        </p>

        <button id="kinetix-lockout-ack-btn" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-500 to-amber-500 hover:opacity-95 text-slate-950 font-black text-sm transition cursor-pointer shadow-lg">
          ${t.lockoutAckBtn}
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('kinetix-lockout-ack-btn').onclick = function () {
      modal.remove();
    };
  }

  if (guardChannel) {
    guardChannel.onmessage = function (ev) {
      const data = ev.data;
      if (data && data.type === 'SESSION_REVOKED' && Array.isArray(data.revokedTokens)) {
        if (data.revokedTokens.includes(currentInstanceToken)) {
          enforceAutomaticSessionLogout(data.newDevice);
        } else {
          updateBadgeUI();
        }
      }
    };
  }

  window.addEventListener('storage', function (ev) {
    if (ev.key === 'KINETIX_LAST_REVOKED_EVENT_' + appKey.toUpperCase() && ev.newValue) {
      try {
        const data = JSON.parse(ev.newValue);
        if (data && Array.isArray(data.revokedTokens) && data.revokedTokens.includes(currentInstanceToken)) {
          enforceAutomaticSessionLogout(data.newDevice);
        } else {
          updateBadgeUI();
        }
      } catch (e) {}
    }
  });

  function hookAuthFunctions() {
    if (typeof window.handleLogin === 'function' && !window.handleLogin._kinetixHooked) {
      const origLogin = window.handleLogin;
      window.handleLogin = function () {
        const result = origLogin.apply(this, arguments);
        const appContainer = document.getElementById('app-container');
        if (appContainer && !appContainer.classList.contains('hidden')) {
          registerDeviceSessionOnLogin();
        }
        return result;
      };
      window.handleLogin._kinetixHooked = true;
    }

    if (typeof window.logout === 'function' && !window.logout._kinetixHooked) {
      const origLogout = window.logout;
      window.logout = function () {
        let sessions = getActiveSessions().filter(s => s.instanceToken !== currentInstanceToken);
        saveActiveSessions(sessions);
        updateBadgeUI();
        return origLogout.apply(this, arguments);
      };
      window.logout._kinetixHooked = true;
    }
  }

  window.simulateThirdDeviceIntrusion = function () {
    const closePanel = document.getElementById('kinetix-cloud-device-modal');
    if (closePanel) closePanel.remove();
    enforceAutomaticSessionLogout({
      deviceIcon: '📱',
      deviceType: `Device #${MAX_AUTHORIZED_DEVICES + 1}`,
      deviceLabel: `(${MAX_AUTHORIZED_DEVICES + 1}/${MAX_AUTHORIZED_DEVICES})`
    });
  };

  window.openKinetixDeviceGuardModal = function () {
    let existing = document.getElementById('kinetix-cloud-device-modal');
    if (existing) {
      existing.remove();
      return;
    }

    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    let sessions = getActiveSessions();
    if (sessions.length === 0) {
      sessions = [{
        instanceToken: currentInstanceToken,
        deviceId: currentDeviceId,
        deviceType: currentDeviceInfo.type,
        deviceIcon: currentDeviceInfo.icon,
        deviceLabel: currentDeviceInfo.label,
        loginTime: 'Active'
      }];
    }

    let slotsHtml = '';
    for (let i = 0; i < MAX_AUTHORIZED_DEVICES; i++) {
      const s = sessions[i];
      if (s) {
        slotsHtml += `
          <div class="p-3 rounded-2xl bg-slate-900 border border-emerald-500/40 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="text-xl">${s.deviceIcon || '💻'}</span>
              <div>
                <p class="text-xs font-bold text-white">${s.deviceType} · ${t.deviceWord} #${i + 1} <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono ml-1">${t.activeTag}</span></p>
                <p class="text-[11px] text-slate-400">${s.deviceLabel} · ID: ${s.deviceId}</p>
              </div>
            </div>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 ${i === 0 ? 'animate-ping' : ''}"></span>
          </div>
        `;
      } else {
        slotsHtml += `
          <div class="p-3 rounded-2xl bg-slate-900/60 border border-dashed border-slate-700 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="text-xl opacity-70">🖥️</span>
              <div>
                <p class="text-xs font-bold text-slate-300">${t.deviceWord} #${i + 1}</p>
                <p class="text-[11px] text-slate-400">${t.availSlotDesc}</p>
              </div>
            </div>
            <span class="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-300 font-bold">${t.availableTag}</span>
          </div>
        `;
      }
    }

    const modal = document.createElement('div');
    modal.id = 'kinetix-cloud-device-modal';
    modal.className = 'fixed inset-0 z-[99990] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto';
    modal.innerHTML = `
      <div class="max-w-lg w-full rounded-3xl bg-slate-950 border-2 border-emerald-500/50 p-6 sm:p-7 text-left shadow-2xl space-y-4 relative my-auto">
        <button onclick="document.getElementById('kinetix-cloud-device-modal').remove()" class="absolute top-4 right-5 text-slate-400 hover:text-white text-2xl leading-none cursor-pointer">&times;</button>

        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xl font-bold">
            🛡️
          </div>
          <div>
            <span class="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">${t.deviceModalSub}</span>
            <h3 class="text-lg font-black text-white">${appTitle}</h3>
          </div>
        </div>

        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-slate-400">${t.licenseAssigned}</span>
            <span class="font-mono font-bold text-emerald-400">${currentLicense}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">${t.architectureLbl}</span>
            <span class="text-white font-semibold">${t.architectureVal}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">${t.updatesLbl}</span>
            <span class="text-cyan-400 font-semibold">${t.updatesVal}</span>
          </div>
          <div class="flex items-center justify-between pt-1 border-t border-slate-800">
            <span class="text-slate-400">${t.langLbl}</span>
            <select id="kinetix-guard-modal-lang" class="bg-slate-950 border border-emerald-500/40 rounded-lg px-2.5 py-1 text-xs font-bold text-emerald-300 cursor-pointer">
              <option value="es" ${currentLang === 'es' ? 'selected' : ''}>🇪🇸 Español</option>
              <option value="en" ${currentLang === 'en' ? 'selected' : ''}>🇺🇸 English</option>
              <option value="pt" ${currentLang === 'pt' ? 'selected' : ''}>🇧🇷 Português</option>
              <option value="fr" ${currentLang === 'fr' ? 'selected' : ''}>🇫🇷 Français</option>
            </select>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-white uppercase tracking-wider">${t.authDevicesTitle(sessions.length, MAX_AUTHORIZED_DEVICES)}</span>
            <span class="text-[11px] text-emerald-400 font-semibold">${t.onePerUser(MAX_AUTHORIZED_DEVICES)}</span>
          </div>
          <div class="space-y-2 max-h-60 overflow-y-auto pr-1">
            ${slotsHtml}
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold text-cyan-300">💾 Copia de Seguridad Local & Cloud (.JSON)</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button type="button" onclick="window.KinetixBackup && window.KinetixBackup.exportJSON()" class="py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-extrabold cursor-pointer transition">
              ⬇️ Exportar (.JSON)
            </button>
            <button type="button" onclick="window.KinetixBackup && window.KinetixBackup.triggerImport()" class="py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-[11px] font-extrabold cursor-pointer transition">
              ⬆️ Restaurar (.JSON)
            </button>
            <button type="button" onclick="window.KinetixCloudSync && window.KinetixCloudSync.openModal()" class="py-2 px-3 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-[11px] font-extrabold cursor-pointer transition">
              ☁️ Sync Cloud
            </button>
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
          🔒 <strong>${t.antiPiracyTitle}</strong> ${t.antiPiracyDesc(MAX_AUTHORIZED_DEVICES)}<br>
          <em class="text-white font-semibold">"${t.securityAlert}"</em>
        </div>

        <div class="grid grid-cols-1 gap-2.5 pt-1">
          <button onclick="simulateThirdDeviceIntrusion()" class="py-3 px-4 rounded-xl bg-slate-900 hover:bg-red-950/60 text-amber-300 hover:text-red-300 border border-amber-500/40 text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5">
            <span>${t.testAlertBtn(MAX_AUTHORIZED_DEVICES)}</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const langSelect = document.getElementById('kinetix-guard-modal-lang');
    if (langSelect) {
      langSelect.addEventListener('change', function () {
        setGlobalLanguage(this.value);
        modal.remove();
        window.openKinetixDeviceGuardModal();
      });
    }
  };

  function updateBadgeUI() {
    const badgeText = document.getElementById('kinetix-cloud-guard-badge-text');
    const pill = document.getElementById('kinetix-cloud-guard-pill');
    const langSelect = document.getElementById('kinetix-cloud-guard-lang-pill');
    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    const count = Math.min(Math.max(getActiveSessions().length, 1), MAX_AUTHORIZED_DEVICES);
    if (badgeText) {
      badgeText.textContent = t.cloudPill(count, MAX_AUTHORIZED_DEVICES);
    }
    if (pill) {
      pill.title = t.cloudPillTitle(MAX_AUTHORIZED_DEVICES);
    }
    if (langSelect && langSelect.value !== currentLang) {
      langSelect.value = currentLang;
    }
  }

  function injectCloudSecurityBadge() {
    if (document.getElementById('kinetix-cloud-guard-bar')) return;

    if (!document.querySelector('link[rel="manifest"]')) {
      const link = document.createElement('link');
      link.rel = 'manifest';
      link.href = '../manifest.json';
      document.head.appendChild(link);
    }

    if (!document.getElementById('kinetix-cloud-guard-style')) {
      const st = document.createElement('style');
      st.id = 'kinetix-cloud-guard-style';
      st.textContent = `
        #kinetix-cloud-guard-pill { background-color: rgba(2, 6, 23, 0.92); color: #f1f5f9; border: 1px solid rgba(16, 185, 129, 0.45); }
        #kinetix-cloud-guard-lang-pill { background-color: rgba(2, 6, 23, 0.92); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.45); }
        #kinetix-cloud-guard-lang-pill option { background-color: #0f172a; color: #f8fafc; }
        html.light #kinetix-cloud-guard-pill, body.light-theme #kinetix-cloud-guard-pill { background-color: #ffffff !important; color: #0f172a !important; border-color: #cbd5e1 !important; }
        html.light #kinetix-cloud-guard-lang-pill, body.light-theme #kinetix-cloud-guard-lang-pill { background-color: #ffffff !important; color: #047857 !important; border-color: #cbd5e1 !important; }
        html.light #kinetix-cloud-guard-lang-pill option, body.light-theme #kinetix-cloud-guard-lang-pill option { background-color: #ffffff; color: #0f172a; }
        @media (max-width: 767px) {
          #kinetix-cloud-guard-bar {
            bottom: calc(68px + env(safe-area-inset-bottom, 0px)) !important;
            left: 8px !important;
            z-index: 99985 !important;
          }
          #kinetix-cloud-guard-pill {
            display: none !important;
          }
          #kinetix-cloud-guard-lang-pill {
            padding: 4px 8px !important;
            font-size: 10.5px !important;
          }
          #kinetix-demo-floating-badge,
          #kinetix-gym-demo-badge {
            bottom: calc(68px + env(safe-area-inset-bottom, 0px)) !important;
            right: 8px !important;
            padding: 5px 10px !important;
            gap: 6px !important;
            font-size: 11px !important;
            max-width: calc(100vw - 92px) !important;
            white-space: nowrap !important;
          }
        }
      `;
      document.head.appendChild(st);
    }

    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    const bar = document.createElement('div');
    bar.id = 'kinetix-cloud-guard-bar';
    bar.className = 'fixed bottom-3 left-3 z-40 flex items-center gap-1.5';

    const pill = document.createElement('button');
    pill.id = 'kinetix-cloud-guard-pill';
    pill.type = 'button';
    pill.onclick = window.openKinetixDeviceGuardModal;
    pill.title = t.cloudPillTitle(MAX_AUTHORIZED_DEVICES);
    pill.className = 'px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-2 shadow-lg backdrop-blur-md transition cursor-pointer';
    pill.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
      <span id="kinetix-cloud-guard-badge-text">${t.cloudPill(1, MAX_AUTHORIZED_DEVICES)}</span>
    `;

    const langSel = document.createElement('select');
    langSel.id = 'kinetix-cloud-guard-lang-pill';
    langSel.setAttribute('data-kinetix-lang-select', '1');
    langSel.title = 'Language / Idioma / Langue';
    langSel.className = 'px-2.5 py-1.5 rounded-full text-[11px] font-extrabold shadow-lg backdrop-blur-md transition cursor-pointer focus:outline-none';
    langSel.innerHTML = `
      <option value="es">🇪🇸 ES</option>
      <option value="en">🇺🇸 EN</option>
      <option value="pt">🇧🇷 PT</option>
      <option value="fr">🇫🇷 FR</option>
    `;
    langSel.value = currentLang;
    langSel.addEventListener('change', function () {
      setGlobalLanguage(this.value);
    });

    bar.appendChild(pill);
    bar.appendChild(langSel);
    document.body.appendChild(bar);
    updateBadgeUI();
  }

  // ========================================================
  // 3. KINETIX DEMO SECURITY & EPHEMERAL GUARD v5.5
  // ========================================================
  const DEMO_MAX_ACTIONS = 5;

  function isPaidLicenseActive() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLic = params.get('licencia');
      if (urlLic && isValidSignedLicense(urlLic)) {
        localStorage.setItem(STORAGE_LICENSE_KEY, urlLic.trim().toUpperCase());
        return true;
      }
      const savedLic = localStorage.getItem(STORAGE_LICENSE_KEY);
      if (savedLic && isValidSignedLicense(savedLic)) {
        return true;
      }
    } catch (e) {}
    return false;
  }

  const isDemo = !isPaidLicenseActive();

  if (isDemo) {
    try {
      const sessionActive = sessionStorage.getItem('KINETIX_DEMO_ACTIVE_' + appKey);
      if (!sessionActive) {
        const mainStorageKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
        localStorage.removeItem(mainStorageKey);
        sessionStorage.removeItem('KINETIX_DEMO_ACTIONS_' + appKey);
        sessionStorage.setItem('KINETIX_DEMO_ACTIVE_' + appKey, '1');
      }
    } catch (e) {}
  }

  window.triggerKinetixDemoBuy = function (e) {
    try {
      if (window.parent && window.parent !== window) {
        if (e) e.preventDefault();
        window.parent.postMessage({ type: 'KINETIX_OPEN_CHECKOUT', appKey: appKey }, '*');
        return false;
      }
    } catch (err) {}
    return true;
  };

  function getDemoActionCount() {
    try {
      return parseInt(sessionStorage.getItem('KINETIX_DEMO_ACTIONS_' + appKey) || '0', 10);
    } catch (e) { return 0; }
  }

  function canPerformDemoAction(actionName) {
    if (!isDemo) return true;
    let count = getDemoActionCount();
    if (count >= DEMO_MAX_ACTIONS) {
      showDemoLockoutModal(actionName);
      return false;
    }
    count++;
    try {
      sessionStorage.setItem('KINETIX_DEMO_ACTIONS_' + appKey, count.toString());
    } catch (e) {}
    updateDemoFloatingBadge(count);
    return true;
  }

  function showDemoLockoutModal() {
    let existing = document.getElementById('kinetix-demo-limit-modal');
    if (existing) existing.remove();

    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    const checkoutUrl = OFFICIAL_CHECKOUT_URLS[appKey] || OFFICIAL_CHECKOUT_URLS.pos;

    const modal = document.createElement('div');
    modal.id = 'kinetix-demo-limit-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,0.92);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';

    modal.innerHTML = `
      <div style="max-width:440px;width:100%;background:#0f172a;border:2px solid #10b981;border-radius:24px;padding:28px 24px;text-align:center;box-shadow:0 25px 50px -12px rgba(0,0,0,0.7);color:#ffffff;box-sizing:border-box;">
        <div style="width:64px;height:64px;border-radius:18px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.4);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:32px;">
          🔒
        </div>
        <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(245,158,11,0.2);color:#fcd34d;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:10px;border:1px solid rgba(245,158,11,0.3);">
          ${t.demoLimitBadge}
        </div>
        <h3 style="font-size:20px;font-weight:800;color:#ffffff;margin:0 0 8px;line-height:1.25;">
          ${t.demoLimitTitle}
        </h3>
        <p style="font-size:12.5px;color:#cbd5e1;line-height:1.5;margin:0 0 16px;">
          ${t.demoLimitDesc}
        </p>

        <div style="background:rgba(15,23,42,0.8);border:1px solid #334155;border-radius:12px;padding:12px 14px;margin-bottom:18px;text-align:left;font-size:12px;">
          <div style="color:#34d399;font-weight:600;margin-bottom:6px;">${t.demoBullet1}</div>
          <div style="color:#34d399;font-weight:600;margin-bottom:6px;">${t.demoBullet2}</div>
          <div style="color:#34d399;font-weight:600;">${t.demoBullet3(MAX_AUTHORIZED_DEVICES)}</div>
        </div>

        <a href="${checkoutUrl}" onclick="return window.triggerKinetixDemoBuy(event)" target="_blank" style="display:block;width:100%;padding:14px;background:linear-gradient(135deg,#10b981,#14b8a6);color:#022c22;font-size:14px;font-weight:800;border-radius:14px;text-decoration:none;box-shadow:0 10px 15px -3px rgba(16,185,129,0.3);box-sizing:border-box;">
          ${t.demoBuyCta}
        </a>

        <button id="kinetix-demo-close-lockout" style="margin-top:14px;background:transparent;border:none;color:#94a3b8;font-size:12px;cursor:pointer;text-decoration:underline;">
          ${t.demoCloseReadonly}
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('kinetix-demo-close-lockout').onclick = function () {
      modal.remove();
    };
  }

  function updateDemoFloatingBadge(count) {
    if (!isDemo) return;
    let badge = document.getElementById('kinetix-demo-floating-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'kinetix-demo-floating-badge';
      badge.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:99990;background:#0f172a;border:1px solid #10b981;border-radius:999px;padding:6px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 10px 25px rgba(0,0,0,0.5);font-family:system-ui,-apple-system,sans-serif;font-size:12px;';
      document.body.appendChild(badge);
    }
    const t = GUARD_UI_TEXTS[currentLang] || GUARD_UI_TEXTS.es;
    const isFull = count >= DEMO_MAX_ACTIONS;
    const checkoutUrl = OFFICIAL_CHECKOUT_URLS[appKey] || OFFICIAL_CHECKOUT_URLS.pos;
    badge.innerHTML = `
      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${isFull ? '#ef4444' : '#10b981'};"></span>
      <span style="color:#ffffff;font-weight:700;">${t.demoWord}</span>
      <span style="color:${isFull ? '#f87171' : '#34d399'};font-weight:800;">${count}/${DEMO_MAX_ACTIONS} ${t.actionsWord}</span>
      <a href="${checkoutUrl}" onclick="return window.triggerKinetixDemoBuy(event)" target="_blank" style="margin-left:4px;padding:3px 10px;background:#10b981;color:#022c22;font-size:10.5px;font-weight:800;border-radius:999px;text-decoration:none;">
        ${t.buyBtnShort}
      </a>
    `;
  }

  window.KinetixDemoGuard = {
    isDemo: isDemo,
    maxActions: DEMO_MAX_ACTIONS,
    canPerformAction: canPerformDemoAction,
    getActionCount: getDemoActionCount,
    showLockoutModal: showDemoLockoutModal,
    resetDemoData: function () {
      const mainStorageKey = MAIN_STORAGE_KEYS[appKey] || 'KINETIX_POS_SUITE_V3';
      localStorage.removeItem(mainStorageKey);
      sessionStorage.removeItem('KINETIX_DEMO_ACTIONS_' + appKey);
      sessionStorage.removeItem('KINETIX_DEMO_ACTIVE_' + appKey);
    }
  };

  if (isDemo) {
    setTimeout(function () {
      updateDemoFloatingBadge(getDemoActionCount());
    }, 600);
  }

  let domTranslationScheduled = false;
  function scheduleDOMTranslation() {
    if (domTranslationScheduled) return;
    domTranslationScheduled = true;
    requestAnimationFrame(function () {
      domTranslationScheduled = false;
      translateDOMTree(document.body);
      injectSettingsLanguageSelector();
    });
  }

  window.KinetixGlobalIntl = (function () {
    const PRIORITY_CURRENCIES = [
      { code: 'USD', symbol: '$', label: '$ USD — Dólar Estadounidense (Predeterminado)' },
      { code: 'EUR', symbol: '€', label: '€ EUR — Euro (Europa)' },
      { code: 'NIO', symbol: 'C$', label: 'C$ NIO — Córdoba Nicaragüense' },
      { code: 'MXN', symbol: 'MX$', label: 'MX$ MXN — Peso Mexicano' },
      { code: 'CRC', symbol: '₡', label: '₡ CRC — Colón Costarricense' },
      { code: 'GTQ', symbol: 'Q', label: 'Q GTQ — Quetzal Guatemalteco' },
      { code: 'HNL', symbol: 'L', label: 'L HNL — Lempira Hondureño' },
      { code: 'PAB', symbol: 'B/.', label: 'B/. PAB — Balboa Panameño' },
      { code: 'DOP', symbol: 'RD$', label: 'RD$ DOP — Peso Dominicano' },
      { code: 'COP', symbol: 'COP$', label: 'COP$ COP — Peso Colombiano' },
      { code: 'PEN', symbol: 'S/', label: 'S/ PEN — Sol Peruano' },
      { code: 'CLP', symbol: 'CLP$', label: 'CLP$ CLP — Peso Chileno' },
      { code: 'ARS', symbol: 'ARS$', label: 'ARS$ ARS — Peso Argentino' },
      { code: 'BRL', symbol: 'R$', label: 'R$ BRL — Real Brasileño' },
      { code: 'UYU', symbol: '$U', label: '$U UYU — Peso Uruguayo' },
      { code: 'PYG', symbol: '₲', label: '₲ PYG — Guaraní Paraguayo' },
      { code: 'BOB', symbol: 'Bs', label: 'Bs BOB — Boliviano' },
      { code: 'VES', symbol: 'Bs.S', label: 'Bs.S VES — Bolívar Venezolano' },
      { code: 'CAD', symbol: 'CA$', label: 'CA$ CAD — Dólar Canadiense' },
      { code: 'GBP', symbol: '£', label: '£ GBP — Libra Esterlina' },
      { code: 'CHF', symbol: 'CHF', label: 'CHF — Franco Suizo' },
      { code: 'JPY', symbol: '¥', label: '¥ JPY — Yen Japonés' },
      { code: 'CNY', symbol: '¥', label: '¥ CNY — Yuan Chino' },
      { code: 'AUD', symbol: 'A$', label: 'A$ AUD — Dólar Australiano' },
    ];
    const FALLBACK_TZ = [
      'America/Managua', 'America/New_York', 'America/Chicago', 'America/Denver',
      'America/Los_Angeles', 'America/Costa_Rica', 'America/Guatemala',
      'America/El_Salvador', 'America/Tegucigalpa', 'America/Panama',
      'America/Mexico_City', 'America/Cancun', 'America/Tijuana', 'America/Bogota',
      'America/Lima', 'America/Guayaquil', 'America/Caracas', 'America/La_Paz',
      'America/Santo_Domingo', 'America/Puerto_Rico', 'America/Santiago',
      'America/Asuncion', 'America/Argentina/Buenos_Aires', 'America/Montevideo',
      'America/Sao_Paulo', 'America/Toronto', 'Europe/Madrid', 'Europe/Paris',
      'Europe/Lisbon', 'Europe/London', 'Europe/Berlin', 'Europe/Rome',
      'Asia/Tokyo', 'Asia/Dubai', 'Asia/Shanghai', 'Australia/Sydney',
      'Pacific/Auckland', 'Africa/Cairo', 'Africa/Johannesburg', 'UTC'
    ];

    function getCurrencySymbol(code) {
      const k = PRIORITY_CURRENCIES.find(function (c) { return c.code === code; });
      if (k) return k.symbol;
      try {
        const parts = new Intl.NumberFormat('en-US', {
          style: 'currency', currency: code, currencyDisplay: 'narrowSymbol'
        }).formatToParts(0);
        const found = parts.find(function (p) { return p.type === 'currency'; });
        return found ? found.value : code;
      } catch (e) { return code; }
    }

    function getCurrencies(langOverride) {
      const lang = langOverride || currentLang || 'es';
      const defWord = lang === 'en' ? 'Default' : lang === 'pt' ? 'Padrão' : lang === 'fr' ? 'Par défaut' : 'Predeterminado';
      let names = null;
      try { names = new Intl.DisplayNames([lang], { type: 'currency' }); } catch (e) {}
      const seen = new Set();
      const list = [];
      PRIORITY_CURRENCIES.forEach(function (c) {
        seen.add(c.code);
        if (lang === 'es') {
          list.push(c);
        } else {
          const locName = (names && names.of(c.code)) || c.code;
          const capName = locName.charAt(0).toUpperCase() + locName.slice(1);
          const suffix = c.code === 'USD' ? ' (' + defWord + ')' : '';
          list.push({ code: c.code, symbol: c.symbol, label: c.symbol + ' ' + c.code + ' — ' + capName + suffix });
        }
      });
      let all = [];
      try {
        if (typeof Intl.supportedValuesOf === 'function') all = Intl.supportedValuesOf('currency');
      } catch (e) {}
      all.forEach(function (code) {
        if (seen.has(code)) return;
        seen.add(code);
        const sym = getCurrencySymbol(code);
        const n = (names && names.of(code)) || code;
        list.push({ code: code, symbol: sym, label: sym + ' ' + code + ' — ' + n.charAt(0).toUpperCase() + n.slice(1) });
      });
      return list;
    }

    function getUtcOffsetLabel(iana) {
      try {
        const parts = new Intl.DateTimeFormat('en-US', { timeZone: iana, timeZoneName: 'shortOffset' }).formatToParts(new Date());
        const p = parts.find(function (x) { return x.type === 'timeZoneName'; });
        if (!p || p.value === 'GMT' || p.value === 'UTC') return 'UTC+00:00';
        return p.value.replace('GMT', 'UTC');
      } catch (e) { return 'UTC'; }
    }

    function getTimezones() {
      let zones = FALLBACK_TZ;
      try {
        if (typeof Intl.supportedValuesOf === 'function') {
          const all = Intl.supportedValuesOf('timeZone');
          if (all && all.length) zones = Array.from(new Set(all.concat(['UTC'])));
        }
      } catch (e) {}
      return zones.map(function (iana) {
        const off = getUtcOffsetLabel(iana);
        return { iana: iana, offsetLabel: off, label: iana + ' (' + off + ')' };
      });
    }

    function populateTimezoneSelect(selectEl, preserveVal) {
      if (!selectEl || selectEl.dataset.kinetixAllTz === '1') return;
      const cur = preserveVal || selectEl.value || 'America/Managua';
      const zones = getTimezones();
      const hasCur = zones.some(function (z) { return z.iana === cur; });
      selectEl.innerHTML = '';
      if (!hasCur && cur) {
        const opt = document.createElement('option');
        opt.value = cur;
        opt.textContent = cur;
        selectEl.appendChild(opt);
      }
      zones.forEach(function (z) {
        const opt = document.createElement('option');
        opt.value = z.iana;
        opt.textContent = z.label;
        selectEl.appendChild(opt);
      });
      selectEl.value = cur;
      selectEl.dataset.kinetixAllTz = '1';
    }

    function populateCurrencySelect(selectEl, symbolInputEl, preserveCode, forceRefresh) {
      if (!selectEl) return;
      if (selectEl.dataset.kinetixAllCur === '1' && !forceRefresh) return;
      const cur = preserveCode || selectEl.value || 'USD';
      const list = getCurrencies(currentLang);
      selectEl.innerHTML = '';
      list.forEach(function (c) {
        const opt = document.createElement('option');
        opt.value = c.code;
        opt.textContent = c.label;
        selectEl.appendChild(opt);
      });
      selectEl.value = list.some(function (c) { return c.code === cur; }) ? cur : 'USD';
      if (selectEl.dataset.kinetixAllCur !== '1') {
        selectEl.addEventListener('change', function () {
          if (symbolInputEl) symbolInputEl.value = getCurrencySymbol(selectEl.value);
        });
      }
      selectEl.dataset.kinetixAllCur = '1';
    }

    return {
      getCurrencies: getCurrencies,
      getTimezones: getTimezones,
      getCurrencySymbol: getCurrencySymbol,
      populateTimezoneSelect: populateTimezoneSelect,
      populateCurrencySelect: populateCurrencySelect
    };
  })();

  function initGlobalCatalogSelectors() {
    if (!window.KinetixGlobalIntl) return;
    [
      ['set-timezone', 'set-currency-code', 'set-currency'],
      ['set-clinic-timezone', 'set-clinic-currency-code', 'set-clinic-currency'],
      ['set-crm-timezone', 'set-crm-currency-code', 'set-crm-currency']
    ].forEach(function (ids) {
      const tzEl = document.getElementById(ids[0]);
      if (tzEl) window.KinetixGlobalIntl.populateTimezoneSelect(tzEl);
      const curSel = document.getElementById(ids[1]);
      const curSym = document.getElementById(ids[2]);
      if (curSel) window.KinetixGlobalIntl.populateCurrencySelect(curSel, curSym);
    });
  }

  function injectUniversalAutoFit() {
    let vp = document.querySelector('meta[name="viewport"]');
    if (!vp) {
      vp = document.createElement('meta');
      vp.name = 'viewport';
      document.head.appendChild(vp);
    }
    vp.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';

    if (!document.getElementById('kinetix-universal-autofit-style')) {
      const st = document.createElement('style');
      st.id = 'kinetix-universal-autofit-style';
      st.textContent = `
        html {
          font-size: clamp(13.5px, 0.35vw + 12.2px, 16px);
          max-width: 100vw;
          overflow-x: hidden;
        }
        body {
          max-width: 100vw;
          min-height: 100dvh;
          overflow-x: hidden;
          padding-top: env(safe-area-inset-top, 0px);
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
        img, svg, video, canvas, iframe {
          max-width: 100%;
        }
        @media (max-width: 1024px) {
          .glass, .glass-card, [id$="-modal"] > div {
            max-width: calc(100vw - 1.25rem) !important;
          }
          [id$="-modal"] > div {
            max-height: 92dvh;
            overflow-y: auto;
          }
          table {
            display: block;
            width: 100%;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
        }
      `;
      document.head.appendChild(st);
    }
  }

  function initGuard() {
    injectUniversalAutoFit();
    hookAuthFunctions();
    injectCloudSecurityBadge();
    injectSettingsLanguageSelector();
    initGlobalCatalogSelectors();
    translateDOMTree(document.body);

    try {
      const observer = new MutationObserver(function () {
        if (currentLang !== 'es') {
          scheduleDOMTranslation();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}

    const params = new URLSearchParams(window.location.search);
    if (params.get('test_tercer_dispositivo') === '1') {
      setTimeout(function () {
        window.simulateThirdDeviceIntrusion();
      }, 600);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGuard);
  } else {
    initGuard();
  }
})();
