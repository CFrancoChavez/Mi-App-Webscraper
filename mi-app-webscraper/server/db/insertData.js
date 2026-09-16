// const sql = require("mssql");
// const jsonData = require("./dulces-de-leche.json");



// function limpiarPrecio(precio) {
//     if (!precio || precio.toLowerCase().includes("no disponible") || precio.trim() === "") return null;

//     // Eliminar símbolos de moneda y espacios en blanco
//     let precioLimpio = precio.replace(/[\$\s]/g, '');

//     // Si el número tiene tanto ',' como '.', determinar correctamente el separador decimal
//     if (precioLimpio.includes('.') && precioLimpio.includes(',')) {
//         // Si la última aparición es un '.', el '.' es el separador decimal y las ',' son separadores de miles
//         if (precioLimpio.lastIndexOf('.') > precioLimpio.lastIndexOf(',')) {
//             precioLimpio = precioLimpio.replace(/,/g, ''); // Eliminar todas las comas (miles)
//         } else {
//             // Si la última aparición es una ',', la ',' es el separador decimal y los '.' son separadores de miles
//             precioLimpio = precioLimpio.replace(/\./g, ''); // Eliminar todos los puntos (miles)
//             precioLimpio = precioLimpio.replace(',', '.'); // Convertir la coma en decimal
//         }
//     } else if (precioLimpio.includes('.')) {
//         // Si solo tiene puntos y más de 3 dígitos antes del punto, el punto es separador de miles
//         if (/^\d{1,3}(\.\d{3})+$/.test(precioLimpio)) {
//             precioLimpio = precioLimpio.replace(/\./g, '');
//         }
//     } else if (precioLimpio.includes(',')) {
//         // Si solo tiene comas, tratar la coma como decimal
//         precioLimpio = precioLimpio.replace(',', '.');
//     }

//     let resultado = parseFloat(precioLimpio);
//     return isNaN(resultado) ? null : resultado;
// }

// async function insertData() {
//   try {
//     const pool = await sql.connect(config);

//     for (const item of jsonData) {
//       let supermercadoId;
//       const supermercadoResult = await pool
//         .request()
//         .input("nombre", sql.VarChar, item.supermercado)
//         .query("SELECT id FROM Supermercados WHERE nombre = @nombre");

//       if (supermercadoResult.recordset.length > 0) {
//         supermercadoId = supermercadoResult.recordset[0].id;
//       } else {
//         const insertSupermercado = await pool
//           .request()
//           .input("nombre", sql.VarChar, item.supermercado)
//           .query(
//             "INSERT INTO Supermercados (nombre) OUTPUT INSERTED.id VALUES (@nombre)"
//           );
//         supermercadoId = insertSupermercado.recordset[0].id;
//       }

//       // Limpiar y convertir los valores de precioLista y precioOferta
//       const precioLista = limpiarPrecio(item.precioLista);
//       const precioOferta = limpiarPrecio(item.precioOferta);

//       // Si ambos precios son nulos, ignorar el producto
//       if (precioLista === null && precioOferta === null) {
//         console.warn(
//           `Advertencia: Producto omitido por precios inválidos. Item: ${JSON.stringify(
//             item
//           )}`
//         );
//         continue;
//       }

//       await pool
//         .request()
//         .input("supermercado_id", sql.Int, supermercadoId)
//         .input("url", sql.VarChar, item.url)
//         .input("nombre", sql.VarChar, item.nombre)
//         .input("precioLista", sql.Decimal(10, 2), precioLista)
//         .input("precioOferta", sql.Decimal(10, 2), precioOferta)
//         .query(`INSERT INTO Productos (supermercado_id, url, nombre, precioLista, precioOferta)
//                         VALUES (@supermercado_id, @url, @nombre, @precioLista, @precioOferta)`);
//     }

//     console.log("Datos insertados correctamente.");
//     await sql.close();
//   } catch (err) {
//     console.error("Error al insertar datos:", err);
//   }
// }

// insertData();
// const sql = require("mssql");
// //const jsonData = require("./dulces-de-leche.json");
// const db = require("./db"); // Importa el módulo de conexión

// function limpiarPrecio(precio) {
//   if (
//     !precio ||
//     precio.toLowerCase().includes("no disponible") ||
//     precio.trim() === ""
//   )
//     return null;

//   let precioLimpio = precio.replace(/[\$\s]/g, "");

//   if (precioLimpio.includes(".") && precioLimpio.includes(",")) {
//     if (precioLimpio.lastIndexOf(".") > precioLimpio.lastIndexOf(",")) {
//       precioLimpio = precioLimpio.replace(/,/g, "");
//     } else {
//       precioLimpio = precioLimpio.replace(/\./g, "");
//       precioLimpio = precioLimpio.replace(",", ".");
//     }
//   } else if (precioLimpio.includes(".")) {
//     if (/^\d{1,3}(\.\d{3})+$/.test(precioLimpio)) {
//       precioLimpio = precioLimpio.replace(/\./g, "");
//     }
//   } else if (precioLimpio.includes(",")) {
//     precioLimpio = precioLimpio.replace(",", ".");
//   }

//   let resultado = parseFloat(precioLimpio);
//   return isNaN(resultado) ? null : resultado;
// }

// async function insertData(resultados) {
//     let idProductoNuevo; // Variable para almacenar el ID del producto insertado

//   try {
//     const pool = await db.getConnection(); // Obtiene el pool de conexión

//     for (const item of resultados) {
//       let supermercadoId;
//       const supermercadoResult = await pool
//         .request()
//         .input("nombre", sql.VarChar, item.supermercado)
//         .query("SELECT id FROM Supermercados WHERE nombre = @nombre");

//       if (supermercadoResult.recordset.length > 0) {
//         supermercadoId = supermercadoResult.recordset[0].id;
//       } else {
//         const insertSupermercado = await pool
//           .request()
//           .input("nombre", sql.VarChar, item.supermercado)
//           .query(
//             "INSERT INTO Supermercados (nombre) OUTPUT INSERTED.id VALUES (@nombre)"
//           );
//         supermercadoId = insertSupermercado.recordset[0].id;
//       }

//       const precioLista = limpiarPrecio(item.precioLista);
//       const precioOferta = limpiarPrecio(item.precioOferta);

//       if (precioLista === null && precioOferta === null) {
//         console.warn(
//           `Advertencia: Producto omitido por precios inválidos. Item: ${JSON.stringify(
//             item
//           )}`
//         );
//         continue;
//       }

//       await pool
//         .request()
//         .input("supermercado_id", sql.Int, supermercadoId)
//         .input("url", sql.VarChar, item.url)
//         .input("nombre", sql.VarChar, item.nombre)
//         .input("precioLista", sql.Decimal(10, 2), precioLista)
//         .input("precioOferta", sql.Decimal(10, 2), precioOferta)
//         .query(
//           `INSERT INTO Productos (supermercado_id, url, nombre, precioLista, precioOferta) VALUES (@supermercado_id, @url, @nombre, @precioLista, @precioOferta)`
//         );  

//     }
   

//         console.log("Datos insertados correctamente");

//     await sql.close();
//   } catch (err) {
//     console.error("Error al insertar datos:", err);
//   }
// }

// module.exports = insertData;
//desde 102 hasta 194 es el codigo funcional de insertData.js 
// se agrego la actualización de los id's de los productos en la tabla de productos
const sql = require("mssql");
const db = require("./db"); // Importa el módulo de conexión

function limpiarPrecio(precio) {
  if (
    !precio ||
    precio.toLowerCase().includes("no disponible") ||
    precio.trim() === ""
  )
    return null;

  let precioLimpio = precio.replace(/[\$\s]/g, "");

  if (precioLimpio.includes(".") && precioLimpio.includes(",")) {
    if (precioLimpio.lastIndexOf(".") > precioLimpio.lastIndexOf(",")) {
      precioLimpio = precioLimpio.replace(/,/g, "");
    } else {
      precioLimpio = precioLimpio.replace(/\./g, "");
      precioLimpio = precioLimpio.replace(",", ".");
    }
  } else if (precioLimpio.includes(".")) {
    if (/^\d{1,3}(\.\d{3})+$/.test(precioLimpio)) {
      precioLimpio = precioLimpio.replace(/\./g, "");
    }
  } else if (precioLimpio.includes(",")) {
    precioLimpio = precioLimpio.replace(",", ".");
  }

  let resultado = parseFloat(precioLimpio);
  return isNaN(resultado) ? null : resultado;
}

// async function insertData(resultados) {
//   try {
//     const pool = await db.getConnection(); // Obtiene el pool de conexión

//     // Obtener los IDs de todos los productos en ProductosNuevos en el mismo orden
//     const productosNuevos = await pool
//       .request()
//       .query("SELECT id FROM ProductosNuevos ORDER BY id");

//     const idsProductosNuevos = productosNuevos.recordset.map((row) => row.id);

//     if (idsProductosNuevos.length === 0) {
//       console.warn("No se encontraron productos en la tabla ProductosNuevos.");
//       return;
//     }

//     if (idsProductosNuevos.length < resultados.length) {
//       console.warn(
//         "Advertencia: Hay más resultados en el scraping que productos en ProductosNuevos. Verifica los datos."
//       );
//     }

//     for (let i = 0; i < resultados.length; i++) {
//       const item = resultados[i];
//       let supermercadoId;

//       const supermercadoResult = await pool
//         .request()
//         .input("nombre", sql.VarChar, item.supermercado)
//         .query("SELECT id FROM Supermercados WHERE nombre = @nombre");

//       if (supermercadoResult.recordset.length > 0) {
//         supermercadoId = supermercadoResult.recordset[0].id;
//       } else {
//         const insertSupermercado = await pool
//           .request()
//           .input("nombre", sql.VarChar, item.supermercado)
//           .query(
//             "INSERT INTO Supermercados (nombre) OUTPUT INSERTED.id VALUES (@nombre)"
//           );
//         supermercadoId = insertSupermercado.recordset[0].id;
//       }

//       const precioLista = limpiarPrecio(item.precioLista);
//       const precioOferta = limpiarPrecio(item.precioOferta);

//       if (precioLista === null && precioOferta === null) {
//         console.warn(
//           `Advertencia: Producto omitido por precios inválidos. Item: ${JSON.stringify(
//             item
//           )}`
//         );
//         continue;
//       }

//       // Insertar el producto en la tabla Productos
//       const idProductoNuevo = idsProductosNuevos[i] || null; // Asignar el ID correspondiente o null si no hay más
//       await pool
//         .request()
//         .input("supermercado_id", sql.Int, supermercadoId)
//         .input("url", sql.VarChar, item.url)
//         .input("nombre", sql.VarChar, item.nombre)
//         .input("precioLista", sql.Decimal(10, 2), precioLista)
//         .input("precioOferta", sql.Decimal(10, 2), precioOferta)
//         .input("idProductoNuevo", sql.Int, idProductoNuevo)
//         .query(
//           `INSERT INTO Productos (supermercado_id, url, nombre, precioLista, precioOferta, IdProductoNuevo) 
//            VALUES (@supermercado_id, @url, @nombre, @precioLista, @precioOferta, @idProductoNuevo)`
//         );
//     }

//     console.log("Datos insertados correctamente.");
//     await sql.close();
//   } catch (err) {
//     console.error("Error al insertar datos:", err);
//   }
// } 

//Prueba de mejora
async function insertData(resultados) {
    try {
        const pool = await db.getConnection(); // Obtiene el pool de conexión

        for (const item of resultados) {

            let supermercadoId;
            const supermercadoResult = await pool
                .request()
                .input("nombre", sql.VarChar, item.supermercado)
                .query("SELECT id FROM Supermercados WHERE nombre = @nombre");

            if (supermercadoResult.recordset.length > 0) {
                supermercadoId = supermercadoResult.recordset[0].id;
            } else {
                const insertSupermercado = await pool
                    .request()
                    .input("nombre", sql.VarChar, item.supermercado)
                    .query("INSERT INTO Supermercados (nombre) OUTPUT INSERTED.id VALUES (@nombre)");
                supermercadoId = insertSupermercado.recordset[0].id;
            }

            const precioLista = limpiarPrecio(item.precioLista);
            const precioOferta = limpiarPrecio(item.precioOferta);

            if (precioLista === null && precioOferta === null) {
                console.warn(`Advertencia: Producto omitido por precios inválidos. Item: ${JSON.stringify(item)}`);
                continue;
            }

            await pool
                .request()
                .input("supermercado_id", sql.Int, supermercadoId)
                .input("url", sql.VarChar, item.url)
                .input("nombre", sql.VarChar, item.nombre)
                .input("precioLista", sql.Decimal(10, 2), precioLista)
                .input("precioOferta", sql.Decimal(10, 2), precioOferta)
                .input('idProductoNuevo', sql.Int, item.producto_id)
                .query(`INSERT INTO Productos (supermercado_id, url, nombre, precioLista, precioOferta, IdProductoNuevo) 
                        VALUES (@supermercado_id, @url, @nombre, @precioLista, @precioOferta, @idProductoNuevo)`);

            console.log("Datos insertados correctamente.");
        }
        await sql.close();
    } catch (err) {
        console.error("Error al insertar datos:", err);
    }
}

module.exports = insertData;