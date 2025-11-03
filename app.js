const express = require('express');
const app = express();

// Middleware untuk mem-parsing JSON body
app.use(express.json());

// Endpoint dasar untuk cek API
app.get('/', (req, res) => {
  res.json({ message: 'Hallo Everynyann=><=' });
});

// Menjalankan server di port 3000
app.listen(3000, () => console.log('you can acces http://localhost:3000'));