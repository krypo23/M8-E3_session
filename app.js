const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken'); //ok
const bcrypt = require('bcrypt');//ok

const app = express();
const port = 3000;

app.use(bodyParser.json());


const SECRET_KEY = 'tuClaveSecretaSuperSegura123';
const users = [];
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

app.post('/register', async (req, res) => {
  try { 
    const { username, password } = req.body;

    const existeUser = users.find((user) => user.username === username);
    if (existeUser) {
      return res.status(409).json({"message": "El usuario ya existe"});
    }       

    const hashedPassword = await bcrypt.hash(password, 10);
   
    users.push({ username, password: hashedPassword });

    console.log(" usuarios creados",users);
    res.status(201).json({ message: 'Usuario registrado exitosamente' });

  }catch(error){
    return error;
  }
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = users.find((user) => user.username === username);
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const payload = { username: user.username };
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

function verificarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(403).json({ error: 'Acceso denegado. Se requiere token.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payloadDecodificado = jwt.verify(token, SECRET_KEY);
    req.usuario = payloadDecodificado; // Guardamos el payload en req
    next();
  } catch (error) {
    res.status(403).json({ error: 'Token inválido o expirado.' });
  }
}

app.get('/perfil', verificarToken, (req, res) => {
  // Gracias al middleware, req.usuario contiene los datos del token
  res.json({ 
    mensaje: 'Acceso concedido al perfil', 
    usuario: req.usuario 
  });
});



app.listen(port, () => {
  console.log(`Servidor en funcionamiento en el puerto ${port}`);
});







