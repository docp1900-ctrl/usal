import express from 'express';
import cors from 'cors';
import apiRoutes from './api.js';

const app = express();
const PORT = 3001;

// Middlewares
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies

// API Routes
app.use('/api', apiRoutes);

app.listen(PORT, 'localhost', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
