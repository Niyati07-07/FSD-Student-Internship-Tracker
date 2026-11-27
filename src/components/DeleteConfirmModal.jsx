import { Button } from './Button';
import { Modal } from './Modal';

export function DeleteConfirmModal({
  isOpen,
  item,
  onClose,
  onConfirm,
  deleting = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Internship"
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={deleting}>
            Delete
          </Button>
        </>
      }
    >
      <p style={{ marginTop: 0 }}>
        Are you sure you want to delete{' '}
        <strong>{item?.companyName}</strong> ({item?.role})? This action cannot
        be undone.
      </p>
    </Modal>
  );
}
