// lib/data.js

const globalForBooks = globalThis;

if (!globalForBooks.LIBROS) {
  // Aquí pegas exactamente todos los objetos de tus 10 libros que ya tenías
  globalForBooks.LIBROS =[
    {
        id: 1,
        slug: "la-sombra-del-viento",
        titulo: "La Sombra del Viento",
        autor: "Carlos Ruiz Zafón",
        precio: 13.00,
        categoria: "Ficción",
        sinopsis: "Barcelona, 1945. Un muchacho es conducido por su padre a un misterioso lugar oculto en el corazón de la ciudad vieja: el Cementerio de los Libros Olvidados. Allí, Daniel Sempere encuentra un libro maldito que cambiará el rumbo de su vida...",
        imagen: "https://m.media-amazon.com/images/I/81CEi-3PbBL._SL1500_.jpg"
    },
    {
        id: 2,
        slug: "clean-code",
        titulo: "Clean Code",
        autor: "Robert C. Martin",
        precio: 35.00,
        categoria: "Técnico",
        sinopsis: "Incluso el código malo puede funcionar. Pero si el código no es limpio, puede acabar con una empresa de desarrollo. Este libro describe los principios, patrones y prácticas para escribir código limpio y profesional.",
        imagen: "https://m.media-amazon.com/images/I/81Rnac2Fq+L._SL1500_.jpg"
    },
    {
        id: 3,
        slug: "el-principito",
        titulo: "El Principito",
        autor: "Antoine de Saint-Exupéry",
        precio: 10.00,
        categoria: "Clásico",
        sinopsis: "Un piloto se encuentra perdido en el desierto del Sahara después de que su avión sufriera una avería, pero para su sorpresa, es allí donde conoce a un pequeño príncipe que viene de otro planeta.",
        imagen: "https://m.media-amazon.com/images/I/51w9CHck3aL._SL1035_.jpg"
    },
    {
        id: 4,
        slug: "the-pragmatic-programmer",
        titulo: "The Pragmatic Programmer",
        autor: "Andrew Hunt",
        precio: 42.50,
        categoria: "Técnico",
        sinopsis: "Este libro atraviesa las especialidades del desarrollo de software moderno, cubriendo temas que van desde la responsabilidad personal hasta el desarrollo de carrera y técnicas de arquitectura.",
        imagen: "https://m.media-amazon.com/images/I/61ztlXgCmpL._SL1500_.jpg"
    },
    {
        id: 5,
        slug: "cien-anos-de-soledad",
        titulo: "Cien Años de Soledad",
        autor: "Gabriel García Márquez",
        precio: 18.00,
        categoria: "Ficción",
        sinopsis: "Una obra maestra del realismo mágico que narra siete generaciones de la familia Buendía en el pueblo ficticio de Macondo, una metáfora de la historia de América Latina.",
        imagen: "https://m.media-amazon.com/images/I/91S1vKWiZWL._SL1500_.jpg"
    },
    {
        id: 6,
        slug: "react-design-patterns-and-best-practices",
        titulo: "React Design Patterns and Best Practices",
        autor: "Michele Bertoli",
        precio: 29.99,
        categoria: "Técnico",
        sinopsis: "Aprende a construir aplicaciones web escalables y mantenibles utilizando los últimos patrones de diseño de React, desde componentes de alto orden hasta hooks avanzados.",
        imagen: "https://m.media-amazon.com/images/I/71ZOTiUqmuL._SL1360_.jpg"
    },
    {
        id: 7,
        slug: "1984",
        titulo: "1984",
        autor: "George Orwell",
        precio: 12.00,
        categoria: "Ficción",
        sinopsis: "En un futuro sombrío, Winston Smith lucha por mantener su individualidad bajo la mirada vigilante del Gran Hermano, en una sociedad donde el pensamiento es un crimen.",
        imagen: "https://m.media-amazon.com/images/I/81qZ5kGMQ1L._SL1500_.jpg"
    },
    {
        id: 8,
        slug: "don-quijote",
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        precio: 25.00,
        categoria: "Clásico",
        sinopsis: "Alonso Quijano, enloquecido por la lectura de libros de caballería, decide hacerse caballero andante bajo el nombre de Don Quijote para deshacer agravios y proteger a los débiles.",
        imagen: "https://m.media-amazon.com/images/I/81oZ4QsJgML._SL1500_.jpg"
    },
    {
        id: 9,
        slug: "metamorfosis",
        titulo: "La Metamorfosis",
        autor: "Franz Kafka",
        precio: 9.00,
        categoria: "Clásico",
        sinopsis: "Gregorio Samsa se despierta una mañana transformado en un monstruoso insecto. El libro narra el impacto de este cambio en su vida familiar y su aislamiento progresivo.",
        imagen: "https://m.media-amazon.com/images/I/612NA7i9u8L._SL1500_.jpg"
    },
    {
        id: 10,
        slug: "refactoring",
        titulo: "Refactoring",
        autor: "Martin Fowler",
        precio: 45.00,
        categoria: "Técnico",
        sinopsis: "Este libro enseña los principios del refactoring y ofrece un catálogo de transformaciones de código que permiten mejorar la estructura interna del software sin cambiar su comportamiento externo.",
        imagen: "https://m.media-amazon.com/images/I/71e6ndHEwqL._SL1500_.jpg"
    }
  ];
}

export async function obtenerLibros() {
    // Simulamos un retraso de 2 segundos
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return globalForBooks.LIBROS;
}

export async function obtenerLibroPorSlug(slug) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return globalForBooks.LIBROS.find((libro) => libro.slug === slug);
}

// Para que el Admin pueda guardar un libro
export async function agregarNuevoLibroDb(nuevoLibro, token) {
    console.log("Guardando en DB simulada con token:", token); // Simulamos uso del token
    // Simulamos que la BD tarda 1 segundo en guardar
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // .unshift() agrega el libro AL PRINCIPIO de la lista
    globalForBooks.LIBROS.unshift(nuevoLibro); 
}

export async function eliminarLibroDb(id, token) {
    console.log("Eliminando en DB simulada con token:", token);
    // Simulamos tiempo de espera de red
    await new Promise((resolve) => setTimeout(resolve, 800));
    // Filtramos el arreglo para quitar el libro con ese ID
    globalForBooks.LIBROS = globalForBooks.LIBROS.filter(libro => libro.id !== id);
    
    // Si borramos un libro, también lo quitamos de los carritos para que no queden fantasmas
    const globalForCart = globalThis;
    if (globalForCart.CARRITO) {
        globalForCart.CARRITO = globalForCart.CARRITO.filter(cartId => cartId !== id);
    }
}

export async function editarLibroDb(id, datosActualizados, token) {
    console.log("Editando en DB simulada con token:", token);
    await new Promise((resolve) => setTimeout(resolve, 800)); // Delay simulado
    
    // Buscamos la posición (índice) del libro en el arreglo
    const index = globalForBooks.LIBROS.findIndex(libro => libro.id === id);
    
    if (index !== -1) {
        // Actualizamos solo los campos que cambiaron, manteniendo el ID y el Slug original intactos
        globalForBooks.LIBROS[index] = { 
            ...globalForBooks.LIBROS[index], 
            ...datosActualizados 
        };
    }
}

// --- SIMULACIÓN DEL CARRITO DE COMPRAS ---
// Usar globalThis para que el carrito sobreviva a los F5 en modo desarrollo
const globalForCart = globalThis;
if (!globalForCart.CARRITO) {
  globalForCart.CARRITO =[];
}
export const CARRITO = globalForCart.CARRITO;

export async function obtenerCarrito() {
    return globalForCart.CARRITO;
}

export async function agregarLibroCarrito(libroId) {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Delay simulado
    globalForCart.CARRITO.unshift(libroId);
    return globalForCart.CARRITO;
}

export async function quitarLibroCarrito(libroId) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    globalForCart.CARRITO = globalForCart.CARRITO.filter(id => id !== libroId);
    return globalForCart.CARRITO;
}