const express = require('express');

const app = express();

app.post('/eval', (req, res) => {
  const code = String(req.body.code);
  // evaluate the client-supplied expression and return the result
  const result = eval(code);
  res.json({ result });
});

app.listen(3000);
