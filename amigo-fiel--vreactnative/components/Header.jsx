import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
  // Inicializa o estado lendo o localStorage, assim como no seu JS original
  const [isDark, setIsDark] = useState(() => localStorage.getItem('tema') === 'escuro');

  // Sempre que isDark mudar, atualiza a classe do body e o localStorage
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('tema', 'escuro');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('tema', 'claro');
    }
  }, [isDark]);

  return (
    <header>
      <Link to="/" className="link-logo">
        <img src="/logo.png" alt="Logo Amigo Fiel" />
      </Link>

      <nav>
        <ul>
          <li><Link to="/">Início</Link></li>
          <li><Link to="/sobre">Sobre</Link></li>
          <li><Link to="/contato">Contato</Link></li>
        </ul>
        <button 
          id="btn-tema" 
          title="Alternar Tema" 
          onClick={() => setIsDark(!isDark)}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
}