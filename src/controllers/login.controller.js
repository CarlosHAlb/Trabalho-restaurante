const db = require("../data/connection");
const jsonwebtoken = require("jsonwebtoken");
const crypto = require('node:crypto');

const loginCliente = async (req, res) => {
    const { email, senha } = req.body;
    
    try {
        const senhaHash = crypto.createHash("MD5"). update(senha).digest("hex").toString();
        const usuario = await db.query("SELECT * FROM clientelogin WHERE email = ? AND senha =?;", [email, senhaHash]);
        if(usuario[0].length == 0) res.status(401).send({message:'E-mail or Password incorrect !'});

        const token = jsonwebtoken.sign(
            {
                id  : usuario[0][0].id,
                name: usuario[0][0].nome,
                email: usuario[0][0].email,
                telefone: usuario[0][0].telefone,
                cpf: usuario[0][0].cpf
            },
            process.env.SECRET_JWT,
            { expiresIn: "60min" }
        );

        res.status(200).json({token: token}).end();
    }catch(err) {
        res.status(500).json(err).end();
    }
};

module.exports = {
    loginCliente
}