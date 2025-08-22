export default function ConfirmDeleteModal({ show, onConfirm, onCancel }) {
  if (!show) return null;

  const handleBackdrop = (e) => {
    if (e.target.id === "delete-modal") onCancel();
  };

  return (
    <div 
      id="delete-modal" 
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
            <h5 className="modal-title">Confirmar eliminación</h5>
            <button type="button" className="btn-close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p>¿Estás seguro de que deseas eliminar?</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
            <button className="btn btn-danger" onClick={onConfirm}>Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
