import { obtenerRoles } from '../services/rolService.js'

export const listarRoles = async (req, res) => {
  try {
    const roles = await obtenerRoles()
    res.json(roles)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}