import React, { useState, useEffect } from "react";
import Item from "./Item";
import "./App.css";

function App() {
  const [livros, setLivros] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("Ficção");
  const [paginas, setPaginas] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(true);
  const [filtroGenero, setFiltroGenero] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    async function carregarLivros() {
      try {
        const resposta = await fetch("http://localhost:3001/api/livros");

        if (!resposta.ok) {
          throw new Error("Erro ao carregar livros.");
        }

        const dados = await resposta.json();
        setLivros(dados);
      } catch (error) {
        setMensagem("Não foi possível carregar os livros.");
      } finally {
        setLoading(false);
      }
    }

    carregarLivros();
  }, []);

  async function adicionarLivro(event) {
    event.preventDefault();
    setMensagem("");

    try {
      const resposta = await fetch("http://localhost:3001/api/livros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: titulo,
          genre: genero,
          pages: paginas
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setMensagem(dados.message || "Erro ao adicionar livro.");
        return;
      }

      setLivros((livrosAtuais) => [...livrosAtuais, dados]);
      setTitulo("");
      setGenero("Ficção");
      setPaginas("");
      setMensagem("Livro adicionado com sucesso!");
    } catch (error) {
      setMensagem("Não foi possível contactar o servidor.");
    }
  }

  async function apagarLivro(id) {
    setMensagem("");

    try {
      const resposta = await fetch(`http://localhost:3001/api/livros/${id}`, {
        method: "DELETE"
      });

      if (!resposta.ok) {
        let erroMsg = "Erro ao apagar livro.";
        try {
          const dados = await resposta.json();
          erroMsg = dados.error || dados.message || erroMsg;
        } catch {
          // resposta sem JSON
        }
        setMensagem(erroMsg);
        return;
      }

      setLivros((livrosAtuais) => livrosAtuais.filter((livro) => livro.id !== id));
    } catch (error) {
      setMensagem("Não foi possível contactar o servidor.");
    }
  }

  const livrosFiltrados = livros.filter((livro) => {
    const correspondeGenero =
      filtroGenero === "Todos" || livro.genre === filtroGenero;
    const correspondePesquisa = livro.name
      .toLowerCase()
      .includes(pesquisa.toLowerCase());
    return correspondeGenero && correspondePesquisa;
  });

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

          <select
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          >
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

        <p>{mensagem}</p>
      </section>

      <section className="filtros">
        <input
          type="text"
          placeholder="Pesquisar por nome..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />

        <select
          value={filtroGenero}
          onChange={(e) => setFiltroGenero(e.target.value)}
        >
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
