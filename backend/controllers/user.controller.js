import 'dotenv/config';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userModel } from '../models/user.model.js';

export const userController = {
  // POST /usuarios
  async register(req, res) {
    try {
      const { email, password, rol, lenguage } = req.body;

      const exists = await userModel.findByEmail(email);
      if (exists) return res.status(409).json({ message: 'Usuario ya existe' });

      const hash = bcrypt.hashSync(password, 10); // encriptar
      const user = await userModel.create({
        email,
        password: hash,
        rol,
        lenguage,
      });

      return res.status(201).json({ message: 'Usuario creado con éxito', user });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  },

  // POST /login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await userModel.findByEmail(email);
      if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

      const ok = bcrypt.compareSync(password, user.password);
      if (!ok) return res.status(401).json({ message: 'Credenciales inválidas' });

      // El desafío exige que el payload incluya el email
      const token = jwt.sign({ email }, process.env.JWT_SECRET /*, { expiresIn: '2h' }*/);

      return res.json({ message: 'Login exitoso', token });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  },

  // GET /usuarios (protegida)
  async profile(req, res) {
    try {
      const { email } = req.user; // viene del token verificado
      const user = await userModel.findByEmail(email);
      if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

      const { password, ...safe } = user;
      // El apoyo Front suele esperar un array [user]
      return res.json([safe]);
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Error interno del servidor' });
    }
  },
};
