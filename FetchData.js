// 3. Fungsi Async
const getDataMahasiswa = async (id) => {
    try {
      console.log("Proses Ambil Data Server");

      // Await-Fetch
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      if (!response.ok) {
        throw new Error(`Mahasiswa tidak di temukan di database kampus!`);
      }

      const dataAPI = await response.json();
      // Destructuring

      const {name, email, phone } = dataAPI;

      console.log("Data berhasil didapatkan!");

      return {
        id: id,
        namaLengkap: name,
        email: email,
        kontak: phone,
      };

    } catch (error) {
        console.log("Terjadi Error:", error.massage);
    } finally {
        console.log("Request Selesai");
    }
};

const main = async () => {
    const sukses = await getDataMahasiswa(8);
    console.log("Data Mahasiswa:", sukses);

    const gagal = await getDataMahasiswa(1000);
    console.log("Data Mahasiswa:", gagal);
};

main();