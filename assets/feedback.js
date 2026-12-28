(() => {
 'use strict';
 const messages = {
  en: ['Contact developer','Message','Send','Only your message and the game name are saved, for up to 30 days. Please leave out personal details. For a reply, use Support.','Sending…','Sent','Could not confirm delivery. Your text is still here. Try again later.','Enter a message of up to 2,000 characters.','Support','Privacy'],
  ru: ['Написать разработчику','Сообщение','Отправить','Храним только текст и код игры до 30 дней. Не указывайте личные данные. Если нужен ответ, обратитесь в поддержку.','Отправляем…','Отправлено','Не удалось подтвердить отправку. Текст остался в форме. Попробуйте позже.','Введите сообщение до 2000 символов.','Поддержка','Конфиденциальность'],
  es: ['Escribir al desarrollador','Mensaje','Enviar','Solo guardamos el mensaje y el código del juego durante un máximo de 30 días. No incluyas datos personales. Para recibir una respuesta, contacta con Soporte.','Enviando…','Enviado','No se pudo confirmar el envío. El texto sigue aquí. Inténtalo más tarde.','Escribe hasta 2000 caracteres.','Soporte','Privacidad'],
  de: ['Entwickler kontaktieren','Nachricht','Senden','Wir speichern nur die Nachricht und das Spielkürzel für bis zu 30 Tage. Bitte keine persönlichen Daten angeben. Für eine Antwort wende dich an den Support.','Wird gesendet…','Gesendet','Versand nicht bestätigt. Der Text ist noch da. Bitte später erneut versuchen.','Bitte eine Nachricht mit bis zu 2000 Zeichen eingeben.','Support','Datenschutz'],
  fr: ['Écrire au développeur','Message','Envoyer','Seuls le message et le code du jeu sont conservés pendant 30 jours maximum. Évitez les données personnelles. Pour une réponse, contactez l’assistance.','Envoi…','Envoyé','Envoi non confirmé. Votre texte est toujours là. Réessayez plus tard.','Saisissez un message de 2 000 caractères maximum.','Assistance','Confidentialité']
 };
 const query = new URLSearchParams(location.search);
 const requested = ['whimbolt','hauntlets','tilemigo'].includes(query.get('game')) ? query.get('lang') : null;
 const locale = requested && Object.hasOwn(messages,requested) ? requested : navigator.language.split('-')[0].toLowerCase();
 const lang = Object.hasOwn(messages,locale) ? locale : 'en';
 const [title, label, submit, hint, sending, sent, failed, empty, support, privacy] = messages[lang];
 // Add another game only when its support and policy pages are ready.
 const games = {whimbolt:'Whimbolt',zipcritters:'ZipCritters',hauntlets:'Hauntlets',tilemigo:'Tilemigo'};
 const $ = id => document.getElementById(id);
 const form = $('feedback'), field = $('message'), send = $('send'), status = $('status');
 document.documentElement.lang = lang;
 document.title = $('heading').textContent = title;
 $('prompt').textContent = label;
 $('hint').textContent = hint;
 $('support').textContent = support;
 $('policy').textContent = privacy;
 const game = new URLSearchParams(location.search).get('game');
 if (!Object.hasOwn(games,game)) {
  form.hidden = true;
  $('support').href = 'support.html';
  return;
 }
 $('game').textContent = games[game];
 $('support').href = game+'-support.html'+((game==='whimbolt'||game==='hauntlets'||game==='tilemigo')?'?lang='+lang+'#contact':'');
 $('policy').href = game+'-privacy.html'+((game==='whimbolt'||game==='hauntlets'||game==='tilemigo')?'?lang='+lang:'');
 send.textContent = submit;
 send.disabled = false;
 const count = () => {
  const n = Array.from(field.value).length;
  $('count').textContent = n+' / 2000';
  $('count').classList.toggle('over',n>2000);
  status.textContent = '';
 };
 field.addEventListener('input',count);
 count();
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled) return;
  const message = field.value.trim();
  if (!message || Array.from(field.value).length > 2000) {
   status.dataset.state = 'error';
   status.textContent = empty;
   field.focus();
   return;
  }
  send.disabled = field.readOnly = true;
  send.textContent = sending;
  status.textContent = '';
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),12000);
  try {
   const response = await fetch('https://prosquant.com/api/game-feedback',{
    method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit',
    cache:'no-store', referrerPolicy:'no-referrer', redirect:'error',
    body:JSON.stringify({game,message}), signal:controller.signal
   });
   if (response.status !== 201 || (await response.json()).saved !== true) throw Error();
   form.hidden = true;
   field.value = '';
   status.dataset.state = 'sent';
   status.textContent = sent;
  } catch {
   status.dataset.state = 'error';
   status.textContent = failed;
   send.disabled = field.readOnly = false;
   send.textContent = submit;
  } finally {
   clearTimeout(timeout);
  }
 });
})();
