const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
// const webPush = require("web-push");
// const keys = webPush.generateVAPIDKeys();
// console.log(keys);
const contactRouter = require('./Src/Routes/index.routes');
const adminRouter = require('./Src/Routes/admin');
const db = require('./Src/Db_connection/Database');
const chatRouter = require("./Src/Routes/chat.routes");

const app = express();
app.use(cors());
const allowedOrigins = [
  "https://balajisweb.netlify.app"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error("Not allowed by CORS"));
  }
}));
app.use(bodyParser.json());

// health
app.get('/', (req, res) => res.send('Portfolio backend running'));

// routes
app.use('/api/contact', contactRouter);
app.use('/api/admin', adminRouter);
app.use("/api/chat", chatRouter);

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log('Server running on port', PORT);
  try {
    const now = await db.query('SELECT NOW()');
    console.log('Postgres connected:', now.rows[0]);
  } catch (err) {
    console.error('Postgres connection error on startup', err);
  }
});
