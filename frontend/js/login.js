document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        alert(data.message);

        if (data.rol === "admin") {
            window.location.href = "../pages/admin.html";
        } else if (data.token) {
            window.location.href = "../pages/cliente.html";
        }
    } catch (error) {
        alert("Error en la conexión");
        console.error(error);
    }
});
