const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Example route to receive water report
let reports = [];

app.post('/api/report', (req, res) => {
  reports.push(req.body);
  res.json({ message: 'Report received successfully' });
});

app.get('/api/reports', (req, res) => {
  res.json(reports);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
