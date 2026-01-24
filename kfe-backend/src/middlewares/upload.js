const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'src/uploads/'); // Asegúrate de crear esta carpeta
  },
  filename: (req, file, cb) => {
    const originalName = path.parse(file.originalname).name; // nombre original sin extención
    const safeName = originalName.replace(/\s+/g, '_'); // elimino espacios del nombre
    const uniqueName = `${safeName}_${Date.now()}${path.extname(file.originalname)}`; // nombre nuevo
    cb(null, uniqueName);
  }
});

module.exports = multer({ storage });