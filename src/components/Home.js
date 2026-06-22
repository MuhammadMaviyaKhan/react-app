import ItemList from "./ItemList";

const homeStyle = {
  minHeight: "100vh",
  backgroundColor: "#f5f5f5"
};

function Home() {
  return (
    <div style={homeStyle}>
      <ItemList />
    </div>
  );
}

export default Home;
