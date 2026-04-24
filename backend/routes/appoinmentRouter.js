import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";

import { createAppointment, getAppointments, updateAppointment,confirmPayment, getStats, getAppointmentsByPatient, getAppointmentsByDoctor,cancelAppointment , getRegisteredUserCount   } from "../controllers/appoinmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.get("/", getAppointments);

appointmentRouter.get("/confirm", confirmPayment);

appointmentRouter.get("/stats/summary", getStats);


// authentic routes
appointmentRouter.post('/', clerkMiddleware(), requireAuth(), createAppointment);
appointmentRouter.get('/me', clerkMiddleware(), requireAuth(), getAppointmentsByPatient);

appointmentRouter.get("/doctor/:doctorId", getAppointmentsByDoctor);

appointmentRouter.post("/:id/cancel", cancelAppointment);
appointmentRouter.get('/patients/count', getRegisteredUserCount);
appointmentRouter.put("/:id", updateAppointment);

export default appointmentRouter;

