const express = require('express');

const app = express();

app.use(express.json());

app.post('/run', (req, res) => {
  const code = String(req.body.expression);
  const result = eval(code);
  res.json({ result: result });
}));

app.listen(3000);
