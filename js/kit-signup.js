// Sends free-sample sign-ups to Kit (form "Newsletter site", id 10296257),
// which emails the free sample to the subscriber. The same submission is
// also saved in Netlify Forms as a backup copy of the list.
(function () {
  var KIT_FORM_ID = '10296257';
  var KIT_URL = 'https://app.kit.com/forms/' + KIT_FORM_ID + '/subscriptions';
  var THANK_YOU = '/thank-you/';

  document.querySelectorAll('form[data-kit]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) return; // old browser: plain Netlify post
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

      var email = form.querySelector('input[type="email"]').value.trim();
      var netlifyBody = new URLSearchParams(new FormData(form)).toString();
      var kitBody = new URLSearchParams({ email_address: email }).toString();

      var toNetlify = fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: netlifyBody
      }).catch(function () {});

      var toKit = fetch(KIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
        body: kitBody
      }).then(function (r) { return r.json(); }).catch(function () { return null; });

      Promise.all([toNetlify, toKit]).then(function (res) {
        var kit = res[1];
        // Kit sometimes asks for a quick human check; it then returns to the thank-you page.
        if (kit && kit.status === 'quarantined' && kit.url) {
          window.location.href = kit.url;
        } else {
          window.location.href = THANK_YOU;
        }
      });
    });
  });
})();
