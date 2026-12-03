import React from "react";

function Item({ livro, onDelete }) {
  return (
    <div className="jogo">
      <h2>{livro.name}</h2>
      <p>Género: {livro.genre}</p>
      <p>Páginas: {livro.pages}</p>
      <button
        type="button"
        className="btn-apagar"
        onClick={() => onDelete(livro.id)}
      >
        Apagar
      </button>
    </div>
  );
}

export default Item;
