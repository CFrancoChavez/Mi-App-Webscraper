// const express = require("express");
// const { exec } = require("child_process");
// const app = express();
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");

// app.use(cors());

// // app.post("/scrape", (req, res) => {
// //     exec("node src/scraper.js", (error, stdout, stderr) => {
// //         if (error) return res.status(500).send(stderr);
// //         res.send(stdout);
// //     });
// // });
// app.post("/scrape", async (req, res) => {
//     try {
//         await new Promise((resolve, reject) => {
//             // exec("node scrapers/scraper.js", (error, stdout, stderr) => {
//                exec(`node "${path.join(__dirname, "scrapers", "scraper.js")}"`, (error, stdout, stderr) => {
 
//                 if (error) {
//                     reject(stderr);
//                 } else {
//                     resolve(stdout);
//                 }
//             });
//         });

//         await new Promise((resolve, reject) => {
//             // exec("node db/insertData.js", (error, stdout, stderr) => {
//                exec(`node "${path.join(__dirname, "db", "insertData.js")}"`, (error, stdout, stderr) => {
//                 if (error) {
//                     reject(stderr);
//                 } else {
//                     resolve(stdout);
//                 }
//             });
//         });

//         res.send("Scraper y insertData ejecutados con éxito");
//     } catch (error) {
//         res.status(500).send(error);
//     }
// });

// // Endpoint para servir los datos del JSON
// app.get('/api/productos', (req, res) => {
//     const filePath = path.join(__dirname, 'db', 'dulces-de-leche.json');
//     fs.readFile(filePath, 'utf8', (err, data) => {
//         if (err) {
//             console.error("Error al leer el archivo JSON:", err);
//             return res.status(500).send('Error interno del servidor');
//         }
//         try {
//             const productos = JSON.parse(data);
//             res.json(productos);
//         } catch (parseError) {
//             console.error("Error al analizar el JSON:", parseError);
//             return res.status(500).send('Error interno del servidor');
//         }
//     });
// });

// // app.post("/insertData", async (req, res) => {
// //     try {
// //         await new Promise((resolve, reject) => {
// //             exec("node db/insertData.js", (error, stdout, stderr) => {
// //                 if (error) {
// //                     reject(stderr);
// //                 } else {
// //                     resolve(stdout);
// //                 }
// //             });
// //         });

// //         res.send("insertData ejecutado con éxito");
// //     } catch (error) {
// //         res.status(500).send(error);
// //     }
// // });

// app.post("/insertData", async (req, res) => {
//     try {
//         console.log("📌 Ejecutando insertData.js desde server.js...");
        
//         await new Promise((resolve, reject) => {
//             exec(`node ${path.join(__dirname, "db", "insertData.js")}`, (error, stdout, stderr) => {
//                 if (error) {
//                     console.error("❌ Error al ejecutar insertData.js:", stderr);
//                     reject(stderr);
//                 } else {
//                     console.log("✅ insertData ejecutado con éxito:", stdout);
//                     resolve(stdout);
//                 }
//             });
//         });

//         res.send("insertData ejecutado con éxito");
//     } catch (error) {
//         console.error("❌ Error en la ejecución de insertData.js:", error);
//         res.status(500).send(error);
//     }
// });

// app.use(express.static("../client/public"));

// app.listen(3000, () => console.log("✅ Servidor corriendo en http://localhost:3000"));
// const express = require("express");
// const { exec } = require("child_process");
// const app = express();
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");
// const db = require("./db/db.js");

// app.use(cors());

// app.post("/scrape", async (req, res) => {
//     try {
//         console.log("📌 Ejecutando scraper.js...");
//         await new Promise((resolve, reject) => {
//             exec(`node "${path.join(__dirname, "scrapers", "scraper.js")}"`, (error, stdout, stderr) => {
//                 if (error) {
//                     console.error("❌ Error en scraper.js:", stderr);
//                     reject(stderr);
//                 } else {
//                     console.log("✅ scraper.js ejecutado con éxito:", stdout);
//                     resolve(stdout);
//                 }
//             });
//         });

//         console.log("📌 Ejecutando insertData.js...");
//         await new Promise((resolve, reject) => {
//             exec(`node "${path.join(__dirname, "db", "insertData.js")}"`, (error, stdout, stderr) => {
//                 if (error) {
//                     console.error("❌ Error en insertData.js:", stderr);
//                     reject(stderr);
//                 } else {
//                     console.log("✅ insertData.js ejecutado con éxito:", stdout);
//                     resolve(stdout);
//                 }
//             });
//         });

//         res.send("Scraper y insertData ejecutados con éxito");
//     } catch (error) {
//         console.error("❌ Error en /scrape:", error);
//         res.status(500).send(error);
//     }
// });

// // Endpoint para servir los datos del JSON
// app.get('/api/productos', (req, res) => {
//     const filePath = path.join(__dirname, 'db', 'dulces-de-leche.json');
//     fs.readFile(filePath, 'utf8', (err, data) => {
//         if (err) {
//             console.error("❌ Error al leer el archivo JSON:", err);
//             return res.status(500).send('Error interno del servidor');
//         }
//         try {
//             const productos = JSON.parse(data);
//             res.json(productos);
//         } catch (parseError) {
//             console.error("❌ Error al analizar el JSON:", parseError);
//             return res.status(500).send('Error interno del servidor');
//         }
//     });
// });

// app.post("/insertData", async (req, res) => {
//     try {
//         console.log("📌 Ejecutando insertData.js desde server.js...");
        
//         await new Promise((resolve, reject) => {
//             exec(`node "${path.join(__dirname, "db", "insertData.js")}"`, (error, stdout, stderr) => {
//                 if (error) {
//                     console.error("❌ Error al ejecutar insertData.js:", stderr);
//                     reject(stderr);
//                 } else {
//                     console.log("✅ insertData ejecutado con éxito:", stdout);
//                     resolve(stdout);
//                 }
//             });
//         });

//         res.send("insertData ejecutado con éxito");
//     } catch (error) {
//         console.error("❌ Error en la ejecución de insertData.js:", error);
//         res.status(500).send(error);
//     }
// });

// app.use(express.static(path.join(__dirname, "../client/public")));

// app.listen(3000, () => console.log("✅ Servidor corriendo en http://localhost:3000"));
const express = require("express");
const { exec } = require("child_process");
const app = express();
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const db = require("./db/db.js");
const sql = require("mssql");

app.use(cors());
app.use(express.json()); // Agregar middleware para parsear JSON en el body de las peticiones

app.post("/api/scrape", async (req, res) => {
    try {
        console.log("📌 Ejecutando scraper.js...");
        await new Promise((resolve, reject) => {
            exec(`node "${path.join(__dirname, "scrapers", "scraper.js")}"`, (error, stdout, stderr) => {
                if (error) {
                    console.error("❌ Error en scraper.js:", stderr);
                    reject(stderr);
                } else {
                    console.log("✅ scraper.js ejecutado con éxito:", stdout);
                    resolve(stdout);
                }
            });
        });

        // console.log("📌 Ejecutando insertData.js...");
        // await new Promise((resolve, reject) => {
        //     exec(`node "${path.join(__dirname, "db", "insertData.js")}"`, (error, stdout, stderr) => {
        //         if (error) {
        //             console.error("❌ Error en insertData.js:", stderr);
        //             reject(stderr);
        //         } else {
        //             console.log("✅ insertData.js ejecutado con éxito:", stdout);
        //             resolve(stdout);
        //         }
        //     });
        // });

        res.send("Scraper ejecutado con éxito");
    } catch (error) {
        console.error("❌ Error en /scrape:", error);
        res.status(500).send(error);
    }
});

// app.get('/api/productos', (req, res) => {
//     const filePath = path.join(__dirname, 'db', 'dulces-de-leche.json');
//     fs.readFile(filePath, 'utf8', (err, data) => {
//         if (err) {
//             console.error("❌ Error al leer el archivo JSON:", err);
//             return res.status(500).send('Error interno del servidor');
//         }
//         try {
//             const productos = JSON.parse(data);
//             res.json(productos);
//         } catch (parseError) {
//             console.error("❌ Error al analizar el JSON:", parseError);
//             return res.status(500).send('Error interno del servidor');
//         }
//     });
// });
app.post("/api/insertData", async (req, res) => {
    try {
        console.log("📌 Ejecutando insertData.js desde server.js...");

        await new Promise((resolve, reject) => {
            exec(`node "${path.join(__dirname, "db", "insertData.js")}"`, (error, stdout, stderr) => {
                if (error) {
                    console.error("❌ Error al ejecutar insertData.js:", stderr);
                    reject(stderr);
                } else {
                    console.log("✅ insertData ejecutado con éxito:", stdout);
                    resolve(stdout);
                }
            });
        });

        res.send("insertData ejecutado con éxito");
    } catch (error) {
        console.error("❌ Error en la ejecución de insertData.js:", error);
        res.status(500).send(error);
    }
}); 
app.get('/api/productos', async (req, res) => {
    try {
        const pool = await db.getConnection();
        const result = await pool.request().query(`
                        SELECT 
                s.nombre AS supermercado,
                p.nombre AS nombre,
                p.precioLista AS precioLista,
                p.precioOferta AS precioOferta,
                FORMAT(p.fechaCarga, 'dd/MM/yyyy') AS Fecha,
                p.url AS url 
                
            FROM Productos p
            INNER JOIN Supermercados s ON p.supermercado_id = s.id
            WHERE CAST(p.fechaCarga AS DATE) = CAST(GETDATE() AS DATE) -- Filtra por la fecha actual, sin la hora
            ORDER BY p.fechaCarga DESC; -- Ordena del más reciente al más antiguo

        `);

        res.json(result.recordset);
    } catch (error) {
        console.error("❌ Error al obtener productos de la base de datos:", error);
        res.status(500).send('Error interno del servidor');
    }

});
app.get('/api/productos-nuevos', async (req, res) => {
    try {
        const pool = await db.getConnection();
        const result = await pool
            .request()
            .query(`SELECT p.*,s.nombre AS supermercado
                FROM ProductosNuevos p
                INNER JOIN Supermercados s ON p.supermercado_id = s.id`);
            res.json(result.recordset);
    } catch (error) {
        console.error("❌ Error al obtener producto de la base de datos:", error);
        res.status(500).send('Error interno del servidor');
    }
});
app.delete('/api/productos-nuevos/:id', async (req, res) => {
    try {
        const pool = await db.getConnection();
        await pool
            .request()
            .input("id", sql.Int, req.params.id)
            .query("DELETE FROM ProductosNuevos WHERE id = @id");
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        console.error("❌ Error al eliminar producto de la base de datos:", error);
        res.status(500).send('Error interno del servidor');
    }
});
app.put('/api/productos-nuevos/:id', async (req, res) => {
    const {supermercado, nombre, url, nombreSelector, precioOfertaSelector, precioListaSelector  } = req.body;
    try {
        const pool = await db.getConnection();
        await pool
            .request()
            .input("id", sql.Int, req.params.id)
            .input("supermercado", sql.VarChar, supermercado)
            .input("nombre", sql.VarChar, nombre)
            .input("url", sql.VarChar, url)
            .input("nombreSelector", sql.VarChar, nombreSelector)
            .input("precioOfertaSelector", sql.VarChar, precioOfertaSelector)
            .input("precioListaSelector", sql.VarChar, precioListaSelector)
            
            .query(`
                UPDATE ProductosNuevos
                SET supermercado_id = (SELECT id FROM Supermercados WHERE nombre = @supermercado),
                    nombre = @nombre,
                    url = @url,
                    nombreSelector = @nombreSelector,
                    precioOfertaSelector = @precioOfertaSelector,
                    precioListaSelector = @precioListaSelector
                    
                WHERE id = @id
            `);
        res.json({ message: "Producto actualizado correctamente" });
    } catch (error) {
        console.error("❌ Error al actualizar producto de la base de datos:", error);
        res.status(500).send('Error interno del servidor');
    }
});



app.post("/api/nuevo-producto", async (req, res) => {
    const { supermercado, nombre, url, nombreSelector, precioLista, precioOferta } = req.body;

    try {
        const pool = await db.getConnection();

        let supermercadoId;
        const supermercadoResult = await pool
            .request()
            .input("nombre", sql.VarChar, supermercado)
            .query("SELECT id FROM Supermercados WHERE nombre = @nombre");

        if (supermercadoResult.recordset.length > 0) {
            supermercadoId = supermercadoResult.recordset[0].id;
        } else {
            const insertSupermercado = await pool
                .request()
                .input("nombre", sql.VarChar, supermercado)
                .query("INSERT INTO Supermercados (nombre) OUTPUT INSERTED.id VALUES (@nombre)");
            supermercadoId = insertSupermercado.recordset[0].id;
        }

        await pool
            .request()
            .input("supermercado_id", sql.Int, supermercadoId)
            .input("nombre", sql.VarChar, nombre)
            .input("url", sql.VarChar, url)
            .input("nombreSelector", sql.VarChar, nombreSelector)
            .input("precioListaSelector", sql.VarChar, precioLista)
            .input("precioOfertaSelector", sql.VarChar, precioOferta)
            .query(`INSERT INTO ProductosNuevos (supermercado_id, nombre, url, nombreSelector, precioListaSelector, precioOfertaSelector) 
                    VALUES (@supermercado_id, @nombre, @url, @nombreSelector, @precioListaSelector, @precioOfertaSelector)`);

        res.json({ message: "Producto agregado correctamente" });
    } catch (error) {
        console.error("Error al agregar producto:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
});

//app.use(express.static(path.join(__dirname, "../client/public")));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});
//agregado de ruta a la raiz del servidor
app.use(express.static(path.join(__dirname, "dist")));
app.listen(3000, () => console.log("✅ Servidor corriendo en http://localhost:3000"));