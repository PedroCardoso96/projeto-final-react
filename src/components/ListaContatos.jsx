import React from 'react';

function ListaContatos({ contatos }) { 
  return (
    <div className="lista-contatos-box">
      <h2>Contatos Cadastrados</h2>
      {contatos.length === 0 ? (
        <p>Ainda não há contatos na sua agenda.</p>
      ) : (
        <ul className="contato-list">
          {contatos.map((contato) => ( 
            <li key={contato.id} className="contato-item">
              <strong>{contato.nome}</strong> | Tel: {contato.telefone}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaContatos;