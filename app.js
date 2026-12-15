const $ = s => document.querySelector(s);
const app = document.querySelector('.app-shell');
const contacts = [
  {id:'elena',name:'Elena',initials:'EL',color:'linear-gradient(145deg,#f3a56e,#9a5c9e)',status:'online',preview:'Perfetto, ci sentiamo dopo!',time:'17:42',unread:2},
  {id:'marco',name:'Marco',initials:'MR',color:'linear-gradient(145deg,#4ca6b8,#315caa)',status:'ultimo accesso di recente',preview:'Hai visto il messaggio?',time:'16:18',unread:0},
  {id:'team',name:'Gruppo amici',initials:'GA',color:'linear-gradient(145deg,#5b9c77,#287b9c)',status:'5 membri',preview:'Luca: A che ora?',time:'Ieri',unread:0},
  {id:'sara',name:'Sara',initials:'SA',color:'linear-gradient(145deg,#bd79a6,#6658b9)',status:'online',preview:'Grazie! 💙',time:'Lun',unread:0}
];
const history = {
  elena:[['them','Ciao! Come va?','17:38'],['mine','Tutto bene, grazie! Tu?','17:39'],['them','Perfetto, ci sentiamo dopo!','17:42']],
  marco:[['them','Hai visto il messaggio?','16:18'],['mine','Sì, lo controllo tra poco.','16:20']],
  team:[['them','Luca: A che ora?','Ieri'],['mine','Per me va bene alle 18!','Ieri']],
  sara:[['them','Grazie! 💙','Lun']]
};
let active='elena', view='chats', filter='all';
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2400)}
function avatar(c,extra=''){return `<div class="avatar ${extra}" style="background:${c.color}">${c.initials}</div>`}
function renderList(){
 const q=$('#searchInput').value.toLowerCase();
 const filtered=contacts.filter(c=>(filter!=='unread'||c.unread)&&(`${c.name} ${c.preview}`.toLowerCase().includes(q)));
 $('#listContent').innerHTML=filtered.length?filtered.map(c=>`<button class="chat-item ${c.id===active?'active':''}" data-id="${c.id}">${avatar(c)}<span class="chat-copy"><span class="chat-line"><strong>${c.name}</strong><time>${c.time}</time></span><span class="preview">${c.preview}</span></span>${c.unread?`<span class="unread">${c.unread}</span>`:''}</button>`).join(''):'<div class="empty-state"><strong>Nessun risultato</strong>Prova con un altro nome.</div>';
 document.querySelectorAll('.chat-item').forEach(b=>b.addEventListener('click',()=>selectChat(b.dataset.id)));
}
function renderMessages(){
 const c=contacts.find(x=>x.id===active);
 $('#activeName').textContent=c.name;$('#activeAvatar').textContent=c.initials;$('#activeAvatar').style.background=c.color;
 $('#activeStatus').textContent=c.status;$('#detailName').textContent=c.name;$('#detailAvatar').textContent=c.initials;$('#detailAvatar').style.background=c.color;
 $('#messages').innerHTML=`<div class="day-label">OGGI</div>`+(history[active]||[]).map(m=>`<div class="bubble ${m[0]==='mine'?'mine':''}">${escapeHtml(m[1])}<time>${m[2]}</time></div>`).join('');
 $('#messages').scrollTop=$('#messages').scrollHeight;
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function selectChat(id){active=id;contacts.find(c=>c.id===id).unread=0;renderList();renderMessages();app.classList.add('chat-open');view='chats';document.querySelectorAll('.rail-btn').forEach(b=>b.classList.toggle('active',b.dataset.view==='chats'))}
function showView(v){
 view=v;app.classList.remove('chat-open');$('#detailsPanel').classList.remove('open');
 const titles={chats:'Messaggi',contacts:'Contatti',calls:'Chiamate',settings:'Impostazioni'};$('#panelTitle').textContent=titles[v]||'Messaggi';
 if(v==='chats'){renderList();return}
 const content=$('#listContent');
 if(v==='contacts')content.innerHTML=contacts.map(c=>`<button class="contact-item" data-id="${c.id}">${avatar(c)}<span class="chat-copy"><strong>${c.name}</strong><span class="preview">${c.status}</span></span></button>`).join('');
 if(v==='calls')content.innerHTML='<div class="empty-state"><strong>Nessuna chiamata recente</strong>Le chiamate audio e video saranno collegate in una prossima versione.</div>';
 if(v==='settings')content.innerHTML='<div class="empty-state"><strong>Impostazioni</strong><p>Profilo · Notifiche · Privacy · Aspetto</p><p>ID demo: ZG-7K2P9</p></div>';
 content.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>selectChat(b.dataset.id)));
}
$('#messageForm').addEventListener('submit',e=>{e.preventDefault();const input=$('#messageInput'),value=input.value.trim();if(!value)return;history[active].push(['mine',value,new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})]);const c=contacts.find(x=>x.id===active);c.preview=value;c.time='Ora';input.value='';renderMessages();renderList()});
$('#searchInput').addEventListener('input',renderList);
document.querySelectorAll('.filter-chip').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('selected',x===b));renderList()}));
document.querySelectorAll('.rail-btn[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$('#detailsBtn').addEventListener('click',()=>$('#detailsPanel').classList.toggle('open'));
$('#closeDetails').addEventListener('click',()=>$('#detailsPanel').classList.remove('open'));
$('#audioCall').addEventListener('click',()=>toast('Chiamate audio: da collegare nella fase WebRTC.'));
$('#videoCall').addEventListener('click',()=>toast('Videochiamate: da collegare nella fase WebRTC.'));
$('#attachBtn').addEventListener('click',()=>toast('Invio allegati: in arrivo.'));
$('#emojiBtn').addEventListener('click',()=>{$('#messageInput').value+=' 😊';$('#messageInput').focus()});
$('#newChatBtn').addEventListener('click',()=>{showView('contacts');toast('Scegli un contatto per aprire una chat.')});
$('#railProfile').addEventListener('click',()=>showView('settings'));
renderList();renderMessages();
