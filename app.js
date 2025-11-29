const readline = require('readline');
const {
  aliadosDeBatman,
  enemigosDeSuperman,
  mentorDeSpiderman,
  paresHeroeAliado
} = require('./logic/consultas');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function menu() {
  console.log('\n=== TP5 - Programación Lógica ===');
  console.log('1) Ver aliados de Batman');
  console.log('2) Ver enemigos de Superman');
  console.log('3) Ver mentor de Spider-Man');
  console.log('4) Ver todos los pares héroe-aliado');
  console.log('0) Salir');
}

function ask(q) {
  return new Promise(r => rl.question(q, ans => r(ans.trim())));
}

function mostrarListaSimple(titulo, lista) {
  console.log('\n' + titulo);
  if (!lista.length) return console.log('  (sin resultados)');
  lista.forEach((e, i) => console.log(`  ${i + 1}) ${e}`));
}

function mostrarListaDePares(titulo, pares) {
  console.log('\n' + titulo);
  if (!pares.length) return console.log('  (sin resultados)');
  pares.forEach((p, i) => console.log(`  ${i + 1}) Héroe: ${p[0]} | Aliado: ${p[1]}`));
}

async function main() {
  while (true) {
    menu();
    const op = await ask('Elegí una opción: ');
    if (op === '0') break;
    if (op === '1') mostrarListaSimple('Aliados de Batman:', aliadosDeBatman());
    else if (op === '2') mostrarListaSimple('Enemigos de Superman:', enemigosDeSuperman());
    else if (op === '3') mostrarListaSimple('Mentor(es) de Spider-Man:', mentorDeSpiderman());
    else if (op === '4') mostrarListaDePares('Pares héroe-aliado:', paresHeroeAliado());
    else console.log('Opción inválida');
  }
  rl.close();
}

main();
