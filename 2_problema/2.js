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
    const data = entrada.split('\n').map(item=>item.split('x'));
    valores = data.map(item=>item.map(Number))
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
let calcPerimetroRect = (l1,l2) => 2*(l1+l2);
let calcLongLazo = (l,w,h) => l*w*h;
let minPerimetroRect = (p1,p2,p3) => Math.min(p1,p2,p3);
let calcLongTotalCinta = (l,w,h) => {
  let p1 = calcPerimetroRect(h,w);
  let p2 = calcPerimetroRect(h,l);
  let p3 = calcPerimetroRect(w,l);
  return minPerimetroRect(p1,p2,p3) + calcLongLazo(l,w,h);
};

async function cintaRegalo() {
    const datos = await ternasValores();
    let acum = 0;
    datos.forEach(element => {
        acum += calcLongTotalCinta(element[0],element[1],element[2]);
    });
    return acum;
}

cintaRegalo().then(console.log)