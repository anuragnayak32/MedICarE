import express from 'express';
import cors from 'cors';
import 'dotenv/config';


import { clerkMiddleware } from '@clerk/express'; 
import { connectDB } from './config/db.js';

import doctorRouter from './routes/doctorRouter.js';
import serviceRouter from './routes/serviceRouter.js';
import appointmentRouter from './routes/appoinmentRouter.js';
import serviceAppointmentRouter from './routes/serviceAppointmentRouter.js';

const app = express();
const PORT = process.env.PORT || 4000;

const allowsOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(",") : [
    "http://localhost:5173",
    "http://localhost:5174",
];

//Middleware
app.use(cors(
    {
        origin: function (origin, callback) {
            // allow requests with no origin (like mobile apps or curl requests)
            if (!origin) return callback(null, true);
            if (allowsOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(null, Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}
));

app.use(clerkMiddleware()); // Add Clerk middleware to handle authentication
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: "20mb ", extended: true }));

//Connect to DB
connectDB();



//Routes
app.use("/api/doctors", doctorRouter);
app.use("/api/services", serviceRouter);
app.use("/api/appointments", appointmentRouter);
app.use("/api/service-appointments", serviceAppointmentRouter);


app.get('/', (req, res) => {
    res.send('API is running');
});

//Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});