// Run with Node 24 and jsdom 31 installed: node _tests/accuracy.cjs
// Execute local page handlers without analytics, external assets or account services.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM, VirtualConsole } = require('jsdom');
const root = path.join(__dirname, '..');
const read = slug => fs.readFileSync(path.join(root, slug + '.html'), 'utf8');
function page(slug, test) {
  const html = read(slug).replace('<script src="/wire-data.js?v=1"></script>',
    () => '<script>' + fs.readFileSync(path.join(root, 'wire-data.js'), 'utf8') + '</script>').replace(/<script src="[^"]*saved-tools.js[^"]*"><\/script>/g,
    () => '<script>' + fs.readFileSync(path.join(root, 'saved-tools.js'), 'utf8') + '</script>');
  const errors = [];
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://example.invalid/' + slug + '.html',
    virtualConsole: new VirtualConsole().on('jsdomError', error => errors.push(error.message)),
    beforeParse(w) {
      w.fetch = async () => ({ text: async () => '' });
      w.HTMLElement.prototype.scrollIntoView = w.scrollTo = () => {};
    }
  });
  try {
    test(dom.window, dom.window.document);
    assert.deepEqual(errors, [], slug);
  } finally { dom.window.close(); }
}
function check(slug, inputs, expected) {
  page(slug, (w, d) => {
    d.querySelector('[onclick^="load" i]:not([onclick*="Saved"])')?.click();
    for (const [key, value] of Object.entries(inputs)) {
      const field = d.getElementById(key);
      field.value = value;
      field.dispatchEvent(new w.Event('change'));
    }
    d.querySelector('[onclick^="calc" i]').click();
    const text = [...d.querySelectorAll('[id]')]
      .filter(e => /result|output|answer/i.test(e.id))
      .map(e => e.textContent).join(' ').replace(/\s+/g, ' ');
    assert.match(text, expected, slug + ' ' + JSON.stringify(inputs) + ' ' + text.slice(0, 220));
    assert.doesNotMatch(text, /NaN|Infinity/);
  });
}
const analog = 'analog-scaling';
check(analog, {rawInput:24}, /375\.00 PSI/);
check(analog, {rawInput:3.6}, /-7\.50 PSI/);
check(analog, {rawInput:24, mode:'clamp'}, /300\.00 PSI/);
check(analog, {rawMin:20, rawMax:4, rawInput:12}, /150\.00 PSI/);
check('pneumatic-speed', {chamberPsi:90}, /1\.165 sec/);
check('pneumatic-speed', {chamberPsi:0}, /0\.164 sec/);
check('pneumatic-speed', {chamberPsi:''}, /Please enter/);
const shaft = 'shaft-deflection-calculator';
check(shaft, {loadCase:'simple_offset', loadPosition:18}, /0\.04046 in/);
for (const loadPosition of [9, 27]) check(shaft, {loadCase:'simple_offset', loadPosition}, /0\.02827 in/);
check(shaft, {loadCase:'overhung_end'}, /0\.03908 in.*Left -66\.67 lb \/ Right 366\.67 lb/);
check('shaft-critical-speed-calculator', {method:'shaft',loadCase:'overhung_end'}, /950 RPM/);
const joint = 'bolt-shear-joint-separation-calculator';
check(joint, {separatingLoad:144000}, /0% clamp remaining 0 lb \/ SF 0/);
check(joint, {separatingLoad:72000}, /50% clamp remaining 3,600 lb/);
check('projection-weld', {projections:1}, /Range([\d.]+ to [\d.]+ kA)Starting Current per Projection\1/);
check('projection-weld', {projections:1.5}, /whole number/);
check('plc-pulse-capture', {scanTime:-10}, /Please enter/);
check('plc-pulse-capture', {scanTime:''}, /Please enter/);
check('motor-fla-calculator', {pf:1.2}, /Please enter/);
check('motor-fla-calculator', {efficiency:120}, /Please enter/);
check('labor-savings-calculator', {hoursSaved:-2, laborRate:35, shifts:3, days:250}, /Please enter/);
check('labor-savings-calculator', {hoursSaved:2, laborRate:35, shifts:3, days:250}, /52,500/);
check('downtime-cost-calculator', {rate:-1}, /Please enter/);
check('cfm-scfm-psi-calculator', {airTempF:-459.67}, /Please enter/);
check('cfm-scfm-psi-calculator', {gaugePressure:-20}, /Please enter/);
for (const safetyFactor of [0, 0.5, 2.1]) check('coolant-flow-sizing', {safetyFactor}, /Check all fields/);
check('air-line-size-calculator', {scfm:2000}, /No listed size/);
check('air-line-size-calculator', {}, /17\.8 ft\/s.*19\.6 ft\/s/);

page('problem-solver', (w, d) => {
  const pages = fs.readdirSync(root).filter(f => f.endsWith('.html') && /onclick="calc/i.test(read(f.slice(0,-5))));
  assert.ok(pages.length >= 50);
  for (const name of pages) {
    d.getElementById('keywordInput').value = name.replace(/(-calculator)?\.html$/, '').replaceAll('-', ' ');
    w.findByKeyword();
    assert.equal(d.getElementById('primaryLink').getAttribute('href'), '/' + name);
  }
  console.log(pages.length + ' calculator routes passed');
});

// Isolate the geometry from WebGL. Check actual joint rotations by forward kinematics.
function excerpt(slug, start, end) {
  const source = read(slug);
  const a = source.indexOf(start), b = source.indexOf(end, a);
  assert.ok(a >= 0 && b > a);
  return source.slice(a, b);
}
const robot = 'robot-simulator';
const ctx = vm.createContext({
  baseHeight:{value:24}, link1:{value:36}, link2:{value:30}, tcpLength:{value:8},
  target:{position:{},material:{color:{set(){}}}}, targetRing:{material:{color:{set(){}}}},
  radialDistance:{}, verticalOffset:{}, reachStatus:{}, lastReachable:true,
  THREE:{MathUtils:{clamp:(v,a,b)=>Math.min(b,Math.max(a,v))}},
  j1Group:{rotation:{}}, shoulderPivot:{rotation:{}}, elbowPivot:{rotation:{}}, wristPivot:{rotation:{}}
});
vm.runInContext(excerpt(robot, 'function solveIK', 'function updateRobotPose') +
  excerpt(robot, 'function applyPose', 'function dampAngle'), ctx);
for (const [x,y,z] of [[55,0,18],[0,55,32],[-40,10,18],[1,0,32],[74,0,32],[0,0,32],[32,-20,42]]) {
  ctx.target.position = {x, y:z, z:y};
  const pose = ctx.solveIK();
  assert.ok(pose.reachable);
  ctx.applyPose(pose);
  const a = ctx.shoulderPivot.rotation.z, b = a + ctx.elbowPivot.rotation.z;
  const c = b + ctx.wristPivot.rotation.z, yaw = -ctx.j1Group.rotation.y;
  const radius = 36*Math.cos(a) + 30*Math.cos(b) + 8*Math.cos(c);
  const height = 32 + 36*Math.sin(a) + 30*Math.sin(b) + 8*Math.sin(c);
  assert.ok(Math.hypot(radius*Math.cos(yaw)-x, radius*Math.sin(yaw)-y, height-z) < 1e-7);
}
ctx.target.position = {x:75,y:32,z:0};
assert.equal(ctx.solveIK().reachable, false);
const output = {};
vm.runInNewContext(excerpt('bin-simulator', 'function getSinglePartArea', '  handleShapeChange();\n  initSimulation();') + ';updateResults()', {
  document:{getElementById:()=>output},
  getInputs:()=>({partShape:'rectangle',partWidth:100,partHeight:30,binWidth:400,binHeight:300}),
  getBinGeometry:()=>({binWidth:400,binHeight:300,binLeft:0,binRight:400,binTop:0,binBottom:300}),
  droppedParts:[{nominalArea:1500,bounds:{min:{x:0,y:270},max:{x:50,y:300}},position:{x:25}},
    {nominalArea:3000,bounds:{min:{x:60,y:-10},max:{x:160,y:20}},position:{x:110}}]
});
assert.match(output.innerHTML,/inside bin bounds<\/strong><br>1.*4500\.0 px²/);
console.log('Calculator and simulator checks passed');

// Second audit. Exercise invalid transitions after a valid example.
for (const field of ['machineStop','responseTime','intrusion','approachSpeed']) {
  check('safety-distance', {[field]:''}, /Enter both/);
}
check('safety-distance', {machineStop:0}, /Enter both/);
check('safety-distance', {}, /600\.0 mm/);
check('safety-distance', {intrusion:0}, /480\.0 mm/);
check('bearing-life-calculator', {bearingType:'3.333',dynamicRating:5000,appliedLoad:1800}, /30\.13 million/);
check('weld-size-calculator', {weldCase:'eccentric_load',appliedLoad:14422.8}, /Requires weld group analysis.*0\.4:1/);
check('weld-size-calculator', {weldCase:'direct_shear'}, /14,422\.8 lb/);
check('voltage-drop', {voltage:12,current:50,length:250,awg:'16'}, /Infeasible/);
check('metric-tap-drill-chart', {majorDiameter:8,pitch:1.25}, /6\.8 mm.*6\.75 mm/);
check('metric-tap-drill-chart', {majorDiameter:12,pitch:1.75}, /10\.2 mm.*10\.25 mm/);
for (const slug of ['automation-roi','break-even-calculator']) {
  check(slug, {annualOperatingCost:-1000}, /nonnegative/);
}
for (const [slug, inputs] of [
  [joint, {boltDiameter:-0.5}],
  ['shaft-critical-speed-calculator', {operatingRpm:-600}],
  ['beam-load-calculator', {loadCase:'simple_two_point',load2:-100}],
  ['bending-stress-calculator', {shape:'round_tube',innerDiameter:-1}],
  ['section-modulus-calculator', {shape:'round_tube',innerDiameter:-1}],
  ['column-buckling-calculator', {appliedLoad:-1}],
  [shaft, {yieldStrength:-1}]
]) check(slug, inputs, /— —/);

const tools = fs.readdirSync(root).filter(f => f.endsWith('.html') && /onclick="calc/i.test(read(f.slice(0,-5))));
assert.ok(tools.length >= 50);
for (const file of tools) {
  const slug = file.slice(0,-5);
  page(slug, (w,d) => {
    const events = [];
    w.gtag = (type, name, data) => {
      if (type === 'event' && ['calculator_run','calculator_error'].includes(name)) events.push([name,data.calculator]);
    };
    d.querySelector('[onclick^="load" i]:not([onclick*="Saved"])')?.click();
    if (slug === 'labor-savings-calculator') d.querySelectorAll('input[type=number]').forEach(el => el.value = 2);
    assert.deepEqual(events, [], slug);
    const button = d.querySelector('[onclick^="calc" i]');
    button.click();
    assert.deepEqual(events, [['calculator_run',slug.replaceAll('-','_')]], slug);
    if (slug === 'safety-distance') {
      d.getElementById('machineStop').value = '';
      button.click();
      assert.doesNotMatch(d.getElementById('output').textContent, /600\.0 mm/);
      assert.deepEqual(events.slice(1), [['calculator_error','safety_distance']]);
    }
  });
}
console.log(tools.length + ' explicit calculation event checks passed');

// Third audit. Reproduce the 3% boundary with the same two-way copper circuit.
const circuit = {voltage:24,amps:21,material:'copper'};
for (const [slug, extra] of [['wire-size-calculator',{phase:'single',maxDrop:3}],['wire-gauge-amps',{}]]) {
  check(slug, {...circuit,...extra,distance:69}, /2 AWG/);
  check(slug, {...circuit,...extra,distance:68}, /4 AWG/);
  check(slug, {...circuit,...extra,distance:69,material:'aluminum'}, /1 AWG/);
}
check('voltage-drop',{voltage:24,current:21,length:69,awg:'4'},/3.0006%.*Above 3%/);
for (const maxDrop of [0,100,200]) {
  check('wire-size-calculator',{voltage:12,amps:5,distance:200,phase:'single',maxDrop},/less than 100%/);
}
for (const field of ['thickness1','thickness2']) {
  check('spot-weld',{[field]:0.01},/at least 0.1 mm/);
  check('spot-weld',{[field]:6.01},/up to about 6 mm/);
}
check('spot-weld',{thickness1:0.1,thickness2:0.1},/Starting Weld Time Range2 to 2/);
for (const field of ['partWeight','gripperWeight','toolingWeight','safetyFactor']) {
  check('robot-payload',{[field]:''},/Enter every weight/);
}
check('robot-payload',{partWeight:0,gripperWeight:0,toolingWeight:0},/positive total/);
check('robot-payload',{gripperWeight:0},/13.20 lb/);
check('robot-reach',{horizontalDistance:'',verticalDistance:''},/both distances/);
check('robot-reach',{verticalDistance:0},/40.00 in/);
for (const safetyMargin of [60,80]) check('robot-reach',{safetyMargin},/smaller than/);
for (const field of ['pickPoints','placePoints']) check('robot',{[field]:1.5},/whole numbers/);
check('robot',{jointDistance:0,linearDistance:0,dwell:0},/positive move/);
check('robot',{pickPoints:2},/2.417 sec/);
check('adhesive-usage-calculator',{beadsPerPart:1.5},/whole number/);
check('torque-angle',{angle:''},/enter an angle/);
check('torque-angle',{angle:0},/0.0000 mm/);
check('automation-roi',{annualSavings:90000},/85,000.00.*Savings source: Annual total/);
check('automation-roi',{annualSavings:90000,savingsSource:'details'},/37,000.00.*Savings source: Sum of categories/);
check('automation-roi',{annualSavings:90000,laborSavings:23000},/38,000.00.*Savings source: Sum of categories/);
console.log('Third audit checks passed');
