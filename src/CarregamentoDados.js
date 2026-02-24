import React, { useState, useEffect } from "react";

function CarregamentoDados() {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="card dados-card">
      <h2>Dados do Sistema</h2>

      {carregando ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p style={{ color: "#000000", fontWeight: "bold" }}>
            Carregando dados...
          </p>
        </div>
      ) : (
        <ul className="lista-atendimentos">
          <li>Atendimento 1</li>
          <li>Atendimento 2</li>
          <li>Atendimento 3</li>
        </ul>
      )}
    </div>
  );
}

export default CarregamentoDados;