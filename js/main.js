'use strict';
(function () {
  var c = document.querySelector('.carrusel');
  if (!c) return;
  var ops = c.querySelectorAll('.opinion'),
    i = 0,
    t,
    ms = parseInt(c.dataset.intervalo, 10);
  function sig() {
    ops[i].hidden = true;
    i = (i + 1) % ops.length;
    ops[i].hidden = false;
  }
  t = setInterval(sig, ms);
  var p = document.querySelector('.btn-pausa');
  if (p) {
    p.addEventListener('click', function () {
      var on = p.getAttribute('aria-pressed') === 'true';
      if (on) {
        t = setInterval(sig, ms);
        p.textContent = 'Pausar opiniones';
      } else {
        clearInterval(t);
        p.textContent = 'Reanudar opiniones';
      }
      p.setAttribute('aria-pressed', String(!on));
    });
  }
})();
(function () {
  var r = document.getElementById('presupuesto'),
    o = document.getElementById('out-pres');
  if (r)
    r.addEventListener('input', function () {
      o.textContent = r.value + ' €';
    });
})();
document.querySelector('.formulario').addEventListener('submit', function (e) {
  e.preventDefault();
  var primero = null,
    f = this;
  f.querySelectorAll('[required]').forEach(function (c) {
    var v = c.type === 'checkbox' ? c.checked : c.value.trim(),
      err = document.getElementById('err-' + c.id);
    var lbl = f.querySelector('label[for="' + c.id + '"]'),
      nom = lbl ? lbl.textContent.replace('(obligatorio)', '').trim() : c.placeholder || c.id;
    if (!v) {
      c.setAttribute('aria-invalid', 'true');
      c.classList.add('invalido');
      if (err) {
        err.hidden = false;
        err.textContent = 'Error: ' + nom + ' es obligatorio.';
      }
      if (!primero) primero = c;
    } else {
      c.removeAttribute('aria-invalid');
      c.classList.remove('invalido');
      if (err) {
        err.hidden = true;
        err.textContent = '';
      }
    }
  });
  if (primero) {
    primero.focus();
  } else {
    f.querySelector('.estado').textContent = 'Solicitud enviada. Te llamaremos pronto.';
    f.reset();
  }
});

(function () {
  var b = document.querySelector('.abrir-nl'),
    d = document.querySelector('dialog.modal');
  if (b && d)
    b.addEventListener('click', function () {
      d.showModal();
    });
})();
(function () {
  var li = document.querySelector('.con-sub'),
    b = li.querySelector('.btn-sub');
  b.addEventListener('click', function () {
    var o = li.classList.toggle('abierto');
    b.setAttribute('aria-expanded', String(o));
  });
  li.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      li.classList.remove('abierto');
      b.setAttribute('aria-expanded', 'false');
      b.focus();
    }
  });
})();
