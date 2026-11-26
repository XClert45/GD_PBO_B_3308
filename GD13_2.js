kamera = {
    ambilFoto() {
        console.log(`${this.nama} mengambil foto.`);
    }
};

internet = {
    bukaBrowser() {
        console.log(`${this.nama} membuka browser.`);
    }
};

telepon = {
    panggil() {
        console.log(`${this.nama} melakukan panggilan.`);
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}     

class TabletWifi {
    constructor(nama) {
        this.nama = nama;
    }
}

class PonselJadul {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(TabletWifi, kamera, internet);
applyCapabilities(PonselJadul, telepon);

const tablet = new TabletWifi("Tablet_3308");
const ponsel = new PonselJadul("Ponsel_3308");

tablet.ambilFoto();
tablet.bukaBrowser();
ponsel.panggil();
console.log(`${ponsel.nama} Bisa Mengambil Foto? ${typeof ponsel.ambilFoto === 'function' ? 'True' : 'False'}`);
console.log(`${tablet.nama} Bisa Melakukan Pemanggilan? ${typeof tablet.panggil === 'function' ? 'True' : 'False'}`);
