
const guestForm = document.getElementById("guestForm");
const namaInput = document.getElementById("nama");
const pesanInput = document.getElementById("pesan");
const hasil = document.getElementById("hasil");
const jumlahPesan = document.getElementById("jumlahPesan");

let jumlah = 0;

document.getElementById("year").textContent = new Date().getFullYear();

guestForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = namaInput.value.trim();
    const pesan = pesanInput.value.trim();

    if (!nama || !pesan) {
        if (!nama) namaInput.focus();
        else pesanInput.focus();
        return;
    }

    tambahTamu(nama, pesan);
    guestForm.reset();
    namaInput.focus();
});

function tambahTamu(nama, pesan) {
    const emptyState = document.getElementById("emptyState");
    if (emptyState) emptyState.remove();

    const card = document.createElement("article");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "card__top";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = nama
        .split(/\s+/)
        .slice(0, 2)
        .map((kata) => kata.charAt(0).toUpperCase())
        .join("");

    const identity = document.createElement("div");
    const namaElement = document.createElement("h3");
    namaElement.textContent = nama;

    const waktu = document.createElement("time");
    const sekarang = new Date();
    waktu.dateTime = sekarang.toISOString();
    waktu.textContent = sekarang.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    identity.append(namaElement, waktu);
    top.append(avatar, identity);

    const pesanElement = document.createElement("p");
    pesanElement.textContent = pesan;

    card.append(top, pesanElement);
    hasil.prepend(card);

    jumlah += 1;
    jumlahPesan.textContent = jumlah;
}