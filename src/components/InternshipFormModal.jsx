import { useEffect, useState } from 'react';
import { INTERNSHIP_STATUSES, LOCATION_TYPES } from '../utils/constants';
import { getTodayDateInputValue } from '../utils/dateUtils';
import { validateInternshipForm } from '../utils/validation';
import { Button } from './Button';
import { Input } from './Input';
import { Modal } from './Modal';

function createInitialFormState(editingItem) {
  if (editingItem) {
    return {
      companyName: editingItem.companyName || '',
      role: editingItem.role || '',
      locationType: editingItem.locationType || 'Remote',
      applicationDate: editingItem.applicationDate || getTodayDateInputValue(),
      deadline: editingItem.deadline || '',
      stipend: editingItem.stipend || '',
      status: editingItem.status || 'Wishlist',
      jobLink: editingItem.jobLink || '',
      contactInfo: editingItem.contactInfo || '',
      notes: editingItem.notes || '',
    };
  }

  return {
    companyName: '',
    role: '',
    locationType: 'Remote',
    applicationDate: getTodayDateInputValue(),
    deadline: '',
    stipend: '',
    status: 'Wishlist',
    jobLink: '',
    contactInfo: '',
    notes: '',
  };
}

export function InternshipFormModal({
  isOpen,
  onClose,
  onSubmit,
  editingItem,
  saving = false,
}) {
  const [formData, setFormData] = useState(() =>
    createInitialFormState(editingItem)
  );
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setFormData(createInitialFormState(editingItem));
      setErrors({});
      setSubmitError('');
    }
  }, [isOpen, editingItem]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateInternshipForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      setSubmitError(err?.message || 'Unable to save internship entry.');
    }
  };

  const formId = 'internship-modal-form';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? 'Edit Internship' : 'Add New Internship'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={saving}>
            {editingItem ? 'Save Changes' : 'Add Internship'}
          </Button>
        </>
      }
    >
      <form id={formId} className="auth-form" onSubmit={handleFormSubmit} noValidate>
        {submitError && (
          <div className="alert alert-error" role="alert">
            {submitError}
          </div>
        )}

        <div className="form-grid-2">
          <Input
            label="Company Name"
            name="companyName"
            placeholder="e.g. Microsoft"
            value={formData.companyName}
            onChange={handleChange}
            error={errors.companyName}
            required
          />

          <Input
            label="Role / Position"
            name="role"
            placeholder="e.g. Software Engineering Intern"
            value={formData.role}
            onChange={handleChange}
            error={errors.role}
            required
          />
        </div>

        <div className="form-grid-2">
          <Input
            as="select"
            label="Location Type"
            name="locationType"
            value={formData.locationType}
            onChange={handleChange}
            error={errors.locationType}
            required
          >
            {LOCATION_TYPES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </Input>

          <Input
            as="select"
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            error={errors.status}
            required
          >
            {INTERNSHIP_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Input>
        </div>

        <div className="form-grid-2">
          <Input
            label="Application Date"
            name="applicationDate"
            type="date"
            value={formData.applicationDate}
            onChange={handleChange}
            error={errors.applicationDate}
            required
          />

          <Input
            label="Deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
            error={errors.deadline}
            required
          />
        </div>

        <div className="form-grid-2">
          <Input
            label="Stipend (Optional)"
            name="stipend"
            placeholder="e.g. ₹25,000/month"
            value={formData.stipend}
            onChange={handleChange}
            error={errors.stipend}
          />

          <Input
            label="Contact Person / Email"
            name="contactInfo"
            placeholder="e.g. recruiter@company.com"
            value={formData.contactInfo}
            onChange={handleChange}
            error={errors.contactInfo}
          />
        </div>

        <Input
          label="Job Posting Link"
          name="jobLink"
          type="url"
          placeholder="https://careers.company.com/job/123"
          value={formData.jobLink}
          onChange={handleChange}
          error={errors.jobLink}
        />

        <Input
          as="textarea"
          label="Notes"
          name="notes"
          placeholder="Interview rounds, referral info, key skills..."
          value={formData.notes}
          onChange={handleChange}
          error={errors.notes}
        />
      </form>
    </Modal>
  );
}
