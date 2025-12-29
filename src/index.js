import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRouter from "./routes/user.route.js";

dotenv.config({
    path: './.env'
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(cors());
app.use("/api/user", userRouter);

app.get('/', (req,res) => {
    res.send('Hello')
});


app.listen(PORT, () => {
    console.log(`Server running on http://localHost:${PORT}`);
});