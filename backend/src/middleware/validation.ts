import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { STUDENT_COURSES, FACULTY_DEPARTMENTS } from '../utils/academic';

const DEFAULT_ALLOWED_IMAGE_HOSTS = [
  'storage.googleapis.com',
  'firebasestorage.googleapis.com',
  'lh3.googleusercontent.com',
  'avatars.githubusercontent.com',
  'graph.microsoft.com',
];

const ALLOWED_REACTION_EMOJIS = [
  '🔥', '👏', '💡', '👍', '❤️', '😂', '😮', '😢', '🎉', '🙏',
  'like', 'love', 'laugh', 'wow', 'sad', 'angry',
];

/**
 * Middleware to handle validation results.
 * Returns a 400 status with validation errors if any exist.
 */
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn('Validation failed', {
      path: req.path,
      method: req.method,
      errorCount: errors.array().length,
    });
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

/**
 * Validation rules for profile update.
 * - name: Optional, trimmed, 2-100 characters
 * - bio: Optional, trimmed, max 500 characters
 * - profilePicture: Optional, must be a valid HTTPS URL from an allowed host
 * - contactInformation: Optional, trimmed, max 200 characters
 */
export const validateProfileUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Bio must not exceed 500 characters'),
  body('profilePicture')
    .optional()
    .trim()
    .isURL({ protocols: ['https'], require_protocol: true })
    .withMessage('Profile picture must be a valid HTTPS URL')
    .custom((value: string) => {
      const extraHosts = (process.env.ALLOWED_IMAGE_HOSTS || '')
        .split(',')
        .map(host => host.trim().toLowerCase())
        .filter(Boolean);
      const allowedHosts = new Set([...DEFAULT_ALLOWED_IMAGE_HOSTS, ...extraHosts]);

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(value);
      } catch {
        throw new Error('Profile picture must be a valid HTTPS URL');
      }

      if (parsedUrl.protocol !== 'https:') {
        throw new Error('Profile picture URL must use HTTPS');
      }

      if (!allowedHosts.has(parsedUrl.hostname.toLowerCase())) {
        throw new Error('Profile picture URL host is not allowed');
      }

      return true;
    }),
  body('contactInformation')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Contact information must not exceed 200 characters'),
  body('course')
    .optional({ values: 'falsy' })
    .isString().withMessage('Course must be a string')
    .isIn([...STUDENT_COURSES])
    .withMessage(`Course must be one of: ${STUDENT_COURSES.join(', ')}`),
  body('facultyDepartment')
    .optional({ values: 'falsy' })
    .isString().withMessage('Faculty department must be a string')
    .isIn([...FACULTY_DEPARTMENTS])
    .withMessage(`Faculty department must be one of: ${FACULTY_DEPARTMENTS.join(', ')}`),
  handleValidationErrors
];

/**
 * Validation rules for syncing Firebase user profile.
 * - name: Optional string, trimmed, 1-100 characters
 * - course: Optional NU Manila CCIT student course
 * - facultyDepartment: Optional IT or CS faculty department
 */
export const validateSyncProfile = [
  body('name')
    .optional()
    .isString().withMessage('Name must be a string')
    .trim()
    .isLength({ min: 1, max: 100 }).withMessage('Name must be between 1 and 100 characters'),
  body('course')
    .optional({ values: 'falsy' })
    .isString().withMessage('Course must be a string')
    .isIn([...STUDENT_COURSES])
    .withMessage(`Course must be one of: ${STUDENT_COURSES.join(', ')}`),
  body('facultyDepartment')
    .optional({ values: 'falsy' })
    .isString().withMessage('Faculty department must be a string')
    .isIn([...FACULTY_DEPARTMENTS])
    .withMessage(`Faculty department must be one of: ${FACULTY_DEPARTMENTS.join(', ')}`),
  handleValidationErrors
];

/**
 * Validation rules for MongoDB ObjectId parameters.
 */
export const validateObjectId = [
  param('id')
    .isMongoId().withMessage('Invalid ID format'),
  handleValidationErrors
];

/**
 * Validation rules for userId route parameter.
 */
export const validateUserIdParam = [
  param('userId')
    .isMongoId().withMessage('Invalid user ID format'),
  handleValidationErrors
];

/**
 * Validation rules for search queries.
 * - query: Required, trimmed, minimum 1 character
 */
export const validateSearchQuery = [
  query('query')
    .trim()
    .notEmpty().withMessage('Search query is required')
    .isLength({ min: 1, max: 100 }).withMessage('Search query must be between 1 and 100 characters')
    .escape(),
  handleValidationErrors
];

// ============================================================================
// POST VALIDATION
// ============================================================================

/**
 * Validation rules for querying posts list.
 * - category: Optional string in allowed categories
 * - search: Optional string, trimmed, max 100 characters
 */
export const validateGetPostsQuery = [
  query('category')
    .optional({ values: 'falsy' })
    .isString().withMessage('Category must be a string')
    .isIn(['college-activities', 'general', 'extracurricular'])
    .withMessage('Category must be one of: college-activities, general, extracurricular'),
  query('search')
    .optional()
    .isString().withMessage('Search query must be a string')
    .trim()
    .isLength({ max: 100 }).withMessage('Search query must not exceed 100 characters'),
  handleValidationErrors
];

/**
 * Validation rules for creating a post.
 * - title: Required, trimmed, 1-200 characters
 * - description: Required, trimmed, 1-5000 characters
 * - category: Required, must be one of the allowed categories
 * - isAnonymous: Optional, must be boolean
 * - isAnnouncement: Optional, must be boolean
 * - attachments: Optional, must be array of valid URLs
 * - theme: Optional, string for post background theme
 */
export const validateCreatePost = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 1, max: 200 }).withMessage('Title must be between 1 and 200 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ min: 1, max: 5000 }).withMessage('Description must be between 1 and 5000 characters'),
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['college-activities', 'general', 'extracurricular']).withMessage('Category must be one of: college-activities, general, extracurricular'),
  body('isAnonymous')
    .optional()
    .customSanitizer(value => {
      // Handle string 'true'/'false' from FormData
      if (value === 'true') return true;
      if (value === 'false') return false;
      return value;
    })
    .isBoolean().withMessage('isAnonymous must be a boolean value'),
  body('isAnnouncement')
    .optional()
    .customSanitizer(value => {
      // Handle string 'true'/'false' from FormData
      if (value === 'true') return true;
      if (value === 'false') return false;
      return value;
    })
    .isBoolean().withMessage('isAnnouncement must be a boolean value'),
  body('theme')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Theme must be at most 50 characters'),
  body('attachments')
    .optional()
    .isArray().withMessage('Attachments must be an array')
    .custom((attachments: string[]) => {
      if (attachments && attachments.length > 0) {
        const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
        for (const url of attachments) {
          if (!urlRegex.test(url)) {
            throw new Error('Each attachment must be a valid URL');
          }
        }
      }
      return true;
    }),
  handleValidationErrors
];

/**
 * Validation rules for updating a post.
 * Similar to create but all fields are optional.
 */
export const validateUpdatePost = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 }).withMessage('Title must be between 1 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 1, max: 5000 }).withMessage('Description must be between 1 and 5000 characters'),
  body('category')
    .optional()
    .isIn(['college-activities', 'general', 'extracurricular']).withMessage('Category must be one of: college-activities, general, extracurricular'),
  body('isAnonymous')
    .optional()
    .customSanitizer(value => {
      // Handle string 'true'/'false' from FormData
      if (value === 'true') return true;
      if (value === 'false') return false;
      return value;
    })
    .isBoolean().withMessage('isAnonymous must be a boolean value'),
  body('isAnnouncement')
    .optional()
    .customSanitizer(value => {
      // Handle string 'true'/'false' from FormData
      if (value === 'true') return true;
      if (value === 'false') return false;
      return value;
    })
    .isBoolean().withMessage('isAnnouncement must be a boolean value'),
  body('theme')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Theme must be at most 50 characters'),
  body('attachments')
    .optional()
    .isArray().withMessage('Attachments must be an array'),
  handleValidationErrors
];

/**
 * Validation for post ID parameter.
 */
export const validatePostId = [
  param('id')
    .isMongoId().withMessage('Invalid post ID format'),
  handleValidationErrors
];

/**
 * Validation for post reaction emoji.
 */
export const validateReaction = [
  param('id')
    .isMongoId().withMessage('Invalid post ID format'),
  body('emoji')
    .notEmpty().withMessage('Reaction emoji is required')
    .isString().withMessage('Reaction emoji must be a string')
    .isIn(ALLOWED_REACTION_EMOJIS).withMessage('Invalid reaction emoji'),
  handleValidationErrors
];

// ============================================================================
// COMMENT VALIDATION
// ============================================================================

/**
 * Validation rules for creating a comment.
 * - content: Required, trimmed, 1-2000 characters
 */
export const validateCreateComment = [
  param('postId')
    .isMongoId().withMessage('Invalid post ID format'),
  body('content')
    .trim()
    .notEmpty().withMessage('Comment content is required')
    .isLength({ min: 1, max: 2000 }).withMessage('Comment must be between 1 and 2000 characters'),
  handleValidationErrors
];

/**
 * Validation rules for updating a comment.
 */
export const validateUpdateComment = [
  param('id')
    .isMongoId().withMessage('Invalid comment ID format'),
  body('content')
    .trim()
    .notEmpty().withMessage('Comment content is required')
    .isLength({ min: 1, max: 2000 }).withMessage('Comment must be between 1 and 2000 characters'),
  handleValidationErrors
];

/**
 * Validation for comment ID parameter.
 */
export const validateCommentId = [
  param('id')
    .isMongoId().withMessage('Invalid comment ID format'),
  handleValidationErrors
];

/**
 * Validation for getting comments by post ID.
 */
export const validatePostIdParam = [
  param('postId')
    .isMongoId().withMessage('Invalid post ID format'),
  handleValidationErrors
];

// ============================================================================
// PASSWORD RESET VALIDATION
// ============================================================================

/**
 * Validation rules for forgot password request.
 * - email: Must be a valid email format
 */
export const validateForgotPassword = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  handleValidationErrors
];

/**
 * Validation rules for reset password.
 * - token: Required, must be a valid hex string (64 characters)
 * - password: Minimum 8 characters with complexity requirements
 */
export const validateResetPassword = [
  param('token')
    .trim()
    .notEmpty().withMessage('Reset token is required')
    .isLength({ min: 64, max: 64 }).withMessage('Invalid reset token format')
    .isHexadecimal().withMessage('Invalid reset token format'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
    .matches(/\d/).withMessage('Password must contain at least one number')
    .matches(/[@$!%*?&]/).withMessage('Password must contain at least one special character (@$!%*?&)'),
  handleValidationErrors
];

// ============================================================================
// NOTIFICATION VALIDATION
// ============================================================================

/**
 * Validation for notification ID parameter.
 */
export const validateNotificationId = [
  param('id')
    .isMongoId().withMessage('Invalid notification ID format'),
  handleValidationErrors
];

/**
 * Validation for getting notifications with pagination.
 */
export const validateGetNotifications = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('unreadOnly')
    .optional()
    .isBoolean().withMessage('unreadOnly must be a boolean'),
  handleValidationErrors
];
