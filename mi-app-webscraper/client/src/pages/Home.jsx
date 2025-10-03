
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Header from "../components/Header.jsx";
// import Button from "../components/Button.jsx"; // Importar el componente Button
// import "../styles/global.css";
// import "../styles/table.css";

// export default function Home() {
//     const [productos, setProductos] = useState([]);

//     useEffect(() => {
//         fetch('http://localhost:3000/api/productos')
//             .then(response => response.json())
//             .then(data => setProductos(data))
//             .catch(error => console.error("Error al obtener datos:", error));
//     }, []);

//     // const handleActualizar = () => {
//     //     // Lógica para actualizar los datos
//     //     fetch('http://localhost:3000/api/productos')
//     //         .then(response => response.json())
//     //         .then(data => setProductos(data))
//     //         .catch(error => console.error("Error al obtener datos:", error));
//     // };
//     const handleActualizar = () => {
//         fetch('http://localhost:3000/scrape', {
//             method: 'POST',
//         })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Error al ejecutar scraper.js');
//             }
//             return response.text();
//         })
//         .then(() => {
//             return fetch('http://localhost:3000/insertData', {
//                 method: 'POST',
//             });
//         })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Error al ejecutar insertData.js');
//             }
//             return response.text();
//         })
//         .then(() => {
//             fetch('http://localhost:3000/api/productos')
//                 .then(response => response.json())
//                 .then(data => setProductos(data))
//                 .catch(error => console.error("Error al obtener datos:", error));
//         })
//         .catch(error => console.error("Error:", error));
//     };
//     return (
//         <div>
//             <Header />
//             <div className="table-container">
//                 <h2>Precios de Productos</h2>
//                 <Button text="Actualizar" onClick={handleActualizar} /> {/* Agregar el botón */}
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Supermercado</th>
//                             <th>Nombre del Producto</th>
//                             <th>Precio Lista</th>
//                             <th>Precio Oferta</th>
//                             <th>URL</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {productos.map((producto, index) => (
//                             <tr key={index}>
//                                 <td>{producto.supermercado}</td>
//                                 <td>{producto.nombre}</td>
//                                 <td>{producto.precioLista}</td>
//                                 <td>{producto.precioOferta}</td>
//                                 <td><a href={producto.url} target="_blank" rel="noopener noreferrer">Ver en el sitio</a></td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Header from "../components/Header.jsx";
// import Button from "../components/Button.jsx";
// import "../styles/global.css";
// import "../styles/table.css";

// export default function Home() {
//     const [productos, setProductos] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     useEffect(() => {
//         fetchProductos();
//     }, []);

//     const fetchProductos = () => {
//         fetch('http://localhost:3000/api/productos')
//             .then(response => response.json())
//             .then(data => setProductos(data))
//             .catch(error => setError("Error al obtener datos: " + error.message));
//     };

//     const handleActualizar = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             let response = await fetch('http://localhost:3000/scrape', { method: 'POST' });
//             if (!response.ok) throw new Error('Error al ejecutar scraper.js');

//             response = await fetch('http://localhost:3000/insertData', { method: 'POST' });
//             if (!response.ok) throw new Error('Error al ejecutar insertData.js');

//             fetchProductos();
//         } catch (error) {
//             setError(error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleAgregarProducto = () => {
//         navigate("/new-product");
//     };

//     return (
//         <div>
//             <Header />
//             <div className="table-container">
//                 <h2>Precios de Productos</h2>
//                 <Button text={loading ? "Actualizando..." : "Actualizar"} onClick={handleActualizar} disabled={loading} />
//                 {error && <p className="error-message">{error}</p>}
//                 <Button text="Agregar Nuevo Producto" onClick={handleAgregarProducto} />
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Supermercado</th>
//                             <th>Nombre del Producto</th>
//                             <th>Precio Lista</th>
//                             <th>Precio Oferta</th>
//                             <th>URL</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {productos.length > 0 ? (
//                             productos.map((producto, index) => (
//                                 <tr key={index}>
//                                     <td>{producto.supermercado}</td>
//                                     <td>{producto.nombre}</td>
//                                     <td>{producto.precioLista}</td>
//                                     <td>{producto.precioOferta}</td>
//                                     <td><a href={producto.url} target="_blank" rel="noopener noreferrer">Ver en el sitio</a></td>
//                                 </tr>
//                             ))
//                         ) : (
//                             <tr>
//                                 <td colSpan="5">No hay productos disponibles</td>
//                             </tr>
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Button from "../components/Button.jsx";
import LoadingAnimation from '../components/CompAnimation';
import "../styles/global.css";
import "../styles/table.css";

export default function Home() {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProductos();
    },[]);

    const fetchProductos = () => {
        //fetch('http://localhost:3000/api/productos')
        fetch('/api/productos') // Ruta corregida
            .then(response => response.json())
            .then(data => setProductos(data))
            .catch(error => setError("Error al obtener datos: " + error.message));
    };

    const handleActualizar = async () => {
        setLoading(true);
        setError(null);
        try {
            //let response = await fetch('http://localhost:3000/scrape', { method: 'POST' });
            let response = await fetch('/api/scrape', { method: 'POST' }); // Ruta corregida
            if (!response.ok) throw new Error('Error al ejecutar scraper.js');

            //response = await fetch('http://localhost:3000/insertData', { method: 'POST' });
            response = await fetch('/api/insertData', { method: 'POST' }); // Ruta corregida
            if (!response.ok) throw new Error('Error al ejecutar insertData.js');
            console.log("Respuesta de insertData:", await response.text());
            fetchProductos();
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAgregarProducto = () => {
        navigate("/new-product");
    };
    const navigateToCrud = () => {
        navigate("/crud");
    };
    return (
        <div>
            <Header />
            <h2>Precios de Productos</h2>
            {/* Contenedor para los botones */}
            <div className="botones-container" >
                    <Button text={loading ? "Actualizando..." : "Actualizar"} onClick={handleActualizar} disabled={loading} />
                    <Button text="Agregar Nuevo Producto" onClick={handleAgregarProducto} />
                    <Button text="Gestionar Productos Nuevos" onClick={navigateToCrud} />
                </div>
            <div className="table-container">
                
                 {/* Ubicación de la animación de carga */}
                {loading && <LoadingAnimation />}               
                {error && <p className="error-message">{error}</p>}

                <table>
                    <thead>
                        <tr>
                            <th>Supermercado</th>
                            <th>Nombre del Producto</th>
                            <th>Precio Lista</th>
                            <th>Precio Oferta</th>
                            <th>Fecha</th>
                            <th>URL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.length > 0 ? (
                            productos.map((producto, index) => (
                                <tr key={index}>
                                    <td>{producto.supermercado}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.precioLista}</td>
                                    <td>{producto.precioOferta}</td>
                                    <td>{producto.Fecha}</td>
                                    <td><a href={producto.url} target="_blank" rel="noopener noreferrer" className="ver-sitio-btn">Ver en el sitio</a></td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">No hay productos disponibles</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
           
        </div>
    );
    

    
} 