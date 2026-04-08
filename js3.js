let current = '0';
let expr = '';
let justEvaled = false;

const rDisplay = document.getElementById('result');
const eDisplay = document.getElementById('expr');

function flash() {
  rDisplay.classList.add('flash');
  setTimeout(() => rDisplay.classList.remove('flash'), 200);
}

function update() {
  rDisplay.textContent = current;
  eDisplay.textContent = expr;
}

function format(n) {
  let s = parseFloat(n.toPrecision(10)).toString();
  return s.length > 12 ? parseFloat(n.toPrecision(6)).toString() : s;
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const v = btn.dataset.val;

    if (v === 'C') {
      current = '0';
      expr = '';
      justEvaled = false;
    }

    else if (v === '+/-') {
      current = current.startsWith('-')
        ? current.slice(1)
        : current !== '0' ? '-' + current : '0';
    }

    else if (v === '%') {
      current = format(parseFloat(current) / 100);
    }

    else if (['+', '-', '*', '/'].includes(v)) {
      expr = (justEvaled ? current : (expr + current)) + ' ' + v + ' ';
      current = '';
      justEvaled = false;
    }

    else if (v === '=') {
      if (!expr) { flash(); return; }
      try {
        const res = Function('"use strict"; return (' + expr + current + ')')();
        flash();
        expr = expr + current + ' =';
        current = format(res);
        justEvaled = true;
      } catch (e) {
        current = 'Error';
        expr = '';
      }
    }

    else if (v === '.') {
      if (justEvaled) { current = '0'; justEvaled = false; }
      if (!current.includes('.')) current = (current || '0') + '.';
    }

    else {
      if (justEvaled) { current = ''; justEvaled = false; }
      current = current === '0' ? v : current + v;
      if (current.length > 12) return;
    }

    update();
  });
});