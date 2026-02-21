const AmeniTlili = require("./dec-enc.js");

/* Définir header et claims */
const header = { alg: "HS512", typ: "JWT" };
const claims = { Username: "ameni", Age: 21, Fullname: "ameni tlili" };
const key = "$AmeniIsAwesome!";

/* Générer le token */
const token = AmeniTlili.GenerateJWT(header, claims, key);
console.log("TOKEN JWT:", token);

/* Valider le token */
const isValid = AmeniTlili.ValidateJWT({ alg: ["HS512"] }, token, key);
console.log("Token valide ?", isValid);

/* Décoder le token */
const decoded = AmeniTlili.DecodeJWT(token);
console.log("Payload:", decoded);
