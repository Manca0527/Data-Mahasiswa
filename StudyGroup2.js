// 1. Arrow Function
const greetings = (nama) => console.log('hallo ${nama}, Selamat Siang.')

// 2. Spread Operator
// Data Awal
const dataNilai = {
    matkul: "Algoritma dan Pemrograman 1",
    nilai: 90,
    status: "Lulus"
};

// Data tambahan
const dataTambahan = { semester: 2, aktif: true};

// Menggabungkan dataNilai dengan dataTambahan
const dataMahasiswa = { ...dataNilai, ...dataTambahan };
console.log("dataMahasiswa", dataMahasiswa);

greetings("Ilyas");