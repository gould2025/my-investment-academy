const CACHE_NAME = 'ia-cache-v1';
const ASSETS = [
  'index.html','starter-course.html','advanced-course.html','lesson.html','blog.html',
  'css/style.css','js/script.js','js/blog.js','assets/logo.svg','assets/favicon.svg','brand-guide.html','manifest.webmanifest'
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=> k!==CACHE_NAME && caches.delete(k)))));
});
self.addEventListener('fetch', e=>{
  e.respondWith(
    caches.match(e.request).then(r=> r || fetch(e.request).catch(()=> caches.match('index.html')) )
  );
});