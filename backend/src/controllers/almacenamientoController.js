import fs from 'fs'
import path from 'path'

export const obtenerEvidencias = async (req, res) => {
  const basePath = path.join('uploads', 'chat')

  try {
    if (!fs.existsSync(basePath)) {
      return res.json([])
    }

    const areas = fs.readdirSync(basePath)

    const resultado = areas.map(areaId => {
      const areaPath = path.join(basePath, areaId)
      const archivos = fs.readdirSync(areaPath)

      return {
        areaId,
        archivos
      }
    })

    res.json(resultado)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error al obtener evidencias' })
  }
}