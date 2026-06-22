const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "16px",
  margin: "12px",
  width: "250px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  display: "inline-block",
  verticalAlign: "top"
};

const imageStyle = {
  width: "100%",
  height: "150px",
  objectFit: "contain"
};

const titleStyle = {
  fontSize: "1.2rem",
  fontWeight: "bold",
  margin: "10px 0",
  color: "#333"
};

const descStyle = {
  fontSize: "0.9rem",
  color: "#666",
  lineHeight: "1.4"
};

function ItemCard({ item }) {
  return (
    <div style={cardStyle}>
      <img src={item.image} alt={item.title} style={imageStyle} />
      <h3 style={titleStyle}>{item.title}</h3>
      <p style={descStyle}>{item.description}</p>
    </div>
  );
}

export default ItemCard;
