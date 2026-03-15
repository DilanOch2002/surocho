import * as materialService from '../services/materialService.js'

export const getMateriales = async (req,res) => {
  try {
    const data = await materialService.getMateriales()
    res.json(data)
  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

export const createMaterial = async (req,res) => {
  try {

    const foto = req.file ? req.file.filename : null

    const material = await materialService.createMaterial({
      ...req.body,
      foto
    })

    res.json(material)

  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

export const updateMaterial = async (req,res) => {
  try {

    const foto = req.file ? req.file.filename : req.body.foto

    const material = await materialService.updateMaterial(
      req.params.id,
      {...req.body, foto}
    )

    res.json(material)

  } catch (error) {
    res.status(500).json({error:error.message})
  }
}

export const deleteMaterial = async (req,res) => {
  try {

    await materialService.deleteMaterial(req.params.id)

    res.json({message:"Material eliminado"})

  } catch (error) {
    res.status(500).json({error:error.message})
  }
}