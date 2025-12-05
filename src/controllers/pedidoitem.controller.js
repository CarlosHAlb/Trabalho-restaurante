const db = require("../data/connection");

const adicionarItemPedido = async (req, res) => {
    try {
        const { id_pedido, id_item, quantidade } = req.body;

        await db.query( "INSERT INTO PedidoItem (id_pedido, id_item, quantidade) VALUES (?, ?, ?)", [id_pedido, id_item, quantidade] );

        res.status(201).json({ message: "Item adicionado ao pedido!" });
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = { 
    adicionarItemPedido 
};
