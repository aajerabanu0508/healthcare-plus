const token =
localStorage.getItem("token");

async function loadProfile() {

    const response =
    await fetch(
        "http://localhost:5000/api/profile",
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
    .getElementById("patientName")
    .innerText =
    data.full_name;

    document
    .getElementById("patientEmail")
    .innerText =
    data.email;

    document
    .getElementById("age")
    .value =
    data.age;

    document
    .getElementById("gender")
    .value =
    data.gender;

    document
    .getElementById("phone")
    .value =
    data.phone;
}

document
.getElementById("profileForm")
.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const age =
        document
        .getElementById("age")
        .value;

        const gender =
        document
        .getElementById("gender")
        .value;

        const phone =
        document
        .getElementById("phone")
        .value;

        const response =
        await fetch(
            "http://localhost:5000/api/profile",
            {
                method: "PUT",

                headers: {
                    Authorization:
                    `Bearer ${token}`,

                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    age,
                    gender,
                    phone
                })
            }
        );

        const data =
        await response.json();

        document
        .getElementById("message")
        .innerHTML =
        "✅ Profile Updated";
    }
);

loadProfile();