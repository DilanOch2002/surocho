import jwt from 'jsonwebtoken'
import { crearUsuario, loginUsuario } from '../services/usuarioService.js'

export const registrarUsuario = async (req, res) => {
  try {
    let roles = []

    // Validar que roles venga bien formado
    if (req.body.roles) {
      try {
        roles = typeof req.body.roles === 'string'
          ? JSON.parse(req.body.roles)
          : req.body.roles
      } catch {
        return res.status(400).json({ message: 'Formato de roles inválido' })
      }
    }

    const data = {
      ...req.body,
      roles,
      foto: req.file ? req.file.path : null
    }

    const usuarioId = await crearUsuario(data)

    return res.status(201).json({
      message: 'Usuario creado',
      usuarioId
    })

  } catch (error) {
    console.error('ERROR REGISTRO:', error)
    return res.status(500).json({ message: 'Error al registrar usuario' })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Datos incompletos' })
    }

    const usuario = await loginUsuario(email, password)

    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        roles: usuario.roles
      },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    )

    return res.json({
      token,
      user: usuario
    })

  } catch (error) {
    console.error('ERROR LOGIN:', error)
    return res.status(500).json({ message: 'Error en login' })
  }
}

export const cumpleanos = async (req,res)=>{

 const data = await cumpleanosHoy()

 res.json(data)
}