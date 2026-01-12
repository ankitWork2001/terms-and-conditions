import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import DBConnect from './database/DBConnect.js';
import formRoutes from './routes/formRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

DBConnect();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use('/api/forms', formRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});