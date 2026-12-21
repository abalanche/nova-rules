// node check.js : rules.json이 앱의 검사(www/js/08c-rules.js의 rulesOk)에 맞는지 미리 봅니다.
const fs = require('fs');
const j = JSON.parse(fs.readFileSync(__dirname + '/rules.json', 'utf8'));
const bad = [], BAD = /(전화|문자|보내|걸어|카톡|송금|이체|결제)/, seen = new Set();
if (j.v !== 1) bad.push('v는 1이어야 해요');
if (!Array.isArray(j.rules) || j.rules.length > 800) bad.push('rules는 800개까지인 목록이어야 해요');
(j.rules || []).forEach((r, i) => {
  const at = `#${i + 1} ${JSON.stringify(r)}`;
  if (!['same', 'word', 'end'].includes(r.t)) bad.push(at + ': t는 same/word/end');
  if (typeof r.a !== 'string' || !r.a.trim() || r.a.length > 40) bad.push(at + ': a는 1~40자');
  if (typeof r.b !== 'string' || r.b.length > 60) bad.push(at + ': b는 60자까지');
  if (r.need != null && !['item', 'task', 'event', 'note'].includes(r.need)) bad.push(at + ': need가 이상해요');
  if (BAD.test(r.b || '') && !BAD.test(r.a || '')) bad.push(at + ': b에 전화·문자 같은 말이 생겨요');
  if (/\d{2,4}-\d{3,4}-\d{4}/.test(r.a + r.b)) bad.push(at + ': 전화번호처럼 보여요');
  const k = r.t + '|' + r.a; if (seen.has(k)) bad.push(at + ': 같은 규칙이 또 있어요'); seen.add(k);
});
if (bad.length) { console.log('고칠 것:\n' + bad.join('\n')); process.exit(1); }
console.log(`좋아요: 규칙 ${j.rules.length}개 (${j.date})`);
