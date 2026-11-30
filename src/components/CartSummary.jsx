function CartSummary({ jumlahItem, total, onKosongkan }) {
  return (
    <div style={{ marginTop: 24 }}>
      <h2>Keranjang</h2>
      <p>Jumlah item: {jumlahItem}</p>
      <p>Total: Rp {total.toLocaleString("id-ID")}</p>
      <button onClick={onKosongkan} disabled={jumlahItem === 0}>
        Kosongkan
      </button>
    </div>
  );
}

export default CartSummary;