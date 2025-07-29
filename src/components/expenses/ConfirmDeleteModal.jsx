export default function ConfirmDeleteModal({ show, onConfirm, onCancel }) {
  if (!show) return null;

  const handleBackdrop = (e) => {
    if (e.target.id === "delete-modal") onCancel();
  };

  return (
    <div id="delete-modal" className="modal d-block" tabIndex="-1" onClick={handleBackdrop}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Confirm delete</h5>
            <button type="button" className="btn-close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p>Are you sure you want to delete?</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
