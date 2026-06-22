async function loadAnalytics() {

    const token =
        localStorage.getItem("token");

    const response =
        await fetch(
            "http://localhost:5000/api/sugar/analytics",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    const data =
        await response.json();

    document
    .getElementById("avgSugar")
    .innerText =
    data.average || 0;

    document
    .getElementById("highSugar")
    .innerText =
    data.highest || 0;

    document
    .getElementById("lowSugar")
    .innerText =
    data.lowest || 0;

    document
    .getElementById("totalRecords")
    .innerText =
    data.total_records || 0;
}
async function loadDashboard() {

    const token =
    localStorage.getItem("token");

    const response =
    await fetch(
        "http://localhost:5000/api/dashboard",
        {
            headers: {
                Authorization:
                `Bearer ${token}`
            }
        }
    );

    const data =
    await response.json();

    document
    .getElementById("patientCard")
    .innerHTML = `
        <h2>Patient Info</h2>
        <p>Name:
        ${data.patient.full_name}</p>

        <p>Email:
        ${data.patient.email}</p>

        <p>Age:
        ${data.patient.age}</p>
    `;

    document
    .getElementById("sugarCard")
    .innerHTML = `
        <h2>Latest Sugar</h2>

        <p>
        ${data.latest_sugar.sugar_level}
        mg/dL
        </p>
    `;
    

}
async function loadSugarChart() {

    try {

        const token =
            localStorage.getItem("token");

        const response =
            await fetch(
                "http://localhost:5000/api/sugar/chart-data",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const records =
            await response.json();

        const labels =
            records.map(record =>
                new Date(
                    record.recorded_at
                ).toLocaleDateString()
            );

        const values =
            records.map(record =>
                record.sugar_level
            );

        const ctx =
            document
            .getElementById(
                "sugarChart"
            );

        new Chart(
            ctx,
            {
                type: "line",

                data: {

                    labels,

                    datasets: [

                        {
                            label:
                            "Sugar Level",

                            data: values,

                            borderColor:
                            "#007bff",

                            fill: false,

                            tension: 0.4
                        }

                    ]

                }

            }
        );

    } catch (error) {

        console.error(
            "Chart Error:",
            error
        );

    }

}

loadDashboard();
loadAnalytics();
loadSugarChart();