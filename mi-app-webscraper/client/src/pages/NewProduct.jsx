// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Header from "../components/Header.jsx";
// import Button from "../components/Button.jsx";
// import "../styles/global.css";
// import "../styles/form.css";

// export default function NewProduct() {
//     const [formData, setFormData] = useState({
//         supermercado: "",
//         nombre: "",
//         url: "",
//         selectores: { nombre: "", precioLista: "", precioOferta: "" },
//     });

//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         fetch("http://localhost:3000/api/nuevo-producto", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(formData),
//         })
//             .then((response) => response.json())
//             .then(() => navigate("/")) // Redirige a Home
//             .catch((error) => console.error("Error:", error));
//     };

//     return (
//         <div>
//             <Header />
//             <h2>Agregar Nuevo Producto</h2>
//             <form onSubmit={handleSubmit}>
//                 <input type="text" name="supermercado" placeholder="Supermercado" onChange={handleChange} required />
//                 <input type="text" name="nombre" placeholder="Nombre del Producto" onChange={handleChange} required />
//                 <input type="url" name="url" placeholder="URL" onChange={handleChange} required />
//                 <input type="text" name="nombreSelector" placeholder="Selector Nombre" onChange={handleChange} required />
//                 <input type="text" name="precioLista" placeholder="Selector Precio Lista" onChange={handleChange} required />
//                 <input type="text" name="precioOferta" placeholder="Selector Precio Oferta" onChange={handleChange} required />
//                 <button type="submit">Guardar</button>
//             </form>
//         </div>
//     );
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Button from "../components/Button.jsx";
import "../styles/global.css";
import "../styles/form.css";

export default function NewProduct() {
    const [formData, setFormData] = useState({
        supermercado: "",
        nombre: "",
        url: "",
        selectores: { nombre: "", precioLista: "", precioOferta: "" },
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
   
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("/api/nuevo-producto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
            // body: JSON.stringify({
            //     supermercado: formData.supermercado,
            //     nombre: formData.nombre,
            //     url: formData.url,
            //     selectores: formData.selectores})
            
        })
            .then((response) => response.json())
            .then(() => navigate("/")) // Redirige a Home
            .catch((error) => console.error("Error:", error));
    };

    const handleVolver = () => {
        navigate("/"); // Navega a / (Home)
    };

    const navigateToCrud = () => {
        navigate("/crud");
    };

    return (
        <div>
            <Header />
            <div className="form-container">
            <h2>Agregar Nuevo Producto</h2>
            <Button text="Volver a Home" onClick={handleVolver} /> {/* Botón para volver a Home */}
            <Button text="Gestionar Productos Nuevos" onClick={navigateToCrud} />
            <form onSubmit={handleSubmit}>
                <input type="text" name="supermercado" placeholder="Supermercado" onChange={handleChange} required />
                <input type="text" name="nombre" placeholder="Nombre del Producto" onChange={handleChange} required />
                <input type="url" name="url" placeholder="URL" onChange={handleChange} required />
                <input type="text" name="nombreSelector" placeholder="Selector Nombre" onChange={handleChange} required />
                <input type="text" name="precioLista" placeholder="Selector Precio Lista" onChange={handleChange} required />
                <input type="text" name="precioOferta" placeholder="Selector Precio Oferta" onChange={handleChange} required />
                <button type="submit">Guardar</button>
            </form>
            </div>
            
        </div>
    );
} 
//ultima version funcional
