const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).json({ message: "No se proporcionó token" });

  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.user = decoded; // guardo el contenido del token para despues saber si es admin o empleado
    next();
  } catch (error) {
    res.status(401).json({ message: "Token inválido. Error:" + error });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: "Requiere rol de Administrador" });
  }
  next();
};

module.exports = { verifyToken, isAdmin };