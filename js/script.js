let aktivitas = [];

function tambahAktivitas() {
    const aktivitasInput = document.getElementById("todo-input");
    const aktivitasDate = document.getElementById("todo-date");
    if (aktivitasInput.value === "" || aktivitasDate.value === "") {    
        alert("Silakan isi kedua bidang aktivitas dan tanggal."); 
    } else {
        const aktivitasObj = {
            tugas: aktivitasInput.value,
            tanggal: aktivitasDate.value
        }
        aktivitas.push(aktivitasObj);
        tampilkanAktivitas();
        aktivitasInput.value = "";
        aktivitasDate.value = "";
    }
}
function resetAktivitas() {
    aktivitas = [];
    tampilkanAktivitas();
}

function tampilkanAktivitas() {
    const aktivitasList = document.getElementById('todo-list');
    aktivitasList.innerHTML = '';
    aktivitas.forEach((aktivitas, _) => {
        aktivitasList.innerHTML += `
        <li>
            <p class="text-2xl">${aktivitas.tugas} <span class="text-sm text-gray-500">(${aktivitas.tanggal})</span></p>
            <hr />
        </li>`;
    }); 
}
function filterAktivitas() {
    var sorted = true;
    
    if (sorted) {
        sorted = false;
        aktivitas.sort((a, b) => a.tanggal.localeCompare(b.tanggal));
        
    } else { 
        sorted = true;
        console.log("masuk");
        aktivitas.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
   }
    tampilkanAktivitas();
}
