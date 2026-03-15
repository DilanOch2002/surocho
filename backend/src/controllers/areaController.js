// controllers/areaController.js
import {
  obtenerAreas,
  crearArea,
  actualizarArea,
  cambiarEstadoArea
} from '../services/areaService.js';

export const listarAreas = async (req, res) => {
  try {
    const areas = await obtenerAreas();
    res.json(areas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const registrarArea = async (req, res) => {
  try {
    const areaId = await crearArea(req.body);
    res.status(201).json({ message: 'Área creada', areaId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const editarArea = async (req, res) => {
  try {
    await actualizarArea(req.params.id, req.body);
    res.json({ message: 'Área actualizada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const desactivarArea = async (req, res) => {
  try {
    const { activo } = req.body; // 0 o 1
    await cambiarEstadoArea(req.params.id, activo);
    res.json({ message: 'Estado actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};