import { useState } from "react";

const DEFAULT_VALUES = {
  title: "",
  category: "",
  amount: "",
  description: "",
};

export default function ExpenseForm({ initialData = {}, onSubmit, readOnly = false }) {
  const [formValues, setFormValues] = useState({ ...DEFAULT_VALUES, ...initialData });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  return (
    <form onSubmit={handleSubmit} className="vstack gap-3">
      <div>
        <label className="form-label" htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          className="form-control"
          type="text"
          value={formValues.title}
          onChange={handleChange}
          disabled={readOnly}
          required
        />
      </div>
      <div>
        <label className="form-label" htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          className="form-select"
          value={formValues.category}
          onChange={handleChange}
          disabled={readOnly}
          required
        >
          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label className="form-label" htmlFor="amount">Amount</label>
        <input
          id="amount"
          name="amount"
          className="form-control"
          type="number"
          step="0.01"
          value={formValues.amount}
          onChange={handleChange}
          disabled={readOnly}
          required
        />
      </div>
      <div>
        <label className="form-label" htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          className="form-control"
          rows="3"
          value={formValues.description}
          onChange={handleChange}
          disabled={readOnly}
        />
      </div>
      {!readOnly && (
        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary">Save</button>
        </div>
      )}
    </form>
  );
}
