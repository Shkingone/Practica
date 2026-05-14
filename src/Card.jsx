function Card({ nome, desc, price }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "10px",
        gap: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "220px",
          height: "250px",
          backgroundColor: "#bd4f4f",
          borderRadius: "10px",
          overflow: "hidden",
          color: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        {/* Parte superior */}
        <div
          style={{
            height: "60%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          {"Imagen del producto"}
        </div>

        {/* Parte inferior */}
        <div
          style={{
            height: "40%",
            backgroundColor: "#0a8d40",
            padding: "10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-around",
          }}
        >
          <h2>Producto: {nome}</h2>
          <p>{desc}</p>
          <p> $ {price.amount.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default Card;
