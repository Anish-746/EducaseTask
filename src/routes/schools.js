import express from 'express';
import * as schoolController from '../controllers/schoolController.js';
import {
  addSchoolValidators,
  listSchoolsValidators,
  handleValidation,
} from '../validators/schoolValidators.js';

const router = express.Router();

router.post(
  '/addSchool',
  ...addSchoolValidators,
  handleValidation,
  schoolController.addSchool
);

router.get(
  '/listSchools',
  ...listSchoolsValidators,
  handleValidation,
  schoolController.listSchools
);

export default router;
