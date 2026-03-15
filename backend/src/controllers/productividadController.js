import { pool } from '../config/db.js'

export const obtenerProductividad = async (req, res) => {
  try {

    // =========================
    // RESUMEN POR TÉCNICO
    // =========================
   const { rows: resumen } = await pool.query(`
  SELECT 
    u.id,
    CONCAT(u.nombre, ' ', u.apellido_paterno) AS tecnico,

    COUNT(CASE 
      WHEN ac.fecha_cierre::date = CURRENT_DATE
      THEN 1 END
    ) AS diario,

    COUNT(CASE 
      WHEN ac.fecha_cierre >= CURRENT_DATE - INTERVAL '7 days'
      THEN 1 END
    ) AS semanal,

    COUNT(CASE 
      WHEN EXTRACT(MONTH FROM ac.fecha_cierre) = EXTRACT(MONTH FROM CURRENT_DATE)
      AND EXTRACT(YEAR FROM ac.fecha_cierre) = EXTRACT(YEAR FROM CURRENT_DATE)
      THEN 1 END
    ) AS mensual,

    COUNT(CASE 
      WHEN ac.fecha_cierre >= CURRENT_DATE - INTERVAL '6 months'
      THEN 1 END
    ) AS seis_meses,

    COUNT(CASE 
      WHEN EXTRACT(YEAR FROM ac.fecha_cierre) = EXTRACT(YEAR FROM CURRENT_DATE)
      THEN 1 END
    ) AS anual,

    COUNT(ac.id) AS total

  FROM actividad_cerrada_tecnicos act
  JOIN actividades_cerradas ac 
    ON ac.id = act.actividad_cerrada_id
  JOIN usuarios u 
    ON u.id = act.tecnico_id

  GROUP BY u.id, u.nombre, u.apellido_paterno
  ORDER BY mensual DESC
`)

    // =========================
    // HISTORIAL DETALLADO
    // =========================
    const { rows: historial } = await pool.query(`
      SELECT 
        ac.id,
        ac.titulo,
        ac.descripcion,
        ac.fecha_creacion,
        ac.fecha_cierre,
        ar.nombre AS area,
        CONCAT(c.nombre, ' ', c.apellido_paterno) AS cerrado_por,
        STRING_AGG(
          CONCAT(u.nombre, ' ', u.apellido_paterno),
          ', '
        ) AS tecnicos

      FROM actividades_cerradas ac
      LEFT JOIN areas ar ON ar.id = ac.area_id
      LEFT JOIN usuarios c ON c.id = ac.cerrado_por
      LEFT JOIN actividad_cerrada_tecnicos act 
        ON act.actividad_cerrada_id = ac.id
      LEFT JOIN usuarios u 
        ON u.id = act.tecnico_id

      GROUP BY 
        ac.id,
        ar.nombre,
        c.nombre,
        c.apellido_paterno

      ORDER BY ac.fecha_cierre DESC
    `)

    res.json({ resumen, historial })

  } catch (error) {
    console.error('ERROR PRODUCTIVIDAD:', error)
    res.status(500).json({ message: 'Error en productividad' })
  }
}