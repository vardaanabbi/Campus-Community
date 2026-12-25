import express from 'express';
import cors from 'cors'

const app = express();

app.use(cors());
app.use(express.json());

// health check : 

app.get("/", (req, res) => {
    res.status(200).json(
        { success: true, message: "Campus Communuity API is running perfect" }
    )
})

export default app; 
