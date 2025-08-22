import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NumericFormat } from "react-number-format";
import { CATEGORY_LABELS } from "../../constants/categories";
import DateInput from "../form/DateInput";
import { simulateDelay } from "../../utils/simulateDelay";

const DEFAULT_VALUES = {
  title: "",
  category: "",
  amount: "",
  description: "",
  date: "",
};

const expenseSchema = z.object({
    title: z.string().min(4, 'El título debe tener al menos 4 caracteres'),
    category: z
      .enum(Object.keys(CATEGORY_LABELS), {
        errorMap: () => ({ message: "La categoría es obligatoria" }),
      }),
    amount: z.coerce.number({ invalid_type_error: "El monto debe ser un número" }).positive("El monto debe ser mayor que 0"),
    description: z.preprocess(
      (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
      z.string().max(500, "La descripción es demasiado larga").optional()
    ),
    date: z.string()
      .min(1, "La fecha es obligatoria")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "La fecha debe tener el formato DD/MM/YYYY")
      .refine((dateStr) => {
        const parts = dateStr.split("/");
        if (parts.length !== 3) return false;
        
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);
        
        if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
          return false;
        }
        
        const date = new Date(year, month - 1, day);
        return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year;
      }, "La fecha ingresada no es válida"),
  });

export default function ExpenseForm({ initialData = {}, onSubmit, readOnly = false }) {
  const [isLoading, setIsLoading] = useState(false);
  const [keepCreating, setKeepCreating] = useState(false);
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(expenseSchema),
    defaultValues: { ...DEFAULT_VALUES, ...initialData },
  });

  const onSubmitForm = async (data) => {
    setIsLoading(true);
    try {
      await simulateDelay();
      await onSubmit(data, { shouldClose: !keepCreating });
      
      if (keepCreating) {
        reset();
        
        setTimeout(() => {
          document.getElementById('title')?.focus();
        }, 100);
      }
    } catch (error) {
      console.error("Error submitting expense:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="vstack gap-3" noValidate>
      <div>
        <label className="form-label" htmlFor="title">Título</label>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              id="title"
              className={`form-control ${errors.title ? "is-invalid" : ""}`}
              type="text"
              disabled={readOnly || isLoading}
            />
          )}
        />
        {errors.title && <div className="invalid-feedback">{errors.title.message}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="category">Categoría</label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <select
              {...field}
              id="category"
              className={`form-select ${errors.category ? "is-invalid" : ""}`}
              disabled={readOnly || isLoading}
            >
              <option value="">Selecciona una categoría</option>
              <option value="Food">Comida</option>
              <option value="Transport">Transporte</option>
              <option value="Health">Salud</option>
              <option value="Education">Educación</option>
              <option value="Other">Otro</option>
            </select>
          )}
        />
        {errors.category && <div className="invalid-feedback">{errors.category.message}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="amount">Monto</label>
        <Controller
          name="amount"
          control={control}
          render={({ field: { onChange, value, ...field } }) => (
            <NumericFormat
              {...field}
              id="amount"
              className={`form-control ${errors.amount ? "is-invalid" : ""}`}
              value={value}
              onValueChange={(values) => onChange(values.floatValue || "")}
              thousandSeparator={"."}
              decimalSeparator={","}
              prefix="$ "
              decimalScale={2}
              fixedDecimalScale={false}
              allowNegative={false}
              placeholder="$ 0,00"
              disabled={readOnly || isLoading}
            />
          )}
        />
        {errors.amount && <div className="invalid-feedback">{errors.amount.message}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="date">Fecha</label>
        <Controller
          name="date"
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              id="date"
              className={`form-control ${errors.date ? "is-invalid" : ""}`}
              disabled={readOnly || isLoading}
            />
          )}
        />
        {errors.date && <div className="invalid-feedback">{errors.date.message}</div>}
      </div>
      <div>
        <label className="form-label" htmlFor="description">Descripción</label>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <textarea
              {...field}
              id="description"
              className={`form-control ${errors.description ? "is-invalid" : ""}`}
              rows="3"
              disabled={readOnly || isLoading}
            />
          )}
        />
        {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
      </div>
      {!readOnly && (
        <>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="keepCreating"
              checked={keepCreating}
              onChange={(e) => setKeepCreating(e.target.checked)}
              disabled={isLoading}
            />
            <label className="form-check-label" htmlFor="keepCreating">
              Seguir creando gastos después de guardar
            </label>
          </div>
          <div className="d-flex justify-content-end">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Guardando...
                </>
              ) : (
                "Guardar"
              )}
            </button>
          </div>
        </>
      )}
    </form>
  );
}
