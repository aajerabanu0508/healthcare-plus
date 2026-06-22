const token =
    localStorage.getItem("token");

if (!token) {

    window.location.href =
        "login.html";

}

/*
=========================================
Load Doctors
=========================================
*/

async function loadDoctors() {

    try {

        const response =
            await fetch(
                "http://localhost:5000/api/doctors"
            );

        const doctors =
            await response.json();

        const select =
            document.getElementById(
                "doctor_id"
            );

        doctors.forEach(doctor => {

            select.innerHTML += `
                <option value="${doctor.doctor_id}">
                    ${doctor.doctor_name}
                    (${doctor.specialization})
                </option>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

/*
=========================================
Load Appointments
=========================================
*/

async function loadAppointments() {

    try {

        const response =
            await fetch(
                "http://localhost:5000/api/appointments",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const appointments =
            await response.json();

        const table =
            document.getElementById(
                "appointmentsTable"
            );

        table.innerHTML = "";

        appointments.forEach(appt => {

            table.innerHTML += `
                <tr>

                    <td>
                        ${appt.appointment_id}
                    </td>

                    <td>
                        ${appt.doctor_name}
                    </td>

                    <td>
                        ${appt.specialization}
                    </td>

                    <td>
                        ${new Date(
                            appt.appointment_date
                        ).toLocaleDateString()}
                    </td>

                    <td>
                        ${appt.appointment_time}
                    </td>

                    <td>
                        ${appt.status}
                    </td>

                    <td>

                        <button
                            class="delete-btn"
                            onclick="cancelAppointment(${appt.appointment_id})"
                        >
                            Cancel
                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

/*
=========================================
Book Appointment
=========================================
*/

document
.getElementById(
    "appointmentForm"
)
.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const doctor_id =
            document.getElementById(
                "doctor_id"
            ).value;

        const appointment_date =
            document.getElementById(
                "appointment_date"
            ).value;

        const appointment_time =
            document.getElementById(
                "appointment_time"
            ).value;

        const response =
            await fetch(
                "http://localhost:5000/api/appointments",
                {
                    method: "POST",

                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        doctor_id,
                        appointment_date,
                        appointment_time
                    })
                }
            );

        const data =
            await response.json();

        document
        .getElementById("message")
        .innerHTML =
        "Appointment Booked Successfully";

        document
        .getElementById(
            "appointmentForm"
        )
        .reset();

        loadAppointments();

    }
);

/*
=========================================
Cancel Appointment
=========================================
*/

async function cancelAppointment(id) {

    const confirmDelete =
        confirm(
            "Cancel Appointment?"
        );

    if (!confirmDelete) {
        return;
    }

    await fetch(
        `http://localhost:5000/api/appointments/${id}`,
        {
            method: "DELETE",

            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    loadAppointments();

}

/*
=========================================
Initial Load
=========================================
*/

loadDoctors();
loadAppointments();