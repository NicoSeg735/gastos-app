import ExpenseForm from "./ExpenseForm";

export default function ExpenseModal({ show, onClose, onSubmit }) {
  if (!show) return null;

  const handleBackdrop = (e) => {
    if (e.target.id === "expense-modal") onClose();
  };

  return (
    <div
      id="expense-modal"
      className="modal d-block"
      tabIndex="-1"
      onClick={handleBackdrop}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(2px)'
      }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Nuevo gasto</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {onSubmit && <ExpenseForm onSubmit={onSubmit} />}
          </div>
        </div>
      </div>
    </div>
  );
}
