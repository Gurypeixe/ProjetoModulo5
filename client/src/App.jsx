import React, { useState, useEffect } from "react";
import Item from "./Item";
import "./App.css";

const API = "http://localhost:3001/api/livros";

function App() {
  const [livros, setLivros] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("Ficção");
  const [paginas, setPaginas] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setLivros)
      .catch(() => setMensagem("Erro ao carregar livros."))
      .finally(() => setLoading(false));
  }, []);

  async function adicionarLivro(e) {
    e.preventDefault();
    setMensagem("");

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: titulo, genre: genero, pages: paginas })
      });
      const dados = await res.json();

      if (!res.ok) return setMensagem(dados.message || "Erro ao adicionar.");

      setLivros((prev) => [...prev, dados]);
      setTitulo("");
      setGenero("Ficção");
      setPaginas("");
      setMensagem("Livro adicionado!");
    } catch {
      setMensagem("Erro ao contactar o servidor.");
    }
  }

  async function apagarLivro(id) {
    setMensagem("");

    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });

      if (!res.ok) {
        const dados = await res.json().catch(() => ({}));
        return setMensagem(dados.error || dados.message || "Erro ao apagar.");
      }

      setLivros((prev) => prev.filter((l) => l.id !== id));
    } catch {
      setMensagem("Erro ao contactar o servidor.");
    }
  }

  const livrosFiltrados = livros.filter(
    (l) =>
      (filtro === "Todos" || l.genre === filtro) &&
      l.name.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <main className="container">
      <h1>A Minha Coleção de Livros</h1>

      <section className="formulario">
        <h2>Adicionar novo livro</h2>
        <form onSubmit={adicionarLivro}>
          <input
            type="text"
            placeholder="Título do livro"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
          <select value={genero} onChange={(e) => setGenero(e.target.value)}>
            <option value="Ficção">Ficção</option>
            <option value="Fantasia">Fantasia</option>
            <option value="Não-Ficção">Não-Ficção</option>
            <option value="Tecnologia">Tecnologia</option>
          </select>
          <input
            type="number"
            placeholder="Número de páginas"
            min="1"
            value={paginas}
            onChange={(e) => setPaginas(e.target.value)}
            required
          />
          <button type="submit">Adicionar livro</button>
        </form>
        {mensagem && <p>{mensagem}</p>}
      </section>

      <section className="filtros">
        <input
          type="text"
          placeholder="Pesquisar por nome..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="Todos">Todos os géneros</option>
          <option value="Ficção">Ficção</option>
          <option value="Fantasia">Fantasia</option>
          <option value="Não-Ficção">Não-Ficção</option>
          <option value="Tecnologia">Tecnologia</option>
        </select>
      </section>

      <h2>A mostrar {livrosFiltrados.length} de {livros.length}</h2>

      {loading ? (
        <p>A carregar livros...</p>
      ) : (
        <section className="lista-jogos">
          {livrosFiltrados.map((livro) => (
            <Item key={livro.id} livro={livro} onDelete={apagarLivro} />
          ))}
        </section>
      )}
    </main>
  );
}

export default App;
