const token =
    localStorage.getItem("token");

async function loadAppointments() {

    try {

        const response =
            await fetch(
                "http://localhost:5000/api/admin/appointments",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        console.log("Response:", response);

        const appointments =
            await response.json();

        console.log(
            "Appointments:",
            appointments
        );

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
                        ${appt.full_name}
                    </td>

                    <td>
                        ${appt.doctor_name}
                    </td>

                    <td>
                        ${appt.status}
                    </td>

                </tr>
            `;

        });

    } catch (error) {

        console.error(
            "Admin Error:",
            error
        );

    }

}

loadAppointments();