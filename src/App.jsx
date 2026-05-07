import { memo } from "react";
import Card from "./components/Card";
import rasm from "./assets/Picture.png";

const App = () => {
  const Products = [
    {
      id: 1,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
    {
      id: 2,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
    {
      id: 3,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
    {
      id: 4,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
    {
      id: 5,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
    {
      id: 6,
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description:
        "I lost left shoe, don't need this one anymore. Please buy it.",
      image: rasm,
    },
  ];

  return (
    <div>
      {Products.map((product) => (
        <Card
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
          image={product.image}
        />
      ))}
    </div>
  );
};

export default memo(App);
