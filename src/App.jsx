import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  

  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "25px",
          width: "350px",
          borderRadius: "10px",
          border:"1px solid black",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Expense Tracker</h2>

        <div style={{ marginBottom: "15px" }}>
          <label>Expense Title</label>
          <input
            type="text"
            placeholder="Enter expense title"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Category</label>
          <select
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
            }}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
          </select>
        </div>

        <button
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Expense
        </button>
      </div>
    </div>
  )
}

export default App
