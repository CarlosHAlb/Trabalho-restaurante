const db = require("../data/connection");

const cadastrarMesa = async (req, res) => {
    try {
        const { numero, situacao } = req.body;

        await db.query( "INSERT INTO mesas (numero, situacao) VALUES (?, ?)", [numero, situacao] );

        res.status(201).json({ message: "Mesa cadastrada!" });
    } catch (err) {
        res.status(500).json(err);
    }
};

const listarMesas = async (req, res) => {
    try {
        const [mesas] = await db.query("SELECT * FROM mesas");
        res.json(mesas);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = { 
    cadastrarMesa, 
    listarMesas 
};
