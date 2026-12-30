// Oda mesajları yalnız mevcut eşler arasında gider. Yönetici bandını sadece Firestore günceller.
const clean=(s,n)=>typeof s==='string'&&s.length<=n?s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim():'';
function node(tag,text=''){const n=document.createElement(tag);n.textContent=text;return n}
function isolate(el){
 for(const k of ['keydown','keyup','keypress','touchstart','touchend','pointerdown','pointerup','mousedown','mouseup','click','wheel'])el.addEventListener(k,e=>e.stopPropagation());
}
const css=`
 :host{all:initial;font:600 14px/1.4 system-ui;color:#fff}
 *{box-sizing:border-box}[hidden]{display:none!important}
 #band,#peek,#chatBtn{position:fixed;z-index:71}
 #band,#peek{pointer-events:none;left:50%;transform:translateX(-50%);text-align:center;border-radius:15px;overflow-wrap:anywhere;background:#19142cf2;box-shadow:0 5px 22px #12072944;max-width:min(88vw,510px);width:max-content;padding:9px 16px}
 #band{top:19%;border:1px solid #ffc85c;font-size:clamp(15px,2vw,20px)}
 #band b{display:block;color:#ffd569;font-size:12px;letter-spacing:1px}
 #peek{bottom:22%;max-width:min(66vw,390px)}
 button,input{font:inherit;border:0;border-radius:12px;min-height:44px;padding:0 12px}
 button{background:#ffd569;color:#41210f;cursor:pointer}
 #chatBtn{pointer-events:auto;display:flex;align-items:center;gap:5px;border:1px solid #ffffff52;background:#211934ee;color:white;min-width:44px;justify-content:center;padding:0 9px}
 #chatBtn[data-new]::after{content:'';position:absolute;top:3px;right:3px;background:#ffdc68;border-radius:50%;width:9px;height:9px}
 dialog{margin:auto;position:fixed;background:#19152a;color:#fff;border:1px solid #ffffff33;border-radius:20px;padding:14px;width:min(410px,95vw);max-height:93dvh;overflow:auto}
 dialog::backdrop{background:#09051d66}
 header,form{display:flex;gap:7px;align-items:center}header{justify-content:space-between;font-size:17px}
 header button{background:#373049;color:white;font-size:14px}
 #log{height:clamp(65px,33dvh,255px);overflow:auto;overscroll-behavior:contain;padding:8px 0;overflow-wrap:anywhere}
 #log div{background:#2e2646;border-radius:11px;padding:8px 10px;margin:4px 0}
 b{color:#ffdf87}input{background:#fff;color:#1c182f;min-width:0;flex:1;font-size:16px}
 output{display:block;color:#dfd8f8;font-size:12px;margin:6px 0}
`;
function layer(){
 const h=node('div'),root=h.attachShadow({mode:'open'});root.append(node('style',css));document.body.append(h);return root;
}
// "yakinda" mevcut yönetici tarafından yazılabilen herkese açık duyuru koleksiyonudur.
// Ayrı belge ve sentAt kullanılır. Ana sitenin t sıralı haber listesine girmez.
export function announcements({F,db,auth}){
 const ref=F.doc(db,'yakinda','honey-live'),root=layer(),band=node('div');
 band.id='band';band.role='status';band.hidden=true;root.append(band);
 let timer,seen=0;
 F.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
   if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
   const v=snap.data(),stamp=v?.sentAt?.toMillis?.(),text=clean(v?.message,160);
   if(!text||!Number.isFinite(stamp)||stamp<=seen)return;
   seen=stamp;
   const left=stamp+14000-Date.now();
   if(left<=0)return;
   band.replaceChildren(node('b','HONEY LEGENDS · YÖNETİCİ'),node('span',text));
   band.hidden=false;clearTimeout(timer);timer=setTimeout(()=>band.hidden=true,Math.min(left,14000));
 },()=>{band.hidden=true});
 return function attach(main,check){
   const form=node('form'),input=node('input'),send=node('button','Duyur'),info=node('output','Tüm odalara ve tek kişilik oyuna gönderilir.');
   form.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 14px;pointer-events:auto';
   input.style.cssText='flex:1;min-width:115px;border:1px solid #ffffff44;background:#100e1c;color:white;padding:11px;border-radius:12px;font:16px system-ui;pointer-events:auto';
   input.placeholder=input.ariaLabel='Herkese duyuru';input.maxLength=160;input.required=true;input.autocomplete='off';
   info.style.cssText='width:100%;font-size:12px;color:#ffe2a3';send.style.padding='0 14px';
   form.append(input,send,info);main.prepend(form);
   form.onsubmit=async e=>{
    e.preventDefault();
    const message=clean(input.value,160),uid=auth.currentUser?.uid;
    if(!message||send.disabled)return;
    if(!uid||!check()||!navigator.onLine){info.textContent='Bağlantı veya yetki yok.';return}
    send.disabled=true;info.textContent='Gönderiliyor…';
    try{
      await F.runTransaction(db,async tx=>{
        const last=(await tx.get(ref)).data()?.sentAt?.toMillis?.();
        if(!check()||!form.isConnected||auth.currentUser?.uid!==uid||!navigator.onLine)throw Error();
        if(Date.now()-last<3000)throw Error('wait');
        tx.set(ref,{message,sentAt:F.serverTimestamp()});
      });
      input.value='';info.textContent='Duyuru yayımlandı.';
    }catch(e){info.textContent=e.message==='wait'?'Duyurular arasında 3 saniye bekle.':'Gönderilemedi. Yetkini ve bağlantını kontrol et.'}
    finally{send.disabled=false}
   };
 };
}
let receive=null;
export function incoming(peer,v){receive?.(peer,v)}
export async function enterRoom(room,game){
 if(window.KRYZE_C?.mod!=='cok'){room.goster(true);return}
 if(receive){room.goster(true);return}
 const root=layer(),toggle=node('button'),peek=node('div'),panel=node('dialog'),head=node('header'),log=node('div'),form=node('form'),input=node('input'),send=node('button','Gönder'),info=node('output'),close=node('button','Kapat'),mute=node('button','Sustur');
 const online=document.querySelector('.ko-d');
 toggle.id='chatBtn';toggle.ariaLabel='Oda sohbeti';toggle.hidden=true;
 toggle.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-width="2"><path d="M4 4h16v13H10l-6 4zM8 9h8m-8 4h5"/></svg>';
 peek.id='peek';peek.hidden=true;log.id='log';log.role='log';panel.ariaLabel='Oda sohbeti';
 input.maxLength=120;input.placeholder=input.ariaLabel='Mesaj yaz';input.autocomplete='off';input.enterKeyHint='send';
 head.append(node('b','Oda sohbeti'),mute,close);form.append(input,send);panel.append(head,log,info,form);root.append(toggle,peek,panel);
 isolate(toggle);isolate(panel);
 let last=-Infinity,muted=false,timer,opened=false;
 const times=new WeakMap();
 function add(name,text){
   const line=node('div');line.append(node('b',name+'  '),document.createTextNode(text));log.append(line);
   if(log.childElementCount>40)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;
   if(!panel.open&&!muted){
    peek.replaceChildren(line.cloneNode(true));peek.hidden=false;toggle.dataset.new='';
    clearTimeout(timer);timer=setTimeout(()=>peek.hidden=true,4200);
   }
 }
 receive=(peer,value)=>{
   if(!room.acik||muted||room.kisiler.get(peer.id)!==peer)return;
   const now=performance.now(),text=clean(value,120);
   if(!text||now-(times.get(peer)??-Infinity)<1100)return;
   times.set(peer,now);add(clean(peer.ad,32)||'Oyuncu',text);
 };
 function place(){
   if(!online)return;
   const r=online.getBoundingClientRect();
   toggle.style.left=Math.max(3,Math.min(innerWidth-50,r.right+5))+'px';
   toggle.style.top=Math.max(2,Math.min(innerHeight-48,r.top+(r.height-44)/2))+'px';
 }
 const hint=()=>info.textContent=muted?'Sohbet susturuldu.':room.kisiler.size?'Yalnız odadakiler görür. Kişisel bilgi paylaşma.':'Henüz odada başka oyuncu yok.';
 mute.onclick=()=>{muted=!muted;mute.textContent=muted?'Ses aç':'Sustur';input.disabled=send.disabled=muted;hint()};
 toggle.onclick=()=>{
   if(!room.acik||game.uiOpen)return;
   document.exitPointerLock?.();game.uiOpen=true;peek.hidden=true;delete toggle.dataset.new;
   panel.showModal();log.scrollTop=log.scrollHeight;hint();input.focus();
 };
 close.onclick=()=>panel.close();
 panel.onclose=()=>{game.uiOpen=!!document.querySelector('#modal:not([hidden]),#over:not([hidden]),dialog[open]')};
 form.onsubmit=e=>{
   e.preventDefault();const now=performance.now(),text=clean(input.value,120);
   if(!room.acik||muted||!room.kisiler.size)return hint();
   if(!text)return;
   if(now-last<1300){info.textContent='Biraz yavaş yaz.';return}
   room.olay({honeySay:text});last=now;add('Sen',text);input.value='';hint();input.focus();
 };
 function refresh(){
   if(opened&&!room.acik){
     panel.close();log.replaceChildren();input.value='';peek.hidden=true;delete toggle.dataset.new;
   }
   opened=room.acik;toggle.hidden=!opened||!!online?.hidden;
   if(opened)place();
 }
 if(online)new MutationObserver(refresh).observe(online,{attributes:true,attributeFilter:['class','hidden'],childList:true});
 addEventListener('resize',place);
 const params=new URLSearchParams(location.search);
 if(!params.get('oda')&&params.get('kur')!=='1'){
   peek.textContent='Ortak odaya bağlanıyor…';peek.hidden=false;
   try{await room.gir('',true);peek.textContent='Ortak odaya katıldın.'}
   catch{peek.textContent='Bağlanılamadı. Online menüsünden tekrar dene.'}
   timer=setTimeout(()=>peek.hidden=true,2600);
 }
 room.goster(true);refresh();
}
