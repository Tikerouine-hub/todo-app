const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const xss = require("xss-clean");
const cors = require("cors");

module.exports = function(app) {
  app.use(helmet());
  app.use(xss());
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: "Trop de requêtes, réessayez plus tard."
  });
  app.use(limiter);


  app.use(cors());
};