/* EcoCharge AI — static website version.
   The five agents (Location, Cost, Availability, Eco, Recommendation) run
   entirely in the browser in JavaScript. No server, no Python, no API keys.
   All station data is sample data for Tamil Nadu, not live information. */
"use strict";

/* ============================ SAMPLE DATA ============================
   station: [id, name, address, city, lat, lon, solar(1/0), operator, chargers]
   charger: [id, type, kW, price/kWh, total points, free points, status, age(min)] */
const RAW = [[30, "Anna Nagar Eco Point", "Anna Nagar", "Chennai", 13.085, 80.2101, 1, "TN GreenCharge", [[75, "AC Type 2", 7.4, 10.87, 2, 2, "Available", 22], [76, "DC CCS2", 60.0, 20.37, 3, 3, "Available", 17]]], [31, "Chennai Airport Charge Bay", "GST Road", "Chennai", 12.99, 80.17, 0, "EVPoint", [[77, "AC Type 2", 7.4, 10.61, 4, 0, "Busy", 17], [78, "DC CCS2", 30.0, 17.2, 1, 0, "Offline", 6]]], [28, "Chennai OMR Solar Hub", "Old Mahabalipuram Road", "Chennai", 12.901, 80.2279, 1, "SunPlug", [[69, "AC Type 2", 7.4, 11.68, 3, 3, "Available", 5], [70, "DC CCS2", 30.0, 16.16, 3, 1, "Available", 172], [71, "DC CCS2", 60.0, 21.68, 3, 1, "Available", 7]]], [29, "T Nagar Fast Charge", "T Nagar", "Chennai", 13.0418, 80.2341, 0, "VoltGrid", [[72, "AC Type 2", 7.4, 12.14, 5, 2, "Available", 228], [74, "DC CCS2", 30.0, 16.64, 2, 2, "Available", 2], [73, "DC CCS2", 60.0, 17.95, 1, 0, "Busy", 19]]], [24, "Coimbatore Race Course Hub", "Race Course", "Coimbatore", 11.004, 76.978, 1, "SunPlug", [[59, "AC Type 2", 7.4, 11.11, 6, 0, "Busy", 16], [60, "DC CCS2", 60.0, 19.12, 1, 0, "Busy", 20]]], [25, "Gandhipuram Fast Charge", "Gandhipuram", "Coimbatore", 11.017, 76.966, 0, "EVPoint", [[61, "AC Type 2", 7.4, 11.85, 5, 5, "Available", 16], [63, "DC CCS2", 30.0, 15.75, 3, 1, "Available", 23], [62, "DC CCS2", 120.0, 25.97, 2, 2, "Available", 3]]], [26, "Peelamedu Tech Park Charge", "Peelamedu", "Coimbatore", 11.025, 77.023, 1, "VoltGrid", [[64, "AC Type 2", 7.4, 9.99, 2, 2, "Available", 14], [65, "DC CCS2", 30.0, 15.35, 3, 2, "Available", 322]]], [14, "Dindigul Bypass Solar Hub", "Palani Road", "Dindigul", 10.36, 77.99, 1, "SunPlug", [[33, "AC Type 2", 7.4, 10.84, 4, 0, "Busy", 19], [34, "DC CCS2", 120.0, 20.84, 2, 0, "Busy", 5]]], [23, "Erode Textile Road Charger", "Perundurai Road", "Erode", 11.343, 77.727, 0, "VoltGrid", [[56, "AC Type 2", 7.4, 12.91, 6, 1, "Available", 9], [58, "DC CCS2", 30.0, 16.64, 3, 3, "Available", 12], [57, "DC CCS2", 60.0, 20.83, 1, 1, "Available", 12]]], [33, "Hosur SIPCOT Hub", "SIPCOT", "Hosur", 12.735, 77.83, 1, "SunPlug", [[81, "AC Type 2", 7.4, 10.0, 2, 2, "Available", 4], [82, "DC CCS2", 60.0, 19.22, 3, 1, "Available", 9]]], [34, "Kanchipuram Silk City Charger", "Gandhi Road", "Kanchipuram", 12.835, 79.7, 0, "EVPoint", [[83, "AC Type 2", 7.4, 11.61, 6, 0, "Offline", 351], [84, "DC CCS2", 30.0, 17.34, 1, 1, "Available", 20]]], [9, "Kovilpatti Green Point", "Ettayapuram Road", "Kovilpatti", 9.174, 77.87, 1, "TN GreenCharge", [[22, "AC Type 2", 7.4, 10.48, 3, 2, "Available", 3], [24, "DC CCS2", 30.0, 17.75, 3, 3, "Available", 10], [23, "DC CCS2", 60.0, 20.35, 3, 0, "Offline", 21]]], [11, "Madurai Airport Road Solar", "Airport Road", "Madurai", 9.833, 78.09, 1, "SunPlug", [[27, "AC Type 2", 7.4, 10.08, 6, 2, "Available", 13], [28, "DC CCS2", 60.0, 18.1, 2, 2, "Available", 349]]], [10, "Madurai Central Charge Hub", "West Veli Street", "Madurai", 9.9195, 78.1193, 0, "VoltGrid", [[25, "AC Type 2", 7.4, 11.54, 6, 6, "Available", 15], [26, "DC CCS2", 120.0, 24.37, 1, 1, "Available", 7]]], [12, "Mattuthavani Fast Charge", "Mattuthavani", "Madurai", 9.956, 78.162, 0, "EVPoint", [[29, "AC Type 2", 7.4, 12.29, 4, 3, "Available", 14], [30, "DC CCS2", 30.0, 15.6, 1, 1, "Available", 12]]], [18, "Nagercoil Town Charger", "Court Road", "Nagercoil", 8.178, 77.434, 1, "TN GreenCharge", [[43, "AC Type 2", 7.4, 11.73, 6, 0, "Busy", 13], [45, "DC CCS2", 30.0, 14.45, 2, 2, "Available", 16], [44, "DC CCS2", 120.0, 24.51, 2, 0, "Busy", 12]]], [7, "Rajapalayam Eco Station", "Tenkasi Road", "Rajapalayam", 9.452, 77.556, 1, "SunPlug", [[18, "AC Type 2", 7.4, 9.77, 2, 0, "Busy", 16], [19, "DC CCS2", 120.0, 20.27, 1, 1, "Available", 19]]], [22, "Salem Steel City Hub", "Omalur Main Road", "Salem", 11.66, 78.15, 1, "TN GreenCharge", [[54, "AC Type 2", 7.4, 9.96, 6, 2, "Available", 13], [55, "DC CCS2", 30.0, 17.79, 1, 1, "Available", 16]]], [8, "Sattur Junction Charger", "Railway Feeder Road", "Sattur", 9.357, 77.923, 0, "EVPoint", [[20, "AC Type 2", 7.4, 12.42, 2, 2, "Available", 12], [21, "DC CCS2", 30.0, 15.52, 2, 2, "Available", 167]]], [1, "GreenCharge EV Hub", "Virudhunagar Road", "Sivakasi", 9.461, 77.812, 1, "SunPlug", [[1, "AC Type 2", 7.4, 11.97, 3, 1, "Available", 2], [2, "DC CCS2", 30.0, 14.89, 3, 0, "Busy", 12], [3, "DC CCS2", 120.0, 20.61, 1, 1, "Available", 342]]], [2, "Sivakasi Bypass Charge Point", "Bypass Road", "Sivakasi", 9.447, 77.793, 0, "VoltGrid", [[4, "AC Type 2", 7.4, 9.12, 3, 1, "Available", 337], [6, "DC CCS2", 30.0, 14.11, 1, 1, "Available", 13], [5, "DC CCS2", 60.0, 18.16, 3, 0, "Offline", 8]]], [4, "Sivakasi Market Charging Bay", "Main Bazaar", "Sivakasi", 9.456, 77.806, 0, "VoltGrid", [[10, "AC Type 2", 7.4, 10.11, 3, 0, "Busy", 21], [11, "DC CCS2", 60.0, 21.79, 2, 0, "Busy", 152], [12, "DC CCS2", 120.0, 20.61, 2, 1, "Available", 18]]], [3, "Thiruthangal Fast Charge", "Thiruthangal Main Road", "Sivakasi", 9.494, 77.83, 0, "EVPoint", [[7, "AC Type 2", 7.4, 9.88, 6, 0, "Offline", 18], [9, "DC CCS2", 60.0, 20.79, 1, 0, "Busy", 22], [8, "DC CCS2", 120.0, 21.67, 1, 1, "Available", 18]]], [21, "Thanjavur Temple Road Charge", "Temple Road", "Thanjavur", 10.787, 79.14, 0, "EVPoint", [[51, "AC Type 2", 7.4, 11.4, 5, 1, "Available", 9], [53, "DC CCS2", 30.0, 17.51, 2, 2, "Available", 20], [52, "DC CCS2", 120.0, 20.12, 2, 1, "Available", 8]]], [13, "Theni Highway Charge", "Bodinayakanur Road", "Theni", 10.01, 77.48, 0, "TN GreenCharge", [[31, "AC Type 2", 7.4, 12.51, 4, 4, "Available", 5], [32, "DC CCS2", 120.0, 21.28, 2, 0, "Busy", 22]]], [17, "Thoothukudi Port Road Charge", "Port Road", "Thoothukudi", 8.796, 78.15, 0, "EVPoint", [[40, "AC Type 2", 7.4, 10.53, 5, 0, "Busy", 2], [41, "DC CCS2", 30.0, 16.12, 3, 0, "Busy", 18], [42, "DC CCS2", 60.0, 21.3, 1, 0, "Busy", 1]]], [20, "Srirangam Solar Charge", "Srirangam", "Tiruchirappalli", 10.862, 78.693, 1, "SunPlug", [[48, "AC Type 2", 7.4, 12.37, 6, 4, "Available", 6], [49, "DC CCS2", 30.0, 16.44, 1, 1, "Available", 17], [50, "DC CCS2", 60.0, 18.87, 1, 1, "Available", 10]]], [19, "Trichy Central EV Hub", "Salai Road", "Tiruchirappalli", 10.805, 78.685, 0, "VoltGrid", [[46, "AC Type 2", 7.4, 9.01, 4, 4, "Available", 10], [47, "DC CCS2", 60.0, 21.86, 1, 0, "Busy", 11]]], [16, "Palayamkottai Solar Point", "Palayamkottai", "Tirunelveli", 8.727, 77.736, 1, "SunPlug", [[38, "AC Type 2", 7.4, 9.61, 3, 0, "Busy", 2], [39, "DC CCS2", 30.0, 17.17, 2, 0, "Busy", 15]]], [15, "Tirunelveli Junction EV Hub", "Junction Road", "Tirunelveli", 8.725, 77.69, 0, "VoltGrid", [[35, "AC Type 2", 7.4, 12.59, 5, 3, "Available", 11], [37, "DC CCS2", 60.0, 19.55, 1, 1, "Available", 13], [36, "DC CCS2", 120.0, 22.17, 1, 1, "Available", 25]]], [27, "Tiruppur Knitwear Charge", "Avinashi Road", "Tiruppur", 11.109, 77.35, 0, "TN GreenCharge", [[66, "AC Type 2", 7.4, 9.03, 2, 1, "Available", 6], [67, "DC CCS2", 30.0, 14.92, 1, 1, "Available", 15], [68, "DC CCS2", 120.0, 25.16, 1, 1, "Available", 20]]], [32, "Vellore Fort Road Charge", "Fort Road", "Vellore", 12.92, 79.135, 0, "VoltGrid", [[79, "AC Type 2", 7.4, 9.76, 5, 2, "Available", 16], [80, "DC CCS2", 30.0, 14.56, 1, 1, "Available", 11]]], [6, "Virudhunagar Highway Hub", "NH 44", "Virudhunagar", 9.57, 77.94, 0, "TN GreenCharge", [[15, "AC Type 2", 7.4, 12.89, 5, 1, "Available", 17], [17, "DC CCS2", 30.0, 17.32, 3, 1, "Available", 14], [16, "DC CCS2", 60.0, 17.39, 2, 2, "Available", 10]]], [5, "Virudhunagar Solar Plaza", "Madurai Road", "Virudhunagar", 9.587, 77.961, 1, "SunPlug", [[13, "AC Type 2", 7.4, 12.39, 6, 3, "Available", 15], [14, "DC CCS2", 60.0, 18.32, 1, 1, "Available", 23]]]];

const CITIES = {
  "Sivakasi": [
    9.4533,
    77.8024
  ],
  "Virudhunagar": [
    9.585,
    77.957
  ],
  "Rajapalayam": [
    9.4511,
    77.5538
  ],
  "Sattur": [
    9.357,
    77.923
  ],
  "Kovilpatti": [
    9.1726,
    77.8683
  ],
  "Madurai": [
    9.9252,
    78.1198
  ],
  "Theni": [
    10.0104,
    77.4768
  ],
  "Dindigul": [
    10.3673,
    77.9803
  ],
  "Tirunelveli": [
    8.7139,
    77.7567
  ],
  "Thoothukudi": [
    8.7642,
    78.1348
  ],
  "Nagercoil": [
    8.1833,
    77.4119
  ],
  "Tiruchirappalli": [
    10.7905,
    78.7047
  ],
  "Thanjavur": [
    10.787,
    79.1378
  ],
  "Salem": [
    11.6643,
    78.146
  ],
  "Erode": [
    11.341,
    77.7172
  ],
  "Coimbatore": [
    11.0168,
    76.9558
  ],
  "Tiruppur": [
    11.1085,
    77.3411
  ],
  "Chennai": [
    13.0827,
    80.2707
  ],
  "Vellore": [
    12.9165,
    79.1325
  ],
  "Hosur": [
    12.7409,
    77.8253
  ],
  "Kanchipuram": [
    12.8342,
    79.7036
  ]
};

const ALIAS = {"trichy": "Tiruchirappalli", "tuticorin": "Thoothukudi", "kovai": "Coimbatore", "nellai": "Tirunelveli"};
const EXAMPLES = [
  "My EV battery is 25%. I want to charge up to 90%. Find a nearby affordable charging station within ₹500.",
  "Battery 40%, charge to 80%, I prefer solar charging in Madurai",
  "Fast charger within 30 km of Chennai, budget ₹700"
];

const WEIGHTS = {
  def: { distance: .30, cost: .30, availability: .25, renewable: .15 },
  sol: { distance: .25, cost: .25, availability: .20, renewable: .30 }
};
const STALE = 60, AC_LIM = 7.4, DC_LIM = 50, FAST_KW = 22;
let T0 = Date.now();

const STATIONS = RAW.map(r => ({
  id: r[0], name: r[1], addr: r[2], city: r[3], lat: r[4], lon: r[5],
  solar: !!r[6], op: r[7],
  chargers: r[8].map(c => ({ id: c[0], type: c[1], kw: c[2], price: c[3],
    total: c[4], free: c[5], status: c[6], age: c[7] }))
}));

/* ============================ AGENT LOGIC ============================ */
function pyRound(x, n) { /* round half to even, like Python round() */
  const f = Math.pow(10, n || 0), y = x * f, fl = Math.floor(y), d = y - fl;
  const r = d > .5 ? fl + 1 : d < .5 ? fl : (fl % 2 === 0 ? fl : fl + 1);
  return r / f;
}
const num = x => String(x); /* print numbers without a useless trailing .0 */
function fmtTime(minutes) {
  const m = Math.round(minutes), h = Math.floor(m / 60), r = m % 60;
  return h ? h + " h " + String(r).padStart(2, "0") + " min" : r + " min";
}
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371.0088, t = d => d * Math.PI / 180;
  const dl = t(lat2 - lat1), dn = t(lon2 - lon1);
  const q = Math.sin(dl / 2) ** 2 +
    Math.cos(t(lat1)) * Math.cos(t(lat2)) * Math.sin(dn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(q));
}
function energyNeeded(cur, tgt, cap) {
  if (!(0 <= cur && cur < tgt && tgt <= 100))
    throw new Error("Target battery must be higher than current battery, both between 0 and 100.");
  if (!(cap > 0)) throw new Error("Battery capacity must be above 0 kWh.");
  return pyRound((tgt - cur) / 100 * cap, 2);
}
function effectiveStatus(c) {
  /* Stale (> 60 min) or missing status counts as Unknown, never as free. */
  const age = c.age == null ? null : c.age + (Date.now() - T0) / 60000;
  if (c.status == null || age == null || age > STALE)
    return { s: "Unknown", free: 0, age: age == null ? null : Math.round(age) };
  if (c.status === "Offline") return { s: "Offline", free: 0, age: Math.round(age) };
  if (c.free > 0) return { s: "Available", free: Math.min(c.free, c.total), age: Math.round(age) };
  return { s: "Busy", free: 0, age: Math.round(age) };
}

function runAgents(p) {
  const trace = [];
  const mark = (agent, summary, tool) => trace.push({ agent, summary, tools: tool });
  const [lat, lon] = CITIES[p.city];

  /* 1) Location agent */
  const near = [];
  for (const s of STATIONS) {
    const d = pyRound(haversine(lat, lon, s.lat, s.lon), 2);
    if (d <= p.radius) near.push(Object.assign({}, s, { dist: d }));
  }
  near.sort((a, b) => a.dist - b.dist);
  mark("Location Agent",
    near.length
      ? `Found ${near.length} station(s) within ${num(p.radius)} km; nearest is ${near[0].name} (${near[0].dist} km).`
      : `No stations within ${num(p.radius)} km.`,
    "find_nearby_stations()");

  /* 2) Cost agent */
  const E = energyNeeded(p.cur, p.tgt, p.cap);
  for (const s of near) {
    s.chargers = s.chargers.map(c => {
      const dc = !c.type.toUpperCase().startsWith("AC");
      const eff = Math.max(.1, Math.min(c.kw, dc ? DC_LIM : AC_LIM));
      return Object.assign({}, c, { dc, cost: pyRound(E * c.price, 2), eff,
        time: Math.round(E / eff * 60) });
    });
  }
  const cheap = near.filter(s => s.chargers.length)
    .map(s => [s.name, Math.min(...s.chargers.map(c => c.cost))])
    .sort((a, b) => a[1] - b[1]);
  mark("Cost Agent",
    cheap.length
      ? `Needs ${num(E)} kWh. Cheapest option: ${cheap[0][0]} at about ₹${Math.round(cheap[0][1])}.`
      : `Needs ${num(E)} kWh. No priced chargers.`,
    "calculate_charging_cost()");

  /* 3) Availability agent */
  for (const s of near) for (const c of s.chargers) {
    const e = effectiveStatus(c);
    c.est = e.s; c.efree = e.free; c.eage = e.age;
  }
  const avail = near.filter(s => s.chargers.some(c => c.est === "Available")).length;
  const unk = near.filter(s => s.chargers.length &&
    s.chargers.every(c => c.est === "Unknown")).length;
  mark("Availability Agent",
    `${avail} of ${near.length} station(s) have free points on at least one charger (any type or price); ${unk} station(s) have only unknown or stale chargers. Each card shows the status of the charger picked for your budget and filters.`,
    "check_available_points()");

  /* 4) Eco agent */
  mark("Eco Agent",
    `${near.filter(s => s.solar).length} of ${near.length} nearby station(s) are solar-supported.`,
    "calculate_eco_score()");

  /* 5) Recommendation agent */
  const w = p.solar ? WEIGHTS.sol : WEIGHTS.def;
  const picks = [], excluded = [];
  for (const s of near) {
    if (!s.chargers.length) { excluded.push([s.name, "No charger records in the database"]); continue; }
    let opts = s.chargers.filter(c => !p.fast || (c.dc && c.kw >= FAST_KW));
    if (!opts.length) { excluded.push([s.name, "No fast DC charger"]); continue; }
    if (p.budget) {
      const ok = opts.filter(c => c.cost <= p.budget);
      if (!ok.length) {
        excluded.push([s.name,
          `Over budget (cheapest about ₹${Math.round(Math.min(...opts.map(c => c.cost)))})`]);
        continue;
      }
      opts = ok;
    }
    opts = opts.slice().sort((a, b) =>
      ((a.est !== "Available") - (b.est !== "Available")) || a.cost - b.cost || a.time - b.time);
    const ch = opts[0];
    if (p.hide && ch.est !== "Available") {
      excluded.push([s.name, "Hidden: status " + ch.est]); continue;
    }
    picks.push([s, ch]);
  }

  const minCost = picks.length ? Math.min(...picks.map(([, ch]) => ch.cost)) : 0;
  const ranked = picks.map(([s, ch]) => {
    const D = Math.max(0, Math.min(100, 100 * (1 - s.dist / p.radius)));
    const C = ch.cost <= 0 ? 100 : 100 * minCost / ch.cost;
    const A = (ch.est === "Available" && ch.efree > 0)
      ? 60 + 40 * Math.min(ch.efree, 3) / 3 : 0;
    const R = s.solar ? 100 : 0;
    const con = { distance: w.distance * D, cost: w.cost * C,
      availability: w.availability * A, renewable: w.renewable * R };
    const score = pyRound(con.distance + con.cost + con.availability + con.renewable, 1);
    const reasons = [
      `${s.dist.toFixed(1)} km away (straight-line)`,
      `₹${Math.round(ch.cost)} estimated for ${num(E)} kWh at ₹${ch.price.toFixed(2)}/kWh` +
        (p.budget ? ` (within your ₹${num(p.budget)} budget)` : ""),
      `${num(ch.kw)} kW ${ch.type}: about ${fmtTime(ch.time)} to charge`
    ];
    if (ch.est === "Available")
      reasons.push(`${ch.efree} charging point(s) free` +
        (ch.eage != null ? `, updated ${ch.eage} min ago` : ""));
    else if (ch.est === "Busy") reasons.push("All known points are busy right now");
    else if (ch.est === "Offline") reasons.push("Chargers reported offline");
    else reasons.push("Availability unknown: no fresh status data");
    if (s.solar) reasons.push("Solar-supported station");
    return { s, ch, score, con, reasons, cost: ch.cost, time: ch.time,
      status: ch.est, free: ch.efree, rank: 0 };
  });
  ranked.sort((a, b) => b.score - a.score || a.s.dist - b.s.dist);
  ranked.forEach((r, i) => { r.rank = i + 1; });

  const best = ranked.find(r => r.status === "Available") || ranked[0] || null;
  const confirmed = !!best && best.status === "Available";
  mark("Recommendation Agent",
    best ? `Ranked ${ranked.length} station(s); top pick ${best.s.name} (${best.score}/100).`
         : "No station matched all requirements.",
    "rank_stations()");

  let report;
  if (!best) {
    report = `No suitable station found within ${num(p.radius)} km of ${p.city}. ` +
      "Try a larger radius, a higher budget, or turn off the filters.";
  } else {
    report = `Recommended: ${best.s.name} (${best.s.city}), EcoScore ${best.score}/100.`;
    if (!confirmed)
      report += " No nearby station is confirmed available right now, so check before you travel.";
    report += "\n" + best.reasons.map(x => "- " + x).join("\n");
    if (ranked.length > 1) {
      const a = ranked[1];
      report += `\nNext best: ${a.s.name} (${a.s.dist.toFixed(1)} km, ` +
        `₹${Math.round(a.cost)}, EcoScore ${a.score}).`;
    }
  }
  return { p, E, ranked, excluded, best, confirmed, trace, report,
    weights: w, center: [lat, lon] };
}

function parseMessage(t) {
  /* Very small rule-based language understanding for the AI assistant tab. */
  const f = {};
  const pc = [...t.matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)].map(m => parseFloat(m[1]));
  if (pc.length >= 2) { f.cur = pc[0]; f.tgt = pc[1]; }
  else if (pc.length === 1) f.cur = pc[0];
  let m = t.match(/(?:₹|rs\.?\s*|inr\s*)(\d[\d,]*)/i) ||
          t.match(/(?:under|below|within|budget(?: of)?)\s*(\d[\d,]*)\s*(?:rupees|rs|inr)/i);
  if (m) f.budget = parseFloat(m[1].replace(/,/g, ""));
  m = t.match(/(\d+(?:\.\d+)?)\s*km/i);
  if (m) f.radius = parseFloat(m[1]);
  if (/solar|green|renewable|eco/i.test(t)) f.solar = true;
  if (/\bfast\b|\bdc\b|quick|rapid/i.test(t)) f.fast = true;
  const low = t.toLowerCase();
  for (const a in ALIAS) if (low.includes(a)) f.city = ALIAS[a];
  for (const c in CITIES) if (low.includes(c.toLowerCase())) f.city = c;
  return f;
}

const CHAT_HINT = "Tell me your battery %, target % and budget, for example: " +
  "Battery 25%, charge to 90%, budget ₹500 in Sivakasi.";

function cleanForm(b) {
  b = b || {};
  if (!(b.city in CITIES)) throw new Error("Unknown city.");
  const radius = Number(b.radius == null ? 25 : b.radius);
  if (!(radius > 0)) throw new Error("Radius must be above 0 km.");
  const numField = (k) => {
    const v = Number(String(b[k]).replace(/,/g, "").trim());
    if (!Number.isFinite(v)) throw new Error(k + " must be a number.");
    return v;
  };
  return { city: b.city, radius,
    budget: Math.max(0, (b.budget == null || b.budget === "") ? 0 : numField("budget")),
    cap: numField("cap"), cur: numField("cur"), tgt: numField("tgt"),
    solar: !!b.solar, fast: !!b.fast, hide: !!b.hide };
}

function chatReply(text, form) {
  const f = parseMessage(text);
  if (!("cur" in f) && !f.budget && !("city" in f))
    return { text: CHAT_HINT, small: "JavaScript rule-based mode (offline)" };
  const base = cleanForm(form);
  const p = { city: f.city || base.city, radius: f.radius || base.radius,
    budget: ("budget" in f) ? f.budget : base.budget, cap: base.cap,
    cur: ("cur" in f) ? f.cur : base.cur, tgt: ("tgt" in f) ? f.tgt : base.tgt,
    solar: !!f.solar, fast: !!f.fast, hide: false };
  const st = runAgents(p);
  return { text: st.report,
    small: `JavaScript rule-based mode · ${st.trace.length} agents ran · ` +
      `${p.city}, ${num(p.cur)}% to ${num(p.tgt)}%` };
}

function costCalc(b) {
  const cap = Number(b.cap), cur = Number(b.cur), tgt = Number(b.tgt),
        price = Number(b.price), kw = Number(b.kw);
  const E = energyNeeded(cur, tgt, cap);
  if (!(kw > 0)) throw new Error("Charger power must be above 0 kW.");
  const rows = [];
  for (const s of STATIONS) for (const c of s.chargers)
    rows.push({ n: s.name, c: s.city, t: c.type, kw: c.kw, p: c.price, cost: E * c.price });
  rows.sort((a, b2) => a.p - b2.p);
  return { E, cost: E * price, minutes: E / kw * 60, rows: rows.slice(0, 8) };
}

function availData(city, status) {
  const all = [];
  for (const s of STATIONS) for (const c of s.chargers)
    all.push([s, c, effectiveStatus(c)]);
  const counts = { Available: 0, Busy: 0, Offline: 0, Unknown: 0 };
  for (const r of all) counts[r[2].s]++;
  const rows = all
    .filter(r => (city === "All" || r[0].city === city) &&
                 (status === "All" || r[2].s === status))
    .map(([s, c, e]) => ({ station: s.name, city: s.city, type: c.type, kw: c.kw,
      price: c.price, free: e.free, total: c.total, status: e.s, age: e.age }));
  return { counts, free_total: all.reduce((a, r) => a + r[2].free, 0), rows };
}

function resimulate() {
  /* Randomise charger status, like a fresh live feed. */
  for (const s of STATIONS) for (const c of s.chargers) {
    const x = Math.random();
    if (x < .07) { c.status = "Offline"; c.free = 0; }
    else if (x < .3) { c.status = "Busy"; c.free = 0; }
    else { c.status = "Available"; c.free = 1 + Math.floor(Math.random() * c.total); }
    c.age = Math.random() < .1 ? 120 + Math.floor(Math.random() * 280)
                               : 1 + Math.floor(Math.random() * 25);
  }
  T0 = Date.now();
}

/* ============================ UI ============================ */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,
  c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtT = fmtTime;

function mapSvg(st) {
  const pts = [st.center, ...st.ranked.map(r => [r.s.lat, r.s.lon])],
        k = Math.cos(st.center[0] * Math.PI / 180);
  const rad = st.p.radius / 111,
        lats = pts.map(p => p[0]).concat([st.center[0] - rad, st.center[0] + rad]),
        lons = pts.map(p => p[1]).concat([st.center[1] - rad / k, st.center[1] + rad / k]);
  const a = Math.min(...lats), b = Math.max(...lats),
        c = Math.min(...lons), d = Math.max(...lons), Wd = 640, H = 360, pad = 28;
  const sc = Math.min((Wd - 2 * pad) / ((d - c) * k), (H - 2 * pad) / (b - a));
  const X = lo => Wd / 2 + (lo - (c + d) / 2) * k * sc,
        Y = la => H / 2 - (la - (a + b) / 2) * sc;
  const col = r => r.rank === 1 ? "var(--accent)" : r.status === "Available"
    ? "var(--f-green)" : r.status === "Busy" ? "var(--warn)" : "var(--grey)";
  let o = `<svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Map of ranked stations around ${esc(st.p.city)}" style="width:100%;height:auto;display:block;background:var(--bg);border:1px solid var(--line);border-radius:8px">`;
  o += `<circle cx="${X(st.center[1])}" cy="${Y(st.center[0])}" r="${st.p.radius / 111 * sc}" fill="var(--accent)" fill-opacity=".06" stroke="var(--accent)" stroke-opacity=".5" stroke-dasharray="4 4"/>`;
  o += `<rect x="${X(st.center[1]) - 6}" y="${Y(st.center[0]) - 6}" width="12" height="12" fill="var(--ink)" transform="rotate(45 ${X(st.center[1])} ${Y(st.center[0])})"/><text x="${X(st.center[1]) + 11}" y="${Y(st.center[0]) + 4}" font-size="11" fill="var(--ink)">You</text>`;
  st.ranked.slice().reverse().forEach(r => { const x = X(r.s.lon), y = Y(r.s.lat);
    o += `<g><title>#${r.rank} ${esc(r.s.name)}: ${r.s.dist.toFixed(1)} km, ₹${Math.round(r.cost)}, ${r.status}</title><circle cx="${x}" cy="${y}" r="${r.rank === 1 ? 13 : 10}" fill="${col(r)}" stroke="var(--surface)" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${r.rank > 9 ? 9 : 11}" font-weight="600" fill="var(--surface)">${r.rank}</text></g>`; });
  o += `<text x="${Wd - 10}" y="${H - 10}" text-anchor="end" font-size="11" fill="var(--muted)">Circle = ${st.p.radius} km search radius</text></svg>`;
  return o + `<div class="legend"><span><i style="background:var(--accent)"></i>Best match</span><span><i style="background:var(--f-green)"></i>Available</span><span><i style="background:var(--warn)"></i>Busy</span><span><i style="background:var(--grey)"></i>Offline or unknown</span></div>`;
}
function barsSvg(st) {
  const items = st.ranked.slice(0, 8), rowH = 30, Wd = 640,
        H = items.length * rowH + 8, lx = 190, max = 100, sc = (Wd - lx - 40) / max;
  const cols = { distance: "var(--f-dist)", cost: "var(--f-cost)",
    availability: "var(--f-avail)", renewable: "var(--f-green)" };
  let o = `<svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="EcoScore breakdown by factor for the top ${items.length} stations" style="width:100%;height:auto;display:block">`;
  items.forEach((r, i) => { const y = i * rowH + 4; let x = lx;
    o += `<text x="${lx - 8}" y="${y + 16}" text-anchor="end" font-size="12" fill="var(--ink)">#${r.rank} ${esc(r.s.name.length > 22 ? r.s.name.slice(0, 21) + "…" : r.s.name)}</text>`;
    ["distance", "cost", "availability", "renewable"].forEach(f => {
      const wv = r.con[f] * sc;
      if (wv > 0.5) o += `<rect x="${x}" y="${y + 4}" width="${wv}" height="18" fill="${cols[f]}"/>`;
      x += wv; });
    o += `<text x="${x + 6}" y="${y + 17}" font-size="12" font-weight="600" fill="var(--ink)">${r.score}</text>`; });
  o += "</svg>";
  return o + `<div class="legend"><span><i style="background:var(--f-dist)"></i>Distance ${Math.round(st.weights.distance * 100)}%</span><span><i style="background:var(--f-cost)"></i>Cost ${Math.round(st.weights.cost * 100)}%</span><span><i style="background:var(--f-avail)"></i>Availability ${Math.round(st.weights.availability * 100)}%</span><span><i style="background:var(--f-green)"></i>Renewable ${Math.round(st.weights.renewable * 100)}%</span></div>`;
}
function cardHtml(r, best) {
  return `<article class="card${best ? " best" : ""}"><div class="score">${Math.round(r.score)}<small>/100</small></div><span class="rank">${best ? "BEST MATCH" : "#" + r.rank}</span><h3>${esc(r.s.name)}</h3><div class="where">${esc(r.s.city)} · ${esc(r.s.op)}</div>
  <div class="nums"><div><small>Distance</small><b>${r.s.dist.toFixed(1)} km</b></div><div><small>Est. cost</small><b>₹${Math.round(r.cost)}</b></div><div><small>Time</small><b>${fmtT(r.time)}</b></div></div>
  <span class="tag ${r.status}">${r.status}</span>${r.s.solar ? '<span class="tag">Solar</span>' : '<span class="tag grid">Grid only</span>'}<span class="tag grid">${r.ch.kw} kW ${esc(r.ch.type)}</span>
  <ul class="why">${r.reasons.slice(0, 5).map(x => `<li>${esc(x)}</li>`).join("")}</ul></article>`;
}
function resultsHtml(st) {
  if (!st.ranked.length)
    return `<p class="empty">${esc(st.report)}</p>${st.excluded.length ? `<div class="panel"><b>Why stations were excluded</b><ul class="why">${st.excluded.map(e => `<li>${esc(e[0])}: ${esc(e[1])}</li>`).join("")}</ul></div>` : ""}`;
  const b = st.best;
  let h = `<div class="kpis"><div class="kpi"><small>Best station</small><b>${esc(b.s.name)}</b></div><div class="kpi"><small>EcoScore</small><b>${b.score}/100</b></div><div class="kpi"><small>Estimated cost</small><b>₹${Math.round(b.cost)}</b></div><div class="kpi"><small>Energy needed</small><b>${st.E} kWh</b></div></div>`;
  if (!st.confirmed)
    h += `<div class="note">No nearby station is confirmed available right now. Showing the closest match. Check before you travel.</div>`;
  h += `<h2 class="sec">Top matches</h2><div class="cards">${st.ranked.slice(0, 3).map(r => cardHtml(r, r === b)).join("")}</div>`;
  h += `<div class="two"><div><h2 class="sec">Map</h2>${mapSvg(st)}</div><div><h2 class="sec">EcoScore breakdown</h2>${barsSvg(st)}</div></div>`;
  h += `<h2 class="sec">All ranked stations</h2><div class="panel scroll"><table><thead><tr><th>#</th><th>Station</th><th>City</th><th>km</th><th>Charger</th><th>Cost ₹</th><th>Time</th><th>Status</th><th>Score</th></tr></thead><tbody>${st.ranked.map(r => `<tr><td data-label="#">${r.rank}</td><td data-label="Station">${esc(r.s.name)}</td><td data-label="City">${esc(r.s.city)}</td><td data-label="Distance">${r.s.dist.toFixed(1)} km</td><td data-label="Charger">${r.ch.kw} kW ${esc(r.ch.type)}</td><td data-label="Cost">₹${Math.round(r.cost)}</td><td data-label="Time">${fmtT(r.time)}</td><td data-label="Status">${r.status}</td><td data-label="Score">${r.score}</td></tr>`).join("")}</tbody></table></div>`;
  if (st.excluded.length)
    h += `<details style="margin-top:12px"><summary>${st.excluded.length} station(s) excluded and why</summary><ul class="why">${st.excluded.map(e => `<li>${esc(e[0])}: ${esc(e[1])}</li>`).join("")}</ul></details>`;
  h += `<h2 class="sec">Agent execution summary</h2><div class="trace">${st.trace.map(t => `<div><b>${t.agent}</b><small>${esc(t.tools)}</small><p>${esc(t.summary)}</p></div>`).join("")}</div>`;
  return h;
}

const errBox = e => `<div class="note" style="background:var(--badbg);color:var(--bad)">${esc(e.message)}</div>`;
function readForm() {
  return { city: $("city").value, radius: +$("radius").value,
    budget: +$("budget").value || 0, cap: +$("cap").value,
    cur: +$("cur").value, tgt: +$("tgt").value,
    solar: $("solar").checked, fast: $("fast").checked, hide: $("hide").checked };
}
function doFind() {
  try { $("results").innerHTML = resultsHtml(runAgents(cleanForm(readForm()))); }
  catch (e) { $("results").innerHTML = errBox(e); }
}
function addMsg(cls, text, small) {
  const d = document.createElement("div");
  d.className = "msg " + cls; d.textContent = text;
  if (small) { const s = document.createElement("small"); s.textContent = small; d.appendChild(s); }
  $("chat").appendChild(d); d.scrollIntoView({ block: "nearest" });
}
function ask(text) {
  text = text.trim(); if (!text) return;
  addMsg("user", text);
  try { const j = chatReply(text, readForm()); addMsg("bot", j.text, j.small); }
  catch (e) { addMsg("bot", "Check the numbers: " + e.message); }
}
function doCost() {
  const o = $("c-out");
  try {
    const j = costCalc({ cap: +$("c-cap").value, cur: +$("c-cur").value,
      tgt: +$("c-tgt").value, price: +$("c-price").value, kw: +$("c-kw").value });
    o.innerHTML = `<div class="kpis"><div class="kpi"><small>Energy needed</small><b>${j.E} kWh</b></div><div class="kpi"><small>Estimated cost</small><b>₹${Math.round(j.cost).toLocaleString("en-IN")}</b></div><div class="kpi"><small>Charging time</small><b>${fmtT(j.minutes)}</b></div></div><p class="lead">Constant-power estimate. Real charging slows near 100%, and bills can add taxes and idle fees.</p><h2 class="sec">Cheapest chargers in the sample data</h2><div class="panel scroll"><table><thead><tr><th>Station</th><th>City</th><th>Type</th><th>kW</th><th>₹/kWh</th><th>Cost for this charge</th></tr></thead><tbody>${j.rows.map(r => `<tr><td data-label="Station">${esc(r.n)}</td><td data-label="City">${esc(r.c)}</td><td data-label="Type">${esc(r.t)}</td><td data-label="Power">${r.kw} kW</td><td data-label="Price">₹${r.p.toFixed(2)}/kWh</td><td data-label="Cost">₹${Math.round(r.cost)}</td></tr>`).join("")}</tbody></table></div>`;
  } catch (e) { o.innerHTML = errBox(e); }
}
function doAvail() {
  try {
    const j = availData($("a-city").value, $("a-status").value), k = j.counts;
    $("a-out").innerHTML = `<div class="kpis"><div class="kpi"><small>Free points (fresh)</small><b>${j.free_total}</b></div><div class="kpi"><small>Available chargers</small><b>${k.Available}</b></div><div class="kpi"><small>Busy</small><b>${k.Busy}</b></div><div class="kpi"><small>Offline</small><b>${k.Offline}</b></div><div class="kpi"><small>Unknown or stale</small><b>${k.Unknown}</b></div></div>
  <h2 class="sec">Chargers (${j.rows.length})</h2><div class="panel scroll"><table><thead><tr><th>Station</th><th>City</th><th>Type</th><th>kW</th><th>₹/kWh</th><th>Free / total</th><th>Status</th><th>Age</th></tr></thead><tbody>${j.rows.map(r => `<tr><td data-label="Station">${esc(r.station)}</td><td data-label="City">${esc(r.city)}</td><td data-label="Type">${esc(r.type)}</td><td data-label="Power">${r.kw} kW</td><td data-label="Price">₹${r.price.toFixed(2)}/kWh</td><td data-label="Free / total">${r.free} / ${r.total}</td><td data-label="Status"><span class="tag ${r.status}">${r.status}</span></td><td data-label="Age">${r.age == null ? "—" : r.age + " min"}</td></tr>`).join("")}</tbody></table></div>`;
  } catch (e) { $("a-out").innerHTML = errBox(e); }
}

const VIEWS = ["find", "assistant", "cost", "availability"];
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "find";
  VIEWS.forEach(x => { $(x).hidden = x !== v; });
  [...$("nav").children].forEach(a => {
    if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (v === "cost") doCost();
  if (v === "availability") doAvail();
}

$("examples").onclick = e => { const b = e.target.closest("button"); if (b) ask(EXAMPLES[+b.dataset.i]); };
$("radius").oninput = () => $("o-radius").textContent = $("radius").value + " km";
$("cur").oninput = () => $("o-cur").textContent = $("cur").value + "%";
$("tgt").oninput = () => $("o-tgt").textContent = $("tgt").value + "%";
$("run").onclick = doFind;
$("form").addEventListener("submit", e => { e.preventDefault(); doFind(); });
$("send").onclick = () => { ask($("chatin").value); $("chatin").value = ""; };
$("chatform").addEventListener("submit", e => { e.preventDefault(); $("send").click(); });
["c-cap", "c-cur", "c-tgt", "c-price", "c-kw"].forEach(i => $(i).oninput = doCost);
$("a-city").onchange = doAvail;
$("a-status").onchange = doAvail;
$("resim").onclick = () => { resimulate(); doAvail(); };
window.addEventListener("hashchange", route);

(function init() {
  $("city").innerHTML = Object.keys(CITIES).map(c => `<option>${esc(c)}</option>`).join("");
  $("city").value = "Sivakasi";
  const stationCities = [...new Set(STATIONS.map(s => s.city))].sort();
  $("a-city").innerHTML = "<option>All</option>" +
    stationCities.map(c => `<option>${esc(c)}</option>`).join("");
  $("examples").innerHTML = EXAMPLES.map((t, i) =>
    `<button class="ghost" data-i="${i}">${esc(t.length > 58 ? t.slice(0, 57) + "…" : t)}</button>`).join("");
  addMsg("bot", "Hi! Tell me your battery level, target and budget, and I'll find a good charging station.",
    "JavaScript rule-based mode (offline)");
  route(); doFind();
})();
