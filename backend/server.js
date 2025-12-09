import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import userRouter from './routes/userRouter.js';
console.log('object2')
import luggageRouter from './routes/luggageRouter.js';
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url';
import { createTravel } from './controllers/travelController.js';
import travelRouter from './routes/travelRouter.js';





dotenv.config()


 const __filename=fileURLToPath(import.meta.url)
 const __dirname=path.dirname(__filename)

const PORT=process.env.PORT;
const app = express();
// const port = 3000;  

app.use(express.json());
   

app.use(cors(
    {origin:['http://localhost:5173','http://192.168.1.22:5173','http://192.168.1.31:5173','http://192.16.1.31:5173','http://192.168.210.250:5173','http://192.168.210.202:5173',"http://192.168.137.11:5173"],
        credentials:true,
    }
));
connectDB()

app.post('/',async(req,res)=>{
    console.log('HELLO WE ARE HERE WITH MOVEMATE')
    res.send('post req called')

})

app.use('/uploads',
    express.static(path.join(__dirname,'uploads'),{
        setHeaders:(res,path)=>{
            res.set("Access-Control-Allow-Origin",["http://192.168.1.22:5173","http://192.168.210.250:5173","http:/localhost:5173","http://192.168.137.11:5173"]);
        }
    })
)



app.use('/api/user',userRouter)
app.use('/api/luggage',luggageRouter);
app.use('/api/travel',travelRouter)
console.log(PORT)

app.listen(PORT,()=>{
    console.log('Server is running on port ',PORT)
}) 