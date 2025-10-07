const express = require('express');
const app = express();
const port = 3000;


const middleware1 = (req, res, next) => {
  console.log('1. Pasa por el Middleware 1. Todo normal.');
  next(); 
};


const middleware2 = (req, res, next) => {
  console.log('2. Pasa por el Middleware 2. ¡Enviando una respuesta aquí!');
  res.send('Hola desde el Middleware 2. La respuesta ya fue enviada.');
  
  next(); 
};

const middleware3 = (req, res, next) => {
  console.log('3. Pasa por el Middleware 3. Intentará hacer algo...');
  
  next();
};

app.use(middleware1);
app.use(middleware2);
app.use(middleware3);

app.get('/', (req, res) => {
  console.log('4. Pasa por el manejador de la ruta "/".');
  res.send('Respuesta desde la ruta principal.'); 
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
  console.log('Abre tu navegador o usa curl para hacer una petición a /');
});