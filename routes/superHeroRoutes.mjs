import express from 'express';

import{
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributo,
    obtenerSuperheroesMayoresDe30Controller,
    buscarSuperheroesPorAtributoController
} from '../controllers/superheroesController.mjs';

const router = express.Router();
router.get('/heroes',obtenerTodosLosSuperheroesController);
router.get('/heroes7:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor',buscarSuperheroesPorAtributoController);
router.get('/heroes/mayor-30', obtenerSuperheroesMayoresDe30Controller);

export default router;