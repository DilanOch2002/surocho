const rolesPermitidos = (roles) => {
  return (req, res, next) => {
    const userRoles = req.user.roles.map(r => r.nombre || r)

    const autorizado = roles.some(r => userRoles.includes(r))

    if (!autorizado) {
      return res.status(403).json({ message: 'No autorizado' })
    }

    next()
  }
}

export default rolesPermitidos