import Card from "./Card";
import "./App.css";
function Productos() {
  const products = [
    {
      nome: "Sergio",
      desc: "Descripción del producto",
      price: { amount: 19.99, currency: "USD" },
    },
    {
      nome: "SergioH",
      desc: "Descripción del producto",
      price: { amount: 19.67, currency: "USD" },
    },
    {
      nome: "SergioHK",
      desc: "Descripción del producto",
      price: { amount: 20.0, currency: "USD" },
    },
  ];
  return (
    <div>
      {products.map((product, index) => (
        <Card
          key={index}
          nome={product.nome}
          desc={product.desc}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default Productos;
