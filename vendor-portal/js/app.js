const $=id=>document.getElementById(id), money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const seed={
 services:[{id:1,name:'Food Catering',category:'Catering',price:500,unit:'per person',available:true},{id:2,name:'Stage Decoration',category:'Decoration',price:25000,unit:'per event',available:true},{id:3,name:'Event Photography',category:'Photography',price:15000,unit:'per event',available:false}],
 enquiries:[{id:1,customer:'Ravi Kumar',event:'Corporate Meet',date:'2027-01-18',location:'Vijayawada',need:'Catering for 150 people',quote:0,status:'New'},{id:2,customer:'Sri Lakshmi',event:'Wedding Reception',date:'2027-01-24',location:'Gannavaram',need:'Stage decoration',quote:25000,status:'Quoted'},{id:3,customer:'NTR Event Association',event:'Annual Gathering',date:'2027-02-02',location:'Vijayawada',need:'Sound & lighting',quote:42000,status:'Accepted'}],
 bookings:[{id:'AV-1001',event:'Corporate Meet',customer:'Ravi Kumar',date:'2027-01-18',amount:35000,paid:15000,status:'Confirmed'},{id:'AV-1002',event:'Wedding Reception',customer:'Sri Lakshmi',date:'2027-01-24',amount:85000,paid:62500,status:'Confirmed'}],
 payments:[{id:'TXN-8021',booking:'AV-1001',date:'2027-01-10',method:'UPI',amount:15000},{id:'TXN-8017',booking:'AV-1002',date:'2027-01-08',method:'Bank Transfer',amount:62500}],
 notifications:[{id:1,title:'New customer enquiry received',detail:'Corporate Meet · Ravi Kumar',time:'Today · 10:20 AM',read:false},{id:2,title:'Quotation accepted',detail:'Annual Gathering · NTR Event Association',time:'Yesterday',read:false},{id:3,title:'Vendor profile verified',detail:'Your submitted profile was approved.',time:'5 days ago',read:true}],
 reviews:[{id:1,customer:'Ravi Kumar',event:'Corporate Meet',stars:5,text:'Excellent coordination and timely service.',reply:''},{id:2,customer:'Sri Lakshmi',event:'Wedding Reception',stars:5,text:'Decoration team was professional and helpful.',reply:''}],
 tickets:[{id:'SUP-204',category:'Payment clarification',desc:'Need clarification about payment settlement.',date:'2027-01-09',status:'Under Review'}],
 calendar:{'2027-01-18':'booked','2027-01-24':'booked','2027-01-05':'available','2027-01-06':'available'}
};
let data;
try{
 const savedData=JSON.parse(localStorage.getItem('aimarkvent_vendor_demo_v2'));
 const base=(typeof structuredClone==='function'?structuredClone(seed):JSON.parse(JSON.stringify(seed)));
 data=savedData&&typeof savedData==='object'?Object.assign(base,savedData):base;
}catch(e){data=JSON.parse(JSON.stringify(seed))}
['services','enquiries','bookings','payments','notifications','reviews','tickets'].forEach(k=>{if(!Array.isArray(data[k]))data[k]=[]});
if(!data.calendar||typeof data.calendar!=='object')data.calendar={};
let month=new Date(2027,0,1),activity=[];
function save(){localStorage.setItem('aimarkvent_vendor_demo_v2',JSON.stringify(data));renderAll()}
function toast(msg){let t=$('toast');t.textContent=msg;t.style.display='block';clearTimeout(window._toast);window._toast=setTimeout(()=>t.style.display='none',2800)}
function go(id){if(!document.getElementById(id))return;document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===id));let b=document.querySelector('[data-view="'+id+'"]');if($('crumb'))$('crumb').textContent=b?b.textContent.trim():'Dashboard';if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);renderAll();window.scrollTo({top:0,behavior:'smooth'})}
function applyVendorHash(){const h=(location.hash||'').replace(/^#/,'');if(h&&document.querySelector('.view#'+h))go(h)}
window.addEventListener('hashchange',applyVendorHash);
window.addEventListener('DOMContentLoaded',applyVendorHash);
document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view)));
function addActivity(title,detail){activity.unshift({title,detail});activity=activity.slice(0,6)}
function pill(status){let c=['Approved','Paid','Confirmed','Accepted','Resolved','Available'].includes(status)?'green':['New','Pending','Quoted','Under Review','Booked'].includes(status)?'amber':['Rejected','Cancelled','Unavailable','Open'].includes(status)?'red':'';return '<span class="pill '+c+'">'+status+'</span>'}
function fmtDate(d){if(!d)return '—';return new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
function renderDashboard(){
 $('statEnquiries').textContent=data.enquiries.length;$('statQuotes').textContent=data.enquiries.filter(x=>x.quote>0).length;$('statBookings').textContent=data.bookings.filter(x=>x.status==='Confirmed').length;
 let pending=data.bookings.reduce((s,b)=>s+Math.max(0,b.amount-b.paid),0);$('statPending').textContent=money(pending);
 $('dashEnquiries').innerHTML=data.enquiries.slice(0,4).map(e=>`<tr><td><b>${esc(e.customer)}</b><br><span class="muted">${esc(e.event)}</span></td><td>${fmtDate(e.date)}</td><td>${esc(e.need)}</td><td>${pill(e.status)}</td></tr>`).join('')||'<tr><td colspan="4" class="empty">No enquiries yet.</td></tr>';
 $('dashBookings').innerHTML=data.bookings.slice(0,4).map(b=>`<tr><td>${esc(b.event)}</td><td>${esc(b.customer)}</td><td>${fmtDate(b.date)}</td><td>${money(b.amount)}</td><td>${pill(b.status)}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">No bookings yet.</td></tr>';
 $('activityList').innerHTML=activity.length?activity.map(a=>`<div class="activityrow"><span class="bullet"></span><div><strong>${esc(a.title)}</strong><small>${esc(a.detail)}</small></div></div>`).join(''):'<span class="muted">New activity will appear here.</span>';
}
function renderServices(q=''){let rows=data.services.filter(s=>(s.name+s.category).toLowerCase().includes(q.toLowerCase()));$('serviceRows').innerHTML=rows.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.category)}</td><td>${money(s.price)} <span class="muted">${esc(s.unit)}</span></td><td>${pill(s.available?'Available':'Unavailable')}</td><td><div class="actions"><button class="btn outline sm" onclick="editService(${s.id})">Edit</button><button class="btn outline sm" onclick="toggleService(${s.id})">${s.available?'Pause':'Publish'}</button><button class="btn danger sm" onclick="deleteService(${s.id})">Delete</button></div></td></tr>`).join('')||'<tr><td colspan="5" class="empty">No services found.</td></tr>'}
function openService(id=null){let s=data.services.find(x=>x.id===id);modal('Add / Edit Service',`<form id="serviceForm"><div class="formgrid"><div class="field full"><label>Service Name</label><input name="name" required value="${s?esc(s.name):''}" placeholder="e.g. Stage Decoration"></div><div class="field"><label>Category</label><select name="category">${['Catering','Decoration','Photography','Sound & Lighting','Event Management','Venue','Other'].map(c=>`<option ${s&&s.category===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>Estimated Price (₹)</label><input name="price" type="number" min="0" required value="${s?s.price:''}"></div><div class="field"><label>Pricing Unit</label><select name="unit">${['per event','per person','per day','per hour','custom'].map(c=>`<option ${s&&s.unit===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>Availability</label><select name="available"><option value="true" ${!s||s.available?'selected':''}>Available</option><option value="false" ${s&&!s.available?'selected':''}>Unavailable</option></select></div></div><div class="formactions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Save service</button></div></form>`);
 $('serviceForm').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),obj={id:s?s.id:Date.now(),name:f.get('name').trim(),category:f.get('category'),price:Number(f.get('price')),unit:f.get('unit'),available:f.get('available')==='true'};if(s)Object.assign(s,obj);else data.services.push(obj);addActivity(s?'Service updated':'Service added',obj.name);save();closeModal();toast('Service saved successfully.')}}
function editService(id){openService(id)}function toggleService(id){let s=data.services.find(x=>x.id===id);if(!s)return;s.available=!s.available;addActivity('Service availability changed',s.name);save();toast(s.available?'Service published':'Service paused')}
function deleteService(id){let s=data.services.find(x=>x.id===id);if(!s)return;if(confirm('Delete "'+s.name+'"?')){data.services=data.services.filter(x=>x.id!==id);save();toast('Service deleted.')}}
function renderEnquiries(q=''){$('enquiryRows').innerHTML=data.enquiries.filter(e=>(e.customer+e.event+e.need+e.status).toLowerCase().includes(q.toLowerCase())).map(e=>`<tr><td><b>${esc(e.customer)}</b><br><span class="muted">${esc(e.event)}</span></td><td>${fmtDate(e.date)}<br><span class="muted">${esc(e.location)}</span></td><td>${esc(e.need)}</td><td>${e.quote?money(e.quote):'—'}</td><td>${pill(e.status)}</td><td><div class="actions">${e.status==='New'||e.status==='Quoted'?`<button class="btn sm" onclick="quoteEnquiry(${e.id})">${e.quote?'Edit quote':'Send quote'}</button>`:''}${e.status==='New'?`<button class="btn outline sm" onclick="declineEnquiry(${e.id})">Decline</button>`:''}${e.status==='Accepted'?'<span class="muted">Booking created</span>':''}</div></td></tr>`).join('')||'<tr><td colspan="6" class="empty">No enquiries found.</td></tr>'}
function quoteEnquiry(id){let e=data.enquiries.find(x=>x.id===id);if(!e)return;modal('Submit quotation',`<p class="muted">${esc(e.customer)} · ${esc(e.event)}<br>${esc(e.need)}</p><form id="quoteForm"><div class="field"><label>Estimated quotation amount (₹)</label><input name="amount" type="number" min="1" required value="${e.quote||''}"></div><div class="field" style="margin-top:12px"><label>Cost breakdown / notes</label><textarea name="notes" placeholder="Mention service charges and additional costs"></textarea></div><div class="formactions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Submit quotation</button></div></form>`);$('quoteForm').onsubmit=ev=>{ev.preventDefault();let amount=Number(new FormData(ev.target).get('amount'));e.quote=amount;e.status='Quoted';addActivity('Quotation submitted',e.customer+' · '+money(amount));save();closeModal();toast('Quotation submitted in this demo.')}}
function declineEnquiry(id){let e=data.enquiries.find(x=>x.id===id);if(!e)return;if(confirm('Decline this enquiry?')){e.status='Rejected';addActivity('Enquiry declined',e.customer);save()}}
function renderBookings(q=''){$('bookingRows').innerHTML=data.bookings.filter(b=>(b.id+b.event+b.customer+b.status).toLowerCase().includes(q.toLowerCase())).map(b=>`<tr><td>${b.id}</td><td><b>${esc(b.event)}</b><br><span class="muted">${esc(b.customer)}</span></td><td>${fmtDate(b.date)}</td><td>${money(b.amount)}</td><td>${money(b.paid)} received<br><span class="muted">${money(Math.max(0,b.amount-b.paid))} pending</span></td><td>${pill(b.status)}</td><td><div class="actions">${b.status==='Confirmed'?`<button class="btn success sm" onclick="completeBooking('${b.id}')">Complete</button><button class="btn danger sm" onclick="cancelBooking('${b.id}')">Cancel</button>`:'—'}</div></td></tr>`).join('')||'<tr><td colspan="7" class="empty">No bookings found.</td></tr>'}
function completeBooking(id){let b=data.bookings.find(x=>x.id===id);if(!b)return;if(confirm('Mark '+b.id+' as completed?')){b.status='Completed';addActivity('Booking completed',b.event);save();toast('Booking marked completed.')}}
function cancelBooking(id){let b=data.bookings.find(x=>x.id===id);if(!b)return;if(confirm('Cancel booking '+id+'?')){b.status='Cancelled';addActivity('Booking cancelled',b.event);save();toast('Booking cancelled.')}}
function renderPayments(){let total=data.bookings.reduce((s,b)=>s+b.amount,0),received=data.bookings.reduce((s,b)=>s+b.paid,0);$('payTotal').textContent=money(total);$('payReceived').textContent=money(received);$('payBalance').textContent=money(total-received);$('payCount').textContent=data.payments.length;$('paymentRows').innerHTML=data.payments.map(p=>`<tr><td>${p.id}</td><td>${p.booking}</td><td>${fmtDate(p.date)}</td><td>${esc(p.method)}</td><td>${money(p.amount)}</td><td>${pill('Paid')}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">No payments recorded.</td></tr>'}
function openPayment(){let opts=data.bookings.filter(b=>b.status!=='Cancelled'&&b.amount-b.paid>0).map(b=>`<option value="${b.id}">${b.id} · ${esc(b.customer)} · Balance ${money(b.amount-b.paid)}</option>`).join('');if(!opts){toast('No active bookings with pending balance.');return}modal('Record a payment',`<form id="paymentForm"><div class="field"><label>Booking</label><select name="booking">${opts}</select></div><div class="formgrid" style="margin-top:12px"><div class="field"><label>Amount received (₹)</label><input name="amount" type="number" min="1" required></div><div class="field"><label>Payment method</label><select name="method"><option>UPI</option><option>Bank Transfer</option><option>Online Payment Gateway</option><option>Cash (recorded manually)</option></select></div></div><div class="formactions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Save payment</button></div></form>`);$('paymentForm').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),b=data.bookings.find(x=>x.id===f.get('booking')),amount=Number(f.get('amount'));if(!b||amount<=0||amount>b.amount-b.paid){toast('Amount must be greater than zero and cannot exceed the pending balance.');return}b.paid+=amount;data.payments.unshift({id:'TXN-'+Math.floor(10000+Math.random()*89999),booking:b.id,date:new Date().toISOString().slice(0,10),method:f.get('method'),amount});addActivity('Payment recorded',money(amount)+' · '+b.id);save();closeModal();toast('Payment recorded successfully.')}}
function renderCalendar(){let y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();$('monthTitle').textContent=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});let h=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<div class="dayhead">${x}</div>`).join('');for(let i=0;i<first;i++)h+='<div></div>';for(let d=1;d<=days;d++){let key=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),st=data.calendar[key]||'notset';h+=`<button class="day ${st}" onclick="cycleDay('${key}')">${d}<small>${st==='notset'?'Not set':st[0].toUpperCase()+st.slice(1)}</small></button>`}$('calendarGrid').innerHTML=h}
function cycleDay(key){let b=data.bookings.find(x=>x.date===key&&x.status==='Confirmed');if(b){toast('This date has a confirmed booking and cannot be changed here.');return}let states=['notset','available','unavailable'];let cur=data.calendar[key]||'notset',next=states[(states.indexOf(cur)+1)%states.length];if(next==='notset')delete data.calendar[key];else data.calendar[key]=next;save();toast('Availability updated: '+next)}
function changeMonth(n){month=new Date(month.getFullYear(),month.getMonth()+n,1);renderCalendar()}
function renderNotifications(){$('unreadCount').textContent=data.notifications.filter(n=>!n.read).length;$('notificationRows').innerHTML=data.notifications.map(n=>`<div style="display:flex;justify-content:space-between;gap:15px;padding:13px 0;border-bottom:1px solid var(--line)"><div><b>${esc(n.title)}</b> ${n.read?'':'<span class="pill amber">New</span>'}<div class="muted">${esc(n.detail)}</div><small class="muted">${esc(n.time)}</small></div><button class="btn outline sm" onclick="toggleRead(${n.id})">${n.read?'Mark unread':'Mark read'}</button></div>`).join('')||'<div class="empty">No notifications.</div>'}
function toggleRead(id){let n=data.notifications.find(x=>x.id===id);if(!n)return;n.read=!n.read;save()}function markAllRead(){data.notifications.forEach(n=>n.read=true);save();toast('All notifications marked as read.')}
function renderReviews(){$('reviewRows').innerHTML=data.reviews.map(r=>`<div style="padding:14px 0;border-bottom:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(r.customer)} · ${esc(r.event)}</b><span style="color:#c28a25">${'★'.repeat(r.stars)}</span></div><p style="margin:7px 0">${esc(r.text)}</p>${r.reply?`<p class="muted"><b>Your response:</b> ${esc(r.reply)}</p>`:''}<div class="actions"><button class="btn outline sm" onclick="replyReview(${r.id})">${r.reply?'Edit response':'Reply'}</button><button class="btn danger sm" onclick="reportReview(${r.id})">Report review</button></div></div>`).join('')||'<div class="empty">No reviews yet.</div>'}
function replyReview(id){let r=data.reviews.find(x=>x.id===id);if(!r)return;modal('Respond to review',`<p class="muted">${esc(r.customer)}: ${esc(r.text)}</p><form id="replyForm"><div class="field"><label>Your response</label><textarea name="reply" required>${esc(r.reply)}</textarea></div><div class="formactions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Save response</button></div></form>`);$('replyForm').onsubmit=e=>{e.preventDefault();r.reply=new FormData(e.target).get('reply');save();closeModal();toast('Response saved.')}}
function reportReview(id){if(confirm('Send this review to the platform admin for review?'))toast('Review report submitted in this demo.')}
function renderTickets(){$('ticketRows').innerHTML=data.tickets.map(t=>`<tr><td>${t.id}</td><td>${esc(t.category)}</td><td>${esc(t.desc)}</td><td>${fmtDate(t.date)}</td><td>${pill(t.status)}</td><td>${t.status!=='Resolved'?`<button class="btn success sm" onclick="resolveTicket('${t.id}')">Mark resolved</button>`:'—'}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">No support tickets.</td></tr>'}
function openTicket(){modal('Create support ticket',`<form id="ticketForm"><div class="field"><label>Complaint category</label><select name="category"><option>Booking issue</option><option>Payment issue</option><option>Profile / Documents</option><option>Technical issue</option><option>Other</option></select></div><div class="field" style="margin-top:12px"><label>Describe the issue</label><textarea name="desc" required placeholder="Explain the issue..."></textarea></div><div class="formactions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Submit ticket</button></div></form>`);$('ticketForm').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);data.tickets.unshift({id:'SUP-'+Math.floor(200+Math.random()*700),category:f.get('category'),desc:f.get('desc'),date:new Date().toISOString().slice(0,10),status:'Open'});addActivity('Support ticket created',f.get('category'));save();closeModal();toast('Support ticket created.')}}
function resolveTicket(id){let t=data.tickets.find(x=>x.id===id);if(!t)return;t.status='Resolved';save();toast('Ticket marked resolved.')}
function modal(title,body){$('modalTitle').textContent=title;$('modalBody').innerHTML=body;$('modalBack').classList.add('show')}function closeModal(){$('modalBack').classList.remove('show');$('modalBody').innerHTML=''}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function applySavedProfile(){
 if(!data.profile)return;
 const f=$('profileForm');
 if(f){Object.entries(data.profile).forEach(([k,v])=>{if(f.elements[k]&&v!==undefined)f.elements[k].value=v})}
 if(data.profile.business){$('profileTitle').textContent=data.profile.business;$('topBusiness').textContent=data.profile.business;$('greeting').textContent='Good morning, '+data.profile.business}
}
$('profileForm').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),obj={};f.forEach((v,k)=>obj[k]=String(v).trim());data.profile=obj;applySavedProfile();addActivity('Business profile updated',obj.business);save();toast('Business profile saved in this browser.')}
applySavedProfile();
function renderAll(){renderDashboard();renderServices();renderEnquiries();renderBookings();renderPayments();renderCalendar();renderNotifications();renderReviews();renderTickets()}
renderAll();


/* English / Telugu interface language support */
const teLabels = {
"Vendor Portal":"వెండర్ పోర్టల్","Dashboard":"డాష్‌బోర్డ్","Business Profile":"వ్యాపార ప్రొఫైల్",
"My Services":"నా సేవలు","Enquiries & Quotations":"విచారణలు & కొటేషన్లు","Bookings":"బుకింగ్‌లు",
"Payments":"చెల్లింపులు","Availability":"అందుబాటు","Notifications":"నోటిఫికేషన్లు",
"Reviews":"సమీక్షలు","Support":"సహాయం","Settings":"సెట్టింగ్‌లు","Vendor menu":"వెండర్ మెనూ",
"Pilot Demo":"పైలట్ డెమో","PILOT DEMO":"పైలట్ డెమో",
"Sample data is stored in this browser only.":"నమూనా డేటా ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ చేయబడుతుంది.",
"Total enquiries":"మొత్తం విచారణలు","Pending enquiries":"పెండింగ్ విచారణలు",
"Total bookings":"మొత్తం బుకింగ్‌లు","Pending payments":"పెండింగ్ చెల్లింపులు",
"Recent enquiries":"ఇటీవలి విచారణలు","Recent bookings":"ఇటీవలి బుకింగ్‌లు",
"View all":"అన్నీ చూడండి","Customer":"కస్టమర్","Event":"ఈవెంట్","Date":"తేదీ",
"Location":"ప్రదేశం","Requirement":"అవసరం","Status":"స్థితి","Amount":"మొత్తం",
"Paid":"చెల్లించబడింది","Pending":"పెండింగ్","Confirmed":"నిర్ధారించబడింది",
"New":"కొత్తది","Quoted":"కొటేషన్ ఇచ్చారు","Accepted":"ఆమోదించబడింది",
"Save":"సేవ్ చేయండి","Save Profile":"ప్రొఫైల్ సేవ్ చేయండి","Cancel":"రద్దు చేయండి",
"Edit":"మార్చండి","Delete":"తొలగించండి","Search":"వెతకండి","Filter":"ఫిల్టర్",
"Add service":"సేవను జోడించండి","Add Service":"సేవను జోడించండి",
"Create booking":"బుకింగ్ సృష్టించండి","Submit":"సమర్పించండి","Submit ticket":"టికెట్ సమర్పించండి",
"Upload document":"డాక్యుమెంట్ అప్‌లోడ్ చేయండి","Documents":"పత్రాలు",
"Business information":"వ్యాపార సమాచారం","Business Name":"వ్యాపార పేరు",
"Contact Person":"సంప్రదింపు వ్యక్తి","Mobile Number":"మొబైల్ నంబర్",
"Email Address":"ఈమెయిల్ చిరునామా","Business Category":"వ్యాపార వర్గం",
"Years of Experience":"అనుభవ సంవత్సరాలు","Business Address / Service Areas":"వ్యాపార చిరునామా / సేవా ప్రాంతాలు",
"Business Description":"వ్యాపార వివరణ","Service name":"సేవ పేరు","Category":"వర్గం",
"Price":"ధర","Description":"వివరణ","Available":"అందుబాటులో ఉంది",
"Unavailable":"అందుబాటులో లేదు","Enquiry details":"విచారణ వివరాలు",
"Quotation":"కొటేషన్","Send quotation":"కొటేషన్ పంపండి","Quotation sent.":"కొటేషన్ పంపబడింది.",
"Booking details":"బుకింగ్ వివరాలు","Payment history":"చెల్లింపు చరిత్ర",
"Payment method":"చెల్లింపు విధానం","Transaction ID":"లావాదేవీ ID",
"Mark resolved":"పరిష్కరించబడినదిగా గుర్తించండి","Create support ticket":"సహాయ టికెట్ సృష్టించండి",
"Complaint category":"ఫిర్యాదు వర్గం","Describe the issue":"సమస్యను వివరించండి",
"Explain the issue...":"సమస్యను వివరించండి...","Reply":"సమాధానం ఇవ్వండి",
"Report review":"సమీక్షను నివేదించండి","Your response":"మీ స్పందన",
"Profile":"ప్రొఫైల్","Account settings":"ఖాతా సెట్టింగ్‌లు",
"English":"ఇంగ్లీష్","Telugu":"తెలుగు",
"Today":"ఈరోజు","Yesterday":"నిన్న","No enquiries yet.":"ఇంకా విచారణలు లేవు.",
"No bookings yet.":"ఇంకా బుకింగ్‌లు లేవు.","No reviews yet.":"ఇంకా సమీక్షలు లేవు.",
"No support tickets.":"ఇంకా సహాయ టికెట్లు లేవు.",
"Dashboard overview":"డాష్‌బోర్డ్ సమీక్ష","Welcome back":"తిరిగి స్వాగతం",
"View details":"వివరాలు చూడండి","Actions":"చర్యలు","Name":"పేరు",
"Phone":"ఫోన్","Service":"సేవ","Event date":"ఈవెంట్ తేదీ",
"Start date":"ప్రారంభ తేదీ","End date":"ముగింపు తేదీ",
"Food Catering":"ఆహార క్యాటరింగ్","Stage Decoration":"వేదిక అలంకరణ",
"Event Photography":"ఈవెంట్ ఫోటోగ్రఫీ","Catering":"క్యాటరింగ్",
"Decoration":"అలంకరణ","Photography":"ఫోటోగ్రఫీ",
"Sound & Lighting":"సౌండ్ & లైటింగ్",
"per person":"ఒక్కొక్కరికి","per event":"ఒక్కో ఈవెంట్‌కు",
"Response saved.":"స్పందన సేవ్ చేయబడింది.","Support ticket created.":"సహాయ టికెట్ సృష్టించబడింది.",
"Mark as read":"చదివినట్లు గుర్తించండి","All notifications":"అన్ని నోటిఫికేషన్లు",
"Vendor profile":"వెండర్ ప్రొఫైల్","My profile":"నా ప్రొఫైల్"
};

/* Extended translations: page copy, helper text, sample UI labels and dynamic states */
Object.assign(teLabels, {
"Vendor workspace":"వెండర్ వర్క్‌స్పేస్",
"Vendor menu":"వెండర్ మెనూ",
"Vendor Portal":"వెండర్ పోర్టల్",
"Good morning, ABC Events":"శుభోదయం, ABC Events",
"Here is your vendor activity overview.":"మీ వెండర్ కార్యకలాపాల వివరాలు ఇక్కడ ఉన్నాయి.",
"＋ Add service":"＋ సేవను జోడించండి",
"Add service":"సేవను జోడించండి",
"Vendor verification: Approved.":"వెండర్ ధృవీకరణ: ఆమోదించబడింది.",
"Your services can be published and you can receive official enquiries.":"మీ సేవలను ప్రచురించవచ్చు మరియు అధికారిక విచారణలను స్వీకరించవచ్చు.",
"Total Enquiries":"మొత్తం విచారణలు",
"Customer requests received":"కస్టమర్ల నుండి వచ్చిన అభ్యర్థనలు",
"Quotations Sent":"పంపిన కొటేషన్లు",
"Submitted to customers":"కస్టమర్లకు సమర్పించబడినవి",
"Confirmed Bookings":"నిర్ధారించిన బుకింగ్‌లు",
"Upcoming events":"రాబోయే ఈవెంట్‌లు",
"Pending Payments":"పెండింగ్ చెల్లింపులు",
"Outstanding demo balance":"చెల్లించాల్సిన నమూనా బకాయి",
"Latest Enquiries":"తాజా విచారణలు",
"View all":"అన్నీ చూడండి",
"Customer / Event":"కస్టమర్ / ఈవెంట్",
"Date":"తేదీ","Requirement":"అవసరం","Status":"స్థితి",
"Recent Activity":"ఇటీవలి కార్యకలాపాలు","Latest updates":"తాజా అప్‌డేట్‌లు",
"Upcoming Bookings":"రాబోయే బుకింగ్‌లు","Manage bookings":"బుకింగ్‌లను నిర్వహించండి",
"Event":"ఈవెంట్","Customer":"కస్టమర్","Amount":"మొత్తం",
"Business Profile":"వ్యాపార ప్రొఫైల్",
"Keep your vendor details and documents up to date.":"మీ వెండర్ వివరాలు మరియు పత్రాలను ఎప్పటికప్పుడు అప్‌డేట్ చేయండి.",
"Approved vendor":"ఆమోదించబడిన వెండర్",
"Vendor account · NTR District pilot":"వెండర్ ఖాతా · NTR జిల్లా పైలట్",
"Business Name":"వ్యాపార పేరు","Owner Name":"యజమాని పేరు",
"Mobile Number":"మొబైల్ నంబర్","Email Address":"ఈమెయిల్ చిరునామా",
"Business Category":"వ్యాపార వర్గం","Years of Experience":"అనుభవ సంవత్సరాలు",
"Business Address / Service Areas":"వ్యాపార చిరునామా / సేవా ప్రాంతాలు",
"Business Description":"వ్యాపార వివరణ",
"Event planning, stage production and event coordination services.":"ఈవెంట్ ప్రణాళిక, వేదిక నిర్మాణం మరియు ఈవెంట్ సమన్వయ సేవలు.",
"Save Profile":"ప్రొఫైల్‌ను సేవ్ చేయండి","Documents":"పత్రాలు",
"＋ Upload document":"＋ పత్రాన్ని అప్‌లోడ్ చేయండి",
"Upload document":"పత్రాన్ని అప్‌లోడ్ చేయండి",
"Document":"పత్రం","File":"ఫైల్","Verified":"ధృవీకరించబడింది",
"PAN Card":"పాన్ కార్డ్","GST Certificate":"GST సర్టిఫికేట్",
"Business Address Proof":"వ్యాపార చిరునామా రుజువు",
"Uploaded":"అప్‌లోడ్ చేయబడింది","Portfolio":"పోర్ట్‌ఫోలియో",
"My Services":"నా సేవలు",
"Add, edit, publish or pause the services listed to customers.":"కస్టమర్లకు చూపించే సేవలను జోడించండి, సవరించండి, ప్రచురించండి లేదా తాత్కాలికంగా నిలిపివేయండి.",
"Service Listings":"సేవల జాబితా","Service":"సేవ","Category":"వర్గం",
"Estimated Price":"అంచనా ధర","Availability":"అందుబాటు","Actions":"చర్యలు",
"Enquiries & Quotations":"విచారణలు & కొటేషన్లు",
"Review event requirements and send quotations to customers.":"ఈవెంట్ అవసరాలను పరిశీలించి కస్టమర్లకు కొటేషన్లు పంపండి.",
"Customer Enquiries":"కస్టమర్ విచారణలు","Date & Location":"తేదీ & ప్రదేశం",
"Quote":"కొటేషన్","Booking Management":"బుకింగ్ నిర్వహణ",
"Track confirmed bookings and event completion.":"నిర్ధారించిన బుకింగ్‌లు మరియు ఈవెంట్ పూర్తయ్యే స్థితిని పర్యవేక్షించండి.",
"Bookings":"బుకింగ్‌లు","Booking ID":"బుకింగ్ ID","Event / Customer":"ఈవెంట్ / కస్టమర్",
"Event Date":"ఈవెంట్ తేదీ","Payment":"చెల్లింపు",
"Payments":"చెల్లింపులు","Record payments and monitor outstanding balances.":"చెల్లింపులను నమోదు చేసి మిగిలిన బకాయిలను పర్యవేక్షించండి.",
"＋ Record payment":"＋ చెల్లింపును నమోదు చేయండి","Record payment":"చెల్లింపును నమోదు చేయండి",
"Total Booking Value":"మొత్తం బుకింగ్ విలువ","Received":"అందిన మొత్తం",
"Pending Balance":"చెల్లించాల్సిన బాకీ","Transactions":"లావాదేవీలు",
"Payment History":"చెల్లింపు చరిత్ర","Demo records":"డెమో రికార్డులు",
"Transaction":"లావాదేవీ","Booking":"బుకింగ్","Method":"విధానం",
"Availability Calendar":"అందుబాటు క్యాలెండర్",
"Select a date to change its status. Booked dates are shown separately.":"స్థితిని మార్చడానికి తేదీని ఎంచుకోండి. బుక్ చేసిన తేదీలు విడిగా చూపబడతాయి.",
"← Previous":"← మునుపటి","Next →":"తదుపరి →",
"Click a date to cycle availability":"అందుబాటు స్థితిని మార్చడానికి తేదీపై క్లిక్ చేయండి",
"Green = Available · Amber = Booked · Red = Unavailable · White = Not set":"ఆకుపచ్చ = అందుబాటులో ఉంది · పసుపు = బుక్ చేయబడింది · ఎరుపు = అందుబాటులో లేదు · తెలుపు = సెట్ చేయలేదు",
"Notifications":"నోటిఫికేషన్లు",
"Platform updates about enquiries, bookings and payments.":"విచారణలు, బుకింగ్‌లు మరియు చెల్లింపులకు సంబంధించిన ప్లాట్‌ఫారమ్ అప్‌డేట్‌లు.",
"Mark all as read":"అన్నింటినీ చదివినట్లు గుర్తించండి",
"Reviews & Ratings":"సమీక్షలు & రేటింగ్‌లు",
"View customer feedback and manage responses.":"కస్టమర్ల అభిప్రాయాలను చూసి మీ స్పందనలను నిర్వహించండి.",
"Overall Rating":"మొత్తం రేటింగ్","Sample rating":"నమూనా రేటింగ్",
"Total Reviews":"మొత్తం సమీక్షలు","Demo data":"డెమో డేటా",
"Customer Feedback":"కస్టమర్ల అభిప్రాయాలు",
"Support & Complaints":"సహాయం & ఫిర్యాదులు",
"Raise a support ticket and follow its status.":"సహాయ టికెట్ నమోదు చేసి దాని స్థితిని తెలుసుకోండి.",
"＋ New ticket":"＋ కొత్త టికెట్","New ticket":"కొత్త టికెట్",
"My Support Tickets":"నా సహాయ టికెట్లు","Ticket ID":"టికెట్ ID",
"Description":"వివరణ","Created":"సృష్టించిన తేదీ","Action":"చర్య",
"Account Settings":"ఖాతా సెట్టింగ్‌లు",
"Manage notification preferences and account access.":"నోటిఫికేషన్ ప్రాధాన్యతలు మరియు ఖాతా యాక్సెస్‌ను నిర్వహించండి.",
"Notification Preferences":"నోటిఫికేషన్ ప్రాధాన్యతలు",
"In-app notifications":"యాప్‌లో నోటిఫికేషన్లు",
"Email notifications":"ఈమెయిల్ నోటిఫికేషన్లు",
"SMS alerts for important activities":"ముఖ్యమైన కార్యకలాపాలకు SMS అలర్ట్‌లు",
"Save preferences":"ప్రాధాన్యతలను సేవ్ చేయండి",
"Security & Privacy":"భద్రత & గోప్యత",
"Change password":"పాస్‌వర్డ్ మార్చండి",
"Terms & Conditions":"నిబంధనలు & షరతులు",
"Privacy Policy":"గోప్యతా విధానం","Account":"ఖాతా","Logout":"లాగ్ అవుట్",
"Details":"వివరాలు","Close":"మూసివేయండి",
"Approved":"ఆమోదించబడింది","Rejected":"తిరస్కరించబడింది",
"Confirmed":"నిర్ధారించబడింది","Cancelled":"రద్దు చేయబడింది",
"Completed":"పూర్తయింది","Available":"అందుబాటులో ఉంది",
"Unavailable":"అందుబాటులో లేదు","Booked":"బుక్ చేయబడింది",
"Not set":"సెట్ చేయలేదు","Under Review":"పరిశీలనలో ఉంది",
"Open":"తెరిచి ఉంది","Resolved":"పరిష్కరించబడింది",
"Paid":"చెల్లించబడింది","Partially Paid":"పాక్షికంగా చెల్లించబడింది",
"New":"కొత్తది","Accepted":"ఆమోదించబడింది","Quoted":"కొటేషన్ పంపబడింది",
"Pending":"పెండింగ్‌లో ఉంది","Today":"ఈరోజు","Yesterday":"నిన్న",
"per person":"ఒక్కొక్కరికి","per event":"ఒక్కో ఈవెంట్‌కు",
"Event Management":"ఈవెంట్ నిర్వహణ","Sound & Lighting":"సౌండ్ & లైటింగ్",
"ABC Events":"ABC ఈవెంట్స్","Vijayawada":"విజయవాడ",
"Good morning":"శుభోదయం","No data available":"డేటా అందుబాటులో లేదు",
"No enquiries yet.":"ఇంకా విచారణలు లేవు.","No bookings yet.":"ఇంకా బుకింగ్‌లు లేవు.",
"No reviews yet.":"ఇంకా సమీక్షలు లేవు.","No support tickets.":"సహాయ టికెట్లు లేవు.",
"Save preferences":"ప్రాధాన్యతలను సేవ్ చేయండి",
"Profile updated.":"ప్రొఫైల్ అప్‌డేట్ చేయబడింది.",
"Service saved.":"సేవ సేవ్ చేయబడింది.",
"Payment recorded.":"చెల్లింపు నమోదు చేయబడింది.",
"Quotation sent.":"కొటేషన్ పంపబడింది.",
"Booking updated.":"బుకింగ్ అప్‌డేట్ చేయబడింది.",
"Response saved.":"స్పందన సేవ్ చేయబడింది.",
"Support ticket created.":"సహాయ టికెట్ సృష్టించబడింది.",
"Document uploaded.":"పత్రం అప్‌లోడ్ చేయబడింది.",
"Are you sure?":"మీకు ఖచ్చితంగా తెలుసా?"
});

/* Also translate dropdown options generated by the app. */
const translateOptions = () => {
  const telugu = document.body.dataset.language === 'te';
  document.querySelectorAll('option').forEach(option => {
    if(!option.dataset.enText) option.dataset.enText = option.textContent;
    const original = option.dataset.enText.trim();
    const nextText = telugu && teLabels[original] ? teLabels[original] : option.dataset.enText;
    if(option.textContent !== nextText) option.textContent = nextText;
  });
};

function setLanguage(lang){
  const language = lang === 'te' ? 'te' : 'en';
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  translateInterface();
  try { localStorage.setItem('aimarkvent-language', language); } catch(e) {}
}

/* Keep original text outside DOM nodes: Text nodes do not support dataset. */
const aimarkventOriginalText = new WeakMap();
let langObserver = null;
let isTranslating = false;

function translateInterface(){
  if(isTranslating) return;
  isTranslating = true;
  if(langObserver) langObserver.disconnect();
  try {
    const isTelugu = document.body.dataset.language === 'te';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while(walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      const parent = node.parentElement;
      if(!parent || ['SCRIPT','STYLE'].includes(parent.tagName)) return;
      if(parent.closest('#languagePicker')) return;

      if(!aimarkventOriginalText.has(node)){
        aimarkventOriginalText.set(node, node.nodeValue);
      }
      const original = aimarkventOriginalText.get(node);
      const key = original.trim();
      if(!key) return;

      const translated = teLabels[key];
      let nextText = original;
      if(isTelugu && translated){
        const leading = original.match(/^\s*/)?.[0] || '';
        const trailing = original.match(/\s*$/)?.[0] || '';
        nextText = leading + translated + trailing;
      }
      if(node.nodeValue !== nextText) node.nodeValue = nextText;
    });

    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
      ['placeholder','title','aria-label'].forEach(attr => {
        if(!el.hasAttribute(attr)) return;
        const keyName = 'aimarkventEn' + attr.replace(/(?:^|-)([a-z])/g, (_, c) => c.toUpperCase());
        if(!el.dataset[keyName]) el.dataset[keyName] = el.getAttribute(attr);
        const original = el.dataset[keyName];
        const nextVal = isTelugu && teLabels[original] ? teLabels[original] : original;
        if(el.getAttribute(attr) !== nextVal) el.setAttribute(attr, nextVal);
      });
    });

    translateOptions();
    const picker = document.getElementById('languagePicker');
    if(picker && picker.value !== (isTelugu ? 'te' : 'en')){
      picker.value = isTelugu ? 'te' : 'en';
    }
  } finally {
    isTranslating = false;
    if(langObserver) langObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
}

(function initLanguage(){
  let saved = 'en';
  try { saved = localStorage.getItem('aimarkvent-language') || 'en'; } catch(e) {}
  const picker = document.getElementById('languagePicker');
  if(picker) picker.value = saved === 'te' ? 'te' : 'en';
  document.body.dataset.language = saved === 'te' ? 'te' : 'en';
  document.documentElement.lang = saved === 'te' ? 'te' : 'en';
  langObserver = new MutationObserver(()=>translateInterface());
  translateInterface();
})();



function toggleChatbot(force){
  const panel=document.getElementById('chatbotPanel');
  const open=typeof force==='boolean'?force:panel.hidden;
  panel.hidden=!open;
  if(open)setTimeout(()=>document.getElementById('chatbotInput')?.focus(),50);
}
let chatbotRecognition=null;
let chatbotListening=false;

function toggleVoiceInput(){
  const mic=document.getElementById('chatbotMic');
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  const te=document.documentElement.lang==='te';
  if(!SpeechRecognition){
    addChatbotMessage(te?'మీ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. Chromeలో ప్రయత్నించండి.':'Voice input is not supported in this browser. Please try Google Chrome.');
    return;
  }
  if(chatbotListening){chatbotRecognition?.stop();return;}
  chatbotRecognition=new SpeechRecognition();
  chatbotRecognition.lang=te?'te-IN':'en-IN';
  chatbotRecognition.interimResults=false;
  chatbotRecognition.continuous=false;
  chatbotRecognition.onstart=()=>{
    chatbotListening=true;mic.classList.add('listening');mic.textContent='⏹️';
    mic.title=te?'రికార్డింగ్ ఆపండి':'Stop listening';
  };
  chatbotRecognition.onresult=(event)=>{
    const spoken=event.results?.[0]?.[0]?.transcript||'';
    document.getElementById('chatbotInput').value=spoken;
    if(spoken) document.getElementById('chatbotInput').focus();
  };
  chatbotRecognition.onerror=(event)=>{
    const message=event.error==='not-allowed'
      ?(te?'మైక్రోఫోన్ అనుమతిని బ్రౌజర్‌లో Allow చేయండి.':'Please allow microphone access in your browser.')
      :(te?'వాయిస్ గుర్తించలేకపోయింది. మళ్లీ ప్రయత్నించండి.':'Voice input could not be captured. Please try again.');
    addChatbotMessage(message);
  };
  chatbotRecognition.onend=()=>{
    chatbotListening=false;mic.classList.remove('listening');mic.textContent='🎙️';
    mic.title=te?'మీ ప్రశ్నను మాట్లాడండి':'Speak your question';
  };
  try{chatbotRecognition.start();}catch(e){addChatbotMessage(te?'మైక్రోఫోన్ ప్రారంభించలేకపోయింది.':'Could not start the microphone.');}
}
function addChatbotMessage(text,kind='bot'){
  const box=document.getElementById('chatbotMessages');
  const message=document.createElement('div');
  message.className='chatbot-msg '+kind;message.textContent=text;
  box.appendChild(message);box.scrollTop=box.scrollHeight;
}
function speakChatbotReply(text){
  if(!('speechSynthesis' in window))return;
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang=document.documentElement.lang==='te'?'te-IN':'en-IN';
  utterance.rate=1;
  window.speechSynthesis.speak(utterance);
}
function sendChatbotMessage(event){
  event.preventDefault();
  const input=document.getElementById('chatbotInput');
  const value=(input.value||'').trim();if(!value)return;
  addChatbotMessage(value,'user');
  const te=document.documentElement.lang==='te';
  const q=value.toLowerCase();
  let answer;
  if(/booking|బుకింగ్/.test(q))answer=te?'బుకింగ్‌లను చూడటానికి “బుకింగ్‌లు” విభాగాన్ని తెరవండి.':'Open “Bookings” to review and manage bookings.';
  else if(/payment|చెల్లింపు/.test(q))answer=te?'చెల్లింపుల వివరాల కోసం “చెల్లింపులు” విభాగాన్ని తెరవండి.':'Open “Payments” to review payment records and balances.';
  else if(/service|సేవ/.test(q))answer=te?'మీ సేవలను నిర్వహించడానికి “నా సేవలు” విభాగాన్ని తెరవండి.':'Open “My Services” to manage your service listings.';
  else if(/profile|ప్రొఫైల్/.test(q))answer=te?'వ్యాపార వివరాల కోసం “వ్యాపార ప్రొఫైల్” విభాగాన్ని తెరవండి.':'Open “Business Profile” to update your vendor details.';
  else answer=te?'సేవలు, బుకింగ్‌లు, చెల్లింపులు లేదా ప్రొఫైల్ గురించి అడగండి.':'Ask me about services, bookings, payments or your business profile.';
  addChatbotMessage(answer,'bot');
  input.value='';
  speakChatbotReply(answer);
}
