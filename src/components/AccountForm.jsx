import { useState } from "react";
import { TextField, Box } from "@mui/material";
import { validateAccountForm } from "../utils/validation.js";

/**
 * AccountForm Component
 *
 * Renders a form with Material UI TextField components for creating or editing
 * a social media account. Handles input changes, validation, and displays
 * validation errors using helper text.
 *
 * Requirements: 3.1, 4.1, 6.3
 *
 * @param {Object} props - Component props
 * @param {Object|null} props.initialData - Initial form data for editing (null for add mode)
 * @param {string} props.initialData.platformName - Platform name
 * @param {number|string} props.initialData.followersCount - Followers count
 * @param {number|string} props.initialData.engagementRate - Engagement rate
 * @param {number|string} props.initialData.postsCount - Posts count
 * @param {Function} props.onSubmit - Callback function when form is submitted with valid data
 * @param {Object} props.errors - Validation errors object with field names as keys
 */
function AccountForm({ initialData, onSubmit, errors = {} }) {
  // Initialize form data from initialData or empty values
  const [formData, setFormData] = useState({
    platformName: initialData?.platformName || "",
    followersCount: initialData?.followersCount ?? "",
    engagementRate: initialData?.engagementRate ?? "",
    postsCount: initialData?.postsCount ?? "",
  });

  // Local validation errors state
  const [localErrors, setLocalErrors] = useState({});

  // Merge external errors with local errors
  const displayErrors = { ...localErrors, ...errors };

  /**
   * Handle input change for any field
   * Updates form data and clears validation error for that field
   */
  const handleChange = (field) => (event) => {
    const value = event.target.value;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error for this field when user starts typing
    if (displayErrors[field]) {
      setLocalErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  /**
   * Handle blur event for validation
   * Validates the field when user leaves it
   */
  const handleBlur = (field) => () => {
    const validationErrors = validateAccountForm(formData);

    if (validationErrors[field]) {
      setLocalErrors((prev) => ({
        ...prev,
        [field]: validationErrors[field],
      }));
    }
  };

  /**
   * Handle form submission
   * Validates all fields and calls onSubmit if valid
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateAccountForm(formData);

    if (Object.keys(validationErrors).length === 0) {
      // Form is valid, call onSubmit with form data
      onSubmit(formData);
    } else {
      // Form has errors, update local errors state
      setLocalErrors(validationErrors);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <TextField
        fullWidth
        margin="normal"
        id="platformName"
        name="platformName"
        label="Platform Name"
        value={formData.platformName}
        onChange={handleChange("platformName")}
        onBlur={handleBlur("platformName")}
        error={Boolean(displayErrors.platformName)}
        helperText={
          displayErrors.platformName || "e.g., Twitter, Instagram, LinkedIn"
        }
        required
        className="transition-all duration-200 focus-within:scale-[1.01]"
      />

      <TextField
        fullWidth
        margin="normal"
        id="followersCount"
        name="followersCount"
        label="Followers Count"
        type="number"
        value={formData.followersCount}
        onChange={handleChange("followersCount")}
        onBlur={handleBlur("followersCount")}
        error={Boolean(displayErrors.followersCount)}
        helperText={displayErrors.followersCount || "Number of followers"}
        required
        inputProps={{ min: 0, step: 1 }}
        className="transition-all duration-200 focus-within:scale-[1.01]"
      />

      <TextField
        fullWidth
        margin="normal"
        id="engagementRate"
        name="engagementRate"
        label="Engagement Rate (%)"
        type="number"
        value={formData.engagementRate}
        onChange={handleChange("engagementRate")}
        onBlur={handleBlur("engagementRate")}
        error={Boolean(displayErrors.engagementRate)}
        helperText={
          displayErrors.engagementRate ||
          "Engagement rate as percentage (0-100)"
        }
        required
        inputProps={{ min: 0, max: 100, step: 0.1 }}
        className="transition-all duration-200 focus-within:scale-[1.01]"
      />

      <TextField
        fullWidth
        margin="normal"
        id="postsCount"
        name="postsCount"
        label="Posts Count"
        type="number"
        value={formData.postsCount}
        onChange={handleChange("postsCount")}
        onBlur={handleBlur("postsCount")}
        error={Boolean(displayErrors.postsCount)}
        helperText={displayErrors.postsCount || "Total number of posts"}
        required
        inputProps={{ min: 0, step: 1 }}
        className="transition-all duration-200 focus-within:scale-[1.01]"
      />
    </Box>
  );
}

export default AccountForm;
