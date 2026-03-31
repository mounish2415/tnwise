const API = "http://localhost:3000";

function show(id) {
  document.querySelectorAll('.screen > div').forEach(div => div.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function backMenu() {
  show('menu');
}

async function login() {
  const pin = document.getElementById('pin').value;

  const res = await fetch(API + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin })
  });

  if (res.ok) {
    show('menu');
  } else {
    alert("Wrong PIN");
  }
}

async function getBalance() {
  const res = await fetch(API + '/balance');
  const data = await res.json();

  document.getElementById('message').innerText = "Balance: ₹" + data.balance;
  show('result');
}

async function withdraw() {
  const amount = Number(document.getElementById('withdrawAmount').value);

  const res = await fetch(API + '/withdraw', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount })
  });

  const data = await res.json();

  if (res.ok) {
    document.getElementById('message').innerText = "Collect Cash ₹" + amount;
    show('result');

    // 💸 Show cash animation
    document.getElementById('cash').classList.remove('hidden');
    setTimeout(() => {
      document.getElementById('cash').classList.add('hidden');
    }, 3000);
  } else {
    alert(data.message);
  }
}

async function deposit() {
  const amount = Number(document.getElementById('depositAmount').value);

  const res = await fetch(API + '/deposit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount })
  });

  const data = await res.json();

  document.getElementById('message').innerText = "Deposited ₹" + amount;
  show('result');
}

async function getStatement() {
  const res = await fetch(API + '/transactions');
  const data = await res.json();

  let text = "Transactions:\n";
  data.transactions.forEach(t => {
    text += `${t.type} ₹${t.amount}\n`;
  });

  document.getElementById('message').innerText = text;
  show('result');
}