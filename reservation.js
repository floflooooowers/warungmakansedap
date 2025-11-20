document.addEventListener("DOMContentLoaded", () => {
    // Tampilkan tanggal
    const now = new Date();
    document.getElementById("tanggal").textContent =
        "Tanggal Hari Ini: " + now.toLocaleDateString("id-ID");

    // Nomor reservasi random
    document.getElementById("reservationNumber").textContent =
        Math.floor(Math.random() * 100000);

    const form = document.getElementById("reservationForm");
    const summary = document.getElementById("reservationSummary");
    const summaryText = document.getElementById("summaryText");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const params = {
            name: document.getElementById("name").value,
            date: document.getElementById("date").value,
            time: document.getElementById("time").value,
            people: document.getElementById("people").value,
            notes: document.getElementById("notes").value,
            reservationnumber: document.getElementById("reservationNumber").textContent
        };

        // Kirim EmailJS
        emailjs
            .send("service_mlqkjai", "template_u1i4e7p", params)
            .then(() => {
                summaryText.innerHTML = `
                    Hai <strong>${params.name}</strong>! 🎉<br>
                    Reservasi kamu untuk <strong>${params.people} orang</strong> 
                    pada <strong>${params.date}</strong> jam <strong>${params.time}</strong> berhasil.<br>
                    ${params.notes ? `Catatan: ${params.notes}` : ""}
                `;
                summary.style.display = "block";
                form.reset();
            })
            .catch((err) => {
                alert("Gagal mengirim email!");
                console.log(err);
            });
    });
});
