import { useState, useEffect } from "react";
import ExpenseCard from "../components/expenses/ExpenseCard";
import ExpenseModal from "../components/expenses/ExpenseModal";
import ConfirmDeleteModal from "../components/expenses/ConfirmDeleteModal";
import { useExpenses } from "../contexts/Expenses/useExpenses";
import { useQueryParams } from "../hooks/useQueryParams";
import Pagination from "../components/Pagination";
import { useDebounce } from "../utils/useDebounce";

export default function ExpensesList() {
  const { getPaginatedExpenses, addExpense, deleteExpense } = useExpenses();
  const { getParam, setParam } = useQueryParams();
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const search = getParam("search");
  const category = getParam("category");
  const page = Number(getParam("page") || 1);
  const pageSize = Number(getParam("pageSize") || 3);

  const debouncedSearch = useDebounce(searchInput, 1000);

  useEffect(() => {
    const initialSearch = getParam("search") || "";
    setSearchInput(initialSearch);
  }, [getParam]);

  useEffect(() => {
    if (debouncedSearch !== search) {
      setParam("search", debouncedSearch);
    }
  }, [debouncedSearch, search, setParam]);

  const handleSearch = (e) => {
    setSearchInput(e.target.value);
  };

  const handleCategory = (e) => {
    setParam("category", e.target.value);
  };

  const handleAdd = (data, options = {}) => {
    const newExpense = { ...data, id: crypto.randomUUID() };
    addExpense(newExpense);
    
    if (options.shouldClose !== false) {
      setShowModal(false);
    }
  };

  const { items, totalPages, page: currentPage } = getPaginatedExpenses({
    search,
    category,
    page,
    pageSize,
  });

  const handleClearFilters = () => {
    setParam("search", "");
    setParam("category", "");
    setParam("page", "1");
    setSearchInput("");
  };

  return (
    <div>
      <div className="mb-3 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar"
          value={searchInput}
          onChange={handleSearch}
        />
        <select className="form-select" value={category} onChange={handleCategory}>
          <option value="">Todas</option>
          <option value="Food">Comida</option>
          <option value="Transport">Transporte</option>
          <option value="Health">Salud</option>
          <option value="Education">Educación</option>
          <option value="Other">Otro</option>
        </select>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Nuevo gasto
        </button>
        <button
          className="btn btn-danger"
          onClick={handleClearFilters}
        >
          Borrar filtros
        </button>
      </div>

      {items.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={(id) => setDeleteId(id)}
        />
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(p) => setParam("page", String(p))}
      />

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
