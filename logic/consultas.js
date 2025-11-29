const { esAliado, esEnemigo, esMentor, HEROES } = require('./superheroes');

function aliadosDeBatman() {
  const res = [];
  for (const a of HEROES) if (esAliado('Batman', a)) res.push(a);
  return res;
}

function enemigosDeSuperman() {
  const res = [];
  for (const e of HEROES) if (esEnemigo('Superman', e)) res.push(e);
  return res;
}

function mentorDeSpiderman() {
  const res = [];
  for (const m of HEROES) if (esMentor(m, 'Spider-Man')) res.push(m);
  return res;
}

function paresHeroeAliado() {
  const res = [];
  for (const h of HEROES) for (const a of HEROES)
    if (esAliado(h, a)) res.push([h, a]);
  return res;
}

module.exports = { aliadosDeBatman, enemigosDeSuperman, mentorDeSpiderman, paresHeroeAliado };
