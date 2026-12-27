(() => {
  'use strict';
  // English is the static page. A link from the store takes precedence over
  // browser languages, including when that link explicitly requests English.
  const messages = {
    "ru": {
      "skip": "К основному содержанию",
      "support": "Поддержка",
      "work": "Работы",
      "privacy": "Конфиденциальность",
      "home": "Главная",
      "navigation": "Основная навигация",
      "title": "Hauntlets: Сортировка духов",
      "about": "Как собрать духов, потратить монеты и восстановить подписку Hauntlets на iPhone и iPad.",
      "pageTitle": "Игра и поддержка",
      "view": "Открыть рисунок с призраком на балконе",
      "alt": "Улыбающийся призрак на балконе в свете фонарей",
      "intro": "Найди каждому духу своё место. Собирай одинаковых духов на лунных балконах, подбирай пары в танцевальном зале и пополняй альбом.",
      "store": "Скачай игру в {App Store} для iPhone и iPad.",
      "how": "Как собирать духов",
      "play": "Коснись духа, затем свободного места на другой полке. Когда соберутся четыре одинаковых духа, они освободят полку. В танцевальном зале ищи пары с одинаковыми символами. Чтобы включить или отключить напоминания, открой ежедневное испытание на экране «Миры».",
      "shop": "Монеты и подписка «Год без рекламы»",
      "coins": "В обновлении с Обсерваторией за уровни и ежедневные испытания можно получать монеты. За них можно получить помощь, открыть уровень раньше или выбрать новых духов, наряды, следы и прохожих. Нажми на корзину в главном меню, чтобы увидеть наборы монет и цены в своей валюте.",
      "subscription": "Подписка отключает рекламу. С обновлением она также даёт безлимитные подсказки там, где они доступны, три перемешивания на уровень кампании, три магнита на уровень Обсерватории и скидку 10% на оформление. Подписка продлевается ежегодно. Управлять продлением и отменить его можно в настройках Аккаунта Apple.",
      "restore": "Как восстановить покупки",
      "restoreText": "Войди в Аккаунт Apple, с которого оформлена подписка, и выбери в магазине {Восстановить покупки}. Так можно вернуть действующую подписку. Apple не восстанавливает отдельные наборы монет.",
      "sync": "Для синхронизации баланса, купленного оформления и уровней, открытых за монеты, подключись к интернету и войди в тот же аккаунт iCloud. Если платёж ещё обрабатывается, открой игру заново, прежде чем повторять покупку. Прогресс и выбранные наряды сохраняются на устройстве.",
      "privacyLink": "О данных игры, рекламе и покупках читай в {политике конфиденциальности Hauntlets}.",
      "contact": "Связаться с поддержкой",
      "help": "Если в настройках есть кнопка «{Написать разработчику}», через неё можно оставить отзыв. Если нужен ответ, напиши по электронной почте. Укажи модель устройства, мир и уровень, кратко опиши, что произошло. {Написать в поддержку}.",
      "privacyTitle": "Политика конфиденциальности Hauntlets",
      "privacyDescription": "Как Hauntlets обрабатывает данные о прогрессе, монетах, рекламе, покупках и обращениях в поддержку.",
      "updated": "Обновлено 27 декабря 2026 года",
      "data": "Данные игры и покупки",
      "local": "В Hauntlets можно играть без регистрации. Прогресс, настройки, альбом и история испытаний хранятся на устройстве. По времени недавних запусков игра выбирает время для локальных напоминаний. Разработчик не получает эти записи.",
      "wallet": "Кошелёк хранится в связке ключей устройства. Когда доступен iCloud, игра использует вашу частную базу данных для синхронизации баланса, купленного оформления и уровней, открытых за монеты. Идентификаторы покупок, записи о наградах и расходах помогают избежать повторных начислений. Текущая партия и выбранные наряды остаются на устройстве.",
      "apple": "Apple обрабатывает платежи и продлевает подписку. Игра проверяет покупки на устройстве через StoreKit. Разработчик не получает реквизиты карты и записи транзакций. Подробнее в {политике конфиденциальности Apple}.",
      "ads": "Реклама и отслеживание",
      "google": "Hauntlets использует Google Mobile Ads и платформу Google для управления согласием. Игра запрашивает {рекламу с ограничениями}, отключает персонализацию и собственный идентификатор издателя Google. Она не запрашивает доступ к рекламному идентификатору Apple или геопозиции устройства. Google может определить примерное местоположение по IP-адресу и обрабатывать идентификаторы устройства, сведения о взаимодействии с игрой и рекламой, сбоях и производительности. Это помогает показывать рекламу, оценивать её эффективность, учитывать выбор пользователя, бороться с мошенничеством и улучшать сервисы. Подробнее о том, {как Google использует данные приложений}, и в {политике конфиденциальности Google}.",
      "choices": "Настройки конфиденциальности и хранение данных",
      "retention": "При необходимости Google показывает форму согласия. Чтобы изменить выбор, откройте в настройках пункт «{Конфиденциальность рекламы}», если он доступен. Напоминания настраиваются на экране ежедневного испытания. При удалении игры локальный прогресс может быть утрачен. Резервные копии, записи связки ключей и данные iCloud могут сохраниться. Apple и Google описывают сроки хранения в своих политиках конфиденциальности.",
      "feedback": "Сообщения разработчику",
      "browser": "Если в настройках выбрать «Написать разработчику», игра откроет отдельную страницу в браузере. В ссылке указаны код игры и выбранный язык. Игра не добавляет адрес электронной почты, идентификаторы устройства, журналы или прогресс.",
      "send": "Когда вы нажимаете «Отправить», сайт prosquant.com получает текст сообщения и код игры. Мы используем их для разбора проблем и предложений и храним до 30 дней. Не указывайте личные данные. Мы не используем обращения для рекламы или отслеживания.",
      "hosting": "Серверы сайта и приёма сообщений обрабатывают сетевые данные для доставки запросов. На GitHub Pages действует {политика конфиденциальности GitHub}.",
      "contacts": "Контакты",
      "questions": "По вопросам конфиденциальности обращайтесь через {страницу поддержки Hauntlets}."
    },
    "es": {
      "skip": "Ir al contenido",
      "support": "Soporte",
      "work": "Proyectos",
      "privacy": "Privacidad",
      "home": "Inicio",
      "navigation": "Navegación principal",
      "title": "Hauntlets: Ordena fantasmas",
      "about": "Cómo ordenar espíritus, usar monedas y restaurar tu suscripción a Hauntlets en el iPhone o el iPad.",
      "pageTitle": "Juego y soporte",
      "view": "Ver el fantasma del balcón",
      "alt": "Un fantasma sonriente asomado a un balcón iluminado por faroles",
      "intro": "Cada fantasma necesita un lugar que encantar. Reúne espíritus iguales en los balcones a la luz de la luna, forma parejas en el salón de baile y completa tu álbum.",
      "store": "Disponible en el {App Store} para iPhone y iPad.",
      "how": "Cómo ordenar los espíritus",
      "play": "Toca un espíritu y luego un hueco libre en otra estantería. Reúne cuatro espíritus iguales para despejarla. En el salón de baile, empareja a los bailarines que tengan el mismo símbolo. Para activar o desactivar los recordatorios, abre el reto diario desde Mundos.",
      "shop": "Monedas y pase anual sin anuncios",
      "coins": "Con la actualización del Observatorio, puedes ganar monedas al completar niveles y retos diarios. Úsalas para conseguir ayuda, acceder antes a los niveles o elegir espíritus, atuendos, estelas y transeúntes. Toca el carrito del menú principal para ver los paquetes de monedas y los precios en tu moneda local.",
      "subscription": "El pase anual elimina los anuncios. Con la actualización, también incluye pistas ilimitadas cuando están disponibles, tres mezclas por nivel de campaña, tres imanes por nivel del Observatorio y un 10 % de descuento en artículos decorativos. La suscripción se renueva cada año. Puedes gestionar o cancelar la renovación en los ajustes de tu cuenta de Apple.",
      "restore": "Restaurar las compras",
      "restoreText": "En la tienda, elige «{Restaurar compras}» con la cuenta de Apple que usaste para suscribirte. Así recuperarás una suscripción activa. Apple no restaura los paquetes de monedas consumibles.",
      "sync": "Conéctate a internet e inicia sesión con la misma cuenta de iCloud para sincronizar tu saldo, los artículos decorativos adquiridos y los niveles desbloqueados con monedas. Si hay un pago pendiente, vuelve a abrir el juego antes de repetir la compra. Tu progreso y los atuendos elegidos se guardan en el dispositivo.",
      "privacyLink": "Consulta la {política de privacidad de Hauntlets} para conocer cómo se gestionan los datos del juego, los anuncios y las compras.",
      "contact": "Contactar con el equipo de soporte",
      "help": "Si ves «{Contactar al creador}» en Ajustes, puedes usar esta opción para enviar un comentario. Si quieres recibir una respuesta, escríbenos por correo electrónico. Indica el modelo del dispositivo, el mundo y el nivel, y describe brevemente qué ha ocurrido. {Escribir al equipo de soporte}.",
      "privacyTitle": "Política de privacidad de Hauntlets",
      "privacyDescription": "Cómo trata Hauntlets los datos de progreso, monedas, anuncios, compras y mensajes opcionales.",
      "updated": "Actualizada el 27 de diciembre de 2026",
      "data": "Datos del juego y compras",
      "local": "Puedes jugar a Hauntlets sin crear una cuenta. Tu progreso, ajustes, álbum e historial de retos se guardan en el dispositivo. El juego usa las horas de apertura recientes para programar recordatorios locales. Estos datos no se envían al desarrollador.",
      "wallet": "Hauntlets guarda el monedero en el llavero del dispositivo. Cuando iCloud está disponible, el juego utiliza tu base de datos privada para sincronizar el saldo, las compras decorativas y los niveles desbloqueados con monedas. Los identificadores de compra y los registros de recompensas y gastos evitan que se abonen monedas por duplicado. La partida actual y los atuendos elegidos se guardan en el dispositivo.",
      "apple": "Apple gestiona los pagos y las renovaciones. Hauntlets verifica las compras en el dispositivo mediante StoreKit. El desarrollador no recibe los datos de tu tarjeta ni el historial de transacciones. Consulta la {política de privacidad de Apple}.",
      "ads": "Publicidad y seguimiento",
      "google": "Hauntlets utiliza Google Mobile Ads y la plataforma de Google para gestionar el consentimiento. El juego solicita {anuncios limitados} y desactiva la personalización y el identificador propio del editor de Google. No solicita acceso al identificador publicitario de Apple ni a la ubicación del dispositivo. Google puede estimar la ubicación aproximada a partir de tu dirección IP y tratar identificadores del dispositivo, interacciones con el juego y los anuncios, informes de fallos y datos de rendimiento. Estos datos ayudan a mostrar y medir los anuncios, gestionar el consentimiento, prevenir el fraude y mejorar los servicios. Consulta {cómo utiliza Google los datos de las aplicaciones asociadas} y su {política de privacidad}.",
      "choices": "Opciones de privacidad y conservación",
      "retention": "Google muestra una solicitud de consentimiento cuando es necesario. Para revisar tus preferencias, abre «{Privacidad de anuncios}» en Ajustes si está disponible. Gestiona los recordatorios desde el reto diario. Al eliminar el juego puedes perder el progreso local. Las copias de seguridad y los datos del llavero y de iCloud pueden permanecer guardados. Apple y Google explican sus plazos de conservación en sus políticas de privacidad.",
      "feedback": "Mensajes opcionales al desarrollador",
      "browser": "Al elegir «Contactar al creador» en Ajustes, se abre una página independiente en tu navegador. El enlace incluye el código del juego y el idioma seleccionado. El juego no adjunta tu correo electrónico, identificadores del dispositivo, registros ni progreso.",
      "send": "Al tocar «Enviar», prosquant.com recibe tu mensaje y el código del juego. Los usamos para investigar problemas y estudiar sugerencias, y los conservamos hasta 30 días. No incluyas datos personales. No utilizamos los mensajes para publicidad ni seguimiento.",
      "hosting": "Los servidores de alojamiento y recepción tratan datos de red para entregar las solicitudes. GitHub Pages se rige por la {declaración de privacidad de GitHub}.",
      "contacts": "Contacto",
      "questions": "Si tienes preguntas o solicitudes sobre privacidad, utiliza la {página de soporte de Hauntlets}."
    },
    "de": {
      "skip": "Zum Inhalt",
      "support": "Support",
      "work": "Projekte",
      "privacy": "Datenschutz",
      "home": "Startseite",
      "navigation": "Hauptnavigation",
      "title": "Hauntlets: Geister sortieren",
      "about": "So sortierst du Geister, nutzt Münzen und stellst dein Hauntlets-Abo auf dem iPhone oder iPad wieder her.",
      "pageTitle": "Spiel und Support",
      "view": "Bild des Geistes auf dem Balkon ansehen",
      "alt": "Ein lächelnder Geist auf einem von Laternen beleuchteten Balkon",
      "intro": "Finde für jeden Geist einen Platz zum Spuken. Versammle gleiche Geister auf mondhellen Balkonen, bilde Tanzpaare im Ballsaal und fülle dein Album.",
      "store": "Im {App Store} für iPhone und iPad erhältlich.",
      "how": "Geister sortieren",
      "play": "Tippe auf einen Geist und dann auf einen freien Platz auf einer anderen Ablage. Vier gleiche Geister machen die Ablage frei. Im Ballsaal gehören Tänzer mit gleichen Symbolen zusammen. Um Erinnerungen ein- oder auszuschalten, öffne die tägliche Herausforderung unter „Welten“.",
      "shop": "Münzen und Jahrespass ohne Werbung",
      "coins": "Mit dem Update zur Sternwarte kannst du in Leveln und täglichen Herausforderungen Münzen verdienen. Nutze sie für Spielhilfen, früheren Zugang zu Leveln oder neue Geister, Outfits, Leuchtspuren und Passanten. Tippe im Hauptmenü auf den Einkaufswagen, um Münzpakete und Preise in deiner Währung zu sehen.",
      "subscription": "Mit dem Jahrespass spielst du ohne Werbung. Mit dem Update erhältst du außerdem unbegrenzt Hinweise, wo sie verfügbar sind. Du kannst pro Kampagnenlevel dreimal mischen, pro Level in der Sternwarte drei Magnete nutzen und sparst 10 % bei kosmetischen Artikeln. Das Abo verlängert sich jährlich. Du kannst die Verlängerung in den Einstellungen deines Apple Accounts verwalten oder kündigen.",
      "restore": "Käufe wiederherstellen",
      "restoreText": "Melde dich mit dem Apple Account an, mit dem du das Abo abgeschlossen hast. Wähle im Shop „{Käufe wiederherstellen}“, um ein aktives Abo wiederherzustellen. Einzelne verbrauchbare Münzpakete stellt Apple nicht wieder her.",
      "sync": "Verbinde dich mit dem Internet und melde dich beim selben iCloud-Account an, um Guthaben, gekaufte Designs und mit Münzen freigeschaltete Level zu synchronisieren. Falls eine Zahlung aussteht, öffne das Spiel erneut, bevor du den Kauf wiederholst. Spielfortschritt und gewählte Outfits bleiben auf deinem Gerät.",
      "privacyLink": "Mehr zu Spieldaten, Werbung und Käufen erfährst du in der {Datenschutzerklärung von Hauntlets}.",
      "contact": "Support kontaktieren",
      "help": "Wenn du in den Einstellungen „{Entwickler kontaktieren}“ siehst, kannst du dort Feedback senden. Wenn du eine Antwort möchtest, schreibe uns per E-Mail. Nenne dein Gerätemodell, die Welt und das Level und beschreibe kurz, was passiert ist. {E-Mail an den Support}.",
      "privacyTitle": "Datenschutzerklärung von Hauntlets",
      "privacyDescription": "Wie Hauntlets mit Daten zu Spielfortschritt, Münzen, Werbung, Käufen und freiwilligen Nachrichten umgeht.",
      "updated": "Aktualisiert am 27. Dezember 2026",
      "data": "Spieldaten und Käufe",
      "local": "Du kannst Hauntlets ohne Registrierung spielen. Fortschritt, Einstellungen, Album und bisherige Herausforderungen bleiben auf deinem Gerät. Anhand deiner letzten Spielzeiten plant die App lokale Erinnerungen. Diese Daten werden nicht an den Entwickler gesendet.",
      "wallet": "Hauntlets speichert deine Geldbörse im Schlüsselbund des Geräts. Wenn iCloud verfügbar ist, synchronisiert die App über deine private Datenbank Guthaben, gekaufte Designs und mit Münzen freigeschaltete Level. Kaufkennungen und Aufzeichnungen zu Belohnungen und Ausgaben verhindern doppelte Gutschriften. Deine aktuelle Partie und die ausgewählten Outfits bleiben auf dem Gerät.",
      "apple": "Apple wickelt Zahlungen und Aboverlängerungen ab. Hauntlets prüft Käufe auf deinem Gerät mit StoreKit. Der Entwickler erhält weder Kartendaten noch Transaktionsdaten. Weitere Informationen findest du in der {Datenschutzerklärung von Apple}.",
      "ads": "Werbung und Tracking",
      "google": "Hauntlets verwendet Google Mobile Ads und die Google User Messaging Platform. Die App fordert {eingeschränkte Anzeigen} an und deaktiviert die Personalisierung und die Publisher-eigene Kennung von Google. Sie fordert keinen Zugriff auf die Werbe-ID von Apple oder den Gerätestandort an. Google kann den ungefähren Standort anhand der IP-Adresse ermitteln und Gerätekennungen, Interaktionen mit der App und Anzeigen sowie Absturz- und Leistungsdaten verarbeiten. Das dient der Auslieferung und Messung von Werbung, der Verwaltung von Einwilligungen, der Betrugsprävention und der Verbesserung der Dienste. Weitere Informationen findest du unter {Datenverwendung durch Google in Partner-Apps} und in der {Datenschutzerklärung von Google}.",
      "choices": "Datenschutzeinstellungen und Speicherdauer",
      "retention": "Bei Bedarf zeigt Google eine Einwilligungsabfrage. Deine Auswahl kannst du unter „{Datenschutz für Werbung}“ in den Einstellungen ändern, sofern verfügbar. Erinnerungen verwaltest du in der täglichen Herausforderung. Wenn du die App löschst, kann der lokale Fortschritt verloren gehen. Backups, Schlüsselbund- und iCloud-Daten können erhalten bleiben. Apple und Google erläutern die Speicherdauer in ihren Datenschutzerklärungen.",
      "feedback": "Freiwillige Nachrichten an den Entwickler",
      "browser": "Mit „Entwickler kontaktieren“ in den Einstellungen öffnest du eine separate Seite im Browser. Der Link enthält den Spielcode und die gewählte Sprache. Die App übermittelt keine E-Mail-Adresse, Gerätekennungen, Protokolle oder Spielfortschritte.",
      "send": "Wenn du auf „Senden“ tippst, erhält prosquant.com deine Nachricht und den Spielcode. Wir nutzen sie, um Probleme zu untersuchen und Vorschläge zu prüfen, und speichern sie bis zu 30 Tage. Bitte gib keine persönlichen Daten an. Feedback wird nicht für Werbung oder Tracking verwendet.",
      "hosting": "Die beteiligten Server verarbeiten Netzwerkdaten zur Übermittlung der Anfragen. Für GitHub Pages gilt die {Datenschutzerklärung von GitHub}.",
      "contacts": "Kontakt",
      "questions": "Bei Fragen oder Anliegen zum Datenschutz nutze die {Supportseite von Hauntlets}."
    },
    "fr": {
      "skip": "Aller au contenu",
      "support": "Assistance",
      "work": "Projets",
      "privacy": "Confidentialité",
      "home": "Accueil",
      "navigation": "Navigation principale",
      "title": "Hauntlets : Triez les esprits",
      "about": "Comment trier les esprits, utiliser les pièces et restaurer votre abonnement Hauntlets sur iPhone et iPad.",
      "pageTitle": "Jeu et assistance",
      "view": "Voir le fantôme au balcon",
      "alt": "Un fantôme souriant accoudé à un balcon éclairé par des lanternes",
      "intro": "À chaque fantôme son petit coin à hanter. Réunissez les esprits identiques sur les balcons au clair de lune, formez des couples dans la salle de bal et complétez votre album.",
      "store": "Disponible sur l’{App Store} pour iPhone et iPad.",
      "how": "Trier les esprits",
      "play": "Touchez un esprit, puis une place libre sur une autre étagère. Réunissez quatre esprits identiques pour libérer l’étagère. Dans la salle de bal, associez les danseurs qui portent le même symbole. Pour activer ou désactiver les rappels, ouvrez le défi quotidien depuis l’écran Mondes.",
      "shop": "Pièces et pass annuel sans pub",
      "coins": "Avec la mise à jour de l’Observatoire, vous pouvez gagner des pièces en terminant des niveaux et des défis quotidiens. Dépensez-les pour obtenir de l’aide, accéder plus tôt à un niveau ou choisir des esprits, des tenues, des traînées et des passants. Touchez le panier du menu principal pour voir les lots de pièces et les prix dans votre devise.",
      "subscription": "Le pass annuel supprime la publicité. Avec la mise à jour, il donne aussi accès à des indices illimités lorsqu’ils sont disponibles, à trois mélanges par niveau de la campagne, à trois aimants par niveau de l’Observatoire et à une remise de 10 % sur les articles décoratifs. L’abonnement se renouvelle chaque année. Vous pouvez gérer ou annuler le renouvellement dans les réglages de votre compte Apple.",
      "restore": "Restaurer les achats",
      "restoreText": "Dans la boutique, choisissez « {Restaurer les achats} » avec le compte Apple utilisé pour vous abonner. Cette option rétablit un abonnement actif. Apple ne restaure pas les lots de pièces consommables.",
      "sync": "Connectez-vous à Internet et utilisez le même compte iCloud pour synchroniser votre solde, vos achats décoratifs et les niveaux débloqués avec des pièces. Si un paiement est en attente, rouvrez le jeu avant de réessayer. Votre progression et les tenues choisies restent sur votre appareil.",
      "privacyLink": "Consultez la {politique de confidentialité de Hauntlets} pour en savoir plus sur les données du jeu, la publicité et les achats.",
      "contact": "Contacter l’assistance",
      "help": "Si l’option « {Contacter le studio} » apparaît dans Réglages, vous pouvez l’utiliser pour envoyer un commentaire. Pour recevoir une réponse, écrivez-nous par e-mail en précisant votre modèle d’appareil, le monde, le niveau et ce qui s’est passé. {Écrire à l’assistance}.",
      "privacyTitle": "Politique de confidentialité de Hauntlets",
      "privacyDescription": "Comment Hauntlets traite les données relatives à votre progression, aux pièces, à la publicité, aux achats et aux messages facultatifs.",
      "updated": "Mise à jour le 27 décembre 2026",
      "data": "Données de jeu et achats",
      "local": "Vous pouvez jouer à Hauntlets sans créer de compte. Votre progression, vos réglages, votre album et l’historique des défis restent sur votre appareil. Le jeu utilise les heures d’ouverture récentes pour programmer les rappels locaux. Ces données ne sont pas transmises au développeur.",
      "wallet": "Hauntlets enregistre votre portefeuille dans le trousseau de l’appareil. Lorsque iCloud est disponible, le jeu utilise votre base de données privée pour synchroniser le solde, les achats décoratifs et les niveaux débloqués avec des pièces. Les identifiants d’achat et l’historique des récompenses et des dépenses évitent les doubles crédits. La partie en cours et les tenues choisies restent sur l’appareil.",
      "apple": "Apple traite les paiements et les renouvellements d’abonnement. Hauntlets vérifie les achats sur votre appareil avec StoreKit. Le développeur ne reçoit ni coordonnées bancaires ni relevés de transactions. Consultez la {politique de confidentialité d’Apple}.",
      "ads": "Publicité et suivi",
      "google": "Hauntlets utilise Google Mobile Ads et la plateforme de gestion du consentement de Google. Le jeu demande des {annonces limitées} et désactive la personnalisation et l’identifiant propriétaire de l’éditeur fourni par Google. Il ne demande pas l’accès à l’identifiant publicitaire Apple ni à la position de l’appareil. Google peut estimer votre position approximative à partir de votre adresse IP et traiter les identifiants de l’appareil, les interactions avec le jeu et les annonces, les rapports de plantage et les données de performance. Ces données servent à diffuser et mesurer les annonces, gérer le consentement, prévenir la fraude et améliorer les services. Consultez les informations sur {l’utilisation des données des applications partenaires par Google} et les {règles de confidentialité de Google}.",
      "choices": "Choix de confidentialité et conservation",
      "retention": "Google affiche une demande de consentement si nécessaire. Pour revoir vos choix, ouvrez « {Confidentialité des annonces} » dans Réglages lorsque cette option est disponible. Gérez les rappels depuis le défi quotidien. La suppression du jeu peut effacer votre progression locale. Les sauvegardes, les données du trousseau et celles d’iCloud peuvent subsister. Apple et Google précisent leurs durées de conservation dans leurs politiques de confidentialité.",
      "feedback": "Messages facultatifs au développeur",
      "browser": "L’option « Contacter le studio » dans Réglages ouvre une page distincte dans votre navigateur. Le lien comprend le code du jeu et la langue choisie. Le jeu n’y ajoute pas votre adresse e-mail, les identifiants de l’appareil, les journaux ou votre progression.",
      "send": "Lorsque vous touchez « Envoyer », prosquant.com reçoit votre message et le code du jeu. Nous les utilisons pour analyser les problèmes et étudier vos suggestions. Nous les conservons pendant 30 jours au maximum. Évitez toute information personnelle. Ces messages ne servent ni à la publicité ni au suivi.",
      "hosting": "Les serveurs d’hébergement et de réception traitent des données réseau pour acheminer les requêtes. GitHub Pages est soumis à la {déclaration de confidentialité de GitHub}.",
      "contacts": "Contact",
      "questions": "Pour toute question ou demande relative à la confidentialité, consultez la {page d’assistance de Hauntlets}."
    }
  };
  const requested = new URLSearchParams(location.search).get('lang');
  const language = [requested, ...(navigator.languages || []), navigator.language]
    .map(tag => (tag || '').trim().toLowerCase().split(/[-_]/)[0])
    .find(code => code === 'en' || Object.prototype.hasOwnProperty.call(messages, code)) || 'en';
  const copy = messages[language];

  if (copy) {
    document.documentElement.lang = language;
    for (const node of document.querySelectorAll('[data-copy]')) {
      // Braces translate the labels of the existing links, buttons and strong
      // elements in order. Keep their markup and destinations in the HTML.
      const parts = copy[node.dataset.copy].split(/\{([^{}]+)\}/);
      const children = Array.from(node.children);
      if (parts.length !== 2 * children.length + 1) continue;
      node.replaceChildren(...parts.map((text, i) => {
        if (i % 2 === 0) return text;
        const child = children[(i-1)/2];
        child.textContent = text;
        return child;
      }));
    }
    const cover = document.querySelector('.peekweave-cover');
    document.querySelector('.primary-nav').setAttribute('aria-label', copy.navigation);
    document.querySelector('meta[name="description"]').content = cover ? copy.about : copy.privacyDescription;
    document.title = cover ? copy.title + ' — ' + copy.pageTitle : copy.privacyTitle;
    if (cover) {
      cover.alt = copy.alt;
      cover.parentElement.setAttribute('aria-label', copy.view);
    }
  }

  // Keep a visitor's language across Support and Privacy, preserving anchors.
  for (const link of document.querySelectorAll('a[href^="hauntlets-"]')) {
    const url = new URL(link.href);
    url.searchParams.set('lang', language);
    link.href = url.href;
  }
})();
