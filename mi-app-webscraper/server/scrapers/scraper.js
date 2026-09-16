
// const puppeteer = require('puppeteer');
// const fs = require('fs');

// (async () => {
//     const browser = await puppeteer.launch({ headless: false });
//     const page = await browser.newPage();

//     // Definimos los productos con sus selectores específicos
//     const productos = [
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche Santa Clara 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-de-leche-santa-clara-400-grm/_/R-00560074-00560074-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche Serenísima Colonial 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-leche-colonial-la-serenisima-400g/_/R-00510307-00510307-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche Serenísima Clásico 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-leche-la-serenisima-cl%C3%A1sico-fuente-de-calcio-400-gr/_/R-00510306-00510306-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche MILKAUT Clásico 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-de-leche-milkaut-cl%C3%A1sico-400g/_/R-00166221-00166221-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche San Ignacio Tradición 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-de-leche-san-ignacio-tradici%C3%B3n-pote-400-gr/_/R-00261769-00261769-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche ILOLAY 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-de-leche-ilolay-cl%C3%A1sico-pote-400-gr/_/R-00005267-00005267-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//          {
//              supermercado: "Coto Digital",
//             nombre: "Manteca LA SERENISIMA 200gr",
//              url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/manteca-la-serenisima-200gr/_/R-00003818-00003818-200?Dy=1",
//              selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//          },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Dulce de Leche Sancor 400g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/dulce-leche-clasico-sancor-pot-400-grm/_/R-00226340-00226340-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
       
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Santa Clara 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-blanco-light-santa-clara-pot-300-grm/_/R-00530582-00530582-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Finlandia 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-untable-finlandia-290-gr/_/R-00510482-00510482-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Casancrem 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-crema-cl%C3%A1sico-casancrem-290gr/_/R-00572016-00572016-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Serenísima Clásico 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-blanco-original-la-seren%C3%ADsima-cl%C3%A1sico-290g/_/R-00572042-00572042-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema La Paulina 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-crema-la-paulina-290gr/_/R-00212430-00212430-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema MILKAUT 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-crema-crematto-clasi-milkaut-285g/_/R-00574874-00574874-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Tonadita Cremette 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-crema-cremette-clasico-tonadita-290-grm/_/R-00540947-00540947-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Sancor Mendicrim 300g",
//             url: "",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema ILOLAY 300g",
//             url: "",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "Coto Digital",
//             nombre: "Queso Crema Tregar 300g",
//             url: "https://www.cotodigital.com.ar/sitios/cdigi/productos/queso-crema-cl%C3%A1sico-tregar-280-grm/_/R-00558418-00558418-200?Dy=1",
//             selectores: {
//                 nombre: "h2.title.text-dark",
//                 precioLista: "div.mb-2.mt-2.small.ng-star-inserted",
//                 precioOferta: "var.price.h3"
//             }
//         },
//         {
//             supermercado: "La Anónima",
//             nombre: "Dulce de Santa Clara 400g",
//             url: "https://supermercado.laanonimaonline.com/frescos/lacteos/dulces/dulce-de-leche-tradicional-santa-clara-x-400-g/art_25800/",
//             selectores: {
//                 nombre: "h1.titulo_producto",
//                 precioLista: ".precio-promo .precio.destacado",
//                 precioOferta: ".precio-promo .precio.destacado"
//             }
//         },
//         {
//             supermercado: "La Anónima",
//             nombre: "Dulce de Leche Serenísima Colonial 400g",
//             url: "https://supermercado.laanonimaonline.com/frescos/lacteos/dulces/dulce-de-leche-colonial-la-serenisima-x-400-g/art_14078/",
//             selectores: {
//                 nombre: "h1.titulo_producto",
//                 precioLista: ".precio-promo .precio.destacado",
//                 precioOferta: ".precio-promo .precio.destacado"
//             }
//         },
//         {
//             supermercado: "La Anónima",
//             nombre: "Dulce de Leche Serenísima Clásico 400g",
//             url: "https://supermercado.laanonimaonline.com/frescos/lacteos/dulces/dulce-de-leche-clasico-la-serenisima-x-400-g/art_14079/",
//             selectores: {
//                 nombre: "h1.titulo_producto",
//                 precioLista: ".precio-promo .precio.destacado",
//                 precioOferta: ".precio-promo .precio.destacado"
//             }
//         },
//         {
//             supermercado: "La Agrícola Regional Online",
//             nombre: "Dulce de Leche Santa Clara 400g",
//             url: "https://www.laronline.com.ar/productos/dulce-de-leche-santa-clara-400g/",
//             selectores: {
//                 nombre: "h1.js-product-name",
//                 precioLista: "h4#compare_price_display",
//                 precioOferta: "h2#price_display"
//             }
//         },
//         {
//             supermercado: "La Agrícola Regional Online",
//             nombre: "Dulce de Leche Santa Clara 400g",
//             url: "https://www.laronline.com.ar/productos/manteca-la-serenisima-200g/",
//             selectores: {
//                 nombre: "h1.js-product-name",
//                 precioLista: "h4#compare_price_display",
//                 precioOferta: "h2#price_display"
//             }
//         },
//         {
//             supermercado: "Súper El Cóndor Online",
//             nombre: "Dulce de Leche Serenísima Colonial 400g",
//             url: "https://superelcondor.com.ar/producto/dulce-de-leche-la-serenisima-colonial-x-400-g/",
//             selectores: {
//                 nombre: "h2.product_title.entry-title.show-product-nav",
//                 precioLista: "p.price",
//                 precioOferta: "p.price"
//             }
//         }
        
         
//     ];

//     let resultados = [];

//     for (const producto of productos) {
//         try {
//             console.log(`Scrapeando datos de ${producto.nombre}...`);
//             await page.goto(producto.url, { waitUntil: 'domcontentloaded' });
//             await new Promise(resolve => setTimeout(resolve, 4000));

//             const datos = await page.evaluate((selectores) => {
//                 const obtenerTexto = (selector) => {
//                     const elemento = document.querySelector(selector);
//                     return elemento ? elemento.textContent.trim() : "No disponible";
//                 };

//                 return {
//                     nombre: obtenerTexto(selectores.nombre),
//                     precioLista: obtenerTexto(selectores.precioLista),
//                     precioOferta: obtenerTexto(selectores.precioOferta)
//                 };
//             }, producto.selectores);

//             // Agregar info al array de resultados
//             resultados.push({
//                 supermercado: producto.supermercado,
//                 url:producto.url,
//                 nombre: datos.nombre,
//                 precioLista: datos.precioLista,
//                 precioOferta: datos.precioOferta
//             });

//             console.log(`Datos obtenidos de ${producto.nombre}:`, datos);

//         } catch (error) {
//             console.error(`❌ Error al procesar ${producto.nombre}:`, error);
//         }
//     }

//     // Guardar en JSON para análisis posterior
//     //fs.writeFileSync("dulces-de-leche.json", JSON.stringify(resultados, null, 2));
//     fs.writeFileSync("./db/dulces-de-leche.json", JSON.stringify(resultados, null, 2));
//     console.log("✅ Scraping finalizado. Datos guardados en 'dulces-de-leche.json' 📂");

//     await browser.close();
// })();
const puppeteer = require('puppeteer');
const insertData = require('../db/insertData')
//const fs = require('fs');
const db = require('../db/db');

async function obtenerProductosDeBaseDeDatos() {
    try {
        const pool = await db.getConnection();
        const result = await pool.request().query(`
            SELECT p.*, s.nombre AS supermercado
            FROM ProductosNuevos p
            INNER JOIN Supermercados s ON p.supermercado_id = s.id
        `);
        return result.recordset;
    } catch (error) {
        console.error('Error al obtener productos de la base de datos:', error);
        return [];
    }
}

(async () => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    try {
        const productos = await obtenerProductosDeBaseDeDatos();

        let resultados = [];

        for (const producto of productos) {
            try {
                console.log(`Scrapeando datos de ${producto.nombre}...`);
                await page.goto(producto.url, { waitUntil: 'domcontentloaded' });
                await new Promise(resolve => setTimeout(resolve, 4000));

                const selectores = {
                    nombre: producto.nombreSelector,
                    precioLista: producto.precioListaSelector,
                    precioOferta: producto.precioOfertaSelector,
                };

                const datos = await page.evaluate((selectores) => {
                    const obtenerTexto = (selector) => {
                        const elemento = document.querySelector(selector);
                        return elemento ? elemento.textContent.trim() : "No disponible";
                    };

                    return {
                        nombre: obtenerTexto(selectores.nombre),
                        precioLista: obtenerTexto(selectores.precioLista),
                        precioOferta: obtenerTexto(selectores.precioOferta)
                    };
                }, selectores);

                resultados.push({
                    supermercado: producto.supermercado,
                    url: producto.url,
                    nombre: datos.nombre,
                    precioLista: datos.precioLista,
                    precioOferta: datos.precioOferta,
                    producto_id: producto.id //agregado ahora
                });

                console.log(`Datos obtenidos de ${producto.nombre}:`, datos);

            } catch (error) {
                console.error(`❌ Error al procesar ${producto.nombre}:`, error);
            }
        }
        await insertData(resultados); 
       // fs.writeFileSync("./db/dulces-de-leche.json", JSON.stringify(resultados, null, 2));
       // console.log("✅ Scraping finalizado. Datos guardados en 'dulces-de-leche.json' ");

    } catch (error) {
        console.error("Error general durante el scraping:", error);
    } finally {
        await browser.close();
    }
})();