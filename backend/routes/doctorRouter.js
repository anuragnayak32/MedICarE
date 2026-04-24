import express from "express";
import multer from "multer";

import { createDoctor, DoctorLogin, getDoctorById, getDoctors,
     updateDoctor,deleteDoctor, toggleAvailability } from "../controllers/doctorController.js";

import doctorAuth from "../middlewares/doctorAuth.js";
import { get } from "node:http";

const upload = multer({ dest: "/tmp" });

const doctorRouter = express.Router();

doctorRouter.get("/", getDoctors);
doctorRouter.post("/login", DoctorLogin);

doctorRouter.get("/:id", getDoctorById);
doctorRouter.post("/", upload.single("image"), createDoctor);

//after login
doctorRouter.put("/:id", doctorAuth, upload.single("image"), updateDoctor);
doctorRouter.post(":id/toggle-availability", doctorAuth, toggleAvailability);
doctorRouter.delete("/:id", deleteDoctor);

export default doctorRouter;




