require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");

const patientRoutes =
    require("./routes/patientRoutes");

const appointmentRoutes =
    require("./routes/appointmentRoutes");

const doctorRoutes =
    require("./routes/doctorRoutes");
const sugarRoutes =
require("./routes/sugarRoutes");    
const dashboardRoutes =
require("./routes/dashboardRoutes");
const profileRoutes =
require("./routes/profileRoutes");
const app = express();
const adminRoutes =
require("./routes/adminRoutes");
console.log("patientRoutes:", patientRoutes);
console.log("appointmentRoutes:", appointmentRoutes);
console.log("doctorRoutes:", doctorRoutes);
console.log("sugarRoutes:", sugarRoutes);
console.log("dashboardRoutes:", dashboardRoutes);
console.log("profileRoutes:", profileRoutes);
/*
=========================================
Middleware
=========================================
*/
app.use(cors());
app.use(express.json());

/*
=========================================
Static Frontend
=========================================
*/
app.use(
    express.static(
        path.join(__dirname, "../frontend")
    )
);

/*
=========================================
Health Check
=========================================
*/
app.get("/", (req, res) => {
    res.send("HealthCare+ API Running");
});

/*
=========================================
API Routes
=========================================
*/
app.use(
    "/api/patients",
    patientRoutes
);

app.use(
    "/api/appointments",
    appointmentRoutes
);

app.use(
    "/api/doctors",
    doctorRoutes
);
app.use(
    "/api/sugar",
    sugarRoutes
);
app.use(
    "/api/dashboard",
    dashboardRoutes
);
app.use(
    "/api/profile",
    profileRoutes
);
app.use(
    "/api/admin",
    adminRoutes
);
/*
=========================================
404 Handler
=========================================
*/
app.use((req, res) => {
    res.status(404).json({
        message: "Route Not Found"
    });
});

/*
=========================================
Server Start
=========================================
*/
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});