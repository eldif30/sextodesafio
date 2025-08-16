import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { logger } from './middlewares/logger.middleware.js';
import userRoutes from './routes/user.route.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/', userRoutes);

// 404
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API SoftJobs en http://localhost:${PORT}`));
