
// Blog storage keys
const BLOG_KEY = 'ia:blog:posts';
const BLOG_REQ_KEY = 'ia:blog:requests';

function loadPosts(){ try{ return JSON.parse(localStorage.getItem(BLOG_KEY)||'[]'); }catch(e){ return []; } }
function savePosts(arr){ localStorage.setItem(BLOG_KEY, JSON.stringify(arr)); }

function renderPosts(){
  const posts = loadPosts().sort((a,b)=> new Date(b.date)-new Date(a.date));
  const wrap = document.getElementById('posts');
  wrap.innerHTML='';
  if(posts.length===0){
    const card = document.createElement('div');
    card.className = 'post-card';
    card.innerHTML = '<p>No posts yet. Click "AI: Request New Post" to create a request, or Import posts JSON I send you.</p>';
    wrap.appendChild(card);
    return;
  }
  posts.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'post-card';
    card.innerHTML = `
      <h3>${p.title}</h3>
      <div class="post-meta">${new Date(p.date).toLocaleDateString()} • ${p.category} • by ${p.author||'Investment Academy'}</div>
      <div class="post-content">${p.content}</div>
    `;
    wrap.appendChild(card);
  });
}

function loadRequests(){ try{ return JSON.parse(localStorage.getItem(BLOG_REQ_KEY)||'[]'); }catch(e){ return []; } }
function saveRequests(arr){ localStorage.setItem(BLOG_REQ_KEY, JSON.stringify(arr)); }

function exportRequests(){
  const reqs = loadRequests();
  if(reqs.length===0){ alert('No saved requests yet.'); return; }
  const blob = new Blob([JSON.stringify(reqs, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'investment-academy-blog-requests.json';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

function openRequestModal(show=true){
  document.getElementById('requestModal').style.display = show ? 'block' : 'none';
}

function saveRequest(){
  const req = {
    id: 'req_' + Date.now(),
    topic: document.getElementById('reqTopic').value.trim(),
    category: document.getElementById('reqCategory').value,
    tone: document.getElementById('reqTone').value,
    length: document.getElementById('reqLength').value,
    due: document.getElementById('reqDue').value,
    refs: document.getElementById('reqRefs').value.trim(),
    notes: document.getElementById('reqNotes').value.trim(),
    created_at: new Date().toISOString()
  };
  if(!req.topic){ alert('Please enter a topic.'); return; }
  const arr = loadRequests(); arr.push(req); saveRequests(arr);
  document.getElementById('reqSavedMsg').style.display = 'block';
  setTimeout(()=>{ document.getElementById('reqSavedMsg').style.display = 'none'; openRequestModal(false); }, 1000);
  // clear fields
  ['reqTopic','reqRefs','reqNotes'].forEach(id=> document.getElementById(id).value='');
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderPosts();
  const reqBtn = document.getElementById('btnRequestAI');
  const expBtn = document.getElementById('btnExportRequests');
  const clrBtn = document.getElementById('btnClearBlog');
  if(reqBtn) reqBtn.addEventListener('click', ()=> openRequestModal(true));
  if(expBtn) expBtn.addEventListener('click', exportRequests);
  if(clrBtn) clrBtn.addEventListener('click', ()=>{ if(confirm('Clear ALL posts?')){ localStorage.removeItem(BLOG_KEY); renderPosts(); } });
  const cancel = document.getElementById('btnCancelReq');
  const save = document.getElementById('btnSaveReq');
  if(cancel) cancel.addEventListener('click', ()=> openRequestModal(false));
  if(save) save.addEventListener('click', saveRequest);
});
