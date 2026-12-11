// Přihlášené týmy na úvodní stránce: čte tymy.json (spravuje se na /sprava/).
(function () {
  'use strict';
  var list = document.getElementById('teams-list');
  var status = document.getElementById('teams-status');
  if (!list || !status) return;

  function tymu(n) { return n === 1 ? 'tým' : (n >= 2 && n <= 4) ? 'týmy' : 'týmů'; }
  function mist(n) { return n === 1 ? 'volné místo' : (n >= 2 && n <= 4) ? 'volná místa' : 'volných míst'; }

  fetch('tymy.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var cap = Number(d.capacity) || 10;
      var teams = (d.teams || []).slice(0, cap);
      var free = cap - teams.length;
      status.textContent = free > 0
        ? 'Přihlášeno ' + teams.length + ' z ' + cap + ' týmů – ' + (free >= 2 && free <= 4 ? 'zbývají ' : 'zbývá ') + free + ' ' + mist(free) + '.'
        : 'Kapacita ' + cap + ' týmů je naplněná.';
      status.classList.toggle('full', free <= 0);
      for (var i = 0; i < cap; i++) {
        var li = document.createElement('li');
        var num = document.createElement('span');
        num.className = 'num';
        num.textContent = String(i + 1);
        var name = document.createElement('span');
        if (i < teams.length) {
          name.textContent = teams[i];
        } else {
          li.className = 'free';
          name.textContent = 'Volné místo';
        }
        li.append(num, name);
        list.append(li);
      }
    })
    .catch(function () { status.textContent = 'Seznam týmů se nepodařilo načíst.'; });
})();
