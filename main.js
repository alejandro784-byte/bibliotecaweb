const inventarioLibros = [
    {
        titulo: "La divina comedia",
        autor: "Dante Alighieri",
        disponible: true,
    },
    { 
        titulo: "La metamorfosis", 
        autor: "Franz Kafka",
        disponible: false,
    },
    {
        titulo: "La odisea",
        autor: "Homero",
        disponible: true,
    }
];
inventarioLibros.push({
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    disponible: true,
});
const librosDisponibles = inventarioLibros.filter(libro => libro.disponible );
const { titulo, autor } = librosDisponibles[0];
console.log(`El libro disponible es: ${titulo} de ${autor}`);