import { useLocalStorage } from "../../hooks/useLocalStorage";
import ExpensesContext from "./ExpensesContext";

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const updateExpense = (id, updated) => {
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, ...updated } : e)));
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const getExpense = (id) => expenses.find((e) => e.id === id);

  const getPaginatedExpenses = ({ search = "", category = "", page = 1, pageSize = 10 } = {}) => {
    const normalizedSearch = String(search || "").toLowerCase();
    const normalizedCategory = String(category || "");

    const filtered = expenses.filter((e) => {
      const matchesSearch = e.title.toLowerCase().includes(normalizedSearch);
      const matchesCategory = normalizedCategory ? e.category === normalizedCategory : true;
      return matchesSearch && matchesCategory;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(Math.max(1, page), totalPages);
    const startIndex = (currentPage - 1) * pageSize;
    const items = filtered.slice(startIndex, startIndex + pageSize);

    return { items, total, totalPages, page: currentPage, pageSize };
  };

  return (
    <ExpensesContext.Provider
      value={{ expenses, addExpense, updateExpense, deleteExpense, getExpense, getPaginatedExpenses }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}
