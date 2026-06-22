const containerStyle = {
  padding: "40px",
  textAlign: "center",
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: "1.6"
};

const headingStyle = {
  fontSize: "2rem",
  color: "#282c34",
  marginBottom: "20px"
};

const textStyle = {
  fontSize: "1.1rem",
  color: "#555"
};

function About() {
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>About This App</h2>
      <p style={textStyle}>
        This is a React application built with create-react-app. It demonstrates
        reusable components with props, inline styling, React Router for navigation,
        and data fetching from a local data.js file. Images are rendered dynamically
        from the public folder.
      </p>
    </div>
  );
}

export default About;
