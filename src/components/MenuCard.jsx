import { useState } from "react";

function MenuCard({ nama, harga, onTambah }) {
  const [suka, setSuka] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: 16, marginBottom: 8 }}>
      <h3>{nama}</h3>
      <p>Rp {harga.toLocaleString("id-ID")}</p>
      <button onClick={onTambah}>Tambah</button>{" "}
      <button onClick={() => setSuka(!suka)}>
        {suka ? "❤️ Disukai" : "🤍 Suka"}
      </button>
    </div>
  );
}

export default MenuCard;