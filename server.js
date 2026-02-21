const express = require("express");
const bodyParser = require("body-parser");
const AmeniTlili = require("./dec-enc.js");

const app = express();
app.use(bodyParser.json());

const SECRET_KEY = "$AmeniIsAwesome!";

/* Route login: توليد token */
app.post("/login", (req, res) => {
  const { username, age } = req.body;

  const claims = { Username: username, Age: age, Fullname: "ameni tlili" };
  const header = { alg: "HS512", typ: "JWT" };
  const token = AmeniTlili.GenerateJWT(header, claims, SECRET_KEY);

  res.json({ token });
});

/* Middleware للتحقق من التوكن */
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ message: "Token manquant" });

  const token = authHeader.split(" ")[1]; // Bearer <token>
  const isValid = AmeniTlili.ValidateJWT({ alg: ["HS512"] }, token, SECRET_KEY);

  if (!isValid) return res.status(403).json({ message: "Token invalide" });

  req.user = AmeniTlili.DecodeJWT(token);
  next();
}

/* Route محمية */
app.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "Accès autorisé", user: req.user });
});

/* تشغيل السيرفر */
app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
