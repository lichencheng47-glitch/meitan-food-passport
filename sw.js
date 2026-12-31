/* 湄潭 · 廿四味 — service worker (offline shell) */
const VERSION = 'meitan-v4';
const CORE = [
  "./",
  "index.html",
  "styles.css",
  "data.js",
  "app.js",
  "manifest.webmanifest",
  "assets/areas/binjiang-chaxiang.jpg",
  "assets/areas/diaoqiao-1.jpg",
  "assets/areas/fangyuanhui-mall.jpg",
  "assets/areas/fangyuanhui-night.jpg",
  "assets/areas/fengjiayuanzi.jpg",
  "assets/areas/laochengqu-1.jpg",
  "assets/areas/laochengqu-2.jpg",
  "assets/areas/mingchengwaitan-1.jpg",
  "assets/areas/mingchengwaitan-2.jpg",
  "assets/areas/shengshimingcheng-shops.jpg",
  "assets/areas/xiaonanjie-1.jpg",
  "assets/areas/zhedananlu-1.jpg",
  "assets/food/01-xiaodoufu.jpg",
  "assets/food/02-yangroufen.jpg",
  "assets/food/03-danbaoyangyu.jpg",
  "assets/food/04-tihuanuomifan.jpg",
  "assets/food/05-kaoshaopi.jpg",
  "assets/food/06-zhadoufuyuan.jpg",
  "assets/food/07-lianaidoufu.jpg",
  "assets/food/08-yangrouchuan.jpg",
  "assets/food/09-qingcainiurou.jpg",
  "assets/food/10-laopopochaoyangyu.jpg",
  "assets/food/11-kaozhuti.jpg",
  "assets/food/12-kaoruchuan.jpg",
  "assets/food/13-sanxianfen.jpg",
  "assets/food/14-guokui.jpg",
  "assets/food/15-qiaotouchoudoufu.jpg",
  "assets/food/16-lunxiangguotiejiao.jpg",
  "assets/food/17-qiandouyuan.jpg",
  "assets/food/18-qiaopopohuoguo.jpg",
  "assets/food/19-fangyuanhui-kaomipi.jpg",
  "assets/food/20-fangyuanhui-choudoufu.jpg",
  "assets/food/21-diaoqiao-laoyang.jpg",
  "assets/food/22-fengjiayuanzi-yajiaoban.jpg",
  "assets/food/23-qiqilalu.jpg",
  "assets/food/24-mengjiachangwangmian.jpg",
  "assets/icons/favicon.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/shops/laozou-counter.jpg",
  "assets/shops/waguan-store.jpg"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => { caches.open(VERSION).then(c => c.put(e.request, res.clone())); return res; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(res => { if (res && res.status === 200) caches.open(VERSION).then(c => c.put(e.request, res.clone())); return res; }).catch(() => cached)));
});
