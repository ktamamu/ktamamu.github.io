// Cloudflare Web Analytics (cookieless access analytics).
// Loads the official beacon with the site token.
// The token is a public site identifier, visible in the page source by design.
(function () {
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "00ae21f6cd92479495386991d737e61e"}');
  document.head.appendChild(s);
})();
