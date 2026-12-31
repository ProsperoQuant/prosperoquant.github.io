(() => {
  const translations = {
  "en": {
    "support": "Support",
    "privacy": "Privacy",
    "home": "Home",
    "skip": "Skip to content",
    "download": "[Download Tilemigo on the App Store] for iPhone and iPad.",
    "lead": "Which tile will uncover the rose you need? Look under the next layer, plan a trio and leave a slot for the unexpected. Visit the pyramids, board the Titanic or win a mosaic piece in the Daily Cup.",
    "whats": "New in 1.2",
    "levels": "Explore 30 new levels. Visit the pyramids, board the Titanic and collect stamps. Choose a tile finish, a tray frame and a shatter effect. Preview a new look for one level before deciding.",
    "rewards": "Coins and helpers",
    "earn": "Earn 12 coins for a first win, 4 for a replay and 24 for winning the Daily Cup once a day. The shop also offers packs of 500, 1,700 and 3,200 coins.",
    "cost": "After free actions and previous packs, undo costs 15 and shuffle costs 50. An eighth slot costs 75 for the current attempt. For 100, the magnet completes a random group in your tray, even when full.",
    "balance": "Your iCloud balance",
    "sync": "Connect to the internet and use the same iCloud account to buy or spend purchased coins. Reopen the shop to refresh your balance. If a purchase is pending, check it before buying again. Earned coins, accessories and level progress stay on this device.",
    "restore": "Sign in with the Apple Account you used for the purchase. Open the Shop and tap [Restore Purchases] to recover an active subscription. Consumable packs are not reissued.",
    "contact": "Use Settings or [send a message] here without personal details. To get a reply, [email support] with the level number, device model and game version.",
    "help": "Use Settings or [send a message] here without personal details. To get a reply, [email support] with the level number, device model and game version.",
    "terms": "Terms of use",
    "policy": "Tilemigo Privacy Policy",
    "intro": "Tilemigo for iPhone and iPad is developed by Andrew Kolmohorov. No separate game account is required.",
    "local": "Progress, boards, settings, earned coins and accessories are stored on the device. Deleting the app removes this local data. Manage subscriptions separately with Apple.",
    "payment": "Apple handles payments. Tilemigo verifies StoreKit transactions without receiving card details. In 1.2, a private CloudKit database in your iCloud stores the purchased balance, a random wallet identifier, transaction and operation IDs, amounts and status to sync purchases and prevent duplicate credits. [Apple privacy policy].",
    "ads": "Ads and consent",
    "google": "In versions with ads, Google AdMob and UMP may use IP address, approximate location, device and advertising IDs, ad views, interactions and diagnostics for delivery, measurement and fraud prevention. Tracking requires Apple permission. Review Tracking in system settings and Privacy Choices where available. [Google privacy policy] · [Google services].",
    "feedback": "When you submit the optional form, prosquant.com stores the game name and message for up to 30 days to handle feedback. Omit personal details. We use your email address and the information you provide by email to respond to support or privacy requests. [Contact support].",
    "name": "Tilemigo: Triple Tile Match",
    "storeLabel": "Tilemigo on the App Store",
    "art": "A glass conservatory and purple wisteria at twilight",
    "playTitle": "Clearing the tray",
    "shopTitle": "Coins and the annual subscription",
    "restoreTitle": "Restore purchases",
    "privacyLink": "See the [Tilemigo privacy policy] for details about game data, purchases and advertising.",
    "annual": "In Tilemigo 1.2.0, an annual subscription gives you 25% more coins for campaign wins and the Daily Cup, one extra free shuffle and one free magnet per campaign level. It removes ads between levels when offered. It renews automatically. Manage or cancel renewal in your Apple Account settings.",
    "priority": "Earned coins work offline and are spent first.",
    "navigation": "Main navigation",
    "portfolio": "The work",
    "pageTitle": "Tilemigo — Game & Support",
    "description": "Which tile will uncover the rose you need? Look under the next layer, plan a trio and leave a slot for the unexpected. Visit the pyramids, board the Titanic or win a mosaic piece in the Daily Cup.",
    "play": "Tap uncovered tiles to fill a seven-slot tray. Three matching pictures disappear together. Which tile will open the next layer? Explore 30 new levels. Visit the pyramids, board the Titanic and collect stamps. Choose a tile finish, a tray frame and a shatter effect. Preview a new look for one level before deciding.",
    "coins": "Earn 12 coins for a first win, 4 for a replay and 24 for winning the Daily Cup once a day. The shop also offers packs of 500, 1,700 and 3,200 coins. After free actions and previous packs, undo costs 15 and shuffle costs 50. An eighth slot costs 75 for the current attempt. For 100, the magnet completes a random group in your tray, even when full. Earned coins work offline and are spent first.",
    "contactTitle": "Contact developer",
    "wallet": "Connect to the internet and use the same iCloud account to buy or spend purchased coins. Reopen the shop to refresh your balance. If a purchase is pending, check it before buying again. Earned coins, accessories and level progress stay on this device."
  },
  "ru": {
    "support": "Поддержка",
    "privacy": "Конфиденциальность",
    "home": "Главная",
    "skip": "К содержанию",
    "download": "[Скачать Tilemigo в App Store] для iPhone и iPad.",
    "lead": "Под какой плиткой прячется недостающая роза? Загляните на слой глубже, соберите тройку и оставьте место для неожиданной находки. Вас ждут пирамиды, палуба «Титаника» и фрагменты мозаики за победы в Кубке дня.",
    "whats": "Что нового в 1.2",
    "levels": "Впереди 30 новых уровней. Загляните к пирамидам, поднимитесь на борт «Титаника» и соберите коллекцию марок. В магазине можно выбрать материал плиток, рамку лотка и эффект распада. Примерьте новое оформление на один уровень.",
    "rewards": "Монеты и помощь в игре",
    "earn": "За первую победу на уровне вы получите 12 монет, за повторную — 4, за победу в Кубке дня — 24 один раз в день. В магазине есть наборы по 500, 1 700 и 3 200 монет.",
    "cost": "После бесплатных действий и старых пакетов отмена стоит 15 монет, перемешивание — 50. Восьмая ячейка на текущую попытку стоит 75. За 100 монет магнит завершит случайную тройку из лотка, даже если в нём нет места.",
    "balance": "Баланс в iCloud",
    "sync": "Для покупки и траты купленных монет подключитесь к интернету и войдите в тот же аккаунт iCloud. Чтобы обновить баланс, откройте магазин заново. Если платёж ожидает подтверждения, проверьте его до повторной покупки. Заработанные монеты, аксессуары и прохождение хранятся на этом устройстве.",
    "restore": "Войдите в тот аккаунт Apple, с которого оформили подписку. Откройте магазин и нажмите [Восстановить покупки], чтобы вернуть действующую подписку. Расходуемые наборы повторно не выдаются.",
    "contact": "Откройте настройки игры или [напишите здесь] без личных данных. Если нужен ответ, [отправьте письмо] с номером уровня, моделью устройства и версией игры.",
    "help": "Откройте настройки игры или [напишите здесь] без личных данных. Если нужен ответ, [отправьте письмо] с номером уровня, моделью устройства и версией игры.",
    "terms": "Условия использования",
    "policy": "Политика конфиденциальности Tilemigo",
    "intro": "Разработчик Tilemigo для iPhone и iPad — Andrew Kolmohorov. Отдельная регистрация в игре не требуется.",
    "local": "Прогресс, раскладки, настройки, заработанные монеты и аксессуары хранятся на устройстве. Удаление игры удаляет эти локальные данные. Подпиской нужно управлять отдельно у Apple.",
    "payment": "Платежи обрабатывает Apple. Tilemigo проверяет транзакции StoreKit без доступа к данным карты. В версии 1.2 личная база CloudKit в вашем iCloud хранит остаток купленных монет, случайный идентификатор кошелька, номера транзакций и операций, суммы и статусы для синхронизации и защиты от повторного начисления. [Политика Apple].",
    "ads": "Реклама и согласие",
    "google": "В версиях с рекламой Google AdMob и UMP могут использовать IP-адрес, примерное местоположение, идентификаторы устройства и рекламы, показы, действия и диагностику для показа, измерения и защиты от мошенничества. Отслеживание требует разрешения Apple. Изменить его можно в настройках системы и в параметрах приватности игры, если они доступны. [Политика Google] · [Сервисы Google].",
    "feedback": "При отправке формы сайт prosquant.com хранит название игры и сообщение до 30 дней для обработки обращений. Не указывайте личные данные. Если вы пишете по почте, адрес и сведения из письма используются для ответа на вопросы об игре и конфиденциальности. [Связаться с нами].",
    "name": "Tilemigo: Три одинаковые плитки",
    "storeLabel": "Tilemigo в App Store",
    "art": "Стеклянная оранжерея и лиловая глициния в сумерках",
    "playTitle": "Как освободить лоток",
    "shopTitle": "Монеты и годовая подписка",
    "restoreTitle": "Восстановление покупок",
    "privacyLink": "О том, как обрабатываются данные игры, покупок и рекламы, читайте в [политике конфиденциальности Tilemigo].",
    "annual": "В Tilemigo 1.2.0 годовая подписка даёт на 25% больше монет за победы в кампании и Кубке дня. На каждом уровне кампании доступны одно дополнительное бесплатное перемешивание и один бесплатный магнит. Подписка отключает рекламу между уровнями, когда такие показы доступны. Подписка продлевается автоматически. Изменить или отменить продление можно в настройках аккаунта Apple.",
    "priority": "Заработанные монеты тратятся первыми и доступны без интернета.",
    "navigation": "Основная навигация",
    "portfolio": "Проекты",
    "pageTitle": "Tilemigo — Игра и поддержка",
    "description": "Под какой плиткой прячется недостающая роза? Загляните на слой глубже, соберите тройку и оставьте место для неожиданной находки. Вас ждут пирамиды, палуба «Титаника» и фрагменты мозаики за победы в Кубке дня.",
    "play": "В лотке семь мест. Нажимайте на открытые плитки, чтобы собрать три одинаковых рисунка. Тройка исчезнет и освободит место для следующей. Впереди 30 новых уровней. Загляните к пирамидам, поднимитесь на борт «Титаника» и соберите коллекцию марок. В магазине можно выбрать материал плиток, рамку лотка и эффект распада. Примерьте новое оформление на один уровень.",
    "coins": "За первую победу на уровне вы получите 12 монет, за повторную — 4, за победу в Кубке дня — 24 один раз в день. В магазине есть наборы по 500, 1 700 и 3 200 монет. После бесплатных действий и старых пакетов отмена стоит 15 монет, перемешивание — 50. Восьмая ячейка на текущую попытку стоит 75. За 100 монет магнит завершит случайную тройку из лотка, даже если в нём нет места. Заработанные монеты тратятся первыми и доступны без интернета.",
    "contactTitle": "Связаться с разработчиком",
    "wallet": "Для покупки и траты купленных монет подключитесь к интернету и войдите в тот же аккаунт iCloud. Чтобы обновить баланс, откройте магазин заново. Если платёж ожидает подтверждения, проверьте его до повторной покупки. Заработанные монеты, аксессуары и прохождение хранятся на этом устройстве."
  },
  "es": {
    "support": "Soporte",
    "privacy": "Privacidad",
    "home": "Inicio",
    "skip": "Ir al contenido",
    "download": "[Descarga Tilemigo en el App Store] para iPhone y iPad.",
    "lead": "¿Qué ficha esconde la rosa que te falta? Descubre la siguiente capa, forma un trío y deja un hueco libre. Explora las pirámides, sube al Titanic o gana una pieza de mosaico en la Copa diaria.",
    "whats": "Novedades de la versión 1.2",
    "levels": "Explora 30 niveles nuevos. Visita las pirámides, sube al Titanic y colecciona sellos. Prueba durante un nivel los acabados de las fichas, los marcos y los efectos de rotura.",
    "rewards": "Monedas y ayudas",
    "earn": "Gana 12 monedas por la primera victoria, 4 por repetir y 24 por ganar la Copa diaria una vez al día. Hay paquetes de 500, 1700 y 3200 monedas.",
    "cost": "Tras agotar ayudas gratuitas y paquetes antiguos, deshacer cuesta 15 y mezclar 50. La octava casilla cuesta 75 por intento. Por 100, el imán completa un trío al azar incluso con la bandeja llena.",
    "balance": "Saldo en iCloud",
    "sync": "Usa la misma cuenta de iCloud y conexión a internet para comprar y gastar monedas compradas. Vuelve a abrir la tienda para consultar el saldo antes de repetir una compra pendiente. Las monedas ganadas, los accesorios y el progreso se guardan en este dispositivo.",
    "restore": "Inicia sesión con la cuenta de Apple de la compra. En la tienda, toca [Restaurar compras] para recuperar la suscripción activa. Los paquetes consumibles no se vuelven a entregar.",
    "contact": "Usa Ajustes o [envía un mensaje] sin datos personales. Para recibir respuesta, [escríbenos por correo] con el nivel, el dispositivo y la versión.",
    "help": "Usa Ajustes o [envía un mensaje] sin datos personales. Para recibir respuesta, [escríbenos por correo] con el nivel, el dispositivo y la versión.",
    "terms": "Condiciones de uso",
    "policy": "Privacidad de Tilemigo",
    "intro": "Andrew Kolmohorov desarrolla Tilemigo para iPhone y iPad. No necesitas una cuenta del juego.",
    "local": "El progreso, los tableros, los ajustes, las monedas ganadas y los accesorios se guardan en el dispositivo y se borran al eliminar la app. Gestiona las suscripciones con Apple.",
    "payment": "Apple procesa los pagos. Tilemigo verifica transacciones de StoreKit sin recibir datos de tarjeta. En la versión 1.2, la base privada CloudKit de tu iCloud guarda el saldo comprado, un identificador aleatorio de cartera, los identificadores de transacción y operación, los importes y el estado para sincronizar y evitar duplicados. [Privacidad de Apple].",
    "ads": "Anuncios y consentimiento",
    "google": "En versiones con anuncios, AdMob y UMP de Google pueden usar la IP, ubicación aproximada, identificadores del dispositivo y de publicidad, impresiones, interacciones y diagnósticos para publicar y medir anuncios y prevenir el fraude. El rastreo requiere permiso de Apple. Revisa los ajustes de rastreo y las opciones de privacidad disponibles. [Privacidad de Google] · [Servicios de Google].",
    "feedback": "Si envías el formulario, prosquant.com guarda el nombre del juego y tu mensaje hasta 30 días para gestionar comentarios. Omite datos personales. Usamos tu correo y los datos que envías por email para responder a consultas de soporte o privacidad. [Contactar].",
    "name": "Tilemigo: Tríos de fichas",
    "storeLabel": "Tilemigo en el App Store",
    "art": "Un invernadero y glicinas al atardecer",
    "playTitle": "Cómo vaciar la bandeja",
    "shopTitle": "Monedas y suscripción anual",
    "restoreTitle": "Restaurar compras",
    "privacyLink": "Consulta la [política de privacidad de Tilemigo] para saber más sobre datos, compras y anuncios.",
    "annual": "En Tilemigo 1.2.0, la suscripción anual te da un 25 % más de monedas por las victorias en la campaña y la copa diaria. En cada nivel de la campaña incluye una mezcla adicional y un imán, ambos gratis. También elimina los anuncios entre niveles cuando están disponibles. Se renueva automáticamente. Gestiona o cancela la renovación en tu cuenta de Apple.",
    "priority": "Las monedas ganadas se gastan primero y funcionan sin conexión.",
    "navigation": "Navegación principal",
    "portfolio": "Proyectos",
    "pageTitle": "Tilemigo — Juego y soporte",
    "description": "¿Qué ficha esconde la rosa que te falta? Descubre la siguiente capa, forma un trío y deja un hueco libre. Explora las pirámides, sube al Titanic o gana una pieza de mosaico en la Copa diaria.",
    "play": "Toca las fichas descubiertas para llenar la bandeja de siete espacios. Tres dibujos iguales desaparecen juntos. Explora 30 niveles nuevos. Visita las pirámides, sube al Titanic y colecciona sellos. Prueba durante un nivel los acabados de las fichas, los marcos y los efectos de rotura.",
    "coins": "Gana 12 monedas por la primera victoria, 4 por repetir y 24 por ganar la Copa diaria una vez al día. Hay paquetes de 500, 1700 y 3200 monedas. Tras agotar ayudas gratuitas y paquetes antiguos, deshacer cuesta 15 y mezclar 50. La octava casilla cuesta 75 por intento. Por 100, el imán completa un trío al azar incluso con la bandeja llena. Las monedas ganadas se gastan primero y funcionan sin conexión.",
    "contactTitle": "Contactar al desarrollador",
    "wallet": "Usa la misma cuenta de iCloud y conexión a internet para comprar y gastar monedas compradas. Vuelve a abrir la tienda para consultar el saldo antes de repetir una compra pendiente. Las monedas ganadas, los accesorios y el progreso se guardan en este dispositivo."
  },
  "de": {
    "support": "Hilfe",
    "privacy": "Datenschutz",
    "home": "Startseite",
    "skip": "Zum Inhalt",
    "download": "[Lade Tilemigo im App Store] für iPhone und iPad.",
    "lead": "Unter welchem Stein liegt die fehlende Rose? Decke die nächste Schicht auf, plane ein Trio und halte ein Feld frei. Besuche die Pyramiden, geh an Bord der Titanic oder gewinne ein Mosaikteil im Tagespokal.",
    "whats": "Neu in 1.2",
    "levels": "Entdecke 30 neue Level. Besuche die Pyramiden, geh an Bord der Titanic und sammle Briefmarken. Probiere neue Steinoberflächen, Rahmen und Splittereffekte für ein Level aus.",
    "rewards": "Münzen und Hilfen",
    "earn": "Du erhältst 12 Münzen für den ersten Sieg, 4 für eine Wiederholung und einmal täglich 24 für den Tagespokal. Es gibt Pakete mit 500, 1.700 und 3.200 Münzen.",
    "cost": "Nach Gratiszügen und früheren Paketen kostet Zurücknehmen 15, Mischen 50. Das achte Feld kostet 75 pro Versuch. Für 100 vervollständigt der Magnet ein zufälliges Trio, auch bei voller Ablage.",
    "balance": "Dein iCloud-Guthaben",
    "sync": "Zum Kauf und Einsatz gekaufter Münzen brauchst du Internet und dasselbe iCloud-Konto. Öffne den Shop erneut und prüfe ausstehende Käufe, bevor du erneut kaufst. Erspielte Münzen, Zubehör und Fortschritt bleiben auf diesem Gerät.",
    "restore": "Melde dich mit dem Apple Account des Kaufs an. Tippe im Shop auf [Käufe wiederherstellen], um das aktive Abo wiederherzustellen. Verbrauchspakete werden nicht erneut gutgeschrieben.",
    "contact": "Nutze die Einstellungen oder [sende eine Nachricht] ohne persönliche Daten. Für eine Antwort [schreibe uns per E-Mail] mit Level, Gerätemodell und Version.",
    "help": "Nutze die Einstellungen oder [sende eine Nachricht] ohne persönliche Daten. Für eine Antwort [schreibe uns per E-Mail] mit Level, Gerätemodell und Version.",
    "terms": "Nutzungsbedingungen",
    "policy": "Datenschutz für Tilemigo",
    "intro": "Andrew Kolmohorov entwickelt Tilemigo für iPhone und iPad. Ein Spielkonto ist nicht erforderlich.",
    "local": "Fortschritt, Spielstände, Einstellungen, erspielte Münzen und Zubehör werden lokal gespeichert und beim Löschen der App entfernt. Abos verwaltest du separat bei Apple.",
    "payment": "Apple verarbeitet Zahlungen. Tilemigo prüft StoreKit-Transaktionen ohne Kartendaten. Ab 1.2 speichert die private CloudKit-Datenbank in deiner iCloud das gekaufte Guthaben, eine zufällige Wallet-ID, Transaktions- und Vorgangsnummern, Beträge und Status zur Synchronisierung und gegen Doppelbuchungen. [Apple-Datenschutz].",
    "ads": "Werbung und Einwilligung",
    "google": "In Versionen mit Werbung können Google AdMob und UMP IP-Adresse, ungefähren Standort, Geräte- und Werbe-IDs, Aufrufe, Interaktionen und Diagnosedaten für Anzeigen, Messung und Betrugsschutz nutzen. Tracking erfordert Apples Berechtigung. Prüfe die Tracking-Einstellungen und verfügbare Datenschutzoptionen. [Google-Datenschutz] · [Google-Dienste].",
    "feedback": "Bei Nutzung des Formulars speichert prosquant.com Spielname und Nachricht bis zu 30 Tage zur Bearbeitung. Bitte keine persönlichen Daten angeben. Bei E-Mail-Anfragen nutzen wir Adresse und Inhalt zur Beantwortung von Support- und Datenschutzfragen. [Kontakt].",
    "name": "Tilemigo: Dreiergruppen",
    "storeLabel": "Tilemigo im App Store",
    "art": "Ein Gewächshaus mit Blauregen in der Dämmerung",
    "playTitle": "So leerst du die Ablage",
    "shopTitle": "Münzen und Jahresabo",
    "restoreTitle": "Käufe wiederherstellen",
    "privacyLink": "Informationen zu Spieldaten, Käufen und Werbung findest du in der [Datenschutzerklärung von Tilemigo].",
    "annual": "In Tilemigo 1.2.0 bringt dir das Jahresabo 25 % mehr Münzen für Siege in der Kampagne und im Tagespokal. In jedem Kampagnenlevel kannst du einmal zusätzlich kostenlos mischen und einen Magneten gratis nutzen. Das Abo entfernt Werbung zwischen den Leveln, sofern sie angeboten wird. Es verlängert sich automatisch. Du kannst es im Apple Account verwalten oder kündigen.",
    "priority": "Erspielte Münzen werden zuerst verwendet und sind offline verfügbar.",
    "navigation": "Hauptnavigation",
    "portfolio": "Projekte",
    "pageTitle": "Tilemigo — Spiel und Support",
    "description": "Unter welchem Stein liegt die fehlende Rose? Decke die nächste Schicht auf, plane ein Trio und halte ein Feld frei. Besuche die Pyramiden, geh an Bord der Titanic oder gewinne ein Mosaikteil im Tagespokal.",
    "play": "Tippe freie Steine an und lege sie in die sieben Felder der Ablage. Drei gleiche Motive verschwinden zusammen. Entdecke 30 neue Level. Besuche die Pyramiden, geh an Bord der Titanic und sammle Briefmarken. Probiere neue Steinoberflächen, Rahmen und Splittereffekte für ein Level aus.",
    "coins": "Du erhältst 12 Münzen für den ersten Sieg, 4 für eine Wiederholung und einmal täglich 24 für den Tagespokal. Es gibt Pakete mit 500, 1.700 und 3.200 Münzen. Nach Gratiszügen und früheren Paketen kostet Zurücknehmen 15, Mischen 50. Das achte Feld kostet 75 pro Versuch. Für 100 vervollständigt der Magnet ein zufälliges Trio, auch bei voller Ablage. Erspielte Münzen werden zuerst verwendet und sind offline verfügbar.",
    "contactTitle": "Entwickler kontaktieren",
    "wallet": "Zum Kauf und Einsatz gekaufter Münzen brauchst du Internet und dasselbe iCloud-Konto. Öffne den Shop erneut und prüfe ausstehende Käufe, bevor du erneut kaufst. Erspielte Münzen, Zubehör und Fortschritt bleiben auf diesem Gerät."
  },
  "fr": {
    "support": "Assistance",
    "privacy": "Confidentialité",
    "home": "Accueil",
    "skip": "Aller au contenu",
    "download": "[Télécharger Tilemigo dans l’App Store] pour iPhone et iPad.",
    "lead": "Quelle tuile cache la rose qui vous manque ? Explorez la couche suivante, préparez un trio et gardez une place libre. Visitez les pyramides, embarquez sur le Titanic ou gagnez une pièce de mosaïque dans la coupe du jour.",
    "whats": "Nouveautés de la version 1.2",
    "levels": "Explorez 30 nouveaux niveaux. Découvrez les pyramides, montez à bord du Titanic et collectionnez les timbres. Essayez les finitions, les cadres et les effets de bris pendant un niveau.",
    "rewards": "Pièces et aides",
    "earn": "Gagnez 12 pièces à la première victoire, 4 en rejouant et 24 en remportant la coupe du jour une fois par jour. Des lots de 500, 1 700 et 3 200 pièces sont disponibles.",
    "cost": "Après les aides gratuites et les anciens lots, annuler coûte 15 et mélanger 50. La huitième case coûte 75 par tentative. Pour 100, l’aimant complète un trio au hasard même si le plateau est plein.",
    "balance": "Solde iCloud",
    "sync": "Utilisez le même compte iCloud et une connexion internet pour acheter et dépenser les pièces achetées. Rouvrez la boutique et vérifiez le solde avant de renouveler un achat en attente. Les pièces gagnées, les accessoires et la progression restent sur cet appareil.",
    "restore": "Connectez-vous au compte Apple utilisé lors de l’achat. Dans la boutique, touchez [Restaurer les achats] pour récupérer un abonnement actif. Les lots consommables ne sont pas crédités une seconde fois.",
    "contact": "Dans les réglages ou ici, [envoyez un message] sans données personnelles. Pour une réponse, [écrivez par e-mail] en indiquant le niveau, l’appareil et la version.",
    "help": "Dans les réglages ou ici, [envoyez un message] sans données personnelles. Pour une réponse, [écrivez par e-mail] en indiquant le niveau, l’appareil et la version.",
    "terms": "Conditions d’utilisation",
    "policy": "Confidentialité de Tilemigo",
    "intro": "Andrew Kolmohorov développe Tilemigo pour iPhone et iPad. Aucun compte de jeu n’est requis.",
    "local": "La progression, les parties, les réglages, les pièces gagnées et les accessoires restent sur l’appareil. Supprimer l’app efface ces données locales. Gérez les abonnements séparément auprès d’Apple.",
    "payment": "Apple traite les paiements. Tilemigo vérifie les transactions StoreKit sans recevoir les données de carte. En 1.2, la base privée CloudKit de votre iCloud conserve le solde acheté, un identifiant aléatoire du portefeuille, les références des transactions et opérations, les montants et leur état pour synchroniser le solde et éviter les doublons. [Confidentialité Apple].",
    "ads": "Publicités et consentement",
    "google": "Dans les versions avec publicité, Google AdMob et UMP peuvent utiliser l’adresse IP, la localisation approximative, les identifiants d’appareil et publicitaires, les impressions, interactions et diagnostics pour diffuser et mesurer les annonces et prévenir la fraude. Le suivi nécessite l’autorisation Apple. Vérifiez les réglages de suivi et les options de confidentialité disponibles. [Confidentialité Google] · [Services Google].",
    "feedback": "Le formulaire facultatif enregistre le nom du jeu et le message sur prosquant.com pendant 30 jours maximum pour traiter les retours. Évitez les données personnelles. Les informations envoyées par e-mail et votre adresse servent à répondre aux demandes d’aide ou de confidentialité. [Nous contacter].",
    "name": "Tilemigo: Trios de tuiles",
    "storeLabel": "Tilemigo dans l’App Store",
    "art": "Une serre et des glycines au crépuscule",
    "playTitle": "Vider le plateau",
    "shopTitle": "Pièces et abonnement annuel",
    "restoreTitle": "Restaurer les achats",
    "privacyLink": "Consultez la [politique de confidentialité de Tilemigo] pour en savoir plus sur les données, les achats et la publicité.",
    "annual": "Dans Tilemigo 1.2.0, l’abonnement annuel rapporte 25 % de pièces en plus pour les victoires en campagne et en coupe du jour. Chaque niveau de la campagne inclut un mélange supplémentaire et un aimant gratuits. L’abonnement supprime les annonces entre les niveaux lorsqu’elles sont proposées. Il se renouvelle automatiquement. Gérez ou annulez le renouvellement dans votre compte Apple.",
    "priority": "Les pièces gagnées sont utilisées en premier et restent disponibles hors ligne.",
    "navigation": "Navigation principale",
    "portfolio": "Projets",
    "pageTitle": "Tilemigo — Jeu et assistance",
    "description": "Quelle tuile cache la rose qui vous manque ? Explorez la couche suivante, préparez un trio et gardez une place libre. Visitez les pyramides, embarquez sur le Titanic ou gagnez une pièce de mosaïque dans la coupe du jour.",
    "play": "Touchez les tuiles visibles pour remplir les sept cases du plateau. Trois motifs identiques disparaissent ensemble. Explorez 30 nouveaux niveaux. Découvrez les pyramides, montez à bord du Titanic et collectionnez les timbres. Essayez les finitions, les cadres et les effets de bris pendant un niveau.",
    "coins": "Gagnez 12 pièces à la première victoire, 4 en rejouant et 24 en remportant la coupe du jour une fois par jour. Des lots de 500, 1 700 et 3 200 pièces sont disponibles. Après les aides gratuites et les anciens lots, annuler coûte 15 et mélanger 50. La huitième case coûte 75 par tentative. Pour 100, l’aimant complète un trio au hasard même si le plateau est plein. Les pièces gagnées sont utilisées en premier et restent disponibles hors ligne.",
    "contactTitle": "Contacter le développeur",
    "wallet": "Utilisez le même compte iCloud et une connexion internet pour acheter et dépenser les pièces achetées. Rouvrez la boutique et vérifiez le solde avant de renouveler un achat en attente. Les pièces gagnées, les accessoires et la progression restent sur cet appareil."
  }
};
  // App Store links select a locale. Direct visits use the browser's preference list.
  const requested = new URLSearchParams(location.search).get('lang');
  const languages = [requested, ...(navigator.languages || []), navigator.language];
  const lang = languages.map(value => (value || '').toLowerCase().split(/[-_]/)[0])
    .find(code => code === 'en' || Object.hasOwn(translations, code)) || 'en';
  const copy = translations[lang];
  document.documentElement.lang = lang;

  document.title = document.querySelector('h1[data-doc="policy"]') ? copy.policy : copy.pageTitle;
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
