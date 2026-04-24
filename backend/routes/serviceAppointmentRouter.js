import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";

import { createServiceAppointment, getServiceAppointments, getServiceAppointmentById, updateServiceAppointment, confirmServicePayment, getServiceAppointmentStats, getMyServiceAppointmentByPatient, cancelServiceAppointment } from "../controllers/serviceAppoinmentController.js";

const serviceAppointmentRouter = express.Router();
// Apply Clerk middleware to all routes in this router

serviceAppointmentRouter.get("/", getServiceAppointments);
serviceAppointmentRouter.get("/confirm", confirmServicePayment);
serviceAppointmentRouter.get("/stats/summary", getServiceAppointmentStats);

serviceAppointmentRouter.post("/", clerkMiddleware(),requireAuth(), createServiceAppointment);

serviceAppointmentRouter.get("/me", clerkMiddleware(),requireAuth(), getMyServiceAppointmentByPatient);

serviceAppointmentRouter.get("/:id",  getServiceAppointmentById);
serviceAppointmentRouter.put("/:id", updateServiceAppointment);
serviceAppointmentRouter.post("/:id/cancel", cancelServiceAppointment);

export default serviceAppointmentRouter;