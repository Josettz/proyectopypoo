document.getElementById("btn-api").addEventListener("click", async () => {
    const res = await fetch("/api/hello");
    const data = await res.json();
    document.getElementById("respuesta").textContent = data.message;
});
