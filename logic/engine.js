const eq = (a, b) => a === b;
const and = (...conds) => conds.every(Boolean);
const or = (...conds) => conds.some(Boolean);
module.exports = { eq, and, or };
