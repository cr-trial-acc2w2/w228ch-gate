const express = require('express');

const app = express();

app.post('/run', (req, res) => {
  const code = String(req.body.expression);
  // evaluate the client-supplied expression and return the result
  const result = eval(code);
  res.json({ result });
}));

app.listen(3000);
