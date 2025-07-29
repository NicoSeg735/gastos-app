import { useState } from "react";
import ExpenseCard from "../components/expenses/ExpenseCard";
import ExpenseModal from "../components/expenses/ExpenseModal";
import ConfirmDeleteModal from "../components/expenses/ConfirmDeleteModal";
import { useExpenses } from "../contexts/Expenses/useExpenses";
import { useQueryParams } from "../hooks/useQueryParams";

export default function ExpensesList() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const { getParam, setParam } = useQueryParams();
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const search = getParam("search");
  const category = getParam("category");

  const handleSearch = (e) => {
    setParam("search", e.target.value);
  };

  const handleCategory = (e) => {
    setParam("category", e.target.value);
  };

  const handleAdd = (data) => {
    const newExpense = { ...data, id: crypto.randomUUID() };
    addExpense(newExpense);
    setShowModal(false);
  };

  const filtered = expenses.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category ? e.category === category : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="mb-3 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Search"
          value={search}
          onChange={handleSearch}
        />
        <select className="form-select" value={category} onChange={handleCategory}>
          <option value="">All</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          New expense
        </button>
      </div>

      {filtered.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={(id) => setDeleteId(id)}
        />
      ))}

      <ExpenseModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAdd}
      />

      <ConfirmDeleteModal
        show={deleteId !== null}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          deleteExpense(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
