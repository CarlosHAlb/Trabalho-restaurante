const db = require("../data/connection");

const criarPedido = async (req, res) => {
    try {
        const { id_mesa, status } = req.body;

        await db.query( "INSERT INTO Pedido (id_mesa, status) VALUES (?, ?)", [id_mesa, status || "aberto"] );

        res.status(201).json({ message: "Pedido criado!" });
    } catch (err) {
        res.status(500).json(err);
    }
};

const listarPedidosMesa = async (req, res) => {
    try {
        const { numero } = req.params;
        const [result] = await db.query(`SELECT m.numero AS numero_mesa, ic.nome, pi.quantidade FROM mesas m JOIN Pedido p ON m.id_mesa = p.id_mesa JOIN PedidoItem pi ON p.id_pedido = pi.id_pedido JOIN ItemCardapio ic ON pi.id_item = ic.id_item WHERE m.numero = ? `, [numero]);

        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const totalMesa = async (req, res) => {
    try {
        const { numero } = req.params;
        const [total] = await db.query(` SELECT m.numero AS numero_mesa, SUM(ic.preco * pi.quantidade) AS total_conta FROM mesas m JOIN Pedido p ON m.id_mesa = p.id_mesa JOIN PedidoItem pi ON p.id_pedido = pi.id_pedido JOIN ItemCardapio ic ON pi.id_item = ic.id_item WHERE m.numero = ? GROUP BY m.numero `, [numero]);

        res.json(total);
    } catch (err) {
        res.status(500).json(err);
    }
};

const itensMaisPedidos = async (req, res) => {
    try {
        const [dados] = await db.query(` SELECT ic.nome, SUM(pi.quantidade) AS total_vendido FROM PedidoItem pi JOIN Pedido p ON pi.id_pedido = p.id_pedido JOIN ItemCardapio ic ON pi.id_item = ic.id_item WHERE DATE(p.data_hora) = CURDATE() GROUP BY ic.nome ORDER BY total_vendido DESC `);

        res.json(dados);
    } catch (err) {
        res.status(500).json(err);
    }
};

const totalVendidoPorItem = async (req, res) => {
    try {
        const [dados] = await db.query(` SELECT ic.nome, COALESCE(SUM(pi.quantidade), 0) AS total_vendido FROM ItemCardapio ic LEFT JOIN PedidoItem pi ON ic.id_item = pi.id_item GROUP BY ic.nome ORDER BY total_vendido DESC `);

        res.json(dados);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    criarPedido,
    listarPedidosMesa,
    totalMesa,
    itensMaisPedidos,
    totalVendidoPorItem
};
