// .env dosyasındaki ortam değişkenlerini yüklemek için
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// Rotaları import edelim
const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/applications'); // Bu artık bir obje { router, getApplications }
const financeRoutes = require('./routes/finance');

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes.router); // .router'ı kullandığımıza dikkat!
app.use('/api/finance', financeRoutes);

app.get('/', (req, res) => {
  res.send('Vize Takip Uygulaması API\'sine hoş geldiniz!');
});

app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
