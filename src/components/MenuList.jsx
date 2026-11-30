import MenuCard from "./MenuCard";

function MenuList({ daftarMenu, onTambah }) {
  return (
    <div>
      {daftarMenu.map((menu) => (
        <MenuCard
          key={menu.id}
          nama={menu.nama}
          harga={menu.harga}
          onTambah={() => onTambah(menu)}
        />
      ))}
    </div>
  );
}

export default MenuList;