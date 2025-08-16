import { Router } from 'express';
import { userController } from '../controllers/user.controller.js';
import { requireFields } from '../middlewares/validate.middleware.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

// Registrar
router.post('/usuarios', requireFields('email', 'password'), userController.register);

// Login
router.post('/login', requireFields('email', 'password'), userController.login);

// Perfil (protegida)
router.get('/usuarios', authMiddleware, userController.profile);

export default router;
