const { eq, and, or } = require('./engine');

function esAliado(x, y) {
  return or(
    and(eq(x, 'Batman'), eq(y, 'Robin')),
    and(eq(x, 'Iron Man'), eq(y, 'Spider-Man')),
    and(eq(x, 'Wonder Woman'), eq(y, 'Superman'))
  );
}

function esEnemigo(x, y) {
  return or(
    and(eq(x, 'Batman'), eq(y, 'Joker')),
    and(eq(x, 'Spider-Man'), eq(y, 'Green Goblin')),
    and(eq(x, 'Superman'), eq(y, 'Lex Luthor'))
  );
}

function esMentor(x, y) {
  return or(
    and(eq(x, 'Batman'), eq(y, 'Robin')),
    and(eq(x, 'Iron Man'), eq(y, 'Spider-Man'))
  );
}

const HEROES = [
  'Batman',
  'Robin',
  'Iron Man',
  'Spider-Man',
  'Wonder Woman',
  'Superman',
  'Joker',
  'Green Goblin',
  'Lex Luthor'
];

module.exports = { esAliado, esEnemigo, esMentor, HEROES };
