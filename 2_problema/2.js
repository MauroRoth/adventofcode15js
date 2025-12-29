const fs = require('fs').promises;

async function leerTxt() {
  try {
    const data = await fs.readFile('input.txt', 'utf8');
    return data
  } catch (err) {
    console.error('No se pudo leer el archivo', err);
  }
}

async function ternasValores() {
    const entrada = await leerTxt();
    const valores = entrada.split('\n').map(item=>item.split('x'));
    return valores;
}

////////////////////// PARTE PRIMERA //////////////////////////
let calcAreaPrismaRect = (l,w,h) => 2*(l*w+l*h+w*h);
let calcAreaLadoMin = (l,w,h) => Math.min(l*w,l*h,w*h)
let calcAreaTotalPapel = (l,w,h) => calcAreaPrismaRect(l,w,h)+calcAreaLadoMin(l,w,h);

async function papelRegalo() {
    const datos = await ternasValores();
    let acum = 0;
    datos.forEach(element => {
        acum += calcAreaTotalPapel(element[0],element[1],element[2]);
    });
    return acum;
}

papelRegalo().then(console.log)

///////////////////// PARTE SEGUNDA ////////////////////////////
