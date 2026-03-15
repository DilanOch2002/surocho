import express from 'express'
import authMiddleware from '../middlewares/auth.js'
import { pool } from '../config/db.js'
import PDFDocument from 'pdfkit'
import fs from 'fs'

const router = express.Router()

// LISTAR USUARIOS
router.get('/usuarios', authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT 
        id,
        nombre,
        apellido_paterno,
        apellido_materno,
        fecha_nacimiento,
        curp,
        numero_imss,
        foto
      FROM usuarios
      WHERE activo = true
      ORDER BY id DESC
    `)

    res.json(rows)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GENERAR INE
router.get('/usuarios/:id/ine', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params

    const { rows } = await pool.query(
      `SELECT 
        nombre,
        apellido_paterno,
        apellido_materno,
        fecha_nacimiento,
        curp,
        numero_imss,
        foto
       FROM usuarios
       WHERE id = $1`,
      [id]
    )

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    const user = rows[0]

    const doc = new PDFDocument({ size: [350, 220] })

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=INE_${user.nombre}.pdf`
    )

    doc.pipe(res)

    doc.rect(0, 0, 350, 220).fill('#f2f2f2')
    doc.fillColor('#000')
    doc.fontSize(14).text('FORMATO IDENTIFICACIÓN', 60, 10)

    if (user.foto && fs.existsSync(user.foto)) {
      doc.image(user.foto, 20, 40, { width: 80, height: 100 })
    }

doc.fontSize(10)

let y = 45

doc.text(`Nombre: ${user.nombre}`, 120, y)
y += 15

doc.text(`Apellido Paterno: ${user.apellido_paterno}`, 120, y)
y += 15

doc.text(`Apellido Materno: ${user.apellido_materno}`, 120, y)
y += 15

doc.text(
  `Fecha Nacimiento: ${new Date(user.fecha_nacimiento).toLocaleDateString()}`,
  120,
  y
)
y += 15

doc.text(`CURP: ${user.curp}`, 120, y)
y += 15

doc.text(`IMSS: ${user.numero_imss}`, 120, y)

    doc.end()

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/bitacora-chiller', authMiddleware, async (req, res) => {
  try {

    const ExcelJS = (await import('exceljs')).default
const workbook = new ExcelJS.Workbook()
const sheet = workbook.addWorksheet('BITACORA')

// ANCHO DE COLUMNAS
sheet.columns = [
  { width: 25 },
  { width: 15 },
  { width: 15 },
  { width: 25 },
  { width: 15 },
  { width: 15 }
]

// TITULO PRINCIPAL
sheet.mergeCells('A1:F1')
sheet.getCell('A1').value =
'BITACORA DE OPERACIÓN UNIDAD ENFRIADORA DE LIQUIDO'
sheet.getCell('A1').alignment = { horizontal: 'center' }
sheet.getCell('A1').font = { bold: true, size: 14 }

// SUBTITULO
sheet.mergeCells('A2:F2')
sheet.getCell('A2').value =
'MARCA MIDEA MODELO RCAE115HA22'
sheet.getCell('A2').alignment = { horizontal: 'center' }
sheet.getCell('A2').font = { bold: true }

// CHILLER Y SERIE
sheet.getCell('A4').value = 'CHILLER No.'
sheet.getCell('B4').value = req.body.chiller

sheet.getCell('D4').value = 'NUMERO DE SERIE'
sheet.getCell('E4').value = req.body.serie

// CIRCUITOS
sheet.mergeCells('A6:C6')
sheet.getCell('A6').value = 'CIRCUITO 1'
sheet.getCell('A6').alignment = { horizontal: 'center' }

sheet.mergeCells('D6:F6')
sheet.getCell('D6').value = 'CIRCUITO 2'
sheet.getCell('D6').alignment = { horizontal: 'center' }

// PRESIONES
sheet.getCell('A7').value = 'DESCARGA'
sheet.getCell('B7').value = req.body.c1_descarga

sheet.getCell('A8').value = 'SUCCION'
sheet.getCell('B8').value = req.body.c1_succion

sheet.getCell('D7').value = 'DESCARGA'
sheet.getCell('E7').value = req.body.c2_descarga

sheet.getCell('D8').value = 'SUCCION'
sheet.getCell('E8').value = req.body.c2_succion

// TEMPERATURAS
sheet.getCell('A10').value = 'TEMP SAT DESCARGA'
sheet.getCell('B10').value = req.body.temp_descarga

sheet.getCell('A11').value = 'TEMP SAT SUCCION'
sheet.getCell('B11').value = req.body.temp_succion

sheet.getCell('A12').value = 'TEMP SERPENTIN'
sheet.getCell('B12').value = req.body.temp_serpentin

sheet.getCell('A13').value = 'TEMP AMBIENTE'
sheet.getCell('B13').value = req.body.temp_ambiente

sheet.getCell('A14').value = 'TEMP ENTRADA AGUA HELADA'
sheet.getCell('B14').value = req.body.temp_entrada

sheet.getCell('A15').value = 'TEMP SALIDA AGUA HELADA'
sheet.getCell('B15').value = req.body.temp_salida

// % APERTURA EXV
sheet.getCell('A17').value = '% APERTURA EXV L1-L2'
sheet.getCell('B17').value = req.body.exv_l12

sheet.getCell('A18').value = 'L1-L3'
sheet.getCell('B18').value = req.body.exv_l13

sheet.getCell('A19').value = 'L2-L3'
sheet.getCell('B19').value = req.body.exv_l23


// AMPERAJE
sheet.getCell('D17').value = 'AMPERAJE L1-L2'
sheet.getCell('E17').value = req.body.amp_l12

sheet.getCell('D18').value = 'L1-L3'
sheet.getCell('E18').value = req.body.amp_l13

sheet.getCell('D19').value = 'L2-L3'
sheet.getCell('E19').value = req.body.amp_l23


// CORRIENTE
sheet.getCell('A21').value = 'CORRIENTE L1'
sheet.getCell('B21').value = req.body.corriente_l1

sheet.getCell('A22').value = 'L2'
sheet.getCell('B22').value = req.body.corriente_l2

sheet.getCell('A23').value = 'L3'
sheet.getCell('B23').value = req.body.corriente_l3


// NIVEL ACEITE
sheet.getCell('A25').value = 'NIVEL ACEITE'
sheet.getCell('B25').value = req.body.aceite_c1

sheet.getCell('D25').value = 'NIVEL ACEITE'
sheet.getCell('E25').value = req.body.aceite_c2


// HORAS OPERACION
sheet.getCell('A27').value = 'HORAS OPERACION COMPRESOR'
sheet.getCell('B27').value = req.body.horas_compresor


// ARRANQUES
sheet.getCell('A29').value = 'ARRANQUES'
sheet.getCell('B29').value = req.body.arranques


// CAIDA PRESION
sheet.getCell('A31').value = 'CAIDA PRESION EVAPORADOR'
sheet.getCell('B31').value = req.body.caida_presion


// NOTAS
sheet.mergeCells('A33:F33')
sheet.getCell('A33').value = req.body.notas

// FECHA Y HORA
sheet.getCell('A18').value = 'FECHA'
sheet.getCell('B18').value = req.body.fecha

sheet.getCell('D18').value = 'HORA'
sheet.getCell('E18').value = req.body.hora

// BORDES
sheet.eachRow((row) => {
  row.eachCell((cell) => {
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    }
  })
})

    // HEADER EXCEL
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )

    res.setHeader(
      'Content-Disposition',
      'attachment; filename=bitacora_chiller.xlsx'
    )

    await workbook.xlsx.write(res)
    res.end()

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router