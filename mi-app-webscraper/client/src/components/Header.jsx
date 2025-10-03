// import "../styles/global.css"; // Aplicamos estilos globales

// export default function Header() {
//   return <header>
//     <h1>Scraper-Web App</h1>
//   </header>;
// }
import "../styles/global.css";
import logoSantaClara from '../assets/SantaClaraLogo.png'; // Ruta al archivo PNG

export default function Header() {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', backgroundColor: '#e0cbb1' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img src={logoSantaClara} alt="Logo Santa Clara" style={{ height: '100px', marginRight: '20px' }} />
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2em', margin: 0 }}>Web Scraper</h1>
      </div>
      <nav>
        {/* <ul style={{ listStyle: 'none', display: 'flex', margin: 0, padding: 0 }}>
          <li style={{ marginRight: '15px' }}><a href="#" style={{ fontFamily: 'Montserrat, sans-serif', textDecoration: 'none', color: '#333' }}>Inicio</a></li>
          <li style={{ marginRight: '15px' }}><a href="#" style={{ fontFamily: 'Montserrat, sans-serif', textDecoration: 'none', color: '#333' }}>Productos</a></li>
          <li><a href="#" style={{ fontFamily: 'Montserrat, sans-serif', textDecoration: 'none', color: '#333' }}>Contacto</a></li>
        </ul> */}
      </nav>
    </header>
  );
}