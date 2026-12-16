// Solid copper DC resistance in ohms per 1,000 ft at 20 °C.
// Reference: https://ohmetry.com/wire-resistance-chart/ (16 AWG uses 4.016).
// Amp limits and aluminum adjustments are the site's rough screening assumptions.
const acWireData = (() => {
  const copper = [
    { awg: "20", ohms: 10.152, amps: 5 },
    { awg: "18", ohms: 6.385, amps: 7 },
    { awg: "16", ohms: 4.016, amps: 10 },
    { awg: "14", ohms: 2.525, amps: 15 },
    { awg: "12", ohms: 1.588, amps: 20 },
    { awg: "10", ohms: 0.999, amps: 30 },
    { awg: "8", ohms: 0.6282, amps: 40 },
    { awg: "6", ohms: 0.3951, amps: 55 },
    { awg: "4", ohms: 0.2485, amps: 70 },
    { awg: "2", ohms: 0.1563, amps: 95 },
    { awg: "1", ohms: 0.1239, amps: 110 },
    { awg: "1/0", ohms: 0.0983, amps: 125 },
    { awg: "2/0", ohms: 0.0779, amps: 145 },
    { awg: "3/0", ohms: 0.0618, amps: 165 },
    { awg: "4/0", ohms: 0.0490, amps: 195 }
  ];
  return material => copper.map(({awg, ohms, amps}) => material === "aluminum"
    ? {awg, ohms: ohms * 1.64, amps: amps * 0.85}
    : {awg, ohms, amps});
})();
