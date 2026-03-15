import multer from 'multer'

const storage = multer.diskStorage({

  destination:(req,file,cb)=>{
    cb(null,'uploads/asistencias')
  },

  filename:(req,file,cb)=>{
    const nombre = Date.now() + '-' + file.originalname
    cb(null,nombre)
  }

})

const uploadAsistenciaFoto = multer({storage})

export default uploadAsistenciaFoto