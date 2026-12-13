(function () {
  'use strict';

  var allowBtn = document.getElementById('allowBtn');
  if (allowBtn) {
    allowBtn.addEventListener('click', function () {
      try {
        sessionStorage.setItem('kaizen_connected', '1');
        sessionStorage.setItem('kaizen_scope', 'user.info.basic');
      } catch (e) {}
      window.location.href = 'app.html';
    });
  }
})();
