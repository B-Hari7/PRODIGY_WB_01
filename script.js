// ============ DATA ============
const RATES = { // value of 1 unit in USD
  USD: 1,
  EUR: 1.0865,
  GBP: 1.2685,
  KWD: 3.2495,
  INR: 0.01198
};

const TICKER_DATA = [
  { pair: "USD/EUR", val: "0.9204", chg: "+0.12%", up: true },
  { pair: "USD/GBP", val: "0.7883", chg: "-0.08%", up: false },
  { pair: "USD/KWD", val: "0.3078", chg: "+0.04%", up: true },
  { pair: "EUR/GBP", val: "0.8567", chg: "+0.21%", up: true },
  { pair: "USD/INR", val: "83.47", chg: "-0.15%", up: false },
  { pair: "GBP/EUR", val: "1.1674", chg: "+0.06%", up: true },
];

const TRANSACTIONS = [
  { name: "David James", amt: "$340.00", color: "#7A5CFA" },
  { name: "Mark Anthony", amt: "$230.00", color: "#FF7A59" },
  { name: "John Michael", amt: "$120.00", color: "#1FBE8C" },
  { name: "Richard Scott", amt: "$890.00", color: "#5B3DE0" },
];

// ============ NAV ============
const nav = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');
navBurger?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navBurger.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav__links a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('is-open'));
});

// ============ CURRENCY CONVERTER ============
const fromAmt = document.getElementById('fromAmt');
const fromCur = document.getElementById('fromCur');
const toCur = document.getElementById('toCur');
const toAmt = document.getElementById('toAmt');
const converterRate = document.getElementById('converterRate');
const converterSwap = document.getElementById('converterSwap');

function convert() {
  const amount = parseFloat(fromAmt.value) || 0;
  const from = fromCur.value;
  const to = toCur.value;
  const usdValue = amount * RATES[from];
  const result = usdValue / RATES[to];
  const unitRate = RATES[from] / RATES[to];

  toAmt.textContent = result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  converterRate.textContent = `1 ${from} = ${unitRate.toFixed(4)} ${to} · mid-market rate`;
}

[fromAmt, fromCur, toCur].forEach(el => el?.addEventListener('input', convert));

converterSwap?.addEventListener('click', () => {
  const tmp = fromCur.value;
  fromCur.value = toCur.value;
  toCur.value = tmp;
  convert();
});

convert();

// ============ TICKER TAPE ============
const tickerTrack = document.getElementById('tickerTrack');
if (tickerTrack) {
  const buildSet = () => TICKER_DATA.map(t => `
    <span>${t.pair} <strong style="color:${t.up ? '#1FBE8C' : '#FF7A59'}">${t.val} ${t.chg}</strong></span>
  `).join('');
  // duplicate content for seamless loop
  tickerTrack.innerHTML = buildSet() + buildSet();
}

// ============ TRANSACTIONS LIST ============
const txList = document.getElementById('txList');
if (txList) {
  txList.innerHTML = TRANSACTIONS.map(tx => `
    <li>
      <span class="tx-avatar" style="background:${tx.color}"></span>
      <div class="tx-info">
        <strong>${tx.name}</strong>
        <span>Payment successful</span>
      </div>
      <span class="tx-amt">${tx.amt}</span>
    </li>
  `).join('');
}

// ============ ACCORDIONS ============
document.querySelectorAll('.accordion').forEach(group => {
  const items = group.querySelectorAll('.accordion__item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      const panel = document.getElementById(targetId);
      const isOpen = item.classList.contains('is-open');

      // close all in this group
      items.forEach(i => {
        i.classList.remove('is-open');
        document.getElementById(i.getAttribute('data-target')).classList.remove('is-open');
      });

      // open clicked one if it wasn't already open
      if (!isOpen) {
        item.classList.add('is-open');
        panel.classList.add('is-open');
      }
    });
  });
  // open first item by default panel height
  const firstOpen = group.querySelector('.accordion__item.is-open');
  if (firstOpen) {
    document.getElementById(firstOpen.getAttribute('data-target')).classList.add('is-open');
  }
});

// ============ PRICING TOGGLE ============
const billingToggle = document.getElementById('billingToggle');
const priceNums = document.querySelectorAll('.price-card__num');
billingToggle?.addEventListener('click', (e) => {
  const btn = e.target.closest('.toggle__opt');
  if (!btn) return;
  const mode = btn.dataset.mode;

  billingToggle.querySelectorAll('.toggle__opt').forEach(o => o.classList.remove('is-active'));
  btn.classList.add('is-active');

  priceNums.forEach(num => {
    num.textContent = num.dataset[mode];
  });

  document.querySelectorAll('.price-card__amt small').forEach(small => {
    small.textContent = mode === 'monthly' ? '/mo' : '/yr';
  });
});

// ============ SCROLL REVEAL ============
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));
