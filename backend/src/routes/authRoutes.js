import express from 'express';
import { authController } from '../controllers/authController.js';
import { validateSignup, validateLogin } from '../validators/authValidator.js';

const router = express.Router();

/**
 * Authentication Routes
 */
router.get('/me', authController.getCurrentUser.bind(authController));
router.post('/signup', validateSignup, authController.signup.bind(authController));
router.post('/login', validateLogin, authController.login.bind(authController));
router.post('/logout', authController.logout.bind(authController));

export default router;

