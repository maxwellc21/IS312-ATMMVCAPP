import { useEffect, useState } from 'react';
import { api } from './api.js';

const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '900px',
    margin: '0 auto',
    padding: '24px'
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc'
  },
  button: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginRight: '10px'
  }
};

export default function App() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('atm_user') || 'null'));
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const loadData = async (userId) => {
    const accountData = await api.getAccount(userId);
    const transactionData = await api.getTransactions(userId);
    setAccount(accountData);
    setTransactions(Array.isArray(transactionData) ? transactionData : []);
  };

  useEffect(() => {
    if (user?.id) {
      loadData(user.id);
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage('');

    const result = mode === 'register'
      ? await api.register(form)
      : await api.login({ email: form.email, password: form.password });

    if (result.user) {
      setUser(result.user);
      localStorage.setItem('atm_user', JSON.stringify(result.user));
      setForm({ name: '', email: '', password: '' });
      setMessage(result.message || 'Success');
    } else {
      setMessage(result.message || 'Something went wrong');
    }
  };

  const handleTransaction = async (type) => {
    if (!amount) return;
    const result = await api.transact({ userId: user.id, type, amount: Number(amount) });
    if (result.transaction) {
      setAmount('');
      setMessage(`${type} successful`);
      loadData(user.id);
    } else {
      setMessage(result.message || 'Transaction failed');
    }
  };

  const logout = () => {
    setUser(null);
    setAccount(null);
    setTransactions([]);
    localStorage.removeItem('atm_user');
  };

  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h1>ATM Microservices App</h1>
          <p>Simple React + Node.js + MongoDB Atlas demo.</p>

          <div style={{ marginBottom: '16px' }}>
            <button style={styles.button} onClick={() => setMode('login')}>Login</button>
            <button style={styles.button} onClick={() => setMode('register')}>Register</button>
          </div>

          <form onSubmit={handleAuth}>
            {mode === 'register' && (
              <input
                style={styles.input}
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
              />
            )}

            <input
              style={styles.input}
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              style={styles.input}
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />

            <button style={styles.button} type="submit">
              {mode === 'register' ? 'Create Account' : 'Login'}
            </button>
          </form>

          {message && <p>{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Welcome, {user.name}</h1>
        <p>Email: {user.email}</p>
        <button style={styles.button} onClick={logout}>Logout</button>
      </div>

      <div style={styles.card}>
        <h2>Account Summary</h2>
        <p><strong>Account Number:</strong> {account?.accountNumber || 'Loading...'}</p>
        <p><strong>Balance:</strong> K {account?.balance ?? 0}</p>
      </div>

      <div style={styles.card}>
        <h2>Deposit / Withdraw</h2>
        <input
          style={styles.input}
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button style={styles.button} onClick={() => handleTransaction('deposit')}>Deposit</button>
        <button style={styles.button} onClick={() => handleTransaction('withdraw')}>Withdraw</button>
        {message && <p>{message}</p>}
      </div>

      <div style={styles.card}>
        <h2>Transaction History</h2>
        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          <table width="100%" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th align="left">Type</th>
                <th align="left">Amount</th>
                <th align="left">Balance After</th>
                <th align="left">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.type}</td>
                  <td>K {tx.amount}</td>
                  <td>K {tx.balanceAfter}</td>
                  <td>{new Date(tx.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
