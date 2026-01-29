// De esta forma creamos servidores
import http from "http";

http.createServer((request, response)=>{
    const persona = {
        id: 1,
        nombre: 'Edith'
    }
    response.setHeader('Content-Disposition', 'attachment; filename="nombres.csv"');
    response.writeHead(200, {'Content-type' : 'application/csv'});
    response.write('id, nombre\n');
    response.write('1, Raúl\n');
    response.write('2, José\n');
    response.write('3, Fabiola\n');
    response.write('4, Alessia\n');
    response.write('5, Mary\n');
    // response.write("404 - page not found");
    response.end();
}).listen(8080); //estandar típico para la web

// console.log("Estamos escuchando el puerto 8080");
