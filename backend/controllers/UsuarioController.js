const mailer = require("../lib/mailer");
const { Usuario, Endereco, Funcionario, Aluno, Turma } = require("../models");
const { Op } = require("sequelize");

const UsuarioController = {
  async index(req, res) {
    const { query, sort, nome } = req.query;
    const page = req.query.page || 1;
    const limit = req.query.limit || 25;
    let where = {};
    let order = [];

    if (sort) {
      order = sort.split(";").split(":");
    }

    if (nome) {
      where = {
        ...where,
        nome: {
          [Op.like]: nome,
        },
      };
    }
    res.json(
      await Usuario.findAll({
        include: [
          {
            model: Endereco,
            attributes: ["bairro", "municipio"],
          },
          {
            model: Funcionario,
            required: false,
          },
        ],
        where,
        order,
        limit,
        offset: (page - 1) * limit,
      })
    );
  },

  async show(req, res) {
    const { id } = req.params;

    const user = await Usuario.findOne({
      where: { id },
      include: [
        {
          model: Endereco,
          attributes: ["bairro", "municipio"],
        },
        {
          model: Funcionario,
        },
        {
          model: Aluno,
          include: [Turma],
        },
      ],
    });
    if (user) {
      return res.json(user);
    }
    return res.status(401).json({ erro: "Usuário não encontrado" });
  },

  async create(req, res) {
    const usuario = req.body;
    try {
      const user = await Usuario.create(usuario);

      //ENVIANDO OS DADOS DE ACESSO PARA O EMAIL DO USUÁRIO CRIADO
      let adesao = `Senha: ${req.body.pass}`;
      mailer.enviarEmail({ to: user.email, text: adesao });

      //RETORNANDO O USUÁRIO CRIADO
      return res.json({
        mensagem: "Usuário criado com sucesso",
        usuario: user,
      });
    } catch (error) {
      return res.json({ erro: "Não foi possível criar" });
    }
  },

  async update(req, res) {
    const { id } = req.params;
    try {
      const usuario = await Usuario.findByPk(id);
      usuario.update(req.body);
      return res.json({ mensagem: "usuario atualizado com sucesso", usuario });
    } catch (error) {
      return res.json({ erro: "Não foi possível atualizar" });
    }
  },

  async destroy(req, res) {
    const { id } = req.params;
    try {
      (await Usuario.findByPk(id)).destroy();
      return res.json({ mensagem: "Usuário deletado com sucesso" });
    } catch (error) {
      return res.json({ erro: "Não foi possível eliminar" });
    }
  },
};

module.exports = UsuarioController;
