class FileController {
  async create(req, res) {
    const { file } = req;
    const foto = file.filename;

    return res.json({ foto });
  }
}

module.exports = new FileController();
