(() => {
  // Burger / drawer
  const burger = document.querySelector('.burger');
  const drawer = document.getElementById('mobile-drawer');
  const toggleMenu = (open) => {
    const isOpen = open ?? !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
  };
  burger?.addEventListener('click', () => toggleMenu());
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

  // Tabs (KiloClaw)
  const tablist = document.querySelector('.product-kiloclaw .tabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
    const activate = (idx) => {
      tabs.forEach((t, i) => {
        const on = i === idx;
        t.setAttribute('aria-selected', String(on));
        panels[i].hidden = !on;
      });
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => activate(i)));
  }

  // Kilo Pass billing toggle
  const billing = document.querySelector('.billing-toggle');
  const passGrid = document.querySelector('.pass-grid');
  if (billing && passGrid) {
    const btns = [...billing.querySelectorAll('[role="tab"]')];
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      const period = b.dataset.period;
      passGrid.dataset.period = period;
      passGrid.querySelectorAll('.amount').forEach(el => {
        el.textContent = period === 'annual' ? el.dataset.a : el.dataset.m;
      });
      passGrid.querySelectorAll('.period').forEach(el => {
        el.textContent = period === 'annual' ? '/mo billed yearly' : '/mo';
      });
    }));
  }

  // Pass calculator
  const plan = document.getElementById('calc-plan');
  const months = document.getElementById('calc-months');
  const mOut = document.getElementById('calc-months-out');
  const cost = document.getElementById('calc-cost');
  const bonus = document.getElementById('calc-bonus');
  const total = document.getElementById('calc-total');
  const note = document.getElementById('calc-note');
  const bonusPctForMonth = (n) => {
    // 50% M1, dégressif jusqu'à 40% M8+ (promo Welcome Bonus étendu)
    if (n === 1 || n === 2) return 0.50;
    if (n === 3) return 0.48;
    if (n === 4) return 0.46;
    if (n === 5) return 0.44;
    if (n === 6) return 0.42;
    return 0.40;
  };
  const fmt = (n) => '$' + n.toFixed(2).replace(/\.00$/, '');
  const recalc = () => {
    if (!plan || !months) return;
    const p = Number(plan.value);
    const m = Number(months.value);
    mOut.textContent = m;
    const sub = p * m;
    let b = 0;
    for (let i = 1; i <= m; i++) b += p * bonusPctForMonth(i);
    const tot = sub + b;
    cost.textContent = fmt(sub);
    bonus.textContent = '+' + fmt(b);
    total.textContent = fmt(tot);
    const pct = Math.round((b / sub) * 100);
    note.textContent = `That's ${pct}% extra value over ${m} month${m > 1 ? 's' : ''}!`;
  };
  plan?.addEventListener('change', recalc);
  months?.addEventListener('input', recalc);
  recalc();
})();
