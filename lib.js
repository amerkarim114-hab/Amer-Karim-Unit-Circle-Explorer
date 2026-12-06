(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CircleLib = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var PI = Math.PI;
  function rad(d) { return d * PI / 180; }
  function deg(r) { return r * 180 / PI; }
  function norm(d) { return ((d % 360) + 360) % 360; }
  function clean(v) { return Math.abs(v) < 1e-12 ? 0 : v; }
  function point(d) { var r = rad(d); return { x: clean(Math.cos(r)), y: clean(Math.sin(r)) }; }
  function quadrant(d) {
    var n = norm(d);
    if (n % 90 === 0) return 0;
    return Math.floor(n / 90) + 1;
  }
  function signs(d) {
    var p = point(d);
    return { sin: p.y > 0 ? '+' : (p.y < 0 ? '−' : '0'), cos: p.x > 0 ? '+' : (p.x < 0 ? '−' : '0') };
  }
  function info(d) {
    var p = point(d);
    return {
      deg: norm(d), rad: rad(norm(d)), cos: p.x, sin: p.y,
      tan: Math.abs(p.x) < 1e-12 ? null : clean(p.y / p.x),
      quadrant: quadrant(d), signs: signs(d)
    };
  }
  // angles in [0,360) where sin = k or cos = k
  function anglesFor(fn, k) {
    if (k < -1 || k > 1) return [];
    var base = fn === 'sin' ? deg(Math.asin(k)) : deg(Math.acos(k));
    var other = fn === 'sin' ? 180 - base : 360 - base;
    var out = [norm(base), norm(other)].map(function (v) { return Math.round(v * 1e9) / 1e9; });
    return out[0] === out[1] ? [out[0]] : out.sort(function (a, b) { return a - b; });
  }
  // sample y = sin/cos over [0, 360] for a plot
  function sample(fn, steps) {
    var out = [];
    for (var i = 0; i <= steps; i++) {
      var d = 360 * i / steps;
      out.push({ d: d, v: fn === 'sin' ? Math.sin(rad(d)) : Math.cos(rad(d)) });
    }
    return out;
  }
  function identityCheck(d) {
    var p = point(d);
    return { value: p.x * p.x + p.y * p.y };
  }
  return { rad: rad, deg: deg, norm: norm, point: point, quadrant: quadrant, signs: signs, info: info, anglesFor: anglesFor, sample: sample, identityCheck: identityCheck };
});
