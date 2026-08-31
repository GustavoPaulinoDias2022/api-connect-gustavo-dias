const express = require('express');
const connectRoutes = require('./routes/connectRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.set('json spaces', 2);

app.use('/', connectRoutes);

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});