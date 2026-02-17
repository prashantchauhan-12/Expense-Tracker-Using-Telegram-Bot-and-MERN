import { useState, useEffect } from 'react'


import './App.css'

function App() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({ amount: '', category: '', date: '' });

  const API_URL = "http://localhost:5000/expenses";

  // 1. Fetch data from MongoDB
  const fetchExpenses = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setExpenses(data);
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 2. Add Expense via Form
  const addExpense = async (e) => {
    e.preventDefault();
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })

    const data = await response.json();
    console.log(data);
    setFormData({ amount: '', category: '', date: '' });
    fetchExpenses();
  }

  // 3. Delete Expense
  const deleteExpense = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    const data = await response.json();
    console.log(data);
    fetchExpenses();
  }

  // 4. Calculate Total Expenses
  const calculateTotalExpenses = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }


  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Expense Tracker</h1>
      </header>

      <div className="summary-card">
        <h2>Total Expenses</h2>
        <div className="total-amount">Rs.{calculateTotalExpenses()}</div>
      </div>

      <div className="main-content">
        <div className="form-section card">
          <h2>Add New Expense</h2>
          <form onSubmit={addExpense} className="expense-form">
            <div className="form-group">
              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="date"
                placeholder="Date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn-primary">Add Expense</button>
          </form>
        </div>

        <div className="list-section card">
          <h2>Recent Expenses</h2>
          <ul className="expense-list">
            <li className="list-header">
              <span>Amount</span>
              <span>Category</span>
              <span>Date</span>
              <span>Action</span>
            </li>
            {
              expenses.length > 0 ? (
                expenses.map((expense) => (
                  <li key={expense._id} className="expense-item">
                    <span className="expense-amount">Rs.{expense.amount}</span>
                    <span className="expense-category">{expense.category}</span>
                    <span className="expense-date">{new Date(expense.date).toLocaleDateString()}</span>
                    <span className="expense-action">
                      <button onClick={() => deleteExpense(expense._id)} className="btn-delete">Delete</button>
                    </span>
                  </li>
                ))
              ) : (
                <li className="no-expenses">No expenses found.</li>
              )
            }
          </ul>
        </div>
      </div>

    </div>
  )
}

export default App
