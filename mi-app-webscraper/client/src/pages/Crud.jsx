import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Button from "../components/Button.jsx";
import "../styles/global.css";
import "../styles/crud-table.css";

export default function Crud() {
    const [listaProductos, setListaProductos] = useState([]);
    const [filasEnEdicion, setFilasEnEdicion] = useState({});
    const [errores, setErrores] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        obtenerProductos();
    }, []);

    const obtenerProductos = () => {
        //fetch('http://localhost:3000/api/productos-nuevos')
        fetch('/api/productos-nuevos')
            .then(response => response.json())
            .then(data => setListaProductos(data))
            .catch(error => console.error("Error al obtener productos nuevos:", error));
    };

    const abrirModalEditar = (id) => {
        setFilasEnEdicion({ ...filasEnEdicion, [id]: true });
    };

    const guardarCambios = (id, productoActualizado) => {
        if (Object.values(productoActualizado).some(valor => !valor)) {
            setErrores({ ...errores, [id]: "Por favor, complete todos los campos." });
            return;
        }

        fetch(`/api/productos-nuevos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productoActualizado)
        })
        .then(() => {
            obtenerProductos();
            setFilasEnEdicion({ ...filasEnEdicion, [id]: false });
            setErrores({ ...errores, [id]: null });
        })
        .catch(error => console.error("Error al actualizar producto:", error));
    };

    const eliminarProducto = (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este producto?")) {
            //fetch(`http://localhost:3000/api/productos-nuevos/${id}`, { method: 'DELETE' })
            fetch(`/api/productos-nuevos/${id}`, { method: 'DELETE' })
                .then(() => obtenerProductos())
                .catch(error => console.error("Error al eliminar producto:", error));
        }
    };

    const handleChange = (id, campo, valor) => {
        setListaProductos(listaProductos.map(producto => {
            if (producto.id === id) {
                return { ...producto, [campo]: valor };
            }
            return producto;
        }));
    };

    return (
        <div>
            <Header />
            <div id="crud-container">
                <h2>Gestión de Productos Nuevos</h2>
                <div id="botones-container">
                    <Button text="Volver a Inicio" onClick={() => navigate("/")} />
                    <Button text="Agregar Nuevo Producto" onClick={() => navigate("/new-product")} />
                </div>
                <table className="crud-table">
                    <thead>
                        <tr>
                            <th>Supermercado</th>
                            <th>Nombre</th>
                            <th>URL</th>
                            <th>Nombre Selector</th>
                            <th>Precio Lista Selector</th>
                            <th>Precio Oferta Selector</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaProductos.map(producto => (
                            <tr key={producto.id}>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.supermercado} onChange={(e) => handleChange(producto.id, "supermercado", e.target.value)} />
                                    ) : (
                                        producto.supermercado
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.nombre} onChange={(e) => handleChange(producto.id, "nombre", e.target.value)} />
                                    ) : (
                                        producto.nombre
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.url} onChange={(e) => handleChange(producto.id, "url", e.target.value)} />
                                    ) : (
                                        producto.url
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.nombreSelector} onChange={(e) => handleChange(producto.id, "nombreSelector", e.target.value)} />
                                    ) : (
                                        producto.nombreSelector
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.precioListaSelector} onChange={(e) => handleChange(producto.id, "precioListaSelector", e.target.value)} />
                                    ) : (
                                        producto.precioListaSelector
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <input type="text" value={producto.precioOfertaSelector} onChange={(e) => handleChange(producto.id, "precioOfertaSelector", e.target.value)} />
                                    ) : (
                                        producto.precioOfertaSelector
                                    )}
                                </td>
                                <td>
                                    {filasEnEdicion[producto.id] ? (
                                        <>
                                            <button onClick={() => guardarCambios(producto.id, producto)}>Guardar</button>
                                            {errores[producto.id] && <p className="error-message">{errores[producto.id]}</p>}
                                        </>
                                    ) : (
                                        <>
                                            <button onClick={() => abrirModalEditar(producto.id)}>Editar</button>
                                            <button onClick={() => eliminarProducto(producto.id)}>Eliminar</button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}