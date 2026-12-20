global.window = {};
require('/home/sandbox/ss/nomenclature-data.js');
const D = window.NOMEN;
['small', 'benzofuse', 'fusionex', 'deck2ex'].forEach(g => {
  const it = D.items.filter(i => i.g === g);
  console.log(g, it.length, '| samples:', it.slice(0, 3).map(x => x.i).join(' '));
});
