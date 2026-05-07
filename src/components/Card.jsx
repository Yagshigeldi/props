import { memo } from "react";

const Card = ({ id, name, price, description, image }) => {
  return (
    <div key={id}>
      <span>{id}</span>
      <h1>{name}</h1>
      <h2>{price}</h2>
      <p>{description}</p>
      <img src={image} alt="" />
    </div>
  );
};

export default memo(Card);
