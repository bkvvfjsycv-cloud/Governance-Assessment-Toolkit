const assert=require('node:assert/strict');
const source=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={}, document={documentElement:{},querySelector:()=>null,getElementById:id=>elements[id]??={}};
eval(source+`
assert.equal(assess(answers).total,null);
const best=qs.map(q=>q[4]?2:0);
assert.equal(assess(best).total,30);
assert.equal(assess(best.map(v=>2-v)).total,0);
assert.equal(assess(Array(15).fill(1)).total,15);
assert.equal(assess(Array(15).fill(3)).total,null);
assert.equal(assess(Array(15).fill(0)).flags.length,5);
answers=[...sample];demo=true;step=5;render();
assert.equal(assess(answers).total,12);
assert.equal(assess(answers).flags.length,3);
for(en=0;en<2;en++)for(step=0;step<=5;step++){render();assert(!elements.app.innerHTML.includes('undefined'))}
`)
