import { useParams } from "react-router-dom";
import ExpenseForm from "../components/expenses/ExpenseForm";
import { useExpenses } from "../contexts/Expenses/useExpenses";
import { useSearchParams } from "react-router-dom";

export default function ExpenseDetail() {
  const { id } = useParams();
  const { getExpense, updateExpense } = useExpenses();
  const [searchParams] = useSearchParams();
  const edit = searchParams.get("edit") === "true";

  const expense = getExpense(id);
  if (!expense) return <p>Gasto no encontrado</p>;

  const handleSubmit = (data) => {
    updateExpense(id, data);
  };

  return (
    <div>
      {edit ? (
        <ExpenseForm initialData={expense} onSubmit={handleSubmit} />
      ) : (
        <ExpenseForm initialData={expense} readOnly />
      )}
    </div>
  );
}
