import express from 'express';
import { register } from '../controllers/Auth.js';
const AuthRouts=express.Router();

AuthRouts.post('/register', register)

export default AuthRouts;   