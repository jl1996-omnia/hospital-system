const USERS=[
 {id:'P-100324',pw:'123456',name:'Lila Ahmed',role:'patient',page:'dashboard.html'},
 {id:'D-100',pw:'123456',name:'Dr. Ahmed Hassan',role:'doctor',page:'doctor.html'},
 {id:'A-100',pw:'123456',name:'Admin Mona',role:'admin',page:'admin.html'},
 {id:'N-100',pw:'123456',name:'Nurse Sara',role:'nurse',page:'nurse.html'},
 {id:'L-100',pw:'123456',name:'Lab Tech Ahmed',role:'lab',page:'labtech.html'},
 {id:'PH-100',pw:'123456',name:'Pharmacist Lina',role:'pharmacy',page:'pharmacy.html'},
 {id:'R-100',pw:'123456',name:'Radiologist Dr Ahmed',role:'radiologist',page:'radiologist.html'}];
const $=s=>document.querySelector(s);
function setErr(el,m){const g=el.closest('.fg');g.classList.toggle('err',!!m);g.querySelector('.msg').textContent=m||''}
function togglePw(id){const i=document.getElementById(id);i.type=i.type==='password'?'text':'password'}
function login(e){e.preventDefault();
 const id=$('#uid'),pw=$('#pw');
 setErr(id,id.value.trim()?'':'This field is required');setErr(pw,pw.value?'':'This field is required');
 if(!id.value.trim()||!pw.value)return;
 const u=USERS.find(x=>x.id.toLowerCase()===id.value.trim().toLowerCase()&&x.pw===pw.value);
 if(!u){setErr(pw,'Wrong ID or password');return}
 localStorage.setItem('user',u.name);localStorage.setItem('role',u.role);location.href=u.page}
function register(e){e.preventDefault();let ok=true;
 const n=$('#name'),em=$('#email'),p1=$('#p1'),p2=$('#p2');
 const chk=(el,m)=>{setErr(el,m);if(m)ok=false};
 chk(n,n.value.trim()?'':'This field is required');
 chk(em,/^\S+@\S+\.\S+$/.test(em.value)?'':'Invalid email address');
 chk(p1,p1.value.length>=6?'':'At least 6 characters');
 chk(p2,p1.value===p2.value&&p2.value?'':'Passwords do not match');
 if(ok){$('.ok').style.display='block';setTimeout(()=>location.href='login.html',1500)}}
function forgot(e){e.preventDefault();const em=$('#email');
 if(!/^\S+@\S+\.\S+$/.test(em.value)){setErr(em,'Invalid email address');return}
 setErr(em,'');$('.ok').style.display='block'}
function pickChip(el){document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));el.classList.add('on')}
function guard(){if(!localStorage.getItem('user'))location.href='login.html';
 document.querySelectorAll('.uname').forEach(x=>x.textContent=localStorage.getItem('user'))}
function logout(){localStorage.removeItem('user');localStorage.removeItem('role');location.href='login.html'}

// shared layout
const NAV=[['dashboard.html','Dashboard','🏠'],['appointments.html','Appointments','📅'],['labresults.html','Lab Results','🧪'],['prescriptions.html','Prescriptions','📰'],['assistant.html','AI Assistant','💬'],['profile.html','Profile','👤']];
function renderSide(active,title){
 const u=localStorage.getItem('user')||'Lila Ahmed';
 document.getElementById('sb').innerHTML=`<div class="brand2"><div class="heart">+</div>City Hospital</div>`+
  NAV.map(n=>`<a class="item ${n[0]===active?'on':''}" href="${n[0]}"><span class="e">${n[2]}</span>${n[1]}</a>`).join('')+
  `<div class="grow"></div><a class="item" href="#" onclick="logout()"><span class="e">⎋</span>Logout</a>`;
 const tb=document.getElementById('topbar');
 if(tb)tb.innerHTML=`<div class="ttl">${title||''}</div>${document.getElementById('topextra')?document.getElementById('topextra').innerHTML:''}<div class="bell">🔔<i></i></div><div class="who"><div class="avatar blue">LA</div><div>${u}<small>Patient</small></div> <span style="font-size:14px;color:#4a5ad8">v</span></div>`}
// appointments store
const BASE=[{doc:'Dr. Ahmed Hassan',em:'ahmed.hassan@hospital.com',dep:'Cardiology',date:'12 Nov , 2025',time:'10:00 AM',s:'Confirmed',c:'#10a070',ini:'AH',up:1},
{doc:'Dr. Emily Carter',em:'emily.carter@hospital.com',dep:'Orthopedics',date:'15 Nov , 2025',time:'02:00 PM',s:'Confirmed',c:'#f58a1f',ini:'EC',up:1},
{doc:'Dr. Sarah Lee',em:'sarah.lee@hospital.com',dep:'Pediatrics',date:'18 Nov , 2025',time:'09:00 AM',s:'Pending',c:'#4a2a7a',ini:'SL',up:1},
{doc:'Dr. Ahmed Hassan',em:'ahmed.hassan@hospital.com',dep:'Dermatology',date:'5 Nov , 2025',time:'11:30 AM',s:'Completed',c:'#10a070',ini:'AH',up:0}];
function getAppts(){return [...JSON.parse(localStorage.getItem('appts2')||'[]'),...BASE]}
function showAppts(tab){
 const q=($('#q')?$('#q').value:'').toLowerCase();
 const l=getAppts().filter(a=>(tab==='past')?!a.up:a.up).filter(a=>(a.doc+a.dep).toLowerCase().includes(q));
 $('#rows').innerHTML=l.map(a=>`<tr><td><div class="dr"><div class="avatar" style="background:${a.c}">${a.ini}</div><div>${a.doc}<small>${a.em}</small></div></div></td><td>${a.dep}</td><td>${a.date}</td><td>${a.time}</td><td><span class="st ${a.s==='Pending'?'p':'c'}">● ${a.s}</span></td><td><button class="ab" onclick="this.closest('tr').remove()">Cancel</button><button class="ab r" onclick="location.href='booking.html'">Reschedule</button></td></tr>`).join('')||'<tr><td colspan="6" style="font-weight:400">No appointments</td></tr>';
 $('#cnt').textContent=`Showing ${l.length} of ${l.length} appointments`;
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.t===tab))}
// booking
const DEP={Cardiology:['Dr. Ahmed Hassan','Dr. Emily Carter','Dr. Sarah Lee'],Orthopedics:['Dr. Emily Carter','Dr. Ahmed Hassan','Dr. Sarah Lee'],Pediatrics:['Dr. Sarah Lee','Dr. Emily Carter','Dr. Ahmed Hassan'],Dermatology:['Dr. Emily Carter','Dr. Sarah Lee','Dr. Ahmed Hassan'],Radiology:['Dr. Sarah Lee','Dr. Ahmed Hassan','Dr. Emily Carter']};
const EMAIL=n=>n.toLowerCase().replace('dr. ','').replace(' ','.')+'@hospital.com';
const TIMES=['9:00AM','10:00AM','11:00AM','12:00PM'];
let B={dep:'Cardiology',doc:'Dr. Ahmed Hassan',day:12,time:'10:00AM'};
function initBooking(){
 $('#dep').innerHTML=Object.keys(DEP).map(d=>`<option>${d}</option>`).join('');
 $('#dep').onchange=()=>{B.dep=$('#dep').value;fillDocs()};fillDocs();
 $('#doc').onchange=()=>{B.doc=$('#doc').value};
 // November 2025 starts on Saturday
 let h='';['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d=>h+=`<div class="wd">${d}</div>`);
 for(let i=0;i<6;i++)h+='<div></div>';
 for(let d=1;d<=30;d++){const wk=(6+d-1)%7;h+=`<div data-d="${d}" class="${d<5?'off':''}${d===B.day?' sel':''}" onclick="pickDay(${d},this)">${d}</div>`}
 $('#cal').innerHTML=h;
 $('#times').innerHTML=TIMES.map(t=>`<div class="t ${t===B.time?'on':''}" onclick="pickT('${t}',this)">${t}</div>`).join('')}
function fillDocs(){$('#doc').innerHTML=DEP[B.dep].map(d=>`<option>${d}</option>`).join('');B.doc=DEP[B.dep][0]}
function pickDay(d,el){if(el.classList.contains('off'))return;B.day=d;document.querySelectorAll('#cal div').forEach(x=>x.classList.remove('sel'));el.classList.add('sel')}
function pickT(t,el){B.time=t;document.querySelectorAll('.t').forEach(x=>x.classList.remove('on'));el.classList.add('on')}
function submitBooking(){
 if(!B.day||!B.time){$('#warn').textContent='Please choose a date and time';return}
 const dt=new Date(2025,10,B.day);const wd=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][dt.getDay()];
 const rec={doc:B.doc,em:EMAIL(B.doc),dep:B.dep,date:B.day+' Nov , 2025',time:B.time.replace(/(AM|PM)/,' $1'),s:'Pending',c:'#1a2dff',ini:B.doc.replace('Dr. ','').split(' ').map(w=>w[0]).join(''),up:1};
 const l=JSON.parse(localStorage.getItem('appts2')||'[]');l.unshift(rec);localStorage.setItem('appts2',JSON.stringify(l));
 localStorage.setItem('lastBooking',JSON.stringify({doc:B.doc,dep:B.dep,date:wd+' Nov '+B.day,time:B.time}));
 location.href='confirmation.html'}
function showConfirm(){const b=JSON.parse(localStorage.getItem('lastBooking')||'{"doc":"Dr. Ahmed Hassan","dep":"Cardiology","date":"Friday Nov 28","time":"10:00AM"}');
 $('#cd').textContent=b.doc;$('#cdate').textContent=b.date;$('#ct').textContent=b.time;$('#cdep').textContent=b.dep}
// sidebar user card + orange logout (used on pages whose design shows them)
function userCard(){const s=document.getElementById('sb');const g=s.querySelector('.grow');
 g.insertAdjacentHTML('beforebegin',`<div class="ucard"><div class="avatar" style="background:#f2a07b;width:50px;height:50px">LA</div><div>Lila Ahmed<small>patient</small></div></div>`);
 const lo=s.querySelector('a[onclick]');lo.classList.add('logout-o')}

// prescriptions filter
function filterPres(type,btn){
 document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
 document.querySelectorAll('.pcard').forEach(c=>{
  c.style.display=(type==='all'||c.dataset.s===type)?'':'none'});
}
function searchPres(){
 const q=document.getElementById('sq').value.toLowerCase();
 document.querySelectorAll('.pcard').forEach(c=>{
  c.style.display=c.innerText.toLowerCase().includes(q)?'':'none'});
}
// profile edit
function editProfile(){
 const btn=document.getElementById('editbtn');
 const em=document.getElementById('em');
 if(btn.textContent==='Edit Profile'){
  em.innerHTML='<input id="emin" value="'+em.textContent+'">';
  btn.textContent='Save';
 }else{
  em.textContent=document.getElementById('emin').value;
  btn.textContent='Edit Profile';
 }
}
// chatbot (simple keyword answers, arabic)
function now(){
 const d=new Date();let h=d.getHours();const m=('0'+d.getMinutes()).slice(-2);
 const ap=h>=12?'م':'ص';h=h%12||12;
 return h+':'+m+ap;
}
function addMsg(text,who){
 const box=document.getElementById('msgs');
 box.insertAdjacentHTML('beforeend','<div class="m '+who+'">'+text+'</div><div class="tm '+who+'">'+now()+'</div>');
 box.scrollTop=box.scrollHeight;
}
function botAnswer(t){
 if(t.includes('موعد')||t.includes('حجز')||t.includes('دكتور')||t.includes('طبيب'))
  return 'يمكنك حجز موعد من خلال قسم المواعيد في لوحة التحكم. هل تريدين أن أوجهك الان؟';
 if(t.includes('تحليل')||t.includes('نتيج'))
  return 'نتائج التحاليل موجودة في صفحة نتائج التحاليل، وفيها آخر نتيجة لكل فحص.';
 if(t.includes('دواء')||t.includes('روشتة')||t.includes('وصفة'))
  return 'تقدرين تشوفي وصفاتك الطبية من صفحة الوصفات الطبية وتحمليها.';
 if(t.includes('نعم')||t.includes('ايوه')||t.includes('أيوه')){
  return 'يمكنك اختيار التخصص والطبيب والوقت المناسب من هنا';
 }
 return 'أقدر أساعدك في المواعيد والنتائج والوصفات الطبية. اكتبي سؤالك بشكل أبسط.';
}
function sendMsg(e){
 e.preventDefault();
 const inp=document.getElementById('txt');
 const t=inp.value.trim();
 if(!t)return;
 addMsg(t,'me');inp.value='';
 setTimeout(function(){
  addMsg(botAnswer(t),'bot');
  const a=botAnswer(t);
  if(a.includes('المناسب')||a.includes('أوجهك')){
   document.getElementById('msgs').insertAdjacentHTML('beforeend','<a class="goto" href="booking.html">← الذهاب إلى المواعيد</a>');
  }
 },600);
}

// staff pages
const ROLES={
 admin:{name:'Admin Mona',job:'Administrator',ini:'M',col:'#7e6ae0',nav:[['Dashboard','🏠','admin.html'],['Users','👤','adminusers.html'],['Departments','🏢','admindeps.html'],['Doctors Schedule','🗓️','adminschedule.html'],['Room & Beds','🛏️','adminrooms.html'],['Appointments','📅','adminappts.html'],['Reports','📊','adminreports.html'],['Audit Log','📋','adminaudit.html'],['Settings','⚙️','adminsettings.html']]},
 doctor:{name:'Dr. Ahmed Hassan',job:'Doctor',ini:'AH',col:'#7e6ae0',nav:[['Dashboard','🏠','doctor.html'],['Patients','🧑','doctorpatients.html'],['Appointments','📅','doctorappts.html'],['Prescriptions','📰','doctorrx.html'],['Lab Requests','🧪','doctorresults.html'],['Profile','👤','doctorprofile.html']]},
 nurse:{name:'Nurse Sara',job:'Nurse',ini:'NS',col:'#c9a0a0',nav:[['Dashboard','🏠','nurse.html'],['Patients','🧑','nursepatients.html'],['Care Notes','📝','nursenotes.html'],['Vitals','💓','nursevitals.html'],['Appointments','📅','nurseappts.html'],['Profile','👤','nurseprofile.html']]},
 lab:{name:'Lab Tech Ahmed',job:'Lab Technician',ini:'LA',col:'#c9a0a0',nav:[['Dashboard','🏠','labtech.html'],['Lab Requests','🧪','labrequests.html'],['Results','📰','labtestresults.html'],['Patients','🧑','labpatients.html'],['Profile','👤','labprofile.html']]},
 pharmacy:{name:'Pharmacist Lina',job:'Pharmacist',ini:'PL',col:'#4a4a7a',nav:[['Dashboard','🏠','pharmacy.html'],['Prescriptions','📰','pharmrx.html'],['Dispensing','💊','pharmdispense.html'],['Patients','🧑','pharmpatients.html'],['Profile','👤','pharmprofile.html']]},
 radiologist:{name:'Radiologist Dr Ahmed',job:'Radiologist',ini:'RA',col:'#c9a0a0',nav:[['Dashboard','🏠','radiologist.html'],['Radiology Requests','📰','radrequests.html'],['Results','📰','radresults.html'],['Patients','🧑','radpatients.html'],['Profile','👤','radprofile.html']]},
 radpatient:{name:'Lila Ahmed',job:'Patient',ini:'LA',col:'#7eb0f0',nav:[['Dashboard','🏠','dashboard.html'],['Appointments','📅','appointments.html'],['Prescriptions','📰','prescriptions.html'],['AI Assistant','💬','assistant.html'],['Profile','👤','profile.html']]}
};
function renderRole(role,active,title,sub){
 const r=ROLES[role];
 document.getElementById('sb').innerHTML='<div class="brand2"><div class="heart">+</div>City Hospital</div>'+
  r.nav.map(n=>`<a class="item ${n[0]===active?'on':''}" href="${n[2]}"><span class="e">${n[1]}</span>${n[0]}</a>`).join('')+
  '<div class="grow"></div><a class="item" href="#" onclick="logout()"><span class="e">⎋</span>Logout</a>';
 document.getElementById('topbar').innerHTML=`<div class="ttl">${title||''}<small>${sub||''}</small></div><div class="bell">🔔<i></i></div><div class="who"><div class="avatar" style="background:${r.col}">${r.ini}</div><div>${r.name}<small>${r.job}</small></div> <span style="font-size:14px;color:#4a5ad8">v</span></div>`}
function pickFile(){document.getElementById('file').click()}
function showFile(inp){if(inp.files.length)document.getElementById('upmsg').textContent=inp.files[0].name}
// doctor returned results
const RES=[
 {p:'Lila Ahmed',t:'Lab',r:'Hemoglobin, WBC',d:'12 Nov 2025',s:'Ready',c:'good',who:'Lab Technician',by:'Dr. Ahmed Hassan',rep:'12 Nov 2025, 09:30 AM',txt:'Hemoglobin 14.2 g/dL is normal. WBC is a little high at 11.2 K/pL.'},
 {p:'Lila Ahmed',t:'Radiology',r:'Chest X - Ray',d:'12 Nov 2025',s:'Ready',c:'good',who:'Radiologist',by:'Dr. Ahmed Hassan',rep:'12 Niv 2025, 10:00 AM',txt:'Normal heart size. Lung fields are clear with no active infiltration. No pleural effusion. No bony abnormality seen.',whoname:'Dr. Ahmed'},
 {p:'Omar Khaled',t:'Lab',r:'Glucose',d:'11 Nov 2025',s:'Ready',c:'good',who:'Lab Technician',by:'Dr. Ahmed Hassan',rep:'11 Nov 2025, 11:15 AM',txt:'Fasting glucose is 112 mg/dL, slightly above the normal range.'},
 {p:'Fatma Hassan',t:'Radiology',r:'Knee MRI',d:'10 Nov 2025',s:'In review',c:'review',who:'Radiologist',by:'Dr. Ahmed Hassan',rep:'Not reported yet',txt:'The scan is still being reviewed by the radiologist.',whoname:'Dr. Ahmed'},
 {p:'Sara Ali',t:'Pharmacy',r:'Amoxicillin 500 mg',d:'12 Nov 2025',s:'Dispensed',c:'blue',who:'Pharmacist',by:'Dr. Ahmed Hassan',rep:'12 Nov 2025, 01:00 PM',txt:'Dispensed 1 capsule, 3 times a day.',whoname:'Lina'},
 {p:'Omar Khaled',t:'Nurse',r:'Vitals update',d:'12 Nov 2025',s:'Recorded',c:'blue',who:'Nurse',by:'Dr. Ahmed Hassan',rep:'12 Nov 2025, 08:45 AM',txt:'Vitals recorded and stable. Blood pressure 120/80.',whoname:'Sara'}];
let curType='All',curRes=0;
function showRes(){
 const rows=RES.map((x,i)=>({x,i})).filter(o=>curType==='All'||o.x.t===curType);
 document.getElementById('rrows').innerHTML=rows.map(o=>`<div class="rr ${o.i===curRes?'sel':''}" onclick="pickRes(${o.i})"><span>${o.x.p}</span><span>${o.x.t}</span><span>${o.x.r}</span><span>${o.x.d}</span><span class="rst ${o.x.c}">${o.x.s}</span></div>`).join('');
 document.getElementById('showing').textContent='Showing 1-'+rows.length+' of '+rows.length+' results';
 const x=RES[curRes];
 document.getElementById('dtitle').textContent=x.r;
 document.getElementById('dbadge').textContent=x.s;
 document.getElementById('dsub').textContent=x.p+' . P-100324 . '+x.t;
 document.getElementById('dwho').textContent=x.who;document.getElementById('dwhoname').textContent=x.whoname||'Lab Team';
 document.getElementById('dby').textContent=x.by;document.getElementById('drep').textContent=x.rep;
 document.getElementById('dtxt').textContent=x.txt}
function pickRes(i){curRes=i;showRes()}
function pickType(t,el){curType=t;document.querySelectorAll('.chips2 span').forEach(c=>c.classList.remove('on'));el.classList.add('on');
 const first=RES.findIndex(x=>t==='All'||x.t===t);if(first>=0)curRes=first;showRes()}
function sendToPatient(btn){btn.textContent='Sent to Patient';btn.disabled=true}
function sendRx(btn){
 document.getElementById('rx1').textContent='Dispensed';document.getElementById('rx1').className='rxd';
 btn.textContent='Sent';btn.disabled=true}

// forms and lists on staff pages
const CLS={'Pending':'bg or','In Progress':'bg bl','Completed':'bg gr','Dispensed':'bluebold','Done':'bg gr'};
function filterRows(){
 const q=document.getElementById('find').value.toLowerCase();
 document.querySelectorAll('#list tbody tr').forEach(r=>{r.style.display=r.innerText.toLowerCase().includes(q)?'':'none'})}
function stepStatus(btn){
 const st=btn.closest('tr').querySelector('.state');
 const steps=btn.dataset.steps.split(',');
 const i=Number(btn.dataset.i||0);
 st.textContent=steps[i];st.className='state '+CLS[steps[i]];
 if(i+1>=steps.length){btn.remove();return}
 btn.dataset.i=i+1;btn.textContent='Mark '+steps[i+1]}
function addRowTo(tbl,cells){
 const tr=document.createElement('tr');
 cells.forEach(c=>{const td=document.createElement('td');td.textContent=c;tr.appendChild(td)});
 document.querySelector('#'+tbl+' tbody').prepend(tr)}
function val(id){return document.getElementById(id).value.trim()}
function today(){return new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function addUser(){
 if(!val('un')){note('fmsg','Please enter a name');return}
 addRowTo('list',[val('un'),'U-'+(200+document.querySelectorAll('#list tbody tr').length),val('ur'),'Active']);
 document.getElementById('un').value='';note('fmsg','User added')}
function addRx(){
 if(!val('med')){note('fmsg','Please enter the medicine');return}
 addRowTo('list',[val('pt'),val('med'),val('dose'),today(),'Pending']);
 document.getElementById('med').value='';note('fmsg','Prescription added')}
function addCareNote(){
 if(!val('txt')){note('fmsg','Please write a note');return}
 addRowTo('list',[today(),val('pt'),val('txt'),'Nurse Sara']);
 document.getElementById('txt').value='';note('fmsg','Note saved')}
function addVitals(){
 if(!val('bp')||!val('hr')||!val('tmp')){note('fmsg','Please fill all the fields');return}
 addRowTo('list',[val('pt'),val('bp'),val('hr'),val('tmp'),today()]);
 note('fmsg','Vitals saved')}
function note(id,t){document.getElementById(id).textContent=t}
function saveSettings(){note('fmsg','Settings saved')}
function makeReport(name){note('fmsg',name+' report is ready')}
