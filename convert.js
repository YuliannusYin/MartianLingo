/* 火星文转换引擎
 * convert(text, level) → string
 * 依赖 dict.js 提供的 CHARS / DECOR_* 全局变量
 */

var LEVELS = {
  light:    { p: 0.40, techs: ['x', 'f'],          decorate: false },
  standard: { p: 0.75, techs: ['y', 'x', 'f', 'd'], decorate: false },
  heavy:    { p: 1.00, techs: ['y', 'x', 'f', 'd'], decorate: true  }
};

function pickOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/* 汇总某字在指定手法下的全部候选（去重） */
function collectVariants(entry, techs) {
  var seen = {};
  var out = [];
  for (var i = 0; i < techs.length; i++) {
    var bucket = entry[techs[i]];
    if (!bucket) continue;
    for (var j = 0; j < bucket.length; j++) {
      var v = bucket[j];
      if (!seen[v]) { seen[v] = true; out.push(v); }
    }
  }
  return out;
}

/* 重度档装饰：句首/句尾 + 标点后随机加符号 */
function decorate(s) {
  var r = s;
  if (Math.random() < 0.6) r = pickOf(DECOR_PRE) + r;
  if (Math.random() < 0.6) r = r + pickOf(DECOR_SUF);
  return r.replace(/([，。！？、])/g, function (m) {
    return Math.random() < 0.3 ? m + pickOf(DECOR_MID) : m;
  });
}

function convert(text, level) {
  var cfg = LEVELS[level] || LEVELS.standard;
  var chars = Array.from(text);
  var out = '';
  var i = 0;

  while (i < chars.length) {
    /* 单字查典，未收录字符原样保留 */
    var ch = chars[i];
    var entry = CHARS[ch];
    if (entry && Math.random() < cfg.p) {
      var vs = collectVariants(entry, cfg.techs);
      out += vs.length ? pickOf(vs) : ch;
    } else {
      out += ch;
    }
    i += 1;
  }

  return cfg.decorate ? decorate(out) : out;
}
