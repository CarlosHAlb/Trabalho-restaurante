require("dotenv").config();
const express = require('express');
const app = express();
const port = 3000;

const itemRoutes = require('./src/routes/item.routes');
const loginRoutes = require('./src/routes/login.routes');
const mesaRoutes = require('./src/routes/mesa.routes');
const pedidoRoutes = require('./src/routes/pedido.routes');
const pedidoitemRoutes = require('./src/routes/pedidoitem.routes');




app.use(express.json());

app.use(itemRoutes);
app.use(loginRoutes);
app.use(mesaRoutes);
app.use(pedidoRoutes);
app.use(pedidoitemRoutes);


app.listen(port, () => {
    console.log('listening on ' + port);
})