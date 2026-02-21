const express = require("express");
const { GenerateJWT, DecodeJWT, ValidateJWT } = require("./dec-enc.js");

const app = express();
app.use(express.json()); // مهم جداً باش يقرأ JSON من body

const port = process.env.PORT || 3100;

// رسالة ترحيبية
const welcomeMessage = "Welcome to the API Home Page. Please check the documentation to learn how to use this web service.";

app.get("/", (req, res) => res.send(welcomeMessage));

// مسار لتوليد JWT
app.post("/api/GenerateJWT", (req, res) => {
  // استخدام optional chaining باش نمنع undefined
  const header = req.body?.header || { alg: "HS512", typ: "JWT" };
  const claims = req.body?.claims || { Username: "ameni", Age: 25, Fullname: "Ameni Tlili" };
  const key = req.body?.key || "$AmeniIsAwesome!";

  const token = GenerateJWT(header, claims, key);
  res.json({ token });
});

// مسار لفك التشفير
app.post("/api/DecodeJWT", (req, res) => {
  const token = req.body?.sJWS;
  if (!token) return res.status(400).json({ error: "Token is required!" });

  const claims = DecodeJWT(token);
  res.json({ claims });
});

// مسار للتحقق من صحة JWT
app.post("/api/ValidateJWT", (req, res) => {
  const header = req.body?.header || { alg: "HS512" };
  const token = req.body?.token;
  const key = req.body?.key || "$AmeniIsAwesome!";

  if (!token) return res.status(400).json({ error: "Token is required!" });

  const isValid = ValidateJWT(header, token, key);
  res.json({ valid: isValid });
});

// تشغيل السيرفر
app.listen(port, () => console.log(`Server listening on port ${port}!`));
