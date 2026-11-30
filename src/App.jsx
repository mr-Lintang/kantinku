import { useState } from "react";
import MenuList from "./components/MenuList";
import CartSummary from "./components/CartSummary";

const DATA_MENU = [
  { id: 1, nama: "Nasi Goreng", harga: 15000 },
  { id: 2, nama: "Mie Ayam", harga: 12000 },
  { id: 3, nama: "Es Teh", harga: 5000 },
];

function App() {
  const [keranjang, setKeranjang] = useState([]);

  const tambahKeKeranjang = (menu) => {
    setKeranjang([...keranjang, menu]);
  };

  const total = keranjang.reduce((jumlah, item) => jumlah + item.harga, 0);

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>KantinKu</h1>
      <MenuList daftarMenu={DATA_MENU} onTambah={tambahKeKeranjang} />
      <CartSummary
        jumlahItem={keranjang.length}
        total={total}
        onKosongkan={() => setKeranjang([])}
      />
    </div>
  );
}

export default App;