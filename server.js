const express = require('express');
const path = require('path');
const app = express();
const pagesRouter = require('./routes/pages');


app.use('/img', express.static(path.join(__dirname, 'Bonito/img')));


app.use('/', pagesRouter);


const PORT = process.env.PORT || 8088;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
