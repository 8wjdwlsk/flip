import "../App.css";
import React, { useState } from "react";

const Expenses = ({ initialExpenses = [] }) => {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [peopleCount, setPeopleCount] = useState(""); // 초기값 빈 문자열
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const perPersonExpense =
    totalExpenses / (parseInt(peopleCount) || 1); // 계산할 때만 숫자로 변환

  const addExpense = () => {
    setExpenses([
      ...expenses,
      { category: "", amount: "", date: selectedDate }, 
    ]);
  };

  const updateExpense = (index, field, value) => {
    const updated = [...expenses];
    if (field === "amount") {
      updated[index][field] = value === "" ? "" : parseInt(value) || 0;
    } else {
      updated[index][field] = value;
    }
    setExpenses(updated);
  };

  const filteredExpenses = expenses.filter((e) => e.date === selectedDate);

  return (
    <div className="expenses-page">
      <h2 className="page-title">여행 경비 관리</h2>

      <div className="card">
        <div className="card-header">
          <h3>오늘의 지출 내역</h3>
          <input
            type="date"
            className="date-picker"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="expense-list">
          {filteredExpenses.map((expense, index) => (
            <div key={index} className="expense-item">
              <input
                type="text"
                placeholder="지출 항목 입력 "
                className="expense-category-input"
                value={expense.category}
                onChange={(e) =>
                  updateExpense(index, "category", e.target.value)
                }
              />

              <input
                type="number"
                className="expense-amount-input"
                value={expense.amount === 0 ? "" : expense.amount} 
                onChange={(e) => updateExpense(index, "amount", e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="expense-summary">
          <div className="total-expense">
            <span>총 지출</span>
            <span>₩{totalExpenses.toLocaleString()}</span>
          </div>
          <div className="dutch-pay">
            <div className="people-counter">
              <span>인원수 :</span>
              <input
                type="number"
                value={peopleCount}
                onChange={(e) => setPeopleCount(e.target.value)} 
                min="1"
              />
              <span>명</span>
            </div>
            <div className="per-person">
              1인당 ₩{Math.round(perPersonExpense).toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <button className="btn-add-expense" onClick={addExpense}>
        + <span>지출 추가하기</span>
      </button>
    </div>
  );
};

export default Expenses;