const { Usuario, Aluno, Funcionario } = require("../models/index");
const jwt = require("jsonwebtoken");
const authConfig = require("../config/auth");
module.exports = async (req, res) => {
  const { email, password } = req.body;

  const user = await Usuario.findOne({
    where: { email },
  });
  if (!user) {
    return res.status(401).json({ msg: "senha ou usuário inválidos" });
  }

  if (await user.checkpassword(password)) {
    const token = jwt.sign(user.id, authConfig.secret);
    const { id, nome, foto } = user;
    res.json({ user: { foto, nome, email, id }, token });
  }
  res.json({ msg: "senha ou usuário inválidos" });
};
