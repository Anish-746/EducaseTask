import { body, query, validationResult } from 'express-validator';

const trimNonEmpty = (field, max) =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${field} is required`)
    .isLength({ max })
    .withMessage(`${field} must be at most ${max} characters`);

const latLonBody = [
  body('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('latitude must be a number between -90 and 90'),
  body('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('longitude must be a number between -180 and 180'),
];

export const addSchoolValidators = [
  trimNonEmpty('name', 255),
  trimNonEmpty('address', 512),
  ...latLonBody,
];

export const listSchoolsValidators = [
  query('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('latitude query param must be a number between -90 and 90'),
  query('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('longitude query param must be a number between -180 and 180'),
];

export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ error: 'Validation failed', details: errors.array() });
    return;
  }
  next();
}
