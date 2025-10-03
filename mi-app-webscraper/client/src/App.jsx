
// import Home from "./pages/Home.jsx";

// export default function App() {
//   return <Home />;
// }
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home.jsx";
// import NewProduct from "./pages/NewProduct.jsx"; // Nueva página

// export default function App() {
//     return (
//         <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/nuevo-producto" element={<NewProduct />} />
//         </Routes>
//     );
// }
import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Elimina BrowserRouter import
import Home from './pages/Home.jsx';
import NewProduct from './pages/NewProduct.jsx';
import Crud from './pages/Crud.jsx'; // Importa la nueva página

function App() {
    return (
        <Routes> {/* Elimina Router (BrowserRouter) aquí */}
            <Route path="/" element={<Home />} />
            <Route path="/new-product" element={<NewProduct />} />
            <Route path="/crud" element={<Crud />} />
        </Routes>
    );
}

export default App;