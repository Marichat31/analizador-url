import express from 'express';
import { analizarUrl, obtenerResultado } from '../controllers/analizarController.js';
import { analizarTextoApi } from '../controllers/analizarTextoController.js';

const router = express.Router();
router.post('/', analizarUrl);
router.get('/resultado/:id', obtenerResultado);
router.post('/texto', analizarTextoApi);
export default router;