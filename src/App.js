import React, { useState, useEffect } from "react";
import StatusAtendimento from "./StatusAtendimento";
import CarregamentoDados from "./CarregamentoDados";
import "./App.css";

function App() {
  const [nomeAtendente, setNomeAtendente] = useState("");
  const [contador, setContador] = useState(0);

  // Atualiza título da página conforme número de atendimentos
  useEffect(() => {
    document.title = `Atendimentos realizados: ${contador}`;
  }, [contador]);

  return (
    <div className="container">
      <h1>Central de Atendimento</h1>

      {/* Identificação do Atendente */}
      <div className="card">
        <h2>Identificação do Atendente</h2>
        <input
          type="text"
          placeholder="Digite o nome do atendente"
          value={nomeAtendente}
          onChange={(e) => setNomeAtendente(e.target.value)}
        />
        <p>
          Atendente ativo: <strong>{nomeAtendente}</strong>
        </p>
      </div>

      {/* Componente via Props */}
      <StatusAtendimento nome={nomeAtendente} />

      {/* Controle de Atendimentos */}
      <div className="card">
        <h2>Controle de Atendimentos</h2>
        <p className="contador">{contador}</p>

        <button onClick={() => setContador(contador + 1)}>+</button>
        <button onClick={() => contador > 0 && setContador(contador - 1)}>
          -
        </button>
      </div>

      {/* Simulação de Carregamento */}
      <CarregamentoDados />
    </div>
  );
}

export default App;