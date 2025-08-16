import 'dotenv/config';
import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  const raw = req.headers.authorization || '';
  const token = raw.startsWith('Bearer ') ? raw.slice(7) : null;

  if (!token) return res.status(401).json({ message: 'Token no enviado' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // verificar
    req.user = payload; // ej: { email }
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};
