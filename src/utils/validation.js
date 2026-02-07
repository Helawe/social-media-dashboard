/**
 * Form Validation Utilities
 *
 * This module provides validation functions for form inputs in the Social Media Dashboard.
 * It validates platform name, followers count, engagement rate, and posts count fields.
 *
 * Requirements: 6.1, 6.2, 6.5
 */

/**
 * Validate platform name field
 * @param {string} platformName - Platform name to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
export function validatePlatformName(platformName) {
  if (platformName === undefined || platformName === null) {
    return "Platform name is required";
  }

  if (typeof platformName !== "string") {
    return "Platform name must be a string";
  }

  if (platformName.trim() === "") {
    return "Platform name is required";
  }

  if (platformName.length > 50) {
    return "Platform name must be less than 50 characters";
  }

  return null;
}

/**
 * Validate followers count field
 * @param {number} followersCount - Followers count to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
export function validateFollowersCount(followersCount) {
  if (
    followersCount === undefined ||
    followersCount === null ||
    followersCount === ""
  ) {
    return "Followers count is required";
  }

  const num = Number(followersCount);

  if (isNaN(num)) {
    return "Followers count must be a valid number";
  }

  if (!isFinite(num)) {
    return "Followers count must be a valid number";
  }

  if (num < 0) {
    return "Followers count must be a positive number";
  }

  if (!Number.isInteger(num)) {
    return "Followers count must be an integer";
  }

  if (num > 999999999) {
    return "Followers count must be less than 999,999,999";
  }

  return null;
}

/**
 * Validate engagement rate field
 * @param {number} engagementRate - Engagement rate to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
export function validateEngagementRate(engagementRate) {
  if (
    engagementRate === undefined ||
    engagementRate === null ||
    engagementRate === ""
  ) {
    return "Engagement rate is required";
  }

  const num = Number(engagementRate);

  if (isNaN(num)) {
    return "Engagement rate must be a valid number";
  }

  if (!isFinite(num)) {
    return "Engagement rate must be a valid number";
  }

  if (num < 0) {
    return "Engagement rate must be a positive number";
  }

  if (num > 100) {
    return "Engagement rate must be less than or equal to 100";
  }

  return null;
}

/**
 * Validate posts count field
 * @param {number} postsCount - Posts count to validate
 * @returns {string|null} Error message if invalid, null if valid
 */
export function validatePostsCount(postsCount) {
  if (postsCount === undefined || postsCount === null || postsCount === "") {
    return "Posts count is required";
  }

  const num = Number(postsCount);

  if (isNaN(num)) {
    return "Posts count must be a valid number";
  }

  if (!isFinite(num)) {
    return "Posts count must be a valid number";
  }

  if (num < 0) {
    return "Posts count must be a positive number";
  }

  if (!Number.isInteger(num)) {
    return "Posts count must be an integer";
  }

  if (num > 999999) {
    return "Posts count must be less than 999,999";
  }

  return null;
}

/**
 * Validate all fields of an account form
 * Returns an error object with field-level error messages
 *
 * @param {Object} formData - Form data to validate
 * @param {string} formData.platformName - Platform name
 * @param {number|string} formData.followersCount - Followers count
 * @param {number|string} formData.engagementRate - Engagement rate
 * @param {number|string} formData.postsCount - Posts count
 * @returns {Object} Object with field names as keys and error messages as values
 *                   Empty object if no errors
 */
export function validateAccountForm(formData) {
  const errors = {};

  const platformNameError = validatePlatformName(formData.platformName);
  if (platformNameError) {
    errors.platformName = platformNameError;
  }

  const followersCountError = validateFollowersCount(formData.followersCount);
  if (followersCountError) {
    errors.followersCount = followersCountError;
  }

  const engagementRateError = validateEngagementRate(formData.engagementRate);
  if (engagementRateError) {
    errors.engagementRate = engagementRateError;
  }

  const postsCountError = validatePostsCount(formData.postsCount);
  if (postsCountError) {
    errors.postsCount = postsCountError;
  }

  return errors;
}

/**
 * Check if validation errors object is empty (i.e., no errors)
 * @param {Object} errors - Errors object from validateAccountForm
 * @returns {boolean} True if there are no errors, false otherwise
 */
export function hasNoErrors(errors) {
  return Object.keys(errors).length === 0;
}
