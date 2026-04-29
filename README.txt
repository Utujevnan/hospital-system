========================================
 HOSPITAL APPOINTMENT BOOKING SYSTEM
========================================

STEP 1 — Create the PostgreSQL Database
-----------------------------------------
Open pgAdmin or psql and run:

    CREATE DATABASE hospital_db;

Make sure PostgreSQL is running on port 5432.
Default credentials used: username=postgres, password=123
(Change in application.properties if yours are different)


STEP 2 — Run the Spring Boot Backend
--------------------------------------
Open a terminal in the root project folder (studentmanagement/) and run:

    ./mvnw spring-boot:run        (Mac/Linux)
    mvnw.cmd spring-boot:run      (Windows)

The backend will start on: http://localhost:8081

Available endpoints:
  GET    /api/doctors
  GET    /api/doctors/{id}
  POST   /api/doctors
  PUT    /api/doctors/{id}
  GET    /api/appointments
  POST   /api/appointments
  DELETE /api/appointments/{id}


STEP 3 — Run the React Frontend
---------------------------------
Open a NEW terminal in the student-frontend/ folder and run:

    npm install
    npm run dev

The frontend will start on: http://localhost:5173


STEP 4 — Use the App
----------------------
Open your browser and go to: http://localhost:5173

- Doctors page   → Add doctors and view the full list
- Appointments   → Book appointments, view all, and cancel any

========================================
