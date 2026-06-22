async function loadAppointments() {

    const response =
        await fetch(
            "http://localhost:5000/api/admin/appointments"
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
                    ${appt.full_name}
                </td>

                <td>
                    ${appt.phone}
                </td>

                <td>
                    ${appt.doctor_name}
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

            </tr>
        `;

    });

}
async function updateStatus(
    appointmentId,
    status
) {

    await fetch(
        `http://localhost:5000/api/admin/appointments/${appointmentId}/status`,
        {
            method: "PUT",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
                status
            })
        }
    );

}
loadAppointments();