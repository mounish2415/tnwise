const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 🧠 Fake Database
let user = {
  name: "Demo User",
  pin: "1234",
  balance: 50000,
  transactions: []
};

// 🔐 LOGIN
app.post('/login', (req, res) => {
  if (req.body.pin === user.pin) {
    res.json({ success: true, name: user.name });
  } else {
    res.status(401).json({ message: "Invalid PIN" });
  }
});

// 💰 BALANCE
app.get('/balance', (req, res) => {
  res.json({ balance: user.balance });
});

// 💸 WITHDRAW
app.post('/withdraw', (req, res) => {
  const { amount } = req.body;

  if (amount > user.balance) {
    return res.status(400).json({ message: "Insufficient Balance" });
  }

  user.balance -= amount;
  user.transactions.push({ type: "Withdraw", amount });

  res.json({ balance: user.balance });
});

// 💵 DEPOSIT
app.post('/deposit', (req, res) => {
  const { amount } = req.body;

  user.balance += amount;
  user.transactions.push({ type: "Deposit", amount });

  res.json({ balance: user.balance });
});

// 📜 STATEMENT
app.get('/transactions', (req, res) => {
  res.json({ transactions: user.transactions });
});

app.listen(3000, () => console.log("🚀 ATM running → http://localhost:3000"));