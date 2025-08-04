const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/intern', (req, res) => {
  res.json({
    name: "Payal",
    referralCode: "payal2025",
    totalDonations: 13450
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

