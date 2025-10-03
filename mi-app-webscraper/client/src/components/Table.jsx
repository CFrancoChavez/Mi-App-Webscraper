import "../styles/table.css";

export default function Table({ productos }) {
    return (
        <div className="table-container">
            <h2>Precios de Dulces de Leche</h2>
            <table>
                <thead>
                    <tr>
                        <th>Supermercado</th>
                        <th>Nombre del Producto</th>
                        <th>Precio Lista</th>
                        <th>Precio Oferta</th>
                        <th>URL</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto, index) => (
                        <tr key={index}>
                            <td>{producto.supermercado}</td>
                            <td>{producto.nombre}</td>
                            <td>{producto.precioLista}</td>
                            <td>{producto.precioOferta}</td>
                            <td><a href={producto.url} target="_blank" rel="noopener noreferrer">Ver en el sitio</a></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}