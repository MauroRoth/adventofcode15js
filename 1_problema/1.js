const fs = require('fs').promises;

async function leerTxt() {
  try {
    const data = await fs.readFile('input.txt', 'utf8');
    return data
  } catch (err) {
    console.error('No se pudo leer el archivo', err);
  }
}


async function cuentaPisos() {
    const entrada = await leerTxt();
    let acumulador = 0
    for(let i=0; i<entrada.length;i++){
        if(entrada[i]==='('){acumulador++}
        if(entrada[i]===')'){acumulador--}
        if(acumulador===-1){
            console.log(`Posicion ${i+1}`)
        }
    }
    console.log(acumulador)
}

cuentaPisos()