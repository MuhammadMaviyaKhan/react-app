import items from "../data/data";
import ItemCard from "./ItemCard";

const containerStyle = {
  padding: "20px",
  textAlign: "center"
};

const headingStyle = {
  fontSize: "2rem",
  color: "#61dafb",
  marginBottom: "20px"
};

function ItemList() {
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Gallery</h2>
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ItemList;
