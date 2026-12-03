import React from "react";

function Item({ livro }) {
  return (
    <div className="jogo">
      <h2>{livro.name}</h2>
      <p>Género: {livro.genre}</p>
      <p>Páginas: {livro.pages}</p>
    </div>
  );
}

export default Item;
