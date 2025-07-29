import { Link } from "react-router-dom";

export default function ExpenseCard({ expense, onDelete }) {
  return (
    <div className="card mb-2">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 className="card-title mb-0">{expense.title}</h5>
            <small className="text-muted">{expense.category} - ${expense.amount}</small>
          </div>
          <div className="btn-group">
            <Link to={`/expense/${expense.id}`} className="btn btn-sm btn-outline-primary">View</Link>
            <Link to={`/expense/${expense.id}?edit=true`} className="btn btn-sm btn-outline-secondary">Edit</Link>
            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(expense.id)}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
