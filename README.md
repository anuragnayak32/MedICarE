# MedICarE

A full-stack healthcare booking platform. Patients browse doctors and medical services and book appointments; admins manage doctors, services and bookings from a separate dashboard.

## Features

- Doctor listings and appointment booking
- Medical service listings with separate service appointments
- Admin dashboard to add doctors and services and review bookings
- Authentication with Clerk
- Online payments with Stripe
- Image uploads to Cloudinary via Multer

## Tech stack

| Layer | Technology |
|---|---|
| Frontend (patients) | React, Vite, Tailwind CSS, React Router |
| Admin dashboard | React, Vite, Tailwind CSS |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Services | Clerk (auth), Stripe (payments), Cloudinary (media) |

## Project structure

```
MedICarE/
├── frontend/   # patient-facing app
├── admin/      # admin dashboard
└── backend/    # Express REST API
    ├── controllers/
    ├── models/        # Doctor, Service, Appointment, ServiceAppointment
    ├── routes/
    ├── middlewares/   # doctor auth, multer
    └── utils/         # cloudinary
```

## API overview

| Route | Purpose |
|---|---|
| `/api/doctors` | Doctor CRUD and login |
| `/api/services` | Medical services |
| `/api/appointments` | Doctor appointments |
| `/api/service-appointments` | Service appointments |

## Getting started

```bash
# backend
cd backend
npm install
npm start

# frontend (new terminal)
cd frontend
npm install
npm run dev

# admin dashboard (new terminal)
cd admin
npm install
npm run dev
```

### Environment variables

`backend/.env`

```
PORT=
MONGO_URI=
JWT_SECRET=
FRONTEND_URL=
ALLOWED_ORIGINS=
MAJOR_ADMIN_ID=
STRIPE_SECRET_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

`frontend/.env` and `admin/.env`

```
VITE_CLERK_PUBLISHABLE_KEY=
```
