const { KJUR } = require("jsrsasign");

/* Claims = معلومات المستخدم */
const claims = {
  Username: "ameni",
  Age: 21,
  Fullname: "ameni tlili"
};

/* Clé secrète */
const key = "$AmeniIsAwesome!";

/* Header */
const header = {
  alg: "HS256",
  typ: "JWT"
};

/* Génération du token */
const token = KJUR.jws.JWS.sign(
  "HS256",
  JSON.stringify(header),
  JSON.stringify(claims),
  key
);

console.log("TOKEN JWT:", token);

/* Vérification */
const isValid = KJUR.jws.JWS.verify(token, key, ["HS256"]);
console.log("Token valide ?", isValid);

/* Décodage */
const decoded = KJUR.jws.JWS.parse(token);
console.log("Payload:", decoded.payloadObj);
