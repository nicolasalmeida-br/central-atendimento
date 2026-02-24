import React from "react";

function StatusAtendimento({ nome }) {
  return (
    <div className="card">
      <h2>Status do Atendimento</h2>
      <p>
        Bem-vindo(a), <strong>{nome || "Atendente"}</strong>. 
        Pronto para iniciar o atendimento.
      </p>
    </div>
  );
}

export default StatusAtendimento;