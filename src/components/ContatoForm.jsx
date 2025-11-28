import React, { useState } from 'react';

function ContatoForm({ onAddContato }) { 
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nome.trim() && telefone.trim()) {
      onAddContato({ nome, telefone }); 
      setNome('');
      setTelefone('');
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contato-form">
      <h3>Adicionar Novo Contato</h3>
      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="text"
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      <button type="submit">Salvar Contato</button>
    </form>
  );
}

export default ContatoForm;