export  function Footer() {
    return (
      <footer
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#222",
          color: "white",
          textAlign: "center",
        }}
      >
        <h3>Samarqand</h3>
  
        <p>
          © {new Date().getFullYear()} Samarqand Tourism. Barcha huquqlar himoyalangan.
        </p>
  
        <p>
          <a
            href="https://samarkandtourism.uz/"
            target="_blank"
            rel="noreferrer"
            style={{ color: "lightblue" }}
          >
            Rasmiy sayt
          </a>
        </p>
  
        <div style={{ marginTop: "10px" }}>
          <span> Samarqand, O‘zbekiston</span>
        </div>
      </footer>
    );
  }