'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('ac_'+k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem('ac_'+k,JSON.stringify(v))}catch{}}};
const root=document.documentElement,view=$('#view'),nav=$('#nav');

/* ---------- Data ---------- */
const SV=[
{id:1,n:'Servis Ringan',p:150000,d:'Perawatan dasar mobil',c:'Servis',r:'4,8 (1,2 rb ulasan)',t:'Servis ringan untuk menjaga performa mobil Anda.'},
{id:2,n:'Servis Besar',p:350000,d:'Perawatan lengkap',c:'Servis',t:'Pemeriksaan dan perawatan menyeluruh untuk kondisi prima.'},
{id:3,n:'Ganti Oli',p:100000,d:'Ganti oli mesin',c:'Servis',t:'Penggantian oli mesin sesuai kebutuhan kendaraan.'},
{id:4,n:'Ganti Ban',p:200000,d:'Ban berkualitas',c:'Servis',t:'Pemasangan ban berkualitas dengan pengecekan keseimbangan.'},
{id:5,n:'Filter Udara',p:85000,d:'Suku cadang filter',c:'Suku Cadang',t:'Filter udara pengganti untuk sirkulasi mesin yang bersih.'},
{id:6,n:'Kampas Rem',p:275000,d:'Suku cadang rem',c:'Suku Cadang',t:'Kampas rem pengganti untuk pengereman yang aman.'},
{id:7,n:'Karpet Mobil',p:180000,d:'Aksesoris interior',c:'Aksesoris',t:'Karpet pelindung lantai kabin.'},
{id:8,n:'Wiper Set',p:65000,d:'Aksesoris kaca',c:'Aksesoris',t:'Satu set wiper untuk pandangan jernih saat hujan.'}];
const get=id=>SV.find(s=>s.id==id);
const NAV=[['Detail','detail/1'],['Beranda','beranda'],['Galeri','galeri'],['Katalog','katalog'],['Tentang','tentang'],['Fitur Interaktif','interaktif'],['Kontak dan Tim','kontak']];
const GAL=[['Servis Ringan','Servis'],['Ganti Oli','Oli'],['Ganti Ban','Ban'],['Servis Besar','Servis'],['Pemeriksaan Rutin','Servis'],['Area Kerja','Bengkel']];
const FAQ=[['Bagaimana cara melihat katalog layanan?','Buka menu Katalog, pilih kategori, lalu tekan Lihat Detail pada layanan yang Anda minati.'],['Apakah ada garansi servis?','Setiap layanan disertai garansi servis. Tanyakan syarat lengkapnya ke tim kami lewat Live Chat.'],['Berapa lama proses perbaikan?','Durasi bergantung pada jenis layanan. Anda bisa memantaunya di Fitur Interaktif > Lacak Pesanan.']];

/* ---------- Promo ---------- */
const S={cart:store.get('cart',[]),promo:store.get('promo',false),
 orders:store.get('orders',[{id:1002,items:[['Servis Ringan',1,150000]],total:150000,at:'12 Des 2026 • 10:00',st:'Selesai'},{id:1001,items:[['Ganti Oli',1,100000]],total:100000,at:'5 Nov 2026 • 14:00',st:'Diproses'}]),
 user:store.get('user',{name:'Jelita Situmeang',email:'jelita@gmail.com',phone:'0812 3456 7890',addr:'Jl. Melati No. 12, Medan'}),
 book:store.get('book',null)};
const ui={cat:'Semua',q:'',thumb:0,qty:1,pay:'Transfer Bank',est:[1,3],day:null,hour:null,track:2,gal:'Semua',open:null,edit:false,faq:null};
const save=()=>{store.set('cart',S.cart);store.set('promo',S.promo);store.set('orders',S.orders);store.set('user',S.user);store.set('book',S.book);badge()};

/* ---------- Bantuan ---------- */
const car=w=>`<svg viewBox="0 0 120 56" width="${w}" style="max-width:100%" aria-hidden="true"><path class="cb" d="M7 40l6-12q4-8 15-10l22-5q10-2 20 0l22 5q10 2 14 11l6 11q2 6-5 6H12q-7 0-5-6z"/><path class="cw" d="M33 21l17-5h20l16 5z"/><circle class="ct" cx="30" cy="47" r="8"/><circle class="ct" cx="90" cy="47" r="8"/><circle class="cr" cx="30" cy="47" r="3"/><circle class="cr" cx="90" cy="47" r="3"/></svg>`;
const IC={wr:'<path d="M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 3-2-2z"/>',ge:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 2.3"/>',oi:'<path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12z"/>',ti:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>'};
const ico=p=>`<span class="io"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${p}</svg></span>`;
const ICS={1:IC.wr,2:IC.ge,3:IC.oi,4:IC.ti};
const CK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke-width="3" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)};
const badge=()=>{const n=S.cart.reduce((a,c)=>a+c.q,0),b=$('#badge');b.textContent=n;b.hidden=!n};
const go=h=>{location.hash='#/'+h};
const now=()=>{const d=new Date();return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})+' • '+d.toTimeString().slice(0,5)};
const calc=()=>{const L=S.cart.map(c=>({...c,s:get(c.id)})),sub=L.reduce((a,l)=>a+l.s.p*l.q,0),dis=S.promo?L.filter(l=>l.s.c==='Servis').reduce((a,l)=>a+l.s.p*l.q*.2,0):0;return{L,sub,dis,tot:sub-dis}};
const addCart=(id,q=1)=>{const c=S.cart.find(x=>x.id==id);c?c.q+=q:S.cart.push({id:+id,q});save()};
const setTheme=t=>{root.dataset.theme=t;store.set('theme',t)};
const head=(t,s)=>`<div style="margin-bottom:24px"><h1 style="font-size:34px;font-weight:800">${t}</h1><div class="mu" style="font-size:15px;margin-top:6px">${s}</div></div>`;
const pcard=s=>`<div class="cd pc"><div class="gy">${car(130)}</div><b>${s.n}</b><div class="rd" style="margin:4px 0">${fmt(s.p)}</div><div class="mu">${s.d}</div><a class="bt bk w" href="#/detail/${s.id}">Lihat Detail</a></div>`;
function modal(h){const m=$('#modal');m.innerHTML=`<div class="mc" role="dialog" aria-modal="true"><button class="cl" data-act="close" aria-label="Tutup">×</button>${h}</div>`;m.hidden=false;$('.cl',m).focus()}
const closeModal=()=>{$('#modal').hidden=true};

/* ---------- Views ---------- */
const V={
beranda:()=>`<section class="hero"><div><div class="kick">BENGKEL SERVIS TERPERCAYA</div><h1>Servis Mobil<br>Lebih Mudah!</h1><p>Perawatan terbaik untuk perjalanan yang lebih aman.</p><a class="bt" href="#/katalog">Lihat Katalog →</a></div><div class="inv" style="display:grid;place-items:center">${car(460)}</div></section>
<div class="m"><h2>Layanan Populer</h2><div class="g4">${SV.slice(0,4).map(s=>`<a class="cd svc" href="#/detail/${s.id}">${ico(ICS[s.id])}${s.n}</a>`).join('')}<div class="promo"><div style="font-size:22px;font-weight:800">Promo Spesial!</div><p style="font-size:13px;margin:8px 0 14px">Diskon hingga 20% untuk servis tertentu.</p><button class="bt" data-act="promo">${S.promo?'Promo aktif ✓':'Cek Promo'}</button></div></div></div>`,

katalog:()=>{const q=ui.q.toLowerCase(),L=SV.filter(s=>(ui.cat==='Semua'||s.c===ui.cat)&&(s.n+s.d).toLowerCase().includes(q));
 return `<div class="m two" style="--c:220px 1fr"><div><h2>Kategori</h2><div class="side">${['Semua','Servis','Suku Cadang','Aksesoris'].map(c=>`<button class="${ui.cat===c?'on':''}" data-act="cat" data-v="${c}">${c}</button>`).join('')}</div></div><div><h2>Katalog Layanan</h2>${q?`<p class="mu">Hasil untuk “${esc(ui.q)}”: ${L.length} item</p>`:''}${L.length?`<div class="g4">${L.map(pcard).join('')}</div>`:'<div class="empty">Tidak ada layanan yang cocok. Coba kata kunci lain.</div>'}</div></div>`},

detail:id=>{const s=get(id)||SV[0];return `<div class="m two" style="--c:1.1fr 1fr 320px"><div><div class="gy" style="height:320px">${car(300)}</div><div class="thumbs">${[0,1,2].map(i=>`<button class="gy ${ui.thumb===i?'on':''}" data-act="thumb" data-v="${i}" aria-label="Gambar ${i+1}">${car(80)}</button>`).join('')}</div></div>
<div><h1 style="font-size:30px;font-weight:800;margin-bottom:6px">${s.n}</h1><div class="rd" style="font-size:28px">${fmt(s.p)}</div><div class="mu" style="margin:8px 0 22px">${s.r?'★ '+s.r:'Belum ada ulasan'}</div><b>Deskripsi</b><p style="line-height:1.6;color:var(--mu)">${s.t}</p><b>Keunggulan:</b>${['Pengerjaan cepat','Teknisi profesional'].map(t=>`<div class="ck">${CK}${t}</div>`).join('')}</div>
<div style="display:grid;gap:16px"><div class="cd"><div class="qty" style="display:flex;justify-content:space-between;margin-bottom:14px"><button data-act="dq" data-v="-1" aria-label="Kurangi">−</button><span>${ui.qty}</span><button data-act="dq" data-v="1" aria-label="Tambah">+</button></div><button class="bt w" data-act="addD" data-id="${s.id}">Tambah ke Keranjang</button></div>
<div class="cd"><b>Informasi Lainnya</b>${['Garansi Servis','Pelayanan Profesional','Harga Transparan'].map(t=>`<div class="ck" style="padding:6px 0">${CK}${t}</div>`).join('')}</div></div></div>`},

keranjang:()=>{const c=calc();if(!c.L.length)return `<div class="m"><h2>Keranjang</h2><div class="cd empty"><p>Keranjang Anda masih kosong.</p><a class="bt" href="#/katalog">Telusuri Katalog</a></div></div>`;
 return `<div class="m"><h2>Keranjang</h2><div class="cd" style="padding:0"><div class="row hd"><span>Produk</span><span>Harga</span><span>Jumlah</span><span>Subtotal</span><span></span></div>${c.L.map(l=>`<div class="row"><div class="pr"><div class="gy">${car(70)}</div><div><b>${l.s.n}</b><div class="mu">${l.s.d}</div></div></div><span>${fmt(l.s.p)}</span><div class="qty"><button data-act="cq" data-id="${l.id}" data-v="-1" aria-label="Kurangi">−</button><span>${l.q}</span><button data-act="cq" data-id="${l.id}" data-v="1" aria-label="Tambah">+</button></div><b class="rd">${fmt(l.s.p*l.q)}</b><button class="rm" data-act="rm" data-id="${l.id}" aria-label="Hapus ${l.s.n}">🗑</button></div>`).join('')}</div>
<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:24px;flex-wrap:wrap;gap:16px"><a class="bt bo" href="#/katalog">Lanjut Belanja</a><div class="cd" style="width:min(380px,100%)">${c.dis?`<div class="line mu"><span>Subtotal</span><span>${fmt(c.sub)}</span></div><div class="line mu"><span>Diskon promo 20%</span><span>−${fmt(c.dis)}</span></div>`:''}<div class="line" style="font-size:18px"><b>Total</b><b class="rd">${fmt(c.tot)}</b></div><a class="bt w" href="#/pembayaran">Lanjut ke Pembayaran →</a></div></div></div>`},

pembayaran:()=>{const c=calc();if(!c.L.length)return V.keranjang();
 return `<div class="m two"><div><h2>Pembayaran</h2><b style="display:block;margin-bottom:14px">Metode Pembayaran</b>${['Transfer Bank','E-Wallet','QRIS'].map(m=>`<label class="cd opt"><input type="radio" name="pay" data-in="pay" value="${m}" ${ui.pay===m?'checked':''}>${m}</label>`).join('')}</div>
<div><h2>Ringkasan Pesanan</h2><div class="cd">${c.L.map(l=>`<div style="display:flex;gap:14px;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--bd);margin-bottom:14px"><div class="gy" style="width:80px;height:56px">${car(60)}</div><div><b>${l.s.n}</b><div class="mu">${l.q} x ${fmt(l.s.p)}</div></div></div>`).join('')}<div class="line mu"><span>Subtotal</span><span>${fmt(c.sub)}</span></div>${c.dis?`<div class="line mu"><span>Diskon promo</span><span>−${fmt(c.dis)}</span></div>`:''}<div class="line" style="margin-bottom:20px"><b>Total</b><b class="rd" style="font-size:20px">${fmt(c.tot)}</b></div><button class="bt w" data-act="pay">Bayar Sekarang →</button></div></div></div>`},

riwayat:()=>`<div class="m"><h2>Riwayat Pesanan</h2>${S.orders.length?`<div style="display:grid;gap:14px">${S.orders.map(o=>`<div class="cd"><div class="ord"><div class="gy">${car(70)}</div><div><b>${esc(o.items.map(i=>i[0]).join(', '))}</b><div class="mu">${o.at}</div></div><span><span class="pl ${o.st==='Selesai'?'ok':'pg'}">${o.st}</span></span><b>${fmt(o.total)}</b><button class="lk" data-act="open" data-id="${o.id}">Lihat Detail ${ui.open==o.id?'⌃':'›'}</button></div>${ui.open==o.id?`<div class="det">${o.items.map(i=>`<div class="line"><span>${esc(i[0])} × ${i[1]}</span><span>${fmt(i[2]*i[1])}</span></div>`).join('')}<div class="line"><b>Nomor pesanan</b><span>#${o.id}</span></div></div>`:''}</div>`).join('')}</div>`:'<div class="cd empty">Belum ada pesanan.</div>'}</div>`,

profil:()=>{const u=S.user,e=!ui.edit;const f=(l,k,t='text')=>`<label class="f">${l}<input name="${k}" type="${t}" value="${esc(u[k])}" ${e?'disabled':''} required></label>`;
 return `<div class="m two" style="--c:230px 1fr"><div class="cd side" style="padding:12px"><button class="on">Profil</button><a href="#/riwayat">Pesanan Saya</a><a href="#/kontak">Bantuan</a><button data-act="logout">Keluar</button></div>
<form class="cd two" style="--c:240px 1fr" data-form="profil"><div style="text-align:center"><div class="av"><svg width="70" height="70" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.5"/><path d="M3 21c0-5 4-8 9-8s9 3 9 8z"/></svg></div><h2 style="font-size:22px;margin-bottom:4px">${esc(u.name)}</h2><div class="mu" style="margin-bottom:16px">${esc(u.email)}</div>${e?'<button type="button" class="bt bo" data-act="edit">Edit Profil</button>':'<button class="bt">Simpan</button>'}</div>
<div><b style="font-size:18px;display:block;margin-bottom:14px">Informasi Akun</b>${f('Nama','name')}${f('Email','email','email')}${f('No. HP','phone','tel')}${f('Alamat','addr')}</div></form></div>`},

galeri:()=>{const L=GAL.filter(g=>ui.gal==='Semua'||g[1]===ui.gal);return `<div class="m">${head('Galeri','Dokumentasi layanan dan suasana bengkel AutoCare.')}<div style="display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap">${['Semua','Servis','Oli','Ban','Bengkel'].map(c=>`<button class="chip ${ui.gal===c?'on':''}" data-act="gf" data-v="${c}">${c}</button>`).join('')}</div><div class="gal">${L.map((g,i)=>`<button class="${i%3==1?'inv':''}" style="${i%3==1?'background:#1a1a1a;':i%3==2?'background:var(--tint);':''}" data-act="zoom" data-v="${g[0]}" aria-label="Perbesar ${g[0]}">${car(220)}<em>${g[0]}</em></button>`).join('')}</div><p class="mu">Ilustrasi sementara — ganti dengan foto asli bengkel Anda.</p></div>`},

tentang:()=>`<section class="hero"><div><div class="kick">TENTANG KAMI</div><h1 style="font-size:clamp(30px,4vw,44px)">Perawatan mobil yang jujur, cepat, dan nyaman.</h1><p>AutoCare membantu pemilik mobil merawat kendaraan lewat layanan servis yang mudah dipesan dan transparan.</p></div><div class="inv red" style="display:grid;place-items:center;background:var(--rd);border-radius:20px;height:230px">${car(300)}</div></section>
<div class="m"><h2>Nilai Kami</h2><div class="g4" style="margin-bottom:36px">${[['Pengerjaan Cepat','Servis efisien agar mobil segera kembali digunakan.',IC.wr],['Teknisi Profesional','Ditangani teknisi berpengalaman dan terlatih.',IC.ge],['Harga Transparan','Rincian biaya jelas sebelum pengerjaan dimulai.',IC.oi],['Garansi Servis','Jaminan atas setiap layanan yang kami kerjakan.',IC.ti]].map(v=>`<div class="cd" style="display:grid;gap:12px">${ico(v[2])}<b>${v[0]}</b><div class="mu" style="line-height:1.5">${v[1]}</div></div>`).join('')}</div><h2>Cara Kerja</h2><div class="cd g4">${[['Pilih layanan','Telusuri katalog dan tambahkan ke keranjang.'],['Jadwalkan & bayar','Pilih waktu dan metode pembayaran.'],['Datang & selesai','Teknisi mengerjakan, Anda pantau statusnya.']].map((s,i)=>`<div style="display:flex;gap:14px;align-items:center"><span class="io" style="background:var(--rd);color:#fff;font-weight:800;width:40px;height:40px;flex:none">${i+1}</span><div><b>${s[0]}</b><div class="mu">${s[1]}</div></div></div>`).join('')}</div></div>`,

interaktif:()=>{const tot=ui.est.reduce((a,i)=>a+get(i).p,0),days=[1,2,3,4,5].map(i=>{const d=new Date();d.setDate(d.getDate()+i);return d}),hrs=['09:00','10:00','13:00','15:00'],steps=['Pesanan diterima','Sedang dikerjakan','Pengecekan akhir','Selesai'];
 return `<div class="m">${head('Fitur Interaktif','Hitung biaya, jadwalkan servis, dan pantau pesanan Anda.')}<div class="two" style="--c:1fr 1fr .8fr">
<div class="cd"><h2 style="font-size:20px">Estimasi Biaya</h2>${SV.slice(0,4).map(s=>`<label class="ckb"><span><input type="checkbox" data-in="est" value="${s.id}" ${ui.est.includes(s.id)?'checked':''}>${s.n}</span><b>${fmt(s.p)}</b></label>`).join('')}<div class="line" style="margin:18px 0"><b>Total estimasi</b><b class="rd" style="font-size:22px">${fmt(tot)}</b></div><button class="bt w" data-act="addE">Tambah ke Keranjang</button></div>
<div class="cd"><h2 style="font-size:20px">Jadwalkan Servis</h2><b style="font-size:13px">${days[0].toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b><div class="days">${days.map((d,i)=>`<button class="${ui.day===i?'on':''}" data-act="day" data-v="${i}">${d.toLocaleDateString('id-ID',{weekday:'short'})}<b>${d.getDate()}</b></button>`).join('')}</div><b style="font-size:13px">Pilih jam</b><div class="hrs">${hrs.map(h=>`<button class="chip ${ui.hour===h?'on':''}" data-act="hour" data-v="${h}">${h}</button>`).join('')}</div><button class="bt bk w" data-act="book">Konfirmasi Jadwal</button>${S.book?`<p class="mu" style="margin-bottom:0">Jadwal terkonfirmasi: <b>${S.book}</b></p>`:''}</div>
<div class="cd"><h2 style="font-size:20px">Lacak Pesanan</h2>${steps.map((s,i)=>`<div class="stp ${i<ui.track?'d':''}"><i>${i<ui.track?'✓':i+1}</i><b style="font-weight:${i==ui.track-1?700:500}">${s}</b></div>`).join('')}<div class="mu" style="margin-bottom:14px">Servis Ringan • 12 Des 2026</div><button class="bt bo" data-act="track">${ui.track>=4?'Ulangi simulasi':'Majukan status (demo)'}</button></div></div></div>`},

kontak:()=>`<div class="m">${head('Kontak dan Tim','Hubungi kami atau kenali tim di balik AutoCare.')}<div class="two" style="--c:1fr 1.3fr;margin-bottom:36px">
<div><div class="cd inv" style="background:#1a1a1a;color:#fff;margin-bottom:20px"><h2 style="font-size:20px">Hubungi Kami</h2>${[['Telepon','0812 3456 7890'],['Email','cs@autocare.id'],['Alamat','[ALAMAT BENGKEL]'],['Jam operasional','[JAM OPERASIONAL]']].map(x=>`<div style="margin-bottom:14px"><div style="color:#ff8c96;font-size:13px">${x[0]}</div><b>${x[1]}</b></div>`).join('')}<button class="bt w" data-act="chat">Live Chat</button></div>
<div class="cd faq"><b style="font-size:18px">Pertanyaan yang Sering Diajukan</b>${FAQ.map((f,i)=>`<button aria-expanded="${ui.faq===i}" data-act="faq" data-v="${i}">${f[0]}<b class="rd">${ui.faq===i?'⌃':'⌄'}</b></button>${ui.faq===i?`<p>${f[1]}</p>`:''}`).join('')}</div></div>
<form class="cd" data-form="kontak" novalidate><h2 style="font-size:20px">Kirim Pesan</h2><label class="f">Nama<input name="n" placeholder="Nama Anda"></label><label class="f">Email<input name="e" type="email" placeholder="nama@email.com"></label><label class="f">Pesan<textarea name="m" rows="5" placeholder="Tulis pesan Anda"></textarea></label><button class="bt">Kirim</button></form></div>
<h2>Tim Kami</h2><div class="g4">${[1,2,3,4].map(()=>`<div class="cd pc"><div class="gy" style="aspect-ratio:4/3;font-size:12px;color:var(--mu);margin-bottom:12px">Foto tim</div><b>[Nama Anggota]</b><div class="mu">[Jabatan]</div></div>`).join('')}</div></div>`
};

/* ---------- ---------- */
function render(){
 const [p,a]=(location.hash.slice(2)||'beranda').split('/'),k=V[p]?p:'beranda';
 view.innerHTML=V[k](a);
 $$('a',nav).forEach(l=>l.classList.toggle('on',l.getAttribute('href').split('/')[1]===k));
 nav.classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
 document.title='AutoCare — '+k.charAt(0).toUpperCase()+k.slice(1);
}
window.addEventListener('hashchange',()=>{ui.qty=1;ui.thumb=0;ui.edit=false;render();scrollTo(0,0);view.focus({preventScroll:true})});
nav.innerHTML=NAV.map(n=>`<a href="#/${n[1]}">${n[0]}</a>`).join('');

/* ---------- Aksi ---------- */
const A={
 theme:()=>setTheme(root.dataset.theme==='dark'?'light':'dark'),
 menu:()=>{const o=nav.classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o)},
 close:closeModal,
 promo:()=>{S.promo=true;save();toast('Promo 20% aktif untuk layanan servis');render()},
 cat:t=>{ui.cat=t.dataset.v;render()},
 thumb:t=>{ui.thumb=+t.dataset.v;render()},
 dq:t=>{ui.qty=Math.max(1,ui.qty+ +t.dataset.v);render()},
 addD:t=>{addCart(t.dataset.id,ui.qty);toast(`${get(t.dataset.id).n} ditambahkan ke keranjang`)},
 cq:t=>{const c=S.cart.find(x=>x.id==t.dataset.id);c.q+= +t.dataset.v;if(c.q<1)S.cart=S.cart.filter(x=>x!==c);save();render()},
 rm:t=>{S.cart=S.cart.filter(x=>x.id!=t.dataset.id);save();render();toast('Item dihapus')},
 pay:()=>{const c=calc();S.orders.unshift({id:1000+S.orders.length+1,items:c.L.map(l=>[l.s.n,l.q,l.s.p]),total:c.tot,at:now(),st:'Diproses'});S.cart=[];S.promo=false;save();toast(`Pembayaran via ${ui.pay} berhasil`);go('riwayat')},
 open:t=>{ui.open=ui.open==t.dataset.id?null:t.dataset.id;render()},
 edit:()=>{ui.edit=true;render()},
 logout:()=>toast('Anda telah keluar (demo)'),
 gf:t=>{ui.gal=t.dataset.v;render()},
 zoom:t=>modal(`<h2 style="margin-bottom:14px">${t.dataset.v}</h2><div class="gy" style="padding:30px">${car(420)}</div>`),
 addE:()=>{if(!ui.est.length)return toast('Pilih minimal satu layanan');ui.est.forEach(i=>addCart(i));toast('Layanan ditambahkan ke keranjang')},
 day:t=>{ui.day=+t.dataset.v;render()},hour:t=>{ui.hour=t.dataset.v;render()},
 book:()=>{if(ui.day===null||!ui.hour)return toast('Pilih tanggal dan jam terlebih dahulu');const d=new Date();d.setDate(d.getDate()+ui.day+1);S.book=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})+', '+ui.hour;save();toast('Jadwal servis dikonfirmasi');render()},
 track:()=>{ui.track=ui.track>=4?1:ui.track+1;render()},
 faq:t=>{ui.faq=ui.faq==t.dataset.v?null:+t.dataset.v;render()},
 chat:()=>{modal(`<h2 style="font-size:20px">Live Chat</h2><div class="chat" id="chat"><p>Halo! Ada yang bisa kami bantu?</p></div><form data-form="chat" style="display:flex;gap:8px"><input class="f" style="flex:1;margin:0;padding:11px 14px;border:1px solid var(--bd);border-radius:8px;background:var(--bg)" name="t" placeholder="Tulis pesan…" aria-label="Pesan" autocomplete="off"><button class="bt">Kirim</button></form>`);$('[name=t]').focus()}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&A[t.dataset.act])A[t.dataset.act](t);else if(e.target.id==='modal')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.in==='pay')ui.pay=t.value;if(t.dataset.in==='est'){const v=+t.value;ui.est=t.checked?[...ui.est,v]:ui.est.filter(x=>x!==v);render()}});
$('#q').addEventListener('input',e=>{ui.q=e.target.value;ui.cat='Semua';if(!location.hash.startsWith('#/katalog'))go('katalog');else render()});
document.addEventListener('submit',e=>{const f=e.target,k=f.dataset.form;if(!k)return;e.preventDefault();const d=Object.fromEntries(new FormData(f));
 if(k==='profil'){Object.assign(S.user,d);ui.edit=false;save();render();toast('Profil disimpan')}
 if(k==='kontak'){$$('.er',f).forEach(x=>x.remove());let ok=true;const bad=(n,m)=>{ok=false;const i=f.elements[n];i.insertAdjacentHTML('afterend',`<span class="er">${m}</span>`)};
  if(!d.n.trim())bad('n','Nama wajib diisi');if(!/^\S+@\S+\.\S+$/.test(d.e))bad('e','Masukkan email yang valid');if(d.m.trim().length<5)bad('m','Pesan minimal 5 karakter');
  if(ok){f.reset();toast('Pesan terkirim. Terima kasih!')}}
 if(k==='chat'){const c=$('#chat'),t=d.t.trim();if(!t)return;c.insertAdjacentHTML('beforeend',`<p class="me">${esc(t)}</p>`);f.reset();setTimeout(()=>{c.insertAdjacentHTML('beforeend','<p>Terima kasih! Tim AutoCare akan segera membalas.</p>');c.scrollTop=c.scrollHeight},600)}});
badge();render();
