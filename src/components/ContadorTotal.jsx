import React, { useEffect } from 'react';

function ContadorTotal({ total }) {
  useEffect(() => {
    document.title = `Agenda (${total}) - React`;
  }, [total]); 

  return (
    <div className="contador-box">
      <p>Total de Contatos:</p>
      <strong className="total-num">{total}</strong>
    </div>
  );
}

export default ContadorTotal;