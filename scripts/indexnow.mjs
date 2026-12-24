// Submit every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver…).
// Usage after a deploy:  npm run indexnow
const HOST = "www.myeyelevelhicksville.com";
const KEY = "fca5cfa07af596173069ae1227d1c8c5"; // served at /<KEY>.txt from public/

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) throw new Error("No URLs found in sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs → HTTP ${res.status}`);
