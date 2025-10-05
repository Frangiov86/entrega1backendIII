// src/app.js
// ------------------------------------------------------------
// Cambios respecto al proyecto original:
// - Agrega dotenv para leer .env (MONGO_URL, PORT, NODE_ENV).
// - Conecta a Mongo con process.env.MONGO_URL.
// - Inyecta logger (addLogger) para auditar requests.
// - Monta el nuevo router de mocks en /api/mocks.
// ------------------------------------------------------------

import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/mocks.router.js';   // ← NUEVO
import { addLogger } from './utils/logger.js';        // ← NUEVO

dotenv.config(); // lee variables de .env

const app = express();
const PORT = process.env.PORT || 8080;

// Conexión a Mongo por .env 
const MONGO_URL = process.env.MONGO_URL || 'URL DE MONGO';
mongoose.connect(MONGO_URL)
  .then(() => console.log('[Mongo] Conectado'))
  .catch(err => console.error('[Mongo] Error de conexión:', err.message));

app.use(express.json());
app.use(cookieParser());
app.use(addLogger); // ← logger para todas las requests

// Rutas existentes
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

// NUEVA base de mocks 
app.use('/api/mocks', mocksRouter);

app.listen(PORT, () => console.log(`Listening on ${PORT}`));
