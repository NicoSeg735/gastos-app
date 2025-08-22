import { useState } from "react";
import { z } from "zod";

const DEFAULT_VALUES = {
  title: "",
  category: "",
  amount: "",
  description: "",
};

export default function ExpenseForm({ initialData = {}, onSubmit, readOnly = false }) {
  const [formValues, setFormValues] = useState({ ...DEFAULT_VALUES, ...initialData });
  const [errors, setErrors] = useState({});

  const expenseSchema = z.object({
    title: z.string().min(4, 'El título debe tener al menos 4 caracteres'),
    category: z
      .enum(["Food", "Transport", "Health", "Education", "Other"], {
        errorMap: () => ({ message: "La categoría es obligatoria" }),
      }),
    amount: z.coerce.number({ invalid_type_error: "El monto debe ser un número" }).positive("El monto debe ser mayor que 0"),
    description: z.preprocess(
      (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
      z.string().max(500, "La descripción es demasiado larga").optional()
    ),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = expenseSchema.safeParse(formValues);
    console.log(result);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        title: fieldErrors.title?.[0],
        category: fieldErrors.category?.[0],
        amount: fieldErrors.amount?.[0],
        description: fieldErrors.description?.[0],
      });
      return;
    }
    setErrors({});
    onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit} className="vstack gap-3" noValidate>
      <div>
        <label className="form-label" htmlFor="title">Título</label>
        <input
          id="title"
          name="title"
          className={`form-control ${errors.title ? "is-invalid" : ""}`}
          type="text"
          value={formValues.title}
          onChange={handleChange}
          disabled={readOnly}
        />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="category">Categoría</label>
        <select
          id="category"
          name="category"
          className={`form-select ${errors.category ? "is-invalid" : ""}`}
          value={formValues.category}
          onChange={handleChange}
          disabled={readOnly}
        >
          <option value="">Selecciona una categoría</option>
          <option value="Food">Comida</option>
          <option value="Transport">Transporte</option>
          <option value="Health">Salud</option>
          <option value="Education">Educación</option>
          <option value="Other">Otro</option>
        </select>
        {errors.category && <div className="invalid-feedback">{errors.category}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="amount">Monto</label>
        <input
          id="amount"
          name="amount"
          className={`form-control ${errors.amount ? "is-invalid" : ""}`}
          type="number"
          step="0.01"
          value={formValues.amount}
          onChange={handleChange}
          disabled={readOnly}
        />
        {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="description">Descripción</label>
        <textarea
          id="description"
          name="description"
          className={`form-control ${errors.description ? "is-invalid" : ""}`}
          rows="3"
          value={formValues.description}
          onChange={handleChange}
          disabled={readOnly}
        />
        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
      </div>
      {!readOnly && (
        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary">Guardar</button>
        </div>
      )}
    </form>
  );
}
