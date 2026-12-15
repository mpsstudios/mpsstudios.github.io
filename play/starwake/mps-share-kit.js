/*! MPS Share Kit v1.0.2 — M.P.S. Studios (c) 2026. Shared by every M.P.S. game.
 * Result card · "Make a video" clip · challenge link · daily puzzle · slow-motion finale ·
 * invite gift (Play Install Referrer) · analytics events.
 * Plain browser script (no modules) so it drops into any WebView game: <script src="mps-share-kit.js">.
 * Optional: vendor/mp4-muxer.min.js (MIT) loaded before it, for MP4 clips via WebCodecs.
 * Public API: window.MPSShare (see README.md).
 */
(function (root) {
  'use strict';
  var VERSION = '1.0.2';
  var I18N = {"en":{"play_too":"Play it too!","share":"Share","make_video":"Make a video","making_video":"Making your video…","video_ready":"Your video is ready!","video_unsupported":"Video isn't supported on this device.","challenge":"Challenge a friend","challenge_text":"Can you beat me in {title}? Play this level:","continue_play":"Continue on Google Play","daily":"Daily puzzle #{n}","streak":"Streak","best":"Best","welcome_gift":"Welcome gift for coming from a friend's link!","first_share":"Thanks for sharing! Here's a small gift.","in_app":"This is in the app","in_app_body":"Get the free app on Google Play to use this.","search_on_play":"Search “{title}” on Google Play","link_copied":"Link copied!","saved":"Saved to your downloads","challenged":"A friend challenged you!","score":"Score","moves":"Moves","time":"Time","level":"Level","share_failed":"Couldn't share. Please try again.","close":"Close"},"el":{"play_too":"Παίξε κι εσύ!","share":"Κοινοποίηση","make_video":"Φτιάξε βίντεο","making_video":"Φτιάχνω το βίντεό σου…","video_ready":"Το βίντεό σου είναι έτοιμο!","video_unsupported":"Η συσκευή δεν υποστηρίζει βίντεο.","challenge":"Προκάλεσε έναν φίλο","challenge_text":"Μπορείς να με νικήσεις στο {title}; Παίξε αυτό το επίπεδο:","continue_play":"Συνέχισε στο Google Play","daily":"Γρίφος της ημέρας #{n}","streak":"Σερί","best":"Ρεκόρ","welcome_gift":"Δώρο καλωσορίσματος, γιατί ήρθες από τον σύνδεσμο ενός φίλου!","first_share":"Ευχαριστούμε που το μοιράστηκες! Ένα μικρό δώρο για σένα.","in_app":"Αυτό υπάρχει στην εφαρμογή","in_app_body":"Κατέβασε τη δωρεάν εφαρμογή από το Google Play για να το χρησιμοποιήσεις.","search_on_play":"Αναζήτησε «{title}» στο Google Play","link_copied":"Ο σύνδεσμος αντιγράφηκε!","saved":"Αποθηκεύτηκε στις λήψεις","challenged":"Ένας φίλος σε προκάλεσε!","score":"Πόντοι","moves":"Κινήσεις","time":"Χρόνος","level":"Επίπεδο","share_failed":"Δεν έγινε η κοινοποίηση. Δοκίμασε ξανά.","close":"Κλείσιμο"},"es":{"play_too":"¡Juega tú también!","share":"Compartir","make_video":"Crear vídeo","making_video":"Creando tu vídeo…","video_ready":"¡Tu vídeo está listo!","video_unsupported":"Este dispositivo no admite vídeo.","challenge":"Reta a un amigo","challenge_text":"¿Puedes ganarme en {title}? Juega este nivel:","continue_play":"Continuar en Google Play","daily":"Puzle diario #{n}","streak":"Racha","best":"Récord","welcome_gift":"¡Regalo de bienvenida por llegar desde el enlace de un amigo!","first_share":"¡Gracias por compartir! Aquí tienes un pequeño regalo.","in_app":"Esto está en la app","in_app_body":"Descarga la app gratis en Google Play para usarlo.","search_on_play":"Busca «{title}» en Google Play","link_copied":"¡Enlace copiado!","saved":"Guardado en descargas","challenged":"¡Un amigo te ha retado!","score":"Puntos","moves":"Movimientos","time":"Tiempo","level":"Nivel","share_failed":"No se pudo compartir. Inténtalo de nuevo.","close":"Cerrar"},"pt-BR":{"play_too":"Jogue você também!","share":"Compartilhar","make_video":"Criar vídeo","making_video":"Criando seu vídeo…","video_ready":"Seu vídeo está pronto!","video_unsupported":"Este aparelho não suporta vídeo.","challenge":"Desafie um amigo","challenge_text":"Consegue me vencer em {title}? Jogue esta fase:","continue_play":"Continuar no Google Play","daily":"Desafio diário #{n}","streak":"Sequência","best":"Recorde","welcome_gift":"Presente de boas-vindas por vir pelo link de um amigo!","first_share":"Obrigado por compartilhar! Aqui vai um presentinho.","in_app":"Isso está no app","in_app_body":"Baixe o app grátis no Google Play para usar.","search_on_play":"Pesquise “{title}” no Google Play","link_copied":"Link copiado!","saved":"Salvo nos downloads","challenged":"Um amigo desafiou você!","score":"Pontos","moves":"Jogadas","time":"Tempo","level":"Fase","share_failed":"Não foi possível compartilhar. Tente de novo.","close":"Fechar"},"fr":{"play_too":"Joue toi aussi !","share":"Partager","make_video":"Créer une vidéo","making_video":"Création de ta vidéo…","video_ready":"Ta vidéo est prête !","video_unsupported":"Cet appareil ne prend pas en charge la vidéo.","challenge":"Défie un ami","challenge_text":"Tu peux me battre à {title} ? Joue ce niveau :","continue_play":"Continuer sur Google Play","daily":"Puzzle du jour #{n}","streak":"Série","best":"Record","welcome_gift":"Cadeau de bienvenue pour être venu via le lien d'un ami !","first_share":"Merci d'avoir partagé ! Voici un petit cadeau.","in_app":"C'est dans l'appli","in_app_body":"Télécharge l'appli gratuite sur Google Play pour l'utiliser.","search_on_play":"Cherche « {title} » sur Google Play","link_copied":"Lien copié !","saved":"Enregistré dans les téléchargements","challenged":"Un ami t'a lancé un défi !","score":"Score","moves":"Coups","time":"Temps","level":"Niveau","share_failed":"Partage impossible. Réessaie.","close":"Fermer"},"de":{"play_too":"Spiel du auch!","share":"Teilen","make_video":"Video erstellen","making_video":"Dein Video wird erstellt …","video_ready":"Dein Video ist fertig!","video_unsupported":"Dieses Gerät unterstützt kein Video.","challenge":"Fordere einen Freund heraus","challenge_text":"Schlägst du mich in {title}? Spiel dieses Level:","continue_play":"Weiter bei Google Play","daily":"Tagesrätsel #{n}","streak":"Serie","best":"Rekord","welcome_gift":"Willkommensgeschenk, weil du über den Link eines Freundes gekommen bist!","first_share":"Danke fürs Teilen! Hier ist ein kleines Geschenk.","in_app":"Das gibt es in der App","in_app_body":"Hol dir die kostenlose App bei Google Play, um das zu nutzen.","search_on_play":"Suche „{title}“ bei Google Play","link_copied":"Link kopiert!","saved":"In Downloads gespeichert","challenged":"Ein Freund fordert dich heraus!","score":"Punkte","moves":"Züge","time":"Zeit","level":"Level","share_failed":"Teilen fehlgeschlagen. Versuch es noch einmal.","close":"Schließen"},"it":{"play_too":"Gioca anche tu!","share":"Condividi","make_video":"Crea video","making_video":"Sto creando il tuo video…","video_ready":"Il tuo video è pronto!","video_unsupported":"Questo dispositivo non supporta i video.","challenge":"Sfida un amico","challenge_text":"Riesci a battermi a {title}? Gioca questo livello:","continue_play":"Continua su Google Play","daily":"Puzzle del giorno #{n}","streak":"Serie","best":"Record","welcome_gift":"Regalo di benvenuto perché sei arrivato dal link di un amico!","first_share":"Grazie per aver condiviso! Ecco un piccolo regalo.","in_app":"Questo è nell'app","in_app_body":"Scarica l'app gratuita da Google Play per usarlo.","search_on_play":"Cerca «{title}» su Google Play","link_copied":"Link copiato!","saved":"Salvato nei download","challenged":"Un amico ti ha sfidato!","score":"Punti","moves":"Mosse","time":"Tempo","level":"Livello","share_failed":"Impossibile condividere. Riprova.","close":"Chiudi"},"ru":{"play_too":"Сыграй и ты!","share":"Поделиться","make_video":"Сделать видео","making_video":"Создаём твоё видео…","video_ready":"Твоё видео готово!","video_unsupported":"Это устройство не поддерживает видео.","challenge":"Брось вызов другу","challenge_text":"Сможешь обыграть меня в {title}? Пройди этот уровень:","continue_play":"Продолжить в Google Play","daily":"Головоломка дня №{n}","streak":"Серия","best":"Рекорд","welcome_gift":"Приветственный подарок за переход по ссылке друга!","first_share":"Спасибо, что делишься! Вот небольшой подарок.","in_app":"Это есть в приложении","in_app_body":"Скачай бесплатное приложение в Google Play, чтобы этим пользоваться.","search_on_play":"Найди «{title}» в Google Play","link_copied":"Ссылка скопирована!","saved":"Сохранено в загрузках","challenged":"Друг бросил тебе вызов!","score":"Очки","moves":"Ходы","time":"Время","level":"Уровень","share_failed":"Не удалось поделиться. Попробуй ещё раз.","close":"Закрыть"},"tr":{"play_too":"Sen de oyna!","share":"Paylaş","make_video":"Video yap","making_video":"Videon hazırlanıyor…","video_ready":"Videon hazır!","video_unsupported":"Bu cihaz videoyu desteklemiyor.","challenge":"Arkadaşına meydan oku","challenge_text":"{title} oyununda beni geçebilir misin? Bu bölümü oyna:","continue_play":"Google Play'de devam et","daily":"Günün bulmacası #{n}","streak":"Seri","best":"Rekor","welcome_gift":"Bir arkadaşının bağlantısından geldiğin için hoş geldin hediyesi!","first_share":"Paylaştığın için teşekkürler! İşte küçük bir hediye.","in_app":"Bu özellik uygulamada var","in_app_body":"Kullanmak için ücretsiz uygulamayı Google Play'den indir.","search_on_play":"Google Play'de “{title}” ara","link_copied":"Bağlantı kopyalandı!","saved":"İndirilenlere kaydedildi","challenged":"Bir arkadaşın sana meydan okudu!","score":"Puan","moves":"Hamle","time":"Süre","level":"Bölüm","share_failed":"Paylaşılamadı. Tekrar dene.","close":"Kapat"},"pl":{"play_too":"Zagraj i ty!","share":"Udostępnij","make_video":"Zrób filmik","making_video":"Tworzę twój filmik…","video_ready":"Twój filmik jest gotowy!","video_unsupported":"To urządzenie nie obsługuje wideo.","challenge":"Rzuć wyzwanie znajomemu","challenge_text":"Pokonasz mnie w {title}? Zagraj w ten poziom:","continue_play":"Kontynuuj w Google Play","daily":"Zagadka dnia #{n}","streak":"Seria","best":"Rekord","welcome_gift":"Prezent powitalny za wejście z linku znajomego!","first_share":"Dzięki za udostępnienie! Oto mały prezent.","in_app":"To jest w aplikacji","in_app_body":"Pobierz darmową aplikację z Google Play, aby z tego korzystać.","search_on_play":"Wyszukaj „{title}” w Google Play","link_copied":"Link skopiowany!","saved":"Zapisano w pobranych","challenged":"Znajomy rzucił ci wyzwanie!","score":"Punkty","moves":"Ruchy","time":"Czas","level":"Poziom","share_failed":"Nie udało się udostępnić. Spróbuj ponownie.","close":"Zamknij"},"id":{"play_too":"Ayo main juga!","share":"Bagikan","make_video":"Buat video","making_video":"Sedang membuat videomu…","video_ready":"Videomu sudah siap!","video_unsupported":"Perangkat ini tidak mendukung video.","challenge":"Tantang teman","challenge_text":"Bisa kalahkan aku di {title}? Mainkan level ini:","continue_play":"Lanjut di Google Play","daily":"Teka-teki harian #{n}","streak":"Beruntun","best":"Rekor","welcome_gift":"Hadiah selamat datang karena kamu datang dari tautan teman!","first_share":"Terima kasih sudah berbagi! Ini hadiah kecil untukmu.","in_app":"Fitur ini ada di aplikasi","in_app_body":"Unduh aplikasi gratisnya di Google Play untuk memakainya.","search_on_play":"Cari “{title}” di Google Play","link_copied":"Tautan disalin!","saved":"Disimpan di unduhan","challenged":"Seorang teman menantangmu!","score":"Skor","moves":"Langkah","time":"Waktu","level":"Level","share_failed":"Gagal membagikan. Coba lagi.","close":"Tutup"},"ja":{"play_too":"あなたも遊ぼう！","share":"シェア","make_video":"動画を作る","making_video":"動画を作成中…","video_ready":"動画ができました！","video_unsupported":"この端末は動画に対応していません。","challenge":"友だちに挑戦","challenge_text":"{title}で私に勝てる？このレベルをプレイしてね：","continue_play":"Google Playで続ける","daily":"デイリーパズル #{n}","streak":"連続記録","best":"ベスト","welcome_gift":"友だちのリンクから来てくれたあなたにウェルカムギフト！","first_share":"シェアありがとう！小さなプレゼントです。","in_app":"これはアプリで使えます","in_app_body":"Google Playで無料アプリをダウンロードして使ってね。","search_on_play":"Google Playで「{title}」を検索","link_copied":"リンクをコピーしました！","saved":"ダウンロードに保存しました","challenged":"友だちから挑戦状が届きました！","score":"スコア","moves":"手数","time":"タイム","level":"レベル","share_failed":"シェアできませんでした。もう一度お試しください。","close":"閉じる"}};
  var LANGS = Object.keys(I18N);
  var SITE = 'https://mpsstudios.github.io/play/';
  var EVENTS = ['share_card', 'share_clip', 'challenge_link_create', 'referral_install', 'daily_puzzle_complete'];

  // ---------------------------------------------------------------- state / config
  var C = null;            // config after init()
  var session = { autoOffered: false };
  var memStore = {};

  function now() { return (C && C.now) ? C.now() : Date.now(); }
  function bridge() { return (C && C.nativeBridge) || root.MPSShareNative || null; }
  function isWeb() { return C ? !!C.web : !bridge(); }

  function storeKey() { return 'mps_sk_' + (C ? C.game : 'x'); }
  function load() {
    var k = storeKey();
    try { var s = root.localStorage.getItem(k); if (s) return JSON.parse(s); } catch (e) { if (memStore[k]) return JSON.parse(memStore[k]); }
    return memStore[k] ? JSON.parse(memStore[k]) : {};
  }
  function save(o) {
    var k = storeKey(), s = JSON.stringify(o);
    memStore[k] = s;
    try { root.localStorage.setItem(k, s); } catch (e) { /* private mode / blocked: memory only */ }
  }
  function patch(fn) { var o = load(); fn(o); save(o); return o; }

  // ---------------------------------------------------------------- i18n
  function pickLang(l) {
    l = String(l || '').replace('_', '-');
    if (I18N[l]) return l;
    var low = l.toLowerCase();
    if (low.indexOf('pt') === 0) return 'pt-BR';
    if (low === 'in' || low.indexOf('in-') === 0) return 'id'; // old Android code for Indonesian
    var base = low.split('-')[0];
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].toLowerCase() === base) return LANGS[i];
    return 'en';
  }
  function lang() {
    if (C && C.lang) return pickLang(typeof C.lang === 'function' ? C.lang() : C.lang);
    return pickLang((root.navigator && navigator.language) || 'en');
  }
  function t(key, vars) {
    var L = I18N[lang()] || I18N.en, s = (L && L[key] != null) ? L[key] : (I18N.en[key] != null ? I18N.en[key] : key);
    if (C && C.strings && C.strings[lang()] && C.strings[lang()][key] != null) s = C.strings[lang()][key];
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }

  // ---------------------------------------------------------------- analytics (app only, never on the web)
  function track(name, params) {
    params = params || {};
    if (isWeb()) return false;
    try {
      if (C && C.logEvent) { C.logEvent(name, params); return true; }
      var A = root.AndroidApp;
      if (A && A.logEvent) { A.logEvent(name, JSON.stringify(params)); return true; }
    } catch (e) { }
    return false;
  }

  // ---------------------------------------------------------------- dates (UTC)
  function utcDay(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayIndex(ymd) { var p = ymd.split('-'); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function today() { return utcDay(now()); }

  // ---------------------------------------------------------------- links
  var links = {
    web: function () { return SITE + C.game + '/'; },
    short: function () { return 'mpsstudios.github.io/play/' + C.game; },
    challenge: function (code) { return links.web() + '#c=' + encodeURIComponent(String(code)); },
    parseChallenge: function (hash) {
      hash = hash != null ? hash : (root.location ? root.location.hash : '');
      var m = /[#&]c=([^&]+)/.exec(hash || '');
      return m ? decodeURIComponent(m[1]) : null;
    },
    play: function (source, content) {
      var ref = 'utm_source=' + (source || 'share') + '&utm_content=' + (content || C.game);
      return 'https://play.google.com/store/apps/details?id=' + C.pkg + '&referrer=' + encodeURIComponent(ref);
    },
    openPlay: function (source) {
      var url = links.play(source || (isWeb() ? 'challenge' : 'share'));
      var b = bridge(), A = root.AndroidApp;
      try {
        if (b && b.openUrl) return b.openUrl(url);
        if (A && A.openUrl) return A.openUrl(url);
      } catch (e) { }
      if (root.open) root.open(url, '_blank', 'noopener');
    }
  };

  // ---------------------------------------------------------------- toast & small dialogs (premium look, never permanent)
  var STYLE_ID = 'mpssk-style';
  function css() {
    if (!root.document || document.getElementById(STYLE_ID)) return;
    var a = (C && C.colors && C.colors.accent) || '#ff7a18';
    var s = document.createElement('style'); s.id = STYLE_ID;
    s.textContent =
      '.mpssk-toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;z-index:2147483000;' +
      'background:rgba(20,18,30,.92);color:#fff;font:600 15px/1.3 system-ui,-apple-system,Roboto,sans-serif;padding:12px 18px;border-radius:16px;' +
      'box-shadow:0 8px 30px rgba(0,0,0,.35);max-width:86vw;text-align:center;transition:opacity .25s,transform .25s;pointer-events:none}' +
      '.mpssk-toast.on{opacity:1;transform:translate(-50%,0)}' +
      '.mpssk-dim{position:fixed;inset:0;background:rgba(10,8,20,.55);z-index:2147482999;display:flex;align-items:center;justify-content:center;animation:mpsskIn .2s}' +
      '.mpssk-box{background:#fff;color:#1d1b29;border-radius:24px;padding:24px 22px 18px;width:min(86vw,360px);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.4);font:16px/1.4 system-ui,-apple-system,Roboto,sans-serif}' +
      '.mpssk-box h3{margin:0 0 8px;font-size:20px}.mpssk-box p{margin:0 0 16px;color:#555}' +
      '.mpssk-btn{display:block;width:100%;min-height:48px;border:0;border-radius:14px;font:700 16px system-ui,-apple-system,Roboto,sans-serif;margin-top:10px;cursor:pointer}' +
      '.mpssk-btn.pri{background:' + a + ';color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.18)}.mpssk-btn.sec{background:#eeeaf5;color:#333}' +
      '.mpssk-busy{position:fixed;left:50%;top:calc(16px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;background:rgba(20,18,30,.9);color:#fff;' +
      'font:600 14px system-ui,-apple-system,Roboto,sans-serif;padding:10px 16px;border-radius:999px;pointer-events:none}' +
      '@keyframes mpsskIn{from{opacity:0}to{opacity:1}}';
    document.head.appendChild(s);
  }
  var toastTimer = null;
  function toast(msg, ms) {
    if (!root.document) return;
    css();
    var el = document.querySelector('.mpssk-toast');
    if (!el) { el = document.createElement('div'); el.className = 'mpssk-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg;
    requestAnimationFrame(function () { el.classList.add('on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('on'); }, ms || 2600);
  }
  function busy(msg) {
    css();
    var el = document.querySelector('.mpssk-busy');
    if (!msg) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.className = 'mpssk-busy'; document.body.appendChild(el); }
    el.textContent = msg;
  }
  function dialog(title, body, buttons) {
    css();
    var dim = document.createElement('div'); dim.className = 'mpssk-dim';
    var box = document.createElement('div'); box.className = 'mpssk-box';
    var h = document.createElement('h3'); h.textContent = title; box.appendChild(h);
    if (body) { var p = document.createElement('p'); p.textContent = body; box.appendChild(p); }
    function close() { dim.remove(); }
    buttons.forEach(function (b) {
      var btn = document.createElement('button'); btn.className = 'mpssk-btn ' + (b.primary ? 'pri' : 'sec'); btn.textContent = b.label;
      btn.setAttribute('data-mpssk', b.id || '');
      btn.onclick = function () { close(); if (b.onClick) b.onClick(); };
      box.appendChild(btn);
    });
    dim.onclick = function (e) { if (e.target === dim) close(); };
    dim.appendChild(box); document.body.appendChild(dim);
    return { close: close, el: dim };
  }

  // ---------------------------------------------------------------- rewards (invite gift + first share of the day)
  function reward(kind, info) {
    try { if (C.onReward) C.onReward(kind, info || {}); } catch (e) { }
  }
  function afterShare(what) {
    var d = today();
    var st = load();
    if (st.lastShareDay !== d) {
      patch(function (o) { o.lastShareDay = d; o.shares = (o.shares || 0) + 1; });
      reward('first_share', { what: what });
      if (C.rewardToasts !== false) toast(t('first_share'));
      return true;
    }
    patch(function (o) { o.shares = (o.shares || 0) + 1; });
    return false;
  }

  function parseQuery(q) {
    var o = {}; String(q || '').replace(/^\?/, '').split('&').forEach(function (kv) {
      if (!kv) return; var i = kv.indexOf('='); var k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? '' : kv.slice(i + 1);
      try { o[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { o[k] = v; }
    }); return o;
  }

  var referral = {
    // Reads the Play Install Referrer once (native side caches it). Gives the welcome gift once per install.
    check: function () {
      return new Promise(function (resolve) {
        if (isWeb()) return resolve(null);
        var st = load();
        if (st.refDone) return resolve(st.ref || null);
        var b = bridge();
        if (!b || !b.installReferrer) return resolve(null);
        var tries = 0;
        (function poll() {
          var raw = '';
          try { raw = b.installReferrer() || ''; } catch (e) { raw = ''; }
          if (raw === '' && tries++ < 20) return setTimeout(poll, 500); // native lookup still running
          var info = null;
          try { info = raw ? JSON.parse(raw) : null; } catch (e) { info = null; }
          var q = parseQuery(info && info.referrer);
          var src = q.utm_source || '';
          var res = { source: src, content: q.utm_content || '', medium: q.utm_medium || '', raw: (info && info.referrer) || '' };
          patch(function (o) { o.refDone = 1; o.ref = res; });
          if (raw && info && info.ok !== false && (src === 'challenge' || src === 'share')) {
            track('referral_install', { utm_source: src, utm_content: res.content, utm_medium: res.medium });
            patch(function (o) { o.welcomeGiven = 1; });
            reward('welcome', res);
            if (C.rewardToasts !== false) toast(t('welcome_gift'), 3500);
          }
          resolve(res);
        })();
      });
    }
  };

  // ---------------------------------------------------------------- native / web share plumbing
  function b64FromBytes(u8) {
    var s = '', CH = 0x8000;
    for (var i = 0; i < u8.length; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return root.btoa(s);
  }
  function blobBytes(blob) { return blob.arrayBuffer().then(function (ab) { return new Uint8Array(ab); }); }

  // Sends a file to the Android share sheet in 384 KB chunks (the JS bridge dislikes huge strings).
  function nativeShareFile(blob, fileName, mime, text) {
    var b = bridge();
    return blobBytes(blob).then(function (u8) {
      var id = b.begin(fileName);
      if (!id) throw new Error('begin failed');
      var CH = 384 * 1024;
      for (var i = 0; i < u8.length; i += CH) if (!b.append(id, b64FromBytes(u8.subarray(i, i + CH)))) throw new Error('append failed');
      if (!b.share(id, mime, text || '', t('share'))) throw new Error('share failed');
      return true;
    });
  }
  function webShareFile(blob, fileName, mime, text, url) {
    var nav = root.navigator;
    try {
      var file = new File([blob], fileName, { type: mime });
      if (nav && nav.canShare && nav.canShare({ files: [file] })) {
        return nav.share({ files: [file], text: text + (url ? ' ' + url : '') }).then(function () { return true; }, function (e) { return e && e.name === 'AbortError' ? false : download(); });
      }
    } catch (e) { }
    return Promise.resolve(download());
    function download() {
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fileName;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      copy((text || '') + (url ? ' ' + url : ''));
      toast(t('saved'));
      return true;
    }
  }
  function copy(s) { try { if (navigator.clipboard) navigator.clipboard.writeText(s); } catch (e) { } }
  function shareFile(blob, fileName, mime, text, url) {
    var full = (text || '') + (url ? '\n' + url : '');
    var b = bridge();
    if (b && b.begin) return nativeShareFile(blob, fileName, mime, full).catch(function () { toast(t('share_failed')); return false; });
    return webShareFile(blob, fileName, mime, text, url);
  }
  function shareText(text, url) {
    var b = bridge(), full = text + (url ? '\n' + url : '');
    if (b && b.shareText) { try { return Promise.resolve(!!b.shareText(full, t('share'))); } catch (e) { } }
    var A = root.AndroidApp;
    if (A && A.share) { try { A.share(full); return Promise.resolve(true); } catch (e) { } }
    if (root.navigator && navigator.share) return navigator.share({ text: text, url: url }).then(function () { return true; }, function () { return false; });
    copy(full); toast(t('link_copied')); return Promise.resolve(true);
  }

  // ---------------------------------------------------------------- 1. result card
  var logoImg = null;
  function getLogo() {
    if (logoImg) return Promise.resolve(logoImg);
    var src = C.logo;
    if (!src) return Promise.resolve(null);
    if (typeof src !== 'string') { logoImg = src; return Promise.resolve(src); }
    return new Promise(function (res) {
      var im = new Image(); im.onload = function () { logoImg = im; res(im); }; im.onerror = function () { res(null); }; im.src = src;
    });
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function fitText(g, s, maxW, size, weight, family) {
    var f = size;
    do { g.font = weight + ' ' + f + 'px ' + family; if (g.measureText(s).width <= maxW) break; f -= 2; } while (f > 14);
    return f;
  }
  var EMOJI_FONT = '"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';

  var card = {
    W: 1080, H: 1350,
    // o: {heading:'Level 42' | daily label, stats:[{label,value}], emoji:'🟩🟩🟨', subtitle:'', link:url}
    render: function (o) {
      o = o || {};
      var col = C.colors || {};
      var fam = C.font || 'system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif';
      var W = card.W, H = card.H;
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      return ready.then(getLogo).then(function (logo) {
        var bg = g.createLinearGradient(0, 0, W * 0.4, H);
        bg.addColorStop(0, col.bg1 || '#5b2cff'); bg.addColorStop(1, col.bg2 || '#ff3d8b');
        g.fillStyle = bg; g.fillRect(0, 0, W, H);
        // soft sparkles
        g.globalAlpha = 0.12; g.fillStyle = '#fff';
        for (var i = 0; i < 26; i++) { var sx = (i * 397) % W, sy = (i * 761) % H, sr = 6 + (i * 13) % 26; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill(); }
        g.globalAlpha = 1;
        // panel
        var px = 70, py = 330, pw = W - 140, ph = 700;
        g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 40; g.shadowOffsetY = 14;
        rr(g, px, py, pw, ph, 54); g.fillStyle = col.panel || 'rgba(255,255,255,.96)'; g.fill(); g.restore();
        // logo + title
        var ly = 70, ls = 190;
        if (logo) {
          g.save(); rr(g, W / 2 - ls / 2, ly, ls, ls, 44); g.clip(); g.drawImage(logo, W / 2 - ls / 2, ly, ls, ls); g.restore();
        }
        g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = col.title || '#fff';
        fitText(g, C.title, W - 160, 64, '800', fam);
        g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 12; g.fillText(C.title, W / 2, logo ? 312 : 230); g.restore();
        // heading
        var ink = col.text || '#1d1b29';
        g.fillStyle = col.accent || '#ff7a18';
        fitText(g, o.heading || '', pw - 80, 72, '900', fam); g.fillText(o.heading || '', W / 2, py + 120);
        if (o.subtitle) { g.fillStyle = '#6b6680'; fitText(g, o.subtitle, pw - 80, 40, '600', fam); g.fillText(o.subtitle, W / 2, py + 180); }
        // stats
        var stats = (o.stats || []).slice(0, 3), sy0 = py + (o.subtitle ? 230 : 190), cw = (pw - 60) / Math.max(1, stats.length);
        stats.forEach(function (s, k) {
          var cx = px + 30 + cw * k, cy = sy0;
          rr(g, cx + 10, cy, cw - 20, 180, 30); g.fillStyle = col.chip || '#f3effa'; g.fill();
          g.fillStyle = ink; fitText(g, String(s.value), cw - 50, 76, '900', fam); g.fillText(String(s.value), cx + cw / 2, cy + 100);
          g.fillStyle = '#6b6680'; fitText(g, String(s.label), cw - 50, 34, '700', fam); g.fillText(String(s.label), cx + cw / 2, cy + 152);
        });
        // emoji line (Wordle-style)
        if (o.emoji) {
          var em = String(o.emoji), size = 96;
          g.font = size + 'px ' + EMOJI_FONT;
          while (g.measureText(em).width > pw - 80 && size > 40) { size -= 4; g.font = size + 'px ' + EMOJI_FONT; }
          g.fillStyle = ink; g.fillText(em, W / 2, py + ph - 110);
        }
        // footer: play too + short link
        g.fillStyle = col.cta || '#fff';
        rr(g, 150, 1110, W - 300, 110, 55); g.fill();
        g.fillStyle = col.ctaText || (col.accent || '#ff7a18');
        fitText(g, t('play_too'), W - 380, 52, '900', fam); g.fillText(t('play_too'), W / 2, 1182);
        g.fillStyle = col.title || '#fff'; g.font = '600 36px ' + fam; g.fillText(links.short(), W / 2, 1290);
        return new Promise(function (res) { cv.toBlob(function (b) { res({ canvas: cv, blob: b }); }, 'image/png'); });
      });
    },
    share: function (o) {
      o = o || {};
      var url = o.link || links.web();
      return card.render(o).then(function (r) {
        var text = (o.text || (C.title + ' — ' + (o.heading || ''))) + (o.emoji ? '\n' + o.emoji : '') + '\n' + t('play_too');
        return shareFile(r.blob, C.game + '-card.png', 'image/png', text, url).then(function (ok) {
          if (ok !== false) { track('share_card', { kind: o.kind || 'level', level: o.level != null ? String(o.level) : '' }); afterShare('card'); }
          return ok;
        });
      });
    },
    // Auto-offer at most once per session (e.g. after a great win). Returns true if the game may show its share prompt now.
    mayAutoOffer: function () { if (session.autoOffered) return false; session.autoOffered = true; return true; }
  };

  function emojiLine(values, map) {
    map = map || { 3: '🟩', 2: '🟨', 1: '🟧', 0: '⬛' };
    return values.map(function (v) { return map[v] != null ? map[v] : v; }).join('');
  }

  // ---------------------------------------------------------------- 3. challenge link
  var challenge = {
    link: function (code) { return links.challenge(code); },
    share: function (code, o) {
      o = o || {};
      var url = links.challenge(code);
      var text = o.text || t('challenge_text', { title: C.title });
      track('challenge_link_create', { code: String(code).slice(0, 40), kind: o.kind || 'level' });
      return shareText(text, url).then(function (ok) { if (ok) afterShare('challenge'); return ok; });
    },
    fromUrl: function () { return links.parseChallenge(); },
    // Web version: banner shown after a challenge level ends → Play link with utm_source=challenge.
    continueOnPlay: function () {
      return dialog(t('challenged'), C.title, [
        { id: 'play', label: t('continue_play'), primary: true, onClick: function () { links.openPlay('challenge'); } },
        { id: 'close', label: t('close') }
      ]);
    }
  };

  // ---------------------------------------------------------------- 4. daily puzzle (same worldwide per UTC date)
  function hash32(s) { var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function mulberry32(a) { return function () { a = (a + 0x6D2B79F5) | 0; var x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  var daily = {
    today: today,
    number: function (ymd) { return dayIndex(ymd || today()) - dayIndex(C.dailyEpoch || '2026-12-15') + 1; },
    seed: function (ymd) { return hash32(C.game + ':' + (ymd || today())); },
    rng: function (seedOrYmd) { return mulberry32(typeof seedOrYmd === 'number' ? seedOrYmd : daily.seed(seedOrYmd)); },
    label: function (ymd) { return t('daily', { n: daily.number(ymd) }); },
    state: function () {
      var s = load(), d = today(), y = utcDay(now() - 86400000);
      var alive = s.dLast === d || s.dLast === y;
      return { n: daily.number(), doneToday: s.dLast === d, streak: alive ? (s.dStreak || 0) : 0, maxStreak: s.dMax || 0,
        bestToday: s.dLast === d ? s.dBestToday : null, bestEver: s.dBest != null ? s.dBest : null, played: s.dPlayed || 0 };
    },
    // score: number; o.lowerIsBetter for moves/time. Returns {n, streak, isBestToday, isBestEver, firstToday}
    complete: function (score, o) {
      o = o || {};
      var low = !!o.lowerIsBetter, d = today(), y = utcDay(now() - 86400000), res = {};
      function better(a, b) { return b == null || (low ? a < b : a > b); }
      patch(function (s) {
        var first = s.dLast !== d;
        if (first) {
          s.dStreak = (s.dLast === y) ? (s.dStreak || 0) + 1 : 1;
          s.dBestToday = null; s.dPlayed = (s.dPlayed || 0) + 1;
        }
        res.isBestToday = better(score, s.dBestToday); if (res.isBestToday) s.dBestToday = score;
        res.isBestEver = better(score, s.dBest); if (res.isBestEver) s.dBest = score;
        s.dLast = d; s.dMax = Math.max(s.dMax || 0, s.dStreak);
        res.streak = s.dStreak; res.firstToday = first;
      });
      res.n = daily.number(d);
      if (res.firstToday) track('daily_puzzle_complete', { n: res.n, score: score, streak: res.streak });
      return res;
    }
  };

  // ---------------------------------------------------------------- 5. slow-motion finale
  var slow = { scale: 1, zoom: 1, fx: 0.5, fy: 0.5, until: 0, start: 0, dur: 0, minScale: 0.25, maxZoom: 1.35, overlay: null, parts: [], raf: 0 };
  var actx = null;
  function audio() { if (!actx) { try { actx = new (root.AudioContext || root.webkitAudioContext)(); } catch (e) { actx = null; } } return actx; }
  function asmr() {
    if (C.slowmoSound === false) return;
    var a = audio(); if (!a) return;
    try {
      if (a.state === 'suspended') a.resume();
      var t0 = a.currentTime;
      // soft whoosh (filtered noise) + gentle two-note chime
      var len = Math.floor(a.sampleRate * 0.9), buf = a.createBuffer(1, len, a.sampleRate), ch = buf.getChannelData(0);
      for (var i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      var src = a.createBufferSource(); src.buffer = buf;
      var bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(400, t0); bp.frequency.exponentialRampToValueAtTime(2400, t0 + 0.8); bp.Q.value = 0.8;
      var gn = a.createGain(); gn.gain.setValueAtTime(0.0001, t0); gn.gain.exponentialRampToValueAtTime(0.22, t0 + 0.15); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
      src.connect(bp); bp.connect(gn); gn.connect(a.destination); src.start(t0);
      [880, 1318.5].forEach(function (f, k) {
        var o = a.createOscillator(), g2 = a.createGain(); o.type = 'sine'; o.frequency.value = f;
        var s = t0 + 0.35 + k * 0.16; g2.gain.setValueAtTime(0.0001, s); g2.gain.exponentialRampToValueAtTime(0.12, s + 0.02); g2.gain.exponentialRampToValueAtTime(0.0001, s + 1.2);
        o.connect(g2); g2.connect(a.destination); o.start(s); o.stop(s + 1.3);
      });
    } catch (e) { }
  }
  function vibrate(ms) {
    var b = bridge(), A = root.AndroidApp;
    try { if (b && b.vibrate) return b.vibrate(ms); if (A && A.vibrate) return A.vibrate(ms); if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { }
  }
  function ensureOverlay(target) {
    if (!target || !target.getBoundingClientRect) return null;
    var ov = slow.overlay;
    if (!ov) {
      ov = document.createElement('canvas'); ov.className = 'mpssk-fx';
      ov.style.cssText = 'position:fixed;pointer-events:none;z-index:2147482000;left:0;top:0';
      document.body.appendChild(ov); slow.overlay = ov;
    }
    var r = target.getBoundingClientRect(), dpr = Math.min(2, root.devicePixelRatio || 1);
    ov.style.left = r.left + 'px'; ov.style.top = r.top + 'px'; ov.style.width = r.width + 'px'; ov.style.height = r.height + 'px';
    ov.width = Math.max(1, Math.round(r.width * dpr)); ov.height = Math.max(1, Math.round(r.height * dpr));
    return ov;
  }
  var slowmo = {
    // o: {duration:1800 ms, scale:0.25, zoom:1.35, x:0.5, y:0.5 (focus 0..1 of the canvas), particles:true, colors:[...], target: canvas}
    run: function (o) {
      o = o || {};
      var t0 = performance.now();
      slow.start = t0; slow.dur = o.duration || 1800; slow.until = t0 + slow.dur;
      slow.minScale = o.scale || 0.25; slow.maxZoom = o.zoom || 1.35; slow.fx = o.x != null ? o.x : 0.5; slow.fy = o.y != null ? o.y : 0.5;
      asmr(); vibrate(40);
      var target = o.target || C.canvas && (typeof C.canvas === 'function' ? C.canvas() : C.canvas);
      if (o.particles !== false && target) {
        var ov = ensureOverlay(target);
        if (ov) {
          var cols = o.colors || [(C.colors || {}).accent || '#ffd23f', '#ffffff', '#7af0ff', '#ff6fb5'];
          for (var i = 0; i < 90; i++) {
            var ang = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 420;
            slow.parts.push({ x: slow.fx * ov.width, y: slow.fy * ov.height, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 120, life: 1, r: 3 + Math.random() * 7, c: cols[i % cols.length] });
          }
        }
      }
      if (!slow.raf) slow.raf = requestAnimationFrame(slowTick);
      return new Promise(function (res) { setTimeout(res, slow.dur + 50); });
    },
    // Games multiply their dt by this (1 = normal speed).
    timeScale: function () { return slow.scale; },
    zoom: function () { return { z: slow.zoom, x: slow.fx, y: slow.fy }; },
    active: function () { return performance.now() < slow.until; }
  };
  var lastTick = 0;
  function slowTick(ts) {
    var dt = lastTick ? Math.min(0.05, (ts - lastTick) / 1000) : 0.016; lastTick = ts;
    var p = slow.dur ? (ts - slow.start) / slow.dur : 1;
    if (p >= 1) { slow.scale = 1; slow.zoom = 1; }
    else {
      // ease in fast (10%), hold, ease out (last 25%)
      var k = p < 0.1 ? p / 0.1 : (p > 0.75 ? (1 - p) / 0.25 : 1);
      k = k * k * (3 - 2 * k);
      slow.scale = 1 - (1 - slow.minScale) * k; slow.zoom = 1 + (slow.maxZoom - 1) * k;
    }
    var ov = slow.overlay;
    if (ov) {
      var g = ov.getContext('2d'); g.clearRect(0, 0, ov.width, ov.height);
      var ps = slow.parts, sdt = dt * Math.max(0.35, slow.scale);
      for (var i = ps.length - 1; i >= 0; i--) {
        var q = ps[i]; q.vy += 520 * sdt; q.x += q.vx * sdt; q.y += q.vy * sdt; q.life -= sdt * 0.7;
        if (q.life <= 0) { ps.splice(i, 1); continue; }
        g.globalAlpha = Math.max(0, q.life); g.fillStyle = q.c; g.beginPath(); g.arc(q.x, q.y, q.r * (0.5 + q.life * 0.5), 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    }
    if (p < 1 || (slow.parts.length && ov)) slow.raf = requestAnimationFrame(slowTick);
    else { slow.raf = 0; lastTick = 0; if (ov) ov.getContext('2d').clearRect(0, 0, ov.width, ov.height); }
  }

  // ---------------------------------------------------------------- 2. "Make a video" (last N seconds, vertical 9:16 MP4)
  var clip = {
    W: 720, H: 1280, FPS: 30, SECONDS: 12, END_CARD: 1.6, maxMs: 14,
    _st: null,
    mode: function () {
      if (clip._off) return 'none';
      if (root.VideoEncoder && root.VideoFrame && root.Mp4Muxer && !(C && C.forceRecorder)) return 'webcodecs';
      if (root.MediaRecorder && root.HTMLCanvasElement && HTMLCanvasElement.prototype.captureStream) return 'recorder';
      return 'none';
    },
    supported: function () { return clip.mode() !== 'none'; },
    // Starts the rolling recorder. src: canvas or () => canvas. o.manual: true → call clip.frame() after each render (WebGL without preserveDrawingBuffer).
    start: function (src, o) {
      o = o || {};
      if (clip._st) return clip._st.ready;
      if (clip._off) { return Promise.resolve(false); }
      var st = clip._st = { src: src || C.canvas, manual: !!o.manual, chunks: [], meta: null, lastFrame: 0, frames: 0, forceKey: true, tOff: 0, lastTs: -1, paused: false, mode: clip.mode() };
      st.comp = document.createElement('canvas'); st.comp.width = clip.W; st.comp.height = clip.H; st.g = st.comp.getContext('2d');
      if (st.mode === 'none') { st.ready = Promise.resolve(false); return st.ready; }
      st.ready = (st.mode === 'webcodecs' ? startEncoder(st) : startRecorders(st)).then(function (ok) {
        if (!ok && st.mode === 'webcodecs' && root.MediaRecorder) { st.mode = 'recorder'; return startRecorders(st); }
        return ok;
      });
      if (!st.manual) { var loop = function () { if (clip._st !== st) return; clip.frame(); st.raf = requestAnimationFrame(loop); }; st.raf = requestAnimationFrame(loop); }
      st.vis = function () { st.paused = document.hidden; }; document.addEventListener('visibilitychange', st.vis);
      return st.ready;
    },
    stop: function () {
      var st = clip._st; if (!st) return; clip._st = null;
      cancelAnimationFrame(st.raf); document.removeEventListener('visibilitychange', st.vis);
      try { if (st.enc && st.enc.state !== 'closed') st.enc.close(); } catch (e) { }
      (st.recs || []).forEach(function (r) { try { r.rec.state !== 'inactive' && r.rec.stop(); } catch (e) { } });
    },
    // Composites one frame (game canvas + logo band + "Search on Google Play" band) and feeds the encoder (≤30 fps).
    frame: function () {
      var st = clip._st; if (!st || st.paused || st.held || st.exporting) return;
      var tnow = performance.now();
      if (tnow - st.lastFrame < 1000 / clip.FPS - 2) return;
      st.lastFrame = tnow;
      drawComposite(st);
      if (st.mode === 'webcodecs' && st.enc && st.enc.state === 'configured') encodeFrame(st, Math.round(tnow * 1000) + st.tOff);
      // safety valve: recording must never make the game stutter. Average cost per recorded frame (ms) on this phone:
      // > 6 ms → record fewer frames (15 fps); > 14 ms → stop recording for this session (the video button then says it is not supported).
      var cost = performance.now() - tnow; st.cost = st.cost == null ? cost : st.cost * 0.92 + cost * 0.08; st.n = (st.n || 0) + 1;
      if (st.n > 45 && st.cost > clip.maxMs) { clip.stop(); clip._off = true; }
      else if (st.n > 45 && st.cost > clip.maxMs * 0.43 && clip.FPS > 15) { clip.FPS = 15; st.cost = 4; }
    },
    // Holds recording (e.g. while the win screen is up) so the clip ends on the game's best moment. hold(false) resumes.
    hold: function (b) { if (clip._st) clip._st.held = !!b; },
    // Exports the last N seconds + end card. Resolves {blob, mime, ext, seconds} or null.
    export: function (o) {
      o = o || {};
      var st = clip._st; if (!st) return Promise.resolve(null);
      var secs = o.seconds || clip.SECONDS;
      return st.ready.then(function (ok) {
        if (!ok) return null;
        return st.mode === 'webcodecs' ? exportWebCodecs(st, secs) : exportRecorder(st);
      });
    },
    // One-tap: export + share sheet. Never throws.
    share: function (o) {
      o = o || {};
      if (!clip._st) { toast(t('video_unsupported')); return Promise.resolve(false); }
      busy(t('making_video'));
      return clip.export(o).then(function (r) {
        busy(null);
        if (!r) { toast(t('video_unsupported')); return false; }
        var text = o.text || t('search_on_play', { title: C.title });
        return shareFile(r.blob, C.game + '-clip.' + r.ext, r.mime, text, o.link || links.web()).then(function (ok) {
          if (ok !== false) { track('share_clip', { seconds: Math.round(r.seconds), format: r.ext }); afterShare('clip'); }
          return ok;
        });
      }).catch(function (e) { busy(null); toast(t('video_unsupported')); if (root.console) console.warn('MPSShare clip', e); return false; });
    },
    // v1.0.2: share a video the game made itself (e.g. 3 Seconds Before's scripted replay): same share sheet, share_clip event and first-share gift.
    shareBlob: function (blob, o) {
      o = o || {};
      if (!blob) return Promise.resolve(false);
      var mime = (blob.type || 'video/mp4').split(';')[0], ext = mime.indexOf('webm') >= 0 ? 'webm' : 'mp4';
      var text = o.text || t('search_on_play', { title: C.title });
      return shareFile(blob, C.game + '-video.' + ext, mime, text, o.link || links.web()).then(function (ok) {
        if (ok !== false) { track('share_clip', { seconds: Math.round(o.seconds || 0), format: ext, kind: o.kind || 'game' }); afterShare('clip'); }
        return ok;
      });
    }
  };

  function srcCanvas(st) { var s = st.src; return typeof s === 'function' ? s() : s; }
  function drawBands(g, W, H, top, bottom, alpha) {
    var col = C.colors || {}, fam = C.font || 'system-ui,-apple-system,Roboto,sans-serif';
    // top band: logo + title
    var bg = g.createLinearGradient(0, 0, W, 0); bg.addColorStop(0, col.bg1 || '#5b2cff'); bg.addColorStop(1, col.bg2 || '#ff3d8b');
    g.fillStyle = bg; g.fillRect(0, 0, W, top);
    var ls = top - 44;
    if (logoImg) { g.save(); rr(g, 28, 22, ls, ls, ls * 0.24); g.clip(); g.drawImage(logoImg, 28, 22, ls, ls); g.restore(); }
    g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle';
    fitText(g, C.title, W - ls - 90, 48, '800', fam); g.fillText(C.title, (logoImg ? ls + 52 : 36), top / 2);
    // bottom band
    g.fillStyle = 'rgba(12,10,22,.92)'; g.fillRect(0, H - bottom, W, bottom);
    g.textAlign = 'center'; g.fillStyle = '#fff';
    var s = t('search_on_play', { title: C.title }); fitText(g, s, W - 60, 36, '800', fam); g.fillText(s, W / 2, H - bottom / 2);
  }
  function drawComposite(st) {
    var g = st.g, W = clip.W, H = clip.H, top = 150, bottom = 120;
    var col = C.colors || {};
    g.fillStyle = col.videoBg || '#0d0b18'; g.fillRect(0, 0, W, H);
    var cv = srcCanvas(st);
    if (cv && cv.width && cv.height) {
      var aw = W, ah = H - top - bottom;
      var z = slow.zoom, sw = cv.width / z, sh = cv.height / z;
      var sx = Math.min(cv.width - sw, Math.max(0, slow.fx * cv.width - sw / 2)), sy = Math.min(cv.height - sh, Math.max(0, slow.fy * cv.height - sh / 2));
      var sc = Math.min(aw / sw, ah / sh), dw = sw * sc, dh = sh * sc, dx = (W - dw) / 2, dy = top + (ah - dh) / 2;
      try { g.drawImage(cv, sx, sy, sw, sh, dx, dy, dw, dh); } catch (e) { }
      if (slow.overlay && slow.parts.length) {
        var ov = slow.overlay, ozx = ov.width / cv.width, ozy = ov.height / cv.height;
        try { g.drawImage(ov, sx * ozx, sy * ozy, sw * ozx, sh * ozy, dx, dy, dw, dh); } catch (e) { }
      }
    }
    drawBands(g, W, H, top, bottom);
  }
  function drawEndCard(g, p) {
    var W = clip.W, H = clip.H, col = C.colors || {}, fam = C.font || 'system-ui,-apple-system,Roboto,sans-serif';
    var bg = g.createLinearGradient(0, 0, W * 0.3, H); bg.addColorStop(0, col.bg1 || '#5b2cff'); bg.addColorStop(1, col.bg2 || '#ff3d8b');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var e = Math.min(1, p * 3), s = 0.8 + 0.2 * (1 - Math.pow(1 - e, 3));
    var ls = 300 * s;
    if (logoImg) { g.save(); rr(g, W / 2 - ls / 2, 330 - ls / 2 + 150, ls, ls, ls * 0.22); g.clip(); g.drawImage(logoImg, W / 2 - ls / 2, 330 - ls / 2 + 150, ls, ls); g.restore(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    fitText(g, C.title, W - 80, 84, '900', fam); g.fillText(C.title, W / 2, 760);
    rr(g, 70, 860, W - 140, 120, 60); g.fillStyle = 'rgba(0,0,0,.55)'; g.fill();
    g.fillStyle = '#fff'; var s2 = t('search_on_play', { title: C.title }); fitText(g, s2, W - 200, 40, '800', fam); g.fillText(s2, W / 2, 920);
    g.font = '600 30px ' + fam; g.fillText(links.short(), W / 2, 1050);
  }

  // --- WebCodecs path: rolling ring of encoded chunks (keyframe every second) → MP4 via mp4-muxer
  var CODECS = ['avc1.42001f', 'avc1.4d001f', 'avc1.42e01f'];
  function startEncoder(st) {
    var cfgBase = { width: clip.W, height: clip.H, bitrate: 2500000, framerate: clip.FPS, latencyMode: 'realtime', avc: { format: 'avc' } };
    var i = 0;
    function tryNext() {
      if (i >= CODECS.length) return Promise.resolve(false);
      var cfg = Object.assign({ codec: CODECS[i++] }, cfgBase);
      return VideoEncoder.isConfigSupported(cfg).then(function (r) { return r.supported ? cfg : tryNext(); }, tryNext);
    }
    return tryNext().then(function (cfg) {
      if (!cfg) return false;
      st.cfg = cfg;
      st.enc = new VideoEncoder({
        output: function (chunk, meta) {
          if (meta && meta.decoderConfig && !st.meta) st.meta = { decoderConfig: meta.decoderConfig };
          var data = new Uint8Array(chunk.byteLength); chunk.copyTo(data);
          var rec = { data: data, type: chunk.type, ts: chunk.timestamp, dur: chunk.duration || Math.round(1e6 / clip.FPS) };
          if (st.sink) { st.sink.push(rec); return; }
          st.chunks.push(rec);
          // keep ~SECONDS+3 s, always starting from a keyframe
          var keep = (clip.SECONDS + 3) * 1e6, lim = rec.ts - keep;
          while (st.chunks.length > 2 && st.chunks[0].ts < lim) {
            var nk = -1; for (var k = 1; k < st.chunks.length; k++) if (st.chunks[k].type === 'key') { nk = k; break; }
            if (nk < 0 || st.chunks[nk].ts > lim) break;
            st.chunks.splice(0, nk);
          }
        },
        error: function (e) { st.encError = e; }
      });
      st.enc.configure(cfg);
      return true;
    });
  }
  function encodeFrame(st, ts) {
    if (ts <= st.lastTs) ts = st.lastTs + 1000;
    if (st.enc.encodeQueueSize > 4) return; // phone too busy: drop a frame, never stall the game
    var key = st.forceKey || (st.frames % clip.FPS === 0);
    var vf = new VideoFrame(st.comp, { timestamp: ts, duration: Math.round(1e6 / clip.FPS) });
    try { st.enc.encode(vf, { keyFrame: key }); st.forceKey = false; st.frames++; st.lastTs = ts; } catch (e) { st.encError = e; }
    vf.close();
  }
  function exportWebCodecs(st, secs) {
    st.exporting = true;
    var enc = st.enc;
    return enc.flush().then(function () {
      var all = st.chunks; if (!all.length) throw new Error('no frames');
      var last = all[all.length - 1].ts, from = last - secs * 1e6, s0 = 0;
      for (var i = 0; i < all.length; i++) if (all[i].type === 'key' && all[i].ts >= from) { s0 = i; break; }
      for (var j = i; j >= 0; j--) if (all[j] && all[j].type === 'key' && all[j].ts <= from) { s0 = j; break; }
      var picked = all.slice(s0);
      // end card frames continue the same stream (same SPS/PPS)
      st.sink = [];
      var endN = Math.round(clip.END_CARD * clip.FPS), ts = st.lastTs;
      for (var f = 0; f < endN; f++) {
        drawEndCard(st.g, f / endN); ts += Math.round(1e6 / clip.FPS);
        var vf = new VideoFrame(st.comp, { timestamp: ts, duration: Math.round(1e6 / clip.FPS) });
        enc.encode(vf, { keyFrame: f === 0 }); vf.close();
      }
      st.lastTs = ts;
      return enc.flush().then(function () {
        var endChunks = st.sink; st.sink = null;
        var seq = picked.concat(endChunks), base = seq[0].ts;
        var dur = (seq[seq.length - 1].ts - base) / 1e6 + 1 / clip.FPS;
        return musicTrack(dur).then(function (aud) {
          var mux = new Mp4Muxer.Muxer({
            target: new Mp4Muxer.ArrayBufferTarget(),
            video: { codec: 'avc', width: clip.W, height: clip.H, frameRate: clip.FPS },
            audio: aud ? { codec: 'aac', numberOfChannels: aud.channels, sampleRate: aud.rate } : undefined,
            fastStart: 'in-memory', firstTimestampBehavior: 'offset'
          });
          // rebase timestamps and squash gaps (paused app / end card) to a smooth 30 fps timeline
          var tcur = 0, step = Math.round(1e6 / clip.FPS);
          seq.forEach(function (c, k) {
            // constant 30 fps grid (players like TikTok/WhatsApp prefer CFR); real gaps kept, long pauses squashed
            if (k > 0) { var gap = c.ts - seq[k - 1].ts; tcur += step * Math.max(1, Math.min(3, Math.round(gap / step))); }
            mux.addVideoChunkRaw(c.data, c.type, tcur, step, k === 0 ? st.meta : undefined);
          });
          if (aud) aud.chunks.forEach(function (a, k) { mux.addAudioChunkRaw(a.data, a.type, a.ts, a.dur, k === 0 ? aud.meta : undefined); });
          mux.finalize();
          st.chunks = []; st.forceKey = true; st.exporting = false; // next clip starts fresh
          return { blob: new Blob([mux.target.buffer], { type: 'video/mp4' }), mime: 'video/mp4', ext: 'mp4', seconds: (tcur + step) / 1e6, audio: !!aud };
        });
      });
    }).catch(function (e) { st.exporting = false; st.sink = null; throw e; });
  }

  // Music for the clip: optional C.music (URL or AudioBuffer). AAC only (plays in WhatsApp/TikTok); skipped where AAC encoding is missing.
  var musicBuf = null;
  function musicTrack(seconds) {
    if (!C.music || !root.AudioEncoder || !root.OfflineAudioContext) return Promise.resolve(null);
    var RATE = 44100, CH = 2;
    var cfg = { codec: 'mp4a.40.2', sampleRate: RATE, numberOfChannels: CH, bitrate: 128000 };
    return AudioEncoder.isConfigSupported(cfg).then(function (r) {
      if (!r.supported) return null;
      return getMusic().then(function (buf) {
        if (!buf) return null;
        var len = Math.ceil(seconds * RATE), off = new OfflineAudioContext(CH, len, RATE);
        var s = off.createBufferSource(); s.buffer = buf; s.loop = true;
        var gn = off.createGain(); gn.gain.setValueAtTime(0.0001, 0); gn.gain.linearRampToValueAtTime(0.9, 0.3);
        gn.gain.setValueAtTime(0.9, Math.max(0.3, seconds - 1.2)); gn.gain.linearRampToValueAtTime(0.0001, seconds);
        s.connect(gn); gn.connect(off.destination); s.start(0, (C.musicOffset || 0) % buf.duration);
        return off.startRendering().then(function (out) {
          var chunks = [], meta = null;
          var enc = new AudioEncoder({ output: function (c, m) { if (m && m.decoderConfig && !meta) meta = { decoderConfig: m.decoderConfig }; var d = new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({ data: d, type: c.type, ts: c.timestamp, dur: c.duration }); }, error: function () { } });
          enc.configure(cfg);
          var FR = 1024 * 8;
          for (var i = 0; i < out.length; i += FR) {
            var n = Math.min(FR, out.length - i), pl = new Float32Array(n * CH);
            for (var c = 0; c < CH; c++) pl.set(out.getChannelData(c).subarray(i, i + n), c * n);
            var ad = new AudioData({ format: 'f32-planar', sampleRate: RATE, numberOfFrames: n, numberOfChannels: CH, timestamp: Math.round(i / RATE * 1e6), data: pl });
            enc.encode(ad); ad.close();
          }
          return enc.flush().then(function () { enc.close(); return chunks.length ? { chunks: chunks, meta: meta, rate: RATE, channels: CH } : null; });
        });
      });
    }).catch(function () { return null; });
  }
  function getMusic() {
    if (musicBuf) return Promise.resolve(musicBuf);
    if (root.AudioBuffer && C.music instanceof AudioBuffer) { musicBuf = C.music; return Promise.resolve(musicBuf); }
    return fetch(C.music).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var off = new OfflineAudioContext(2, 44100, 44100);
      return off.decodeAudioData(ab);
    }).then(function (b) { musicBuf = b; return b; }, function () { return null; });
  }

  // --- MediaRecorder fallback: two overlapping recorders (offset by half a window) → export the older one + end card
  function recMime() {
    var list = ['video/mp4;codecs=avc1.42E01F', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }
  function startRecorders(st) {
    try {
      st.stream = st.comp.captureStream(clip.FPS);
      st.mime = recMime();
      st.recs = [];
      var win = (clip.SECONDS + 2) * 1000;
      var mk = function (slot) {
        var r = { parts: [], t0: performance.now(), rec: new MediaRecorder(st.stream, st.mime ? { mimeType: st.mime, videoBitsPerSecond: 2500000 } : undefined) };
        r.rec.ondataavailable = function (e) { if (e.data && e.data.size) r.parts.push(e.data); };
        r.rec.start(1000);
        st.recs[slot] = r;
        r.timer = setTimeout(function () { if (clip._st === st && !st.exporting) { try { r.rec.stop(); } catch (e) { } mk(slot); } }, win);
      };
      mk(0);
      st.recTimer2 = setTimeout(function () { if (clip._st === st) mk(1); }, win / 2);
      return Promise.resolve(true);
    } catch (e) { return Promise.resolve(false); }
  }
  function exportRecorder(st) {
    var recs = st.recs.filter(Boolean).sort(function (a, b) { return a.t0 - b.t0; });
    var r = recs[0]; if (!r) return Promise.resolve(null);
    st.exporting = true;
    clearTimeout(r.timer);
    var endMs = clip.END_CARD * 1000, t0 = performance.now();
    return new Promise(function (res) {
      (function endLoop() {
        var p = (performance.now() - t0) / endMs;
        if (p < 1) { drawEndCard(st.g, p); requestAnimationFrame(endLoop); return; }
        r.rec.onstop = function () {
          var type = (st.mime || 'video/webm').split(';')[0];
          var blob = new Blob(r.parts, { type: type });
          st.exporting = false;
          // restart this slot so the rolling buffer keeps going
          st.recs = st.recs.map(function (x) { return x === r ? null : x; });
          stopAndRestart(st);
          res({ blob: blob, mime: type, ext: type.indexOf('mp4') >= 0 ? 'mp4' : 'webm', seconds: (performance.now() - r.t0) / 1000, audio: false });
        };
        r.rec.stop();
      })();
    });
  }
  function stopAndRestart(st) {
    (st.recs || []).forEach(function (x) { if (x) { clearTimeout(x.timer); try { x.rec.state !== 'inactive' && x.rec.stop(); } catch (e) { } } });
    clearTimeout(st.recTimer2);
    startRecorders(st);
  }

  // ---------------------------------------------------------------- web version helpers
  var web = {
    // "This is in the app" dialog → Play link (ads / purchases / accounts are stubbed on the web).
    inApp: function () {
      return dialog(t('in_app'), t('in_app_body'), [
        { id: 'play', label: t('continue_play'), primary: true, onClick: function () { links.openPlay('web'); } },
        { id: 'close', label: t('close') }
      ]);
    }
  };

  // ---------------------------------------------------------------- init
  function init(o) {
    if (!o || !o.game || !o.title || !o.pkg) throw new Error('MPSShare.init needs {game, title, pkg}');
    C = Object.assign({ web: undefined }, o);
    if (C.web === undefined) C.web = !(o.nativeBridge || root.MPSShareNative);
    if (root.document) { getLogo(); }
    if (C.checkReferrer !== false && !C.web) setTimeout(function () { referral.check(); }, 1500);
    return api;
  }

  var api = {
    version: VERSION, events: EVENTS, langs: LANGS,
    init: init, t: t, lang: lang, track: track, toast: toast, dialog: dialog,
    links: links, card: card, emojiLine: emojiLine, challenge: challenge, daily: daily,
    slowmo: slowmo, clip: clip, referral: referral, web: web,
    shareText: shareText, shareFile: shareFile, isWeb: isWeb,
    _i18n: I18N, _reset: function () { session.autoOffered = false; memStore = {}; logoImg = null; }
  };
  root.MPSShare = api;
})(typeof window !== 'undefined' ? window : this);
