const db = require("../data/connection");

const cadastrarItem = async (req, res) => {
    try {
        const { nome, preco, tipo } = req.body;

        await db.query(
            "INSERT INTO ItemCardapio (nome, preco, tipo) VALUES (?, ?, ?)",
            [nome, preco, tipo]
        );

        res.status(201).json({ message: "Item do cardápio cadastrado!" });
    } catch (err) {
        res.status(500).json(err);
    }
};

const listarItens = async (req, res) => {
    try {
        const [itens] = await db.query("SELECT * FROM ItemCardapio");
        res.json(itens);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    cadastrarItem, 
    listarItens 
};
