import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listaPets } from '../data/pets'; // Importando a array do seu script.js

export default function Home() {
  const [filtro, setFiltro] = useState('Todos');
  const navigate = useNavigate();

  // A lógica de filtro acontece antes do return
  const petsFiltrados = filtro === 'Todos' 
    ? listaPets 
    : listaPets.filter(pet => pet.tipo === filtro);

  const adotar = (nomePet) => {
    alert(`Ótima escolha! Entre em contato conosco pelo formulário para adotar o ${nomePet}.`);
    navigate('/contato'); // Redirecionamento nativo do React Router
  };

  return (
    <main>
      <section id="galeria">
        <h2>Encontre seu novo melhor amigo</h2>
        
        <div className="filtros-container">
          {/* Refatorando os botões para não repetir código */}
          {[
            { id: 'Todos', icone: '🐾', label: 'Todos' },
            { id: 'Cão', icone: '🐶', label: 'Cães' },
            { id: 'Gato', icone: '🐱', label: 'Gatos' },
            { id: 'Outros', icone: '🐸', label: 'Outros' }
          ].map(categoria => (
            <div 
              key={categoria.id} 
              className="item-filtro" 
              onClick={() => setFiltro(categoria.id)}
            >
              <div className="icone-circulo">{categoria.icone}</div>
              <span>{categoria.label}</span>
            </div>
          ))}
        </div>

        <div id="container-pets">
          {/* Substitui o antigo document.createElement() */}
          {petsFiltrados.map((pet, index) => (
            <div key={index} className="card-pet">
              <img src={pet.img} alt={pet.nome} />
              <h3>{pet.nome}</h3>
              <p>{pet.tipo} • {pet.idade}</p>
              <button onClick={() => adotar(pet.nome)}>Quero Adotar</button>
            </div>
          ))}
        </div>
      </section>
      
      {/* Aqui entrariam as sections de Horários e Newsletter... */}
    </main>
  );
}