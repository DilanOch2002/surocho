import { pool } from '../config/db.js'
import {
  crearActividad,
  obtenerActividades,
  obtenerArchivadas,
  obtenerTecnicos,
  actualizarActividad,
  actualizarEstadoActividad,
  archivarActividad,
  restaurarActividad,
  cerrarActividad
} from '../services/actividadService.js'

// =====================
// LISTAR ACTIVAS
// =====================
export const listar = async (req, res) => {
  try {
    const data = await obtenerActividades()
    res.json(data)
  } catch (e) {
    res.status(500).json({ message: 'Error al listar actividades' })
  }
}

// =====================
// LISTAR ARCHIVADAS
// =====================
export const listarArchivadas = async (req, res) => {
  try {
    const data = await obtenerArchivadas()
    res.json(data)
  } catch {
    res.status(500).json({ message: 'Error al listar archivadas' })
  }
}

// =====================
// LISTAR TÉCNICOS
// =====================
export const listarTecnicos = async (req, res) => {
  try {
    const data = await obtenerTecnicos()
    res.json(data)
  } catch {
    res.status(500).json({ message: 'Error al listar técnicos' })
  }
}

// =====================
// CREAR
// =====================
export const crear = async (req, res) => {
  try {
    const id = await crearActividad(req.body, req.user.id)
    res.json({ id })
  } catch {
    res.status(500).json({ message: 'Error al crear actividad' })
  }
}

// =====================
// EDITAR
// =====================
export const editar = async (req, res) => {
  try {
    await actualizarActividad(req.params.id, req.body)
    res.json({ message: 'Actividad actualizada' })
  } catch {
    res.status(500).json({ message: 'Error al editar actividad' })
  }
}

// =====================
// CAMBIAR ESTADO
// =====================
export const actualizarEstado = async (req, res) => {
  try {
    const { estado } = req.body
    await actualizarEstadoActividad(req.params.id, estado)
    res.json({ message: 'Estado actualizado' })
  } catch {
    res.status(500).json({ message: 'Error al actualizar estado' })
  }
}

// =====================
// CERRAR ACTIVIDAD
// =====================
export const cerrar = async (req, res) => {
  try {
    await cerrarActividad(req.params.id, req.user.id)
    res.json({ message: 'Actividad cerrada' })
  } catch (error) {
    console.error('ERROR AL CERRAR:', error)
    res.status(500).json({ message: 'Error al cerrar actividad' })
  }
}

// =====================
// ARCHIVAR
// =====================
export const archivar = async (req, res) => {
  try {
    await archivarActividad(req.params.id)
    res.json({ message: 'Archivada' })
  } catch {
    res.status(500).json({ message: 'Error al archivar' })
  }
}

// =====================
// RESTAURAR (PLANTILLA)
// =====================
export const restaurar = async (req, res) => {
  try {
    await restaurarActividad(req.params.id)
    res.json({ message: 'Actividad enviada a pendientes' })
  } catch {
    res.status(500).json({ message: 'Error al restaurar actividad' })
  }
}


// =====================
// ELIMINAR ARCHIVADA
// =====================
export const eliminarArchivada = async (req, res) => {
  try {
    const { id } = req.params

    await pool.query(
      `DELETE FROM actividades WHERE id = $1 AND activo = false`,
      [id]
    )

    res.json({ mensaje: 'Plantilla eliminada' })

  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al eliminar' })
  }
}