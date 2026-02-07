import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

/**
 * DeleteConfirmationModal Component
 *
 * Renders a Material UI Dialog for confirming account deletion.
 * Displays the account name in the confirmation message and provides
 * confirm and cancel buttons.
 *
 * Requirements: 5.1
 *
 * @param {Object} props - Component props
 * @param {boolean} props.open - Whether the modal is open
 * @param {string} props.accountName - Name of the account to be deleted
 * @param {Function} props.onConfirm - Callback function when deletion is confirmed
 * @param {Function} props.onCancel - Callback function when deletion is cancelled
 */
function DeleteConfirmationModal({ open, accountName, onConfirm, onCancel }) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      className="transition-all duration-300"
    >
      <DialogTitle
        id="delete-dialog-title"
        className="pb-2 font-bold text-lg sm:text-xl text-red-600"
      >
        Confirm Deletion
      </DialogTitle>
      <DialogContent className="pt-3">
        <DialogContentText
          id="delete-dialog-description"
          className="text-gray-700 dark:text-gray-300"
        >
          Are you sure you want to delete the account "
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {accountName}
          </span>
          "? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions className="px-3 pb-3 pt-2 gap-2">
        <Button
          onClick={onCancel}
          color="inherit"
          className="transition-all duration-200 hover:bg-gray-100"
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          className="transition-all duration-200 hover:scale-105 hover:shadow-md"
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteConfirmationModal;
