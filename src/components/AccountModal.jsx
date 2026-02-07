import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import AccountForm from "./AccountForm.jsx";
import { validateAccountForm } from "../utils/validation.js";
import { generateAccountId } from "../models/Account.js";

/**
 * AccountModal Component
 *
 * Renders a Material UI Dialog containing an AccountForm for adding or editing
 * social media accounts. Handles form submission with validation, pre-fills data
 * in edit mode, and clears form in add mode.
 *
 * Requirements: 3.1, 4.1
 *
 * @param {Object} props - Component props
 * @param {boolean} props.open - Whether the modal is open
 * @param {'add'|'edit'} props.mode - Modal mode: 'add' for creating new account, 'edit' for updating existing
 * @param {Object|null} props.account - Account data for edit mode (null for add mode)
 * @param {string} props.account.id - Account ID
 * @param {string} props.account.platformName - Platform name
 * @param {number} props.account.followersCount - Followers count
 * @param {number} props.account.engagementRate - Engagement rate
 * @param {number} props.account.postsCount - Posts count
 * @param {Function} props.onClose - Callback function when modal is closed
 * @param {Function} props.onSubmit - Callback function when form is submitted with valid data
 */
function AccountModal({ open, mode, account, onClose, onSubmit }) {
  const [formKey, setFormKey] = useState(0);
  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  // Update form data when modal opens or mode/account changes
  useEffect(() => {
    if (open) {
      if (mode === "edit" && account) {
        // Pre-fill form data with account information in edit mode
        setFormData({
          platformName: account.platformName,
          followersCount: account.followersCount,
          engagementRate: account.engagementRate,
          postsCount: account.postsCount,
        });
      } else {
        // Clear form data in add mode
        setFormData({
          platformName: "",
          followersCount: "",
          engagementRate: "",
          postsCount: "",
        });
      }
      // Clear errors when modal opens
      setErrors({});
      // Force form to remount by changing key
      setFormKey((prev) => prev + 1);
    }
  }, [open, mode, account]);

  /**
   * Handle form submission
   * Validates form data and calls onSubmit if valid
   */
  const handleSubmit = (submittedFormData) => {
    // Validate form data
    const validationErrors = validateAccountForm(submittedFormData);

    if (Object.keys(validationErrors).length === 0) {
      // Form is valid, prepare account data
      const accountData = {
        platformName: submittedFormData.platformName,
        followersCount: Number(submittedFormData.followersCount),
        engagementRate: Number(submittedFormData.engagementRate),
        postsCount: Number(submittedFormData.postsCount),
      };

      // Add ID for new accounts or use existing ID for edits
      if (mode === "edit" && account) {
        accountData.id = account.id;
      } else {
        accountData.id = generateAccountId();
      }

      // Call parent onSubmit callback
      onSubmit(accountData);

      // Close modal
      handleClose();
    } else {
      // Form has errors, update errors state
      setErrors(validationErrors);
    }
  };

  /**
   * Handle modal close
   * Clears form data and errors
   */
  const handleClose = () => {
    setFormData(null);
    setErrors({});
    setFormKey((prev) => prev + 1);
    onClose();
  };

  /**
   * Handle save button click
   * Triggers form submission by dispatching submit event
   */
  const handleSaveClick = () => {
    if (formRef.current) {
      // Find the form element and trigger submit
      const formElement = formRef.current.querySelector("form");
      if (formElement) {
        formElement.dispatchEvent(
          new Event("submit", { cancelable: true, bubbles: true }),
        );
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      className="transition-all duration-300"
    >
      <DialogTitle className="pb-2 font-bold text-lg sm:text-xl">
        {mode === "add" ? "Add New Account" : "Edit Account"}
      </DialogTitle>
      <DialogContent ref={formRef} className="pt-3">
        {formData && (
          <AccountForm
            key={formKey}
            initialData={formData}
            onSubmit={handleSubmit}
            errors={errors}
          />
        )}
      </DialogContent>
      <DialogActions className="px-3 pb-3 pt-2 gap-2">
        <Button
          onClick={handleClose}
          color="inherit"
          className="transition-all duration-200 hover:bg-gray-100"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSaveClick}
          variant="contained"
          color="primary"
          className="transition-all duration-200 hover:scale-105 hover:shadow-md"
        >
          {mode === "add" ? "Add" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AccountModal;
