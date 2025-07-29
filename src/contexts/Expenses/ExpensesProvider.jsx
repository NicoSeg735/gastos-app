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

  return (
    <ExpensesContext.Provider
      value={{ expenses, addExpense, updateExpense, deleteExpense, getExpense }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}
