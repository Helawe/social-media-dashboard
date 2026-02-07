/**
 * Account Data Model
 *
 * Represents a social media account with its associated metrics.
 */

/**
 * Account shape/interface
 * @typedef {Object} Account
 * @property {string} id - Unique identifier (UUID or timestamp-based)
 * @property {string} platformName - Name of the social media platform
 * @property {number} followersCount - Number of followers (>= 0)
 * @property {number} engagementRate - Engagement rate as percentage (>= 0)
 * @property {number} postsCount - Total number of posts (>= 0)
 */

/**
 * Generate a unique ID for an account
 * Uses crypto.randomUUID() if available, otherwise falls back to timestamp-based ID
 * @returns {string} Unique identifier
 */
export function generateAccountId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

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
 * Validate all fields of an account
 * @param {Object} accountData - Account data to validate
 * @param {string} accountData.platformName - Platform name
 * @param {number} accountData.followersCount - Followers count
 * @param {number} accountData.engagementRate - Engagement rate
 * @param {number} accountData.postsCount - Posts count
 * @returns {Object} Object with field names as keys and error messages as values
 */
export function validateAccount(accountData) {
  const errors = {};

  const platformNameError = validatePlatformName(accountData.platformName);
  if (platformNameError) {
    errors.platformName = platformNameError;
  }

  const followersCountError = validateFollowersCount(
    accountData.followersCount,
  );
  if (followersCountError) {
    errors.followersCount = followersCountError;
  }

  const engagementRateError = validateEngagementRate(
    accountData.engagementRate,
  );
  if (engagementRateError) {
    errors.engagementRate = engagementRateError;
  }

  const postsCountError = validatePostsCount(accountData.postsCount);
  if (postsCountError) {
    errors.postsCount = postsCountError;
  }

  return errors;
}

/**
 * Check if validation errors object is empty (i.e., no errors)
 * @param {Object} errors - Errors object from validateAccount
 * @returns {boolean} True if there are no errors, false otherwise
 */
export function isValidAccount(errors) {
  return Object.keys(errors).length === 0;
}

/**
 * Create a new account with generated ID
 * @param {Object} accountData - Account data without ID
 * @returns {Account} Complete account object with ID
 */
export function createAccount(accountData) {
  return {
    id: generateAccountId(),
    platformName: accountData.platformName,
    followersCount: Number(accountData.followersCount),
    engagementRate: Number(accountData.engagementRate),
    postsCount: Number(accountData.postsCount),
  };
}
