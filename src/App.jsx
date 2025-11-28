import React, { useState } from 'react';
import ContatoForm from './components/ContatoForm';
import ListaContatos from './components/ListaContatos';
import ContadorTotal from './components/ContadorTotal';
import './App.css'; 

function App() {

  const [contatos, setContatos] = useState([]);
  

  const adicionarContato = (novoContato) => {
 
    const contatoComId = { ...novoContato, id: Date.now() };
    setContatos([...contatos, contatoComId]);
  };

  return (
    <div className="app-container">
      <h1>Mini Agenda de Contatos</h1>

      <div className="content-area">

        <ContadorTotal total={contatos.length} /> 

        <ContatoForm onAddContato={adicionarContato} />
      </div>

      <ListaContatos contatos={contatos} />
    </div>
  );
}

export default App;