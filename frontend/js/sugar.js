const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
}

const recordsTable =
    document.getElementById("recordsTable");

const message =
    document.getElementById("message");

/*
=========================================
Load Sugar Records
=========================================
*/
async function loadRecords() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/sugar",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        const records =
            await response.json();

        recordsTable.innerHTML = "";

        records.forEach(record => {

            recordsTable.innerHTML += `
                <tr>
                    <td>${record.record_id}</td>
                    <td>${record.sugar_level}</td>
                    <td>${record.measurement_type}</td>
                    <td>${record.notes || ""}</td>
                    <td>
                        ${new Date(
                            record.recorded_at
                        ).toLocaleString()}
                    </td>
                    <td>
                        <button
                            onclick="deleteRecord(${record.record_id})"
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

        message.innerHTML =
            "❌ Failed to load records";

    }

}

/*
=========================================
Add Sugar Record
=========================================
*/
document
.getElementById("sugarForm")
.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const sugar_level =
            document.getElementById(
                "sugar_level"
            ).value;

        const measurement_type =
            document.getElementById(
                "measurement_type"
            ).value;

        const notes =
            document.getElementById(
                "notes"
            ).value;

        try {

            const response =
                await fetch(
                    "http://localhost:5000/api/sugar",
                    {
                        method: "POST",

                        headers: {
                            Authorization:
                                `Bearer ${token}`,

                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            sugar_level,
                            measurement_type,
                            notes
                        })
                    }
                );

            const data =
                await response.json();

            if (!response.ok) {

                message.innerHTML =
                    "❌ " + data.message;

                return;
            }

            message.innerHTML =
                "✅ Sugar record added successfully";

            document
            .getElementById(
                "sugarForm"
            )
            .reset();

            await loadRecords();

        } catch (error) {

            console.error(error);

            message.innerHTML =
                "❌ Failed to add record";

        }

    }
);

/*
=========================================
Delete Sugar Record
=========================================
*/
async function deleteRecord(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this record?"
        );

    if (!confirmDelete) {
        return;
    }

    try {

        const response =
            await fetch(
                `http://localhost:5000/api/sugar/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const data =
            await response.json();

        message.innerHTML =
            "✅ " + data.message;

        await loadRecords();

    } catch (error) {

        console.error(error);

        message.innerHTML =
            "❌ Failed to delete record";

    }

}

/*
=========================================
Initial Load
=========================================
*/
loadRecords();