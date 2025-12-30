const fs = require('fs').promises;

async function leerTxt() {
  try {
    const data = await fs.readFile('input.txt', 'utf8');
    return data
  } catch (err) {
    console.error('No se pudo leer el archivo', err);
  }
}

async function cuentaCasas() {
    const entrada = await leerTxt();
    let santaX = 0, santaY= 0;
    let casasVisitadas = new Set();
    casasVisitadas.add(`${santaX},${santaY}`);
    for(let i=0; i<entrada.length;i++){
        if(entrada[i]==='^'){santaY++}; if(entrada[i]==='v'){santaY--};
        if(entrada[i]==='>'){santaX++};if(entrada[i]==='<'){santaX--};
        casasVisitadas.add(`${santaX},${santaY}`); 
    }
    return casasVisitadas.size;
}

cuentaCasas().then(console.log); /// PRIMERA PARTE

async function cuentaCasasConRobo() {
    const entrada = await leerTxt();
    let santaX = 0, santaY = 0;
    let roboX = 0, roboY = 0;
    let casasVisitadas = new Set();
    casasVisitadas.add(`${santaX},${santaY}`);
    casasVisitadas.add(`${roboX},${roboY}`);
    for(let i=0; i<entrada.length;i++){
        if(i%2===0){
            if(entrada[i]==='^'){santaY++}; if(entrada[i]==='v'){santaY--};
            if(entrada[i]==='>'){santaX++}; if(entrada[i]==='<'){santaX--};
            
            casasVisitadas.add(`${santaX},${santaY}`);            
        } else {
            if(entrada[i]==='^'){roboY++}; if(entrada[i]==='v'){roboY--};
            if(entrada[i]==='>'){roboX++}; if(entrada[i]==='<'){roboX--};
           
            casasVisitadas.add(`${roboX},${roboY}`);
        }
    }
    return casasVisitadas.size;
}
cuentaCasasConRobo().then(console.log);