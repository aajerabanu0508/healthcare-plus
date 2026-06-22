const form = document.getElementById("registerForm");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const patientData = {

        full_name:
            document.getElementById("full_name").value,

        email:
            document.getElementById("email").value,

        password:
            document.getElementById("password").value,

        age:
            document.getElementById("age").value,

        gender:
            document.getElementById("gender").value,

        phone:
            document.getElementById("phone").value
    };

    try {

        const response = await fetch(
            "http://localhost:5000/api/patients/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patientData)
            }
        );

        const data = await response.json();

        document.getElementById("message").innerText =
            data.message;

        console.log(data);

    } catch (error) {

        console.error(error);

        document.getElementById("message").innerText =
            "Registration Failed";
    }

});
