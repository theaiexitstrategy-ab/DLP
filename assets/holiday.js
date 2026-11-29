/* © 2026 GoElev8.ai | Aaron Bryant. All rights reserved. Unauthorized use prohibited. */
/*
 * Seasonal Christmas theme. Turns itself on between START and END (visitor's
 * local time) and does nothing outside that window, so it can stay deployed
 * after the holidays. To run it again next year, move the two dates.
 *
 * Preview outside the window with ?holiday=1; hide it inside the window with ?holiday=0.
 */
(function () {
  var START = new Date(2026, 10, 26); // Nov 26, 2026 (months are 0-based)
  var END = new Date(2027, 0, 2);     // off from Jan 2, 2027 (shows through New Year's Day)

  var override = /[?&]holiday=([01])/.exec(location.search);
  var now = new Date();
  var on = override ? override[1] === '1' : now >= START && now < END;
  if (!on) return;

  var css = [
    /* candy-stripe garland under the fixed nav */
    '.nav::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:4px;',
    'background:repeating-linear-gradient(-45deg,#b3202a 0 10px,#fff 10px 20px,#1f6b3a 20px 30px,#fff 30px 40px);',
    'box-shadow:0 2px 6px rgba(0,0,0,.25);pointer-events:none}',
    /* greeting: plain serif type with a holly sprig and hairline, no box */
    '.holiday-greeting{display:flex;align-items:center;gap:12px;margin-bottom:22px;',
    'font-family:"Playfair Display",serif;font-style:italic;font-size:22px;color:var(--gold-light)}',
    '.holiday-greeting svg{width:30px;height:22px;flex:none}',
    '.holiday-greeting::after{content:"";width:56px;height:1px;',
    'background:linear-gradient(90deg,var(--gold),transparent)}',
    '@media(max-width:860px){.holiday-greeting{font-size:19px}}',
    /* falling snow over the hero only */
    '.holiday-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}',
    '.holiday-snow i{position:absolute;top:-12px;border-radius:50%;',
    'background:radial-gradient(circle,rgba(255,255,255,.95) 0,rgba(255,255,255,0) 70%);',
    'animation:holiday-fall linear infinite}',
    '@keyframes holiday-fall{to{transform:translate3d(var(--drift),110vh,0)}}',
    '@media (prefers-reduced-motion:reduce){.holiday-snow{display:none}}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var hero = document.querySelector('.hero');
  if (!hero) return;

  // Snowflakes: fewer on small screens to keep phones smooth.
  var snow = document.createElement('div');
  snow.className = 'holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  var count = window.innerWidth < 640 ? 22 : 45;
  for (var i = 0; i < count; i++) {
    var f = document.createElement('i');
    var size = 4 + Math.random() * 6;
    f.style.width = f.style.height = size + 'px';
    f.style.left = Math.random() * 100 + '%';
    f.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
    f.style.setProperty('--drift', (Math.random() * 80 - 40).toFixed(0) + 'px');
    f.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
    f.style.animationDelay = (-Math.random() * 19).toFixed(1) + 's';
    snow.appendChild(f);
  }
  hero.appendChild(snow);

  var left = hero.querySelector('.hero-left');
  if (left) {
    var greet = document.createElement('div');
    greet.className = 'holiday-greeting';
    // Holly sprig: two leaves and three berries.
    greet.innerHTML =
      '<svg viewBox="0 0 30 22" aria-hidden="true">' +
      '<path fill="#2e7d4a" d="M14 12C11 11 9 7 3 8c2 1 1 3 3 3-2 1-2 3-4 3 5 2 8 0 12-2z"/>' +
      '<path fill="#256b3e" d="M16 12c3-1 5-5 11-4-2 1-1 3-3 3 2 1 2 3 4 3-5 2-8 0-12-2z"/>' +
      '<circle cx="13" cy="13.5" r="2.4" fill="#c0272d"/><circle cx="17.2" cy="13.8" r="2.4" fill="#d8343a"/>' +
      '<circle cx="15" cy="10.2" r="2.4" fill="#b01f26"/>' +
      '</svg><span>Merry Christmas</span>';
    left.insertBefore(greet, left.firstChild);
  }
})();
