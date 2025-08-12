import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { createServer } from 'http'

import connectDB from './config/db/db.js'
import swaggerUI from 'swagger-ui-express';
import swaggerSpec from './config/swagger/swagger.js';
import { ConnectSocket } from './config/socket/socket.js'

import UserRouter from './routers/UserRouter.js'
import ChatRouter from './routers/ChatRouter.js'
import OrderRouter from './routers/OrderRouter.js'
import ProductRouter from './routers/ProductRouter.js'

import PaymentRouter from './routers/PaymentRouter.js'
import cloudinary from './config/cloudinary/cloudinary.js'
import SelectListrouter from './routers/SelectListRouter.js'
import ListTypeProductRouter from './routers/ListTypeProductRouter.js'

dotenv.config({
    path: process.env.NODE_ENV === "production" ? '.env.prod' : ".env.dev"
});

const app = express()
const PORT = process.env.PORT || 8080
const server = createServer(app)


ConnectSocket(server)
connectDB()

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));
app.use(cors())

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));


app.use('/payment', PaymentRouter)
app.use('/products', ProductRouter);
app.use('/selectList', SelectListrouter)
app.use('/typeList', ListTypeProductRouter)
app.use('/order', OrderRouter)


app.use('/user', UserRouter)
app.use('/chat', ChatRouter)

app.get('/api/config/paypal', (req, res) => {
    res.send(process.env.PAYPAL_CLIENT_ID || 'sb')
})

app.post('/api/upload', async (req, res) => {
    try {
        const fileStr = req.body.data;
        const uploadResponse = await cloudinary.uploader.upload(fileStr, {
            upload_preset: 'dev_setups',
        });
        res.json({ msg: 'Uploaded' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ err: 'Something went wrong' });
    }
});

server.listen(PORT, () => {
    console.log("NODE_ENV: " + process.env.NODE_ENV);
    console.log(`Server running on port ${PORT}`);
    console.log(`Swagger: ${process.env.BASE_URL}:${PORT}/api-docs`);
}).on('error', (err) => {
    console.error('Error starting the server:', err);
});
