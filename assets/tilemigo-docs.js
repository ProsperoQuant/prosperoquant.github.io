(() => {
  const translations = {
  "en": {
    "support": "Support",
    "privacy": "Privacy",
    "home": "Home",
    "skip": "Skip to content",
    "download": "Download on the App Store",
    "lead": "Tap uncovered tiles to fill a seven-slot tray. Three matching pictures disappear together. Which tile will open the next layer?",
    "whats": "New in 1.2",
    "levels": "Explore 30 new levels. Visit the pyramids, board the Titanic and collect stamps. Choose a tile finish, a tray frame and a shatter effect. Preview a new look for one level before deciding.",
    "rewards": "Coins and helpers",
    "earn": "Earn 12 coins for a first win, 4 for a replay and 24 for winning the Daily Cup once a day. The optional annual subscription adds 25% to these rewards. The shop also offers packs of 500, 1,700 and 3,200 coins.",
    "cost": "After free actions and previous packs, undo costs 15 and shuffle costs 50. An eighth slot costs 75 for the current attempt. For 100, the magnet completes a random group in your tray, even when full.",
    "balance": "Your iCloud balance",
    "sync": "Connect to the internet and use the same iCloud account to buy or spend purchased coins. Reopen the shop to refresh your balance. If a purchase is pending, check it before buying again. Earned coins, accessories and level progress stay on this device.",
    "restore": "Restore an active subscription in the shop with the Apple Account used for purchase. [Manage renewal with Apple].",
    "contact": "Contact developer",
    "help": "Use Settings or [send a message] here without personal details. To get a reply, [email support] with the level number, device model and game version.",
    "terms": "Terms of use",
    "policy": "Tilemigo Privacy Policy",
    "intro": "Tilemigo for iPhone and iPad is developed by Andrew Kolmohorov. No separate game account is required.",
    "local": "Progress, boards, settings, earned coins and accessories are stored on the device. Deleting the app removes this local data. Manage subscriptions separately with Apple.",
    "payment": "Apple handles payments. Tilemigo verifies StoreKit transactions without receiving card details. In 1.2, a private CloudKit database in your iCloud stores the purchased balance, a random wallet identifier, transaction and operation IDs, amounts and status to sync purchases and prevent duplicate credits. [Apple privacy policy].",
    "ads": "Ads and consent",
    "google": "In versions with ads, Google AdMob and UMP may use IP address, approximate location, device and advertising IDs, ad views, interactions and diagnostics for delivery, measurement and fraud prevention. Tracking requires Apple permission. Review Tracking in system settings and Privacy Choices where available. [Google privacy policy] · [Google services].",
    "feedback": "When you submit the optional form, prosquant.com stores the game name and message for up to 30 days to handle feedback. Omit personal details. We use your email address and the information you provide by email to respond to support or privacy requests. [Contact support]."
  },
  "ru": {
    "support": "Поддержка",
    "privacy": "Конфиденциальность",
    "home": "Главная",
    "skip": "К содержанию",
    "download": "Скачать в App Store",
    "lead": "В лотке семь мест. Нажимайте на открытые плитки, чтобы собрать три одинаковых рисунка. Тройка исчезнет и освободит место для следующей.",
    "whats": "Что нового в 1.2",
    "levels": "Впереди 30 новых уровней. Загляните к пирамидам, поднимитесь на борт «Титаника» и соберите коллекцию марок. В магазине можно выбрать материал плиток, рамку лотка и эффект распада. Примерьте новое оформление на один уровень.",
    "rewards": "Монеты и помощь в игре",
    "earn": "За первую победу на уровне вы получите 12 монет, за повторную — 4, за победу в Кубке дня — 24 один раз в день. Годовая подписка увеличивает эти награды на 25%. В магазине есть наборы по 500, 1 700 и 3 200 монет.",
    "cost": "После бесплатных действий и старых пакетов отмена стоит 15 монет, перемешивание — 50. Восьмая ячейка на текущую попытку стоит 75. За 100 монет магнит завершит случайную тройку из лотка, даже если в нём нет места.",
    "balance": "Баланс в iCloud",
    "sync": "Для покупки и траты купленных монет подключитесь к интернету и войдите в тот же аккаунт iCloud. Чтобы обновить баланс, откройте магазин заново. Если платёж ожидает подтверждения, проверьте его до повторной покупки. Заработанные монеты, аксессуары и прохождение хранятся на этом устройстве.",
    "restore": "Действующую подписку можно восстановить в магазине с аккаунтом Apple, с которого вы её оформили. [Управлять продлением у Apple].",
    "contact": "Связаться с разработчиком",
    "help": "Откройте настройки игры или [напишите здесь] без личных данных. Если нужен ответ, [отправьте письмо] с номером уровня, моделью устройства и версией игры.",
    "terms": "Условия использования",
    "policy": "Политика конфиденциальности Tilemigo",
    "intro": "Разработчик Tilemigo для iPhone и iPad — Andrew Kolmohorov. Отдельная регистрация в игре не требуется.",
    "local": "Прогресс, раскладки, настройки, заработанные монеты и аксессуары хранятся на устройстве. Удаление игры удаляет эти локальные данные. Подпиской нужно управлять отдельно у Apple.",
    "payment": "Платежи обрабатывает Apple. Tilemigo проверяет транзакции StoreKit без доступа к данным карты. В версии 1.2 личная база CloudKit в вашем iCloud хранит остаток купленных монет, случайный идентификатор кошелька, номера транзакций и операций, суммы и статусы для синхронизации и защиты от повторного начисления. [Политика Apple].",
    "ads": "Реклама и согласие",
    "google": "В версиях с рекламой Google AdMob и UMP могут использовать IP-адрес, примерное местоположение, идентификаторы устройства и рекламы, показы, действия и диагностику для показа, измерения и защиты от мошенничества. Отслеживание требует разрешения Apple. Изменить его можно в настройках системы и в параметрах приватности игры, если они доступны. [Политика Google] · [Сервисы Google].",
    "feedback": "При отправке формы сайт prosquant.com хранит название игры и сообщение до 30 дней для обработки обращений. Не указывайте личные данные. Если вы пишете по почте, адрес и сведения из письма используются для ответа на вопросы об игре и конфиденциальности. [Связаться с нами]."
  },
  "es": {
    "support": "Soporte",
    "privacy": "Privacidad",
    "home": "Inicio",
    "skip": "Ir al contenido",
    "download": "Descargar en el App Store",
    "lead": "Toca las fichas descubiertas para llenar la bandeja de siete espacios. Tres dibujos iguales desaparecen juntos.",
    "whats": "Novedades de la versión 1.2",
    "levels": "Explora 30 niveles nuevos. Visita las pirámides, sube al Titanic y colecciona sellos. Prueba durante un nivel los acabados de las fichas, los marcos y los efectos de rotura.",
    "rewards": "Monedas y ayudas",
    "earn": "Gana 12 monedas por la primera victoria, 4 por repetir y 24 por ganar la Copa diaria una vez al día. La suscripción anual añade un 25 % a estos premios. Hay paquetes de 500, 1700 y 3200 monedas.",
    "cost": "Tras agotar ayudas gratuitas y paquetes antiguos, deshacer cuesta 15 y mezclar 50. La octava casilla cuesta 75 por intento. Por 100, el imán completa un trío al azar incluso con la bandeja llena.",
    "balance": "Saldo en iCloud",
    "sync": "Usa la misma cuenta de iCloud y conexión a internet para comprar y gastar monedas compradas. Vuelve a abrir la tienda para consultar el saldo antes de repetir una compra pendiente. Las monedas ganadas, los accesorios y el progreso se guardan en este dispositivo.",
    "restore": "Restaura la suscripción en la tienda con la cuenta de Apple de la compra. [Gestionar la renovación].",
    "contact": "Contactar al desarrollador",
    "help": "Usa Ajustes o [envía un mensaje] sin datos personales. Para recibir respuesta, [escríbenos por correo] con el nivel, el dispositivo y la versión.",
    "terms": "Condiciones de uso",
    "policy": "Privacidad de Tilemigo",
    "intro": "Andrew Kolmohorov desarrolla Tilemigo para iPhone y iPad. No necesitas una cuenta del juego.",
    "local": "El progreso, los tableros, los ajustes, las monedas ganadas y los accesorios se guardan en el dispositivo y se borran al eliminar la app. Gestiona las suscripciones con Apple.",
    "payment": "Apple procesa los pagos. Tilemigo verifica transacciones de StoreKit sin recibir datos de tarjeta. En la versión 1.2, la base privada CloudKit de tu iCloud guarda el saldo comprado, un identificador aleatorio de cartera, los identificadores de transacción y operación, los importes y el estado para sincronizar y evitar duplicados. [Privacidad de Apple].",
    "ads": "Anuncios y consentimiento",
    "google": "En versiones con anuncios, AdMob y UMP de Google pueden usar la IP, ubicación aproximada, identificadores del dispositivo y de publicidad, impresiones, interacciones y diagnósticos para publicar y medir anuncios y prevenir el fraude. El rastreo requiere permiso de Apple. Revisa los ajustes de rastreo y las opciones de privacidad disponibles. [Privacidad de Google] · [Servicios de Google].",
    "feedback": "Si envías el formulario, prosquant.com guarda el nombre del juego y tu mensaje hasta 30 días para gestionar comentarios. Omite datos personales. Usamos tu correo y los datos que envías por email para responder a consultas de soporte o privacidad. [Contactar]."
  },
  "de": {
    "support": "Hilfe",
    "privacy": "Datenschutz",
    "home": "Startseite",
    "skip": "Zum Inhalt",
    "download": "Im App Store laden",
    "lead": "Tippe freie Steine an und lege sie in die sieben Felder der Ablage. Drei gleiche Motive verschwinden zusammen.",
    "whats": "Neu in 1.2",
    "levels": "Entdecke 30 neue Level. Besuche die Pyramiden, geh an Bord der Titanic und sammle Briefmarken. Probiere neue Steinoberflächen, Rahmen und Splittereffekte für ein Level aus.",
    "rewards": "Münzen und Hilfen",
    "earn": "Du erhältst 12 Münzen für den ersten Sieg, 4 für eine Wiederholung und einmal täglich 24 für den Tagespokal. Das Jahresabo erhöht diese Belohnungen um 25 %. Es gibt Pakete mit 500, 1.700 und 3.200 Münzen.",
    "cost": "Nach Gratiszügen und früheren Paketen kostet Zurücknehmen 15, Mischen 50. Das achte Feld kostet 75 pro Versuch. Für 100 vervollständigt der Magnet ein zufälliges Trio, auch bei voller Ablage.",
    "balance": "Dein iCloud-Guthaben",
    "sync": "Zum Kauf und Einsatz gekaufter Münzen brauchst du Internet und dasselbe iCloud-Konto. Öffne den Shop erneut und prüfe ausstehende Käufe, bevor du erneut kaufst. Erspielte Münzen, Zubehör und Fortschritt bleiben auf diesem Gerät.",
    "restore": "Stelle ein aktives Abo im Shop mit dem Apple Account des Kaufs wieder her. [Verlängerung verwalten].",
    "contact": "Entwickler kontaktieren",
    "help": "Nutze die Einstellungen oder [sende eine Nachricht] ohne persönliche Daten. Für eine Antwort [schreibe uns per E-Mail] mit Level, Gerätemodell und Version.",
    "terms": "Nutzungsbedingungen",
    "policy": "Datenschutz für Tilemigo",
    "intro": "Andrew Kolmohorov entwickelt Tilemigo für iPhone und iPad. Ein Spielkonto ist nicht erforderlich.",
    "local": "Fortschritt, Spielstände, Einstellungen, erspielte Münzen und Zubehör werden lokal gespeichert und beim Löschen der App entfernt. Abos verwaltest du separat bei Apple.",
    "payment": "Apple verarbeitet Zahlungen. Tilemigo prüft StoreKit-Transaktionen ohne Kartendaten. Ab 1.2 speichert die private CloudKit-Datenbank in deiner iCloud das gekaufte Guthaben, eine zufällige Wallet-ID, Transaktions- und Vorgangsnummern, Beträge und Status zur Synchronisierung und gegen Doppelbuchungen. [Apple-Datenschutz].",
    "ads": "Werbung und Einwilligung",
    "google": "In Versionen mit Werbung können Google AdMob und UMP IP-Adresse, ungefähren Standort, Geräte- und Werbe-IDs, Aufrufe, Interaktionen und Diagnosedaten für Anzeigen, Messung und Betrugsschutz nutzen. Tracking erfordert Apples Berechtigung. Prüfe die Tracking-Einstellungen und verfügbare Datenschutzoptionen. [Google-Datenschutz] · [Google-Dienste].",
    "feedback": "Bei Nutzung des Formulars speichert prosquant.com Spielname und Nachricht bis zu 30 Tage zur Bearbeitung. Bitte keine persönlichen Daten angeben. Bei E-Mail-Anfragen nutzen wir Adresse und Inhalt zur Beantwortung von Support- und Datenschutzfragen. [Kontakt]."
  },
  "fr": {
    "support": "Assistance",
    "privacy": "Confidentialité",
    "home": "Accueil",
    "skip": "Aller au contenu",
    "download": "Télécharger dans l’App Store",
    "lead": "Touchez les tuiles visibles pour remplir les sept cases du plateau. Trois motifs identiques disparaissent ensemble.",
    "whats": "Nouveautés de la version 1.2",
    "levels": "Explorez 30 nouveaux niveaux. Découvrez les pyramides, montez à bord du Titanic et collectionnez les timbres. Essayez les finitions, les cadres et les effets de bris pendant un niveau.",
    "rewards": "Pièces et aides",
    "earn": "Gagnez 12 pièces à la première victoire, 4 en rejouant et 24 en remportant la coupe du jour une fois par jour. L’abonnement annuel augmente ces gains de 25 %. Des lots de 500, 1 700 et 3 200 pièces sont disponibles.",
    "cost": "Après les aides gratuites et les anciens lots, annuler coûte 15 et mélanger 50. La huitième case coûte 75 par tentative. Pour 100, l’aimant complète un trio au hasard même si le plateau est plein.",
    "balance": "Solde iCloud",
    "sync": "Utilisez le même compte iCloud et une connexion internet pour acheter et dépenser les pièces achetées. Rouvrez la boutique et vérifiez le solde avant de renouveler un achat en attente. Les pièces gagnées, les accessoires et la progression restent sur cet appareil.",
    "restore": "Restaurez l’abonnement dans la boutique avec le compte Apple utilisé pour l’achat. [Gérer le renouvellement].",
    "contact": "Contacter le développeur",
    "help": "Dans les réglages ou ici, [envoyez un message] sans données personnelles. Pour une réponse, [écrivez par e-mail] en indiquant le niveau, l’appareil et la version.",
    "terms": "Conditions d’utilisation",
    "policy": "Confidentialité de Tilemigo",
    "intro": "Andrew Kolmohorov développe Tilemigo pour iPhone et iPad. Aucun compte de jeu n’est requis.",
    "local": "La progression, les parties, les réglages, les pièces gagnées et les accessoires restent sur l’appareil. Supprimer l’app efface ces données locales. Gérez les abonnements séparément auprès d’Apple.",
    "payment": "Apple traite les paiements. Tilemigo vérifie les transactions StoreKit sans recevoir les données de carte. En 1.2, la base privée CloudKit de votre iCloud conserve le solde acheté, un identifiant aléatoire du portefeuille, les références des transactions et opérations, les montants et leur état pour synchroniser le solde et éviter les doublons. [Confidentialité Apple].",
    "ads": "Publicités et consentement",
    "google": "Dans les versions avec publicité, Google AdMob et UMP peuvent utiliser l’adresse IP, la localisation approximative, les identifiants d’appareil et publicitaires, les impressions, interactions et diagnostics pour diffuser et mesurer les annonces et prévenir la fraude. Le suivi nécessite l’autorisation Apple. Vérifiez les réglages de suivi et les options de confidentialité disponibles. [Confidentialité Google] · [Services Google].",
    "feedback": "Le formulaire facultatif enregistre le nom du jeu et le message sur prosquant.com pendant 30 jours maximum pour traiter les retours. Évitez les données personnelles. Les informations envoyées par e-mail et votre adresse servent à répondre aux demandes d’aide ou de confidentialité. [Nous contacter]."
  }
};
  // App Store links select a locale. Direct visits use the browser's preference list.
  const requested = new URLSearchParams(location.search).get('lang');
  const languages = [requested, ...(navigator.languages || []), navigator.language];
  const lang = languages.map(value => (value || '').toLowerCase().split(/[-_]/)[0])
    .find(code => code === 'en' || Object.hasOwn(translations, code)) || 'en';
  const copy = translations[lang];
  document.documentElement.lang = lang;

  document.title = "Tilemigo — " + copy[document.querySelector('h1[data-doc="policy"]') ? "privacy" : "support"];
  if (copy) {
    for (const element of document.querySelectorAll('[data-doc]')) {
      const text = copy[element.dataset.doc];
      if (!text) continue;
      if (element.hasAttribute('aria-label')) element.setAttribute('aria-label', text);
      else if (element.tagName === 'IMG') element.alt = text;
      else if (element.tagName === 'META') element.content = text;
      else if (!element.children.length) element.textContent = text;
      else {
        // Brackets label the existing links, buttons and bold text in reading order.
        const parts = text.split(/\[([^\]]+)\]/);
        const children = Array.from(element.children);
        if (parts.length !== children.length * 2 + 1) continue;
        children.forEach((child, index) => {
          child.textContent = parts[2 * index + 1];
          parts[2 * index + 1] = child;
        });
        element.replaceChildren(...parts);
      }
    }
  }

  for (const link of document.querySelectorAll('a[data-local-link]')) {
    const url = new URL(link.href);
    url.searchParams.set('lang', lang);
    link.href = url.href;
  }
})();
