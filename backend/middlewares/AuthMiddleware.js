const { promisify } = require("util");
const jwt = require("jsonwebtoken");
const auth = require("../config/auth");

module.exports = async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const isValid = await promisify(jwt.verify)(token, auth.secret);
  if (isValid) {
    console.log(isValid);
    next();
  }
};
