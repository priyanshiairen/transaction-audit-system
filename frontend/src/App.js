import { useEffect, useState } from "react";

function App() {
  const [receiverId, setReceiverId] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  const USER_ID = 1; // Logged-in user (Alice)

  // Fetch transaction history
  const fetchTransactions = async () => {
    const res = await fetch(
      `http://127.0.0.1:5000/transactions/${USER_ID}`
    );
    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Handle transfer
  const handleTransfer = async () => {
    const res = await fetch("http://127.0.0.1:5000/transfer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sender_id: USER_ID,
        receiver_id: Number(receiverId),
        amount: Number(amount),
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Transfer Successful");
      fetchTransactions();
      setReceiverId("");
      setAmount("");
    } else {
      alert(data.error);
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>💸 Fund Transfer</h2>

      <input
        placeholder="Receiver ID"
        value={receiverId}
        onChange={(e) => setReceiverId(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />

      <button onClick={handleTransfer}>Transfer</button>

      <hr />

      <h2>📜 Transaction History</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Sender</th>
            <th>Receiver</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, i) => (
            <tr key={i}>
              <td>{t.sender_id}</td>
              <td>{t.receiver_id}</td>
              <td>{t.amount}</td>
              <td>{t.status}</td>
              <td>{t.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
