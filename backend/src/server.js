import express from 'express';
import { ENV } from './lib/env.js';



// import dotenv from 'dotenv';

// dotenv.config();


const app = express();

console.log(ENV.PORT);
console.log(ENV.DB_URL);

app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Server is running perfectly babe!' });
});

app.listen(ENV.PORT, () => {
    console.log(`Server is running on port ${ENV.PORT}`);
});