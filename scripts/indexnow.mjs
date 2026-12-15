// IndexNow 제출: 라이브 사이트맵 URL을 네이버·빙 등 참여 검색엔진에 알립니다.
// 사용: node scripts/indexnow.mjs [최대개수]  (기본 전체, 최신 글 우선)
// 키 파일은 public/<key>.txt 로 이미 공개되어 있습니다.
const SITE = 'https://gajun.kr';
const KEY = '04797a5b21b521a0c4ff6cf0818338fb';
const limit = Number(process.argv[2] || 10000);

const xml = await (await fetch(SITE + '/sitemap.xml')).text();
const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .map((m) => ({ url: m[1], lastmod: m[2] || '' }));
const seen = new Set();
const urlList = entries
  .filter((e) => !seen.has(e.url) && seen.add(e.url))
  .sort((a, b) => b.lastmod.localeCompare(a.lastmod))
  .slice(0, limit)
  .map((e) => e.url);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'gajun.kr', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log('IndexNow', res.status, 'submitted', urlList.length, 'of', entries.length);
if (![200, 202].includes(res.status)) {
  console.log(await res.text());
  process.exit(1);
}
