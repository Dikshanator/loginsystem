import express from 'express';
import dotenv from 'dotenv';
import dbConnect from './libs/db.js';
import AuthRoutes from './routes/Auth.routes.js';

dotenv.config();
const PORT=process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use('/auth', AuthRoutes); 

dbConnect();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});