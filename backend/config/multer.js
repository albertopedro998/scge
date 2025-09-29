const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
module.exports = {
  storage: multer.diskStorage({
    destination: path.resolve(__dirname, "..", "uploads"),
    filename: (req, file, callback) => {
      crypto.randomBytes(16, (err, res) => {
        if (err) return callback(err);
        if (file.mimetype.split("/")[0].includes("image")) {
          callback(null, res.toString("hex") + path.extname(file.originalname));
        } else {
          callback(new Error("Arquivo não suportado"));
        }
      });
    },
  })
};
