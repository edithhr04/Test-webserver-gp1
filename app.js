import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url';
import hbs from 'hbs';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const port=process.env.PORT;
// Vista
app.set('view engine', 'hbs');
// Path es quien se hace bolas entre / o \ por eso agregamos las , para views o partials
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

//El contenido estático está guardado en una carpeta de contenido public
app.use(express.static('public'));

// Cableado por medio de sistema de rutas
// La primera parte es la ruta
// / para indicar que es la raíz

// Controlador
app.get('/', (request, response) => {
    response.render('home', {
        nombre: 'Edith',
        titulo: 'Curso node', 
    });
});

// app.get('/index', (request, response) => {
//     response.sendFile(path.resolve(__dirname, 'templates/index.html'));
// });
app.get('/index', (request, response) =>{
    response.render('index', {
        nombre: 'Edith',
        titulo: 'Curso node'
    })
});

app.get('/generic', (request, response) =>{
    response.render('generic',{
        nombre: 'Edith',
        titulo: 'Generic - Curso node'
    });
});
app.get('/elements', (request, response) =>{
    response.render('elements',{
        nombre: 'Edith',
        titulo: 'Elements - Curso node'
    });
});
// app.get('/elements', (request, response) => {
//     response.sendFile(path.resolve(__dirname, 'public/elements.html'));
// });
// app.get('/generic', (request, response) => {
//     response.sendFile(path.resolve(__dirname, 'public/generic.html'));
// });

// Una expresión regular: Cualquier caracter que se repita 0 o más veces
app.get(/.*/, (request, response) =>{
    response.sendFile(path.resolve(__dirname, 'public/404.html'))
});

app.listen(port, () => {
    console.log("Escuchando ando: ",port);
});