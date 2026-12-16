(() => {
  // Slug, display name, search terms, related tools after a successful run.
  const entries = [
    ["adhesive-usage-calculator", "Adhesive usage", "glue hot melt volume cost bead dispensing", ["pattern-timing-calculator", "adhesive-system-setup", "hot-melt-troubleshooting"]],
    ["air-consumption", "Air consumption", "pneumatic cylinder compressed air scfm cfm", ["pneumatic-speed", "air-line-size-calculator", "cfm-scfm-psi-calculator"]],
    ["air-line-size-calculator", "Air line sizing", "pneumatic compressed air pipe tubing hose flow scfm", ["cfm-scfm-psi-calculator", "air-consumption", "pneumatic-system-sizing-guide"]],
    ["analog-scaling", "PLC analog scaling", "4-20 mA 4 to 20ma 0-10v raw counts allen bradley signal", ["plc-pulse-capture", "plc-inputs-not-working", "sourcing-vs-sinking"]],
    ["automation-roi", "Automation ROI", "payback return investment project cost savings", ["break-even-calculator", "labor-savings-calculator", "downtime-cost-calculator"]],
    ["beam-deflection-calculator", "Beam deflection", "structural sag flex cantilever", ["bending-stress-calculator", "section-modulus-calculator", "beam-load-calculator"]],
    ["beam-load-calculator", "Beam loads & reactions", "structural bending moment shear support", ["bending-stress-calculator", "beam-deflection-calculator", "section-modulus-calculator"]],
    ["bearing-life-calculator", "Bearing life", "L10 ball roller shaft", ["shaft-deflection-calculator", "shaft-critical-speed-calculator", "gearbox-torque"]],
    ["bending-stress-calculator", "Bending stress", "beam strength structural", ["section-modulus-calculator", "beam-deflection-calculator", "beam-load-calculator"]],
    ["bolt-shear-joint-separation-calculator", "Bolt shear & joint separation", "fastener slip clamp", ["torque-clamp-load", "bolt-tightening-torque", "bolt-torque-chart"]],
    ["bolt-tightening-torque", "Bolt tightening torque", "fastener preload", ["torque-clamp-load", "multi-stage-torque-sequence", "bolt-torque-chart"]],
    ["bolt-torque-chart", "Bolt torque chart", "fastener grade metric sae", ["bolt-tightening-torque", "torque-clamp-load", "metric-tap-drill-chart"]],
    ["break-even-calculator", "Break-even time", "payback roi investment", ["automation-roi", "labor-savings-calculator", "downtime-cost-calculator"]],
    ["cfm-scfm-psi-calculator", "CFM, SCFM & PSI", "pneumatic compressed air flow conversion", ["air-line-size-calculator", "air-consumption", "pneumatic-speed"]],
    ["column-buckling-calculator", "Column buckling", "euler strength compression", ["frame-rigidity-estimator", "section-modulus-calculator", "bending-stress-calculator"]],
    ["conveyor-speed", "Conveyor speed", "belt roller rpm line rate", ["motor", "gear-ratio", "gearbox-torque"]],
    ["coolant-flow-sizing", "Weld coolant flow", "water cooling pipe sizing resistance", ["projection-weld", "spot-weld", "air-line-size-calculator"]],
    ["downtime-cost-calculator", "Downtime cost", "lost production roi", ["automation-roi", "break-even-calculator", "labor-savings-calculator"]],
    ["frame-rigidity-estimator", "Frame rigidity", "stiffness machine design", ["gusset-plate-bracket-calculator", "plate-deflection-calculator", "column-buckling-calculator"]],
    ["gear-ratio", "Gear ratio", "rpm teeth speed reducer", ["gearbox-torque", "conveyor-speed", "hp-torque-rpm-calculator"]],
    ["gearbox-torque", "Gearbox torque", "output motor reducer", ["gear-ratio", "hp-torque-rpm-calculator", "bearing-life-calculator"]],
    ["gusset-plate-bracket-calculator", "Gusset & bracket stiffness", "plate support deflection", ["plate-deflection-calculator", "weld-size-calculator", "bolt-shear-joint-separation-calculator"]],
    ["hp-torque-rpm-calculator", "HP, torque & RPM", "motor power horsepower conversion", ["gearbox-torque", "motor-fla-calculator", "gear-ratio"]],
    ["labor-savings-calculator", "Labor savings", "roi staffing hourly cost", ["automation-roi", "break-even-calculator", "downtime-cost-calculator"]],
    ["metric-tap-drill-chart", "Metric tap drill chart", "thread hole pitch machining m3 m4 m5 m6 m8 m10 m12 m14 m16 m18 m20", ["bolt-torque-chart", "bolt-tightening-torque", "torque-clamp-load"]],
    ["motor-fla-calculator", "Motor full-load amps", "FLA full load current 3 phase horsepower electrical", ["wire-size-calculator", "hp-torque-rpm-calculator", "nema-motor-frame-chart"]],
    ["motor", "Conveyor motor sizing", "belt power torque roller", ["conveyor-speed", "gearbox-torque", "motor-fla-calculator"]],
    ["multi-stage-torque-sequence", "Multi-stage torque sequence", "bolt tightening fastener", ["torque-angle", "torque-clamp-load", "bolt-tightening-torque"]],
    ["pattern-timing-calculator", "Adhesive pattern timing", "hot melt glue bead line speed dispensing", ["adhesive-usage-calculator", "conveyor-speed", "hot-melt-troubleshooting"]],
    ["plate-deflection-calculator", "Plate deflection", "bending metal stiffness", ["gusset-plate-bracket-calculator", "frame-rigidity-estimator", "bending-stress-calculator"]],
    ["plc-pulse-capture", "PLC pulse capture", "scan time missed inputs", ["analog-scaling", "plc-inputs-not-working", "plc-troubleshooter"]],
    ["pneumatic-speed", "Cylinder speed", "air pneumatic stroke time", ["air-consumption", "air-line-size-calculator", "pneumatic"]],
    ["pneumatic", "Pneumatic cylinder force", "air pressure bore piston retract extend", ["air-consumption", "pneumatic-speed", "pneumatic-system-sizing-guide"]],
    ["projection-weld", "Projection weld settings", "resistance weld nut current", ["coolant-flow-sizing", "spot-weld", "weld-size-calculator"]],
    ["psi-to-force-calculator", "PSI to force", "pressure piston pneumatic hydraulic", ["pneumatic", "air-consumption", "pneumatic-speed"]],
    ["robot-payload", "Robot payload", "eoat tooling mass", ["robot-reach", "robot", "robot-simulator"]],
    ["robot-reach", "Robot reach", "envelope distance", ["robot-payload", "robot-simulator", "robot"]],
    ["robot", "Robot cycle time", "robotics motion throughput", ["robot-simulator", "robot-payload", "robot-reach"]],
    ["safety-distance", "Safety distance", "light curtain guarding stopping", ["robot", "plc-pulse-capture", "problem-solver"]],
    ["section-modulus-calculator", "Section modulus", "moment of inertia beam geometry", ["bending-stress-calculator", "beam-deflection-calculator", "beam-load-calculator"]],
    ["servo-torque", "Servo torque", "motor acceleration inertia", ["gearbox-torque", "gear-ratio", "hp-torque-rpm-calculator"]],
    ["shaft-critical-speed-calculator", "Shaft critical speed", "whirling rpm", ["shaft-deflection-calculator", "bearing-life-calculator", "gearbox-torque"]],
    ["shaft-deflection-calculator", "Shaft deflection", "bending bearings", ["shaft-critical-speed-calculator", "bearing-life-calculator", "bending-stress-calculator"]],
    ["spot-weld", "Spot weld settings", "resistance welding current", ["coolant-flow-sizing", "projection-weld", "weld-size-calculator"]],
    ["torque-angle", "Torque angle", "bolt tightening", ["multi-stage-torque-sequence", "torque-clamp-load", "bolt-tightening-torque"]],
    ["torque-clamp-load", "Torque to clamp load", "preload fastener bolt", ["bolt-shear-joint-separation-calculator", "bolt-tightening-torque", "bolt-torque-chart"]],
    ["voltage-drop", "Voltage drop", "wire electrical cable 24vdc plc", ["wire-size-calculator", "wire-gauge-amps", "awg-wire-gauge-chart"]],
    ["weld-size-calculator", "Weld size", "fillet shear strength throat", ["gusset-plate-bracket-calculator", "bolt-shear-joint-separation-calculator", "bending-stress-calculator"]],
    ["wire-gauge-amps", "Wire gauge & amps", "awg ampacity cable electrical", ["wire-size-calculator", "voltage-drop", "awg-wire-gauge-chart"]],
    ["wire-size-calculator", "Wire size", "awg conductor cable current voltage drop", ["voltage-drop", "wire-gauge-amps", "awg-wire-gauge-chart"]],
    ["robot-simulator", "Robot simulator", "3d arm motion"],
    ["bin-simulator", "Bin loading simulator", "parts packing layout"],
    ["plc-communication-troubleshooting", "PLC communication troubleshooting", "ethernet offline network"],
    ["plc-inputs-not-working", "PLC input troubleshooting", "sensor wiring"],
    ["plc-outputs-not-working", "PLC output troubleshooting", "relay wiring"],
    ["problem-solver", "Troubleshoot a problem", "machine help fault"],
    ["photo-tool-finder", "Photo tool finder", "image camera upload"],
    ["colotti-pulse", "Colotti Pulse", "monitoring dashboard production"],
    ["fanuc-alarm-codes", "FANUC alarm codes", "robot fault srvo"],
    ["awg-wire-gauge-chart", "AWG wire gauge chart", "diameter electrical"],
    ["pneumatic-system-sizing-guide", "Pneumatic sizing guide", "air cylinder design"],
    ["hot-melt-troubleshooting", "Hot melt troubleshooting", "glue adhesive nordson"],
    ["robot-troubleshooting", "Robot troubleshooting", "fault"],
    ["reference-charts", "Reference charts", "tables"],
    ["sourcing-vs-sinking", "Sourcing vs sinking", "npn pnp sensor plc"],
    ["nema-motor-frame-chart", "NEMA motor frame chart", "motor dimensions"],
    ["electrical-symbols-reference-chart", "Electrical symbols", "schematic reference"],
    ["adhesive-system-setup", "Adhesive system setup", "dispensing glue hot melt"],
    ["plc-troubleshooter", "PLC troubleshooter", "controller fault"],
  ];
  const tools = new Map(entries.map(([slug, name, tags, next]) =>
    [slug, {slug, name, tags, next, url: '/' + slug + '.html' + (next ? '#tool-inputs' : '')}]));
  const byId = id => document.getElementById(id);
  const current = tools.get(location.pathname.split('/').pop().replace(/\.html$/, ''));
  const historyKey = 'ac.recent.v1';
  const transferKey = 'ac.transfer.v1';
  const track = (name, slug) => {
    if (typeof window.gtag !== 'function') return;
    const source = current?.slug || (location.pathname.includes('automation-calculators') ? 'directory' : 'homepage');
    window.gtag('event', name, {from_tool:source, to_tool:slug, calculator:(current?.slug || slug).replaceAll('-','_')});
  };
  function element(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function link(tool, event) {
    const a = element('a','ac-link',tool.name);
    a.href = tool.url;
    a.addEventListener('click', () => {
      if (current === tool) document.querySelector('.ac-dialog[open]')?.close();
      track(event, tool.slug);
    });
    return a;
  }
  function readHistory() {
    try {
      const ids = JSON.parse(localStorage.getItem(historyKey) || '[]');
      return ids.filter(id => tools.has(id)).slice(0,4);
    } catch { return []; }
  }
  function recent() {
    const box = byId('ac-recent');
    if (!box) return;
    const ids = readHistory().filter(id => id !== current?.slug);
    box.replaceChildren();
    box.hidden = !ids.length;
    if (!ids.length) return;
    const head = element('div','ac-heading','Recent on this device');
    const clear = element('button','ac-clear','Clear');
    clear.type = 'button';
    clear.addEventListener('click', () => {
      try { localStorage.removeItem(historyKey); } catch {}
      box.hidden = true;
      byId('ac-query').focus();
    });
    head.append(clear);
    box.append(head,...ids.map(id => link(tools.get(id),'recent_tool_open')));
  }
  const normalize = str => str.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function setupFinder() {
    const input = byId('ac-query'), list = byId('ac-matches'), status = byId('ac-count');
    const render = () => {
      const query = normalize(input.value).slice(0,100);
      list.replaceChildren();
      list.hidden = !query;
      status.textContent = '';
      if (!query) return;
      const words = query.split(' ').filter(w => !['calculator','calculators','calc','tool','tools'].includes(w));
      const matches = [...tools.values()].filter(t => {
        const text = normalize([t.slug, t.name, t.tags].join(' '));
        return words.length ? words.every(w => text.includes(w) || text.replaceAll(' ','').includes(w)) : !!t.next;
      });
      const rank = t => normalize(t.name).startsWith(query) ? 0 : normalize(t.name).includes(query) ? 1 : 2;
      matches.sort((a,b) => rank(a)-rank(b));
      status.textContent = matches.length ? matches.length+' matching tool'+(matches.length===1?'':'s') : 'No matches. Try a shorter term or browse all tools.';
      for (const t of matches) list.append(link(t,'tool_search_open'));
      if (!matches.length) {
        const all = element('a','ac-link','Browse all tools');
        all.href = '/automation-calculators.html#full-library';
        list.append(all);
      }
      list.scrollTop = 0;
    };
    input.addEventListener('input',render);
    input.addEventListener('keydown',e => {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value=''; render(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); list.querySelector('a')?.focus(); }
      if (e.key === 'Enter') { e.preventDefault(); list.querySelector('a')?.click(); }
    });
    list.addEventListener('keydown',e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        (e.key === 'ArrowDown' ? e.target.nextElementSibling : e.target.previousElementSibling || input)?.focus();
      }
    });
    window.addEventListener('pageshow', () => { recent(); render(); });
    recent();
    render();
  }

  // Only transfer shared physical dimensions. Supply pressure and flow are
  // not substitutes for chamber pressure or instantaneous valve flow.
  function carry(source, target, result) {
    if (source === 'pneumatic' && (target === 'air-consumption' || target === 'pneumatic-speed')) {
      const length = result.length_unit === 'mm' ? 1/25.4 : 1;
      const values = {bore:result.bore*length, rod:result.rod*length, stroke:result.stroke*length};
      if (target === 'air-consumption') {
        values.pressure = result.pressure_unit === 'bar' ? result.pressure * 14.503773773 : result.pressure;
        values.doubleActing = result.cylinder_type === 'double' ? 'yes' : 'no';
      } else if (result.cylinder_type !== 'double') return;
      return values;
    }
    if (source === 'air-consumption' && target === 'pneumatic-speed' && result.cylinder_type === 'double')
      return {bore:result.bore, rod:result.rod, stroke:result.stroke};
  }
  function transferButton(source, target, result) {
    const values = carry(source,target.slug,result);
    if (!values || !(values.stroke > 0)) return;
    for (const key of Object.keys(values)) {
      if (key === 'doubleActing') continue;
      if (!Number.isFinite(values[key])) return;
      values[key] = Number(values[key].toFixed(6));
    }
    if (values.bore <= values.rod || values.stroke <= 0 || values.pressure === 0) return;
    const button = element('button','ac-transfer','Use my dimensions');
    button.type = 'button';
    button.addEventListener('click', () => {
      try {
        sessionStorage.setItem(transferKey,JSON.stringify({target:target.slug,source,values,time:Date.now()}));
      } catch { button.textContent='Storage unavailable. Open the tool above.'; button.disabled=true; return; }
      track('tool_transfer',target.slug);
      location.assign(target.url);
    });
    return button;
  }
  function receive() {
    let data;
    try {
      data = JSON.parse(sessionStorage.getItem(transferKey));
      if (data?.target !== current.slug) return;
      sessionStorage.removeItem(transferKey);
    } catch { return; }
    const speed = current.slug === 'pneumatic-speed';
    const keys = ['bore','rod','stroke'];
    if (!speed) keys.push('pressure');
    const v = data.values;
    if (!v || !(Date.now()-data.time < 60000) || !tools.has(data.source) ||
        !keys.every(k => Number.isFinite(v[k]) && v[k]>=0) || !(v.bore>v.rod && v.stroke>0) ||
        (!speed && (!(v.pressure>0) || !['yes','no'].includes(v.doubleActing)))) return;
    if (!speed) keys.push('doubleActing');
    for (const k of keys) {
      if (k !== 'doubleActing') byId(k).step = 'any';
      byId(k).value = v[k];
    }
    const note = element('p','ac-review','Cylinder dimensions copied in inches from '+tools.get(data.source).name+
      (speed ? '. Enter available flow and chamber pressure for this stroke.' : '. Pressure and cylinder type copied too. Enter cycles per minute and check the usage factor.'));
    for (const field of speed ? ['scfm','chamberPsi'] : ['cpm']) byId(field).value='';
    byId('tool-inputs').prepend(note);
    note.style.gridColumn = '1 / -1';
    const dismiss = () => note.remove();
    document.querySelectorAll('[onclick^="load"],[onclick^="reset"],[onclick^="clear"]').forEach(b => b.addEventListener('click',dismiss));
    document.addEventListener('ac:result',dismiss,{once:true});
  }
  function visual(slug, result, box) {
    if (slug === 'analog-scaling') {
      const pct = result.percent_of_raw_range;
      if (!Number.isFinite(pct)) return;
      const label = element('strong','','Input at '+pct+'% of the raw span');
      const bar = element('div','ac-scale');
      const marker = element('span','ac-marker');
      marker.style.left = Math.max(0,Math.min(100,pct))+'%';
      bar.append(marker);
      const ends = element('div','ac-ends');
      ends.append(element('span','',String(result.raw_min)),element('span','',String(result.raw_max)));
      box.append(label,bar,ends);
    }
    if (slug === 'pneumatic') {
      const label = element('strong','','Cylinder cross section');
      const fig = element('div','ac-cross');
      const rod = element('span','ac-rod');
      rod.style.width = result.rod/result.bore*100+'%';
      fig.append(rod);
      const line = element('div','ac-figure');
      line.append(fig,element('span','', 'Bore '+result.bore+' '+result.length_unit+' · Rod '+result.rod+' '+result.length_unit+
        '. The rod occupies '+(100*(result.rod/result.bore)**2).toFixed(1)+'% of the bore area.'));
      box.append(label,line);
    }
  }
  if (current?.next) {
    const dialog = element('dialog','ac-dialog');
    dialog.setAttribute('aria-label','Find another tool');
    dialog.innerHTML = '<div class="ac-heading">Find another tool<button type="button" class="ac-clear">Close</button></div><div class="ac-finder"><input id="ac-query" type="search" aria-label="Search tools" autocomplete="off" placeholder="Try motor amps or 4–20 mA"><div id="ac-count" role="status"></div><div id="ac-matches" hidden></div></div><div id="ac-recent" hidden></div><a class="ac-link" href="/automation-calculators.html#full-library">Browse all tools</a>';
    document.body.append(dialog);
    dialog.querySelector('button').onclick = () => dialog.close();
    if (dialog.showModal) byId('ac-find').onclick = e => {
      e.preventDefault(); recent(); dialog.showModal(); byId('ac-query').focus();
    };
    if (['air-consumption','pneumatic-speed'].includes(current.slug)) receive();
    const box = byId('ac-next');
    const hide = () => {box.hidden = true; box.replaceChildren();};
    let started = false;
    function edited(e) {
      if (!e.target.closest('#tool-inputs, #calculator, #calc, .controls') || e.target.closest('.ac-dialog')) return;
      hide();
      if (e.isTrusted && !started) {
        started = true;
        track('calculator_start',current.slug);
      }
    }
    document.addEventListener('input',edited);
    document.addEventListener('change',edited);
    document.querySelector('.ac-go').addEventListener('click', () => track('calculator_jump',current.slug));
    document.addEventListener('click',e => {
      if (e.target.closest('[onclick^="load"],[onclick^="reset"],[onclick^="clear"]')) hide();
    },true);
    document.addEventListener('ac:result',e => {
      hide();
      if (!e.detail) return;
      const ids = readHistory().filter(id => id!==current.slug);
      try { localStorage.setItem(historyKey, JSON.stringify([current.slug,...ids].slice(0,4))); } catch {}
      visual(current.slug,e.detail,box);
      box.append(element('h3','','Related tools'));
      for (const slug of current.next) {
        const target = tools.get(slug);
        const row = element('div','ac-row');
        row.append(link(target,'related_result_open'));
        const transfer = transferButton(current.slug,target,e.detail);
        if (transfer) row.append(transfer);
        box.append(row);
      }
      box.hidden = false;
    });
  }
  if (byId('ac-query')) setupFinder();
  document.querySelectorAll('.ac-tiles a, .ac-short a:not(#authButton)').forEach(a => {
    a.addEventListener('click', () => track('quick_tool_open',a.pathname.slice(1).replace(/\.html$/, '')));
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-search')) return;
    e.preventDefault();
    if (current) byId('ac-find').click();
    else { byId('ac-query').scrollIntoView({block:'center'}); byId('ac-query').focus({preventScroll:true}); }
  });
})();
