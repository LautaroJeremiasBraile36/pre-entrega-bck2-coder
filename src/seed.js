import mongoose from "mongoose";
import { productModel } from "./models/product.model.js";
import { MONGODB_URI } from "./config/env.js";

const products = [
    { title: "Notebook Lenovo IdeaPad",    description: "Procesador i5, 8GB RAM, SSD 256GB",          price: 850,   category: "tecnologia", stock: 15, code: "TECH001" },
    { title: "Monitor Samsung 24\"",        description: "Full HD 1080p, panel IPS, 75Hz",              price: 320,   category: "tecnologia", stock: 10, code: "TECH002" },
    { title: "Teclado mecánico Redragon",   description: "Switch red, retroiluminación RGB",            price: 75,    category: "tecnologia", stock: 30, code: "TECH003" },
    { title: "Mouse inalámbrico Logitech",  description: "2.4GHz, batería 18 meses, DPI ajustable",    price: 45,    category: "tecnologia", stock: 25, code: "TECH004" },
    { title: "Auriculares Sony WH-1000XM4", description: "Cancelación de ruido, 30hs de batería",      price: 280,   category: "tecnologia", stock: 8,  code: "TECH005" },
    { title: "Zapatillas Nike Air Max",     description: "Running, talle 40 al 46, varios colores",     price: 130,   category: "indumentaria", stock: 20, code: "IND001" },
    { title: "Remera Adidas Climalite",     description: "100% poliéster, secado rápido, talle M",      price: 35,    category: "indumentaria", stock: 50, code: "IND002" },
    { title: "Campera Puma Deportiva",      description: "Impermeable, capucha desmontable, talle L",   price: 95,    category: "indumentaria", stock: 18, code: "IND003" },
    { title: "Pantalón Under Armour",       description: "Jogging, talle S a XL, negro",                price: 60,    category: "indumentaria", stock: 35, code: "IND004" },
    { title: "Mochila Quechua 30L",         description: "Trekking, impermeable, panel solar USB",      price: 85,    category: "indumentaria", stock: 12, code: "IND005" },
    { title: "Silla Gamer DXRacer",         description: "Respaldo alto, apoyabrazos 4D, lumbar",       price: 420,   category: "muebles",      stock: 6,  code: "MUE001" },
    { title: "Escritorio L Inversa",        description: "MDF 15mm, 160x120cm, con gestión de cables",  price: 210,   category: "muebles",      stock: 7,  code: "MUE002" },
    { title: "Estantería metálica 5 pisos", description: "Capacidad 200kg, fácil armado, gris",         price: 90,    category: "muebles",      stock: 14, code: "MUE003" },
    { title: "Sillón reclinable",           description: "Tela antimanchas, reclinable 150°, gris",     price: 310,   category: "muebles",      stock: 5,  code: "MUE004" },
    { title: "Cafetera Nespresso Vertuo",   description: "Cápsulas Vertuo, 1500W, apagado automático",  price: 175,   category: "hogar",        stock: 22, code: "HOG001" },
    { title: "Licuadora Oster 700W",        description: "5 velocidades, vaso de vidrio 1.5L",          price: 55,    category: "hogar",        stock: 40, code: "HOG002" },
    { title: "Aspiradora Irobot Roomba",    description: "Robot autónomo, mapeo por láser, WiFi",       price: 490,   category: "hogar",        stock: 9,  code: "HOG003" },
    { title: "Set de sartenes Tramontina",  description: "3 piezas antiadherente, apto inducción",      price: 70,    category: "hogar",        stock: 28, code: "HOG004" },
    { title: "Libro: Clean Code",           description: "Robert C. Martin, tapa blanda, español",      price: 25,    category: "libros",       stock: 60, code: "LIB001" },
    { title: "Libro: Diseño de sistemas",   description: "Alex Xu, guía de system design interviews",   price: 30,    category: "libros",       stock: 45, code: "LIB002" },
];

const seed = async () => {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");

    await productModel.deleteMany({});
    console.log("Colección products limpiada");

    await productModel.insertMany(products);
    console.log(`${products.length} productos insertados`);

    await mongoose.disconnect();
    console.log("Listo. Podés levantar el servidor con npm run dev");
};

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
