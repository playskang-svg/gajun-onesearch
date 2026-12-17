// 노써치식 화면 공통 CSS (template.mjs 가 head 에 넣는다)
export const NS_CSS = `
/* ── 노써치식 화면 (2026-12-11) ── */
.ns{padding:14px 0 40px;background:#fff}
.ns .wrap{max-width:1100px}
.blue{color:#2563eb}
.ph{font-size:22px;margin:6px 0 12px}
.ph2{font-size:20px;border:0;margin:6px 0 6px;padding:0}
.hsec{margin:0 0 30px}
.sh{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px}
.sh h2{font-size:19px;border:0;margin:0;padding:0}
.sh a{font-size:13px;color:#6b7280;font-weight:700;white-space:nowrap}
.shs{font-size:13px;color:#6b7280;margin:-4px 0 12px}
.adn{font-size:11px;color:#9ca3af;margin:10px 0 0;line-height:1.5}
.banner{margin:0 -20px 22px;overflow:hidden}
.btrack{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:0 20px;scrollbar-width:none}
.btrack::-webkit-scrollbar{display:none}
.bn{position:relative;flex:0 0 100%;max-width:560px;scroll-snap-align:center;border-radius:18px;padding:22px 20px;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:170px;box-sizing:border-box;color:#111827}
.bn:hover{text-decoration:none}
.bt small{display:block;font-size:12px;color:#4b5563;font-weight:700;margin:0 0 6px}
.bt b{display:block;font-size:22px;line-height:1.3;letter-spacing:-.03em;font-weight:900}
.bt em{display:inline-block;margin-top:12px;font-style:normal;font-size:13px;font-weight:800;color:#2563eb}
.bimg{display:flex;align-items:flex-end}
.bimg img{width:86px;height:86px;object-fit:contain;mix-blend-mode:multiply;margin-left:-22px}
.bimg img:first-child{width:118px;height:118px;margin:0}
.bno{position:absolute;right:14px;bottom:10px;font-size:11px;background:rgba(0,0,0,.35);color:#fff;border-radius:999px;padding:1px 8px}
.gtabs{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;scrollbar-width:none}
.gtabs::-webkit-scrollbar{display:none}
.gtabs button{flex:0 0 auto;border:1px solid #e5e7eb;background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;font-weight:700;color:#4b5563;cursor:pointer}
.gtabs button.on{background:#111827;border-color:#111827;color:#fff}
.hq{font-weight:800;font-size:16px;margin:4px 0 12px}
.cgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px 6px}
@media(min-width:700px){.cgrid{grid-template-columns:repeat(8,1fr)}}
.cico{display:flex;flex-direction:column;align-items:center;gap:6px;color:#111827;text-align:center}
.cico:hover{text-decoration:none}
.ci{position:relative;width:64px;height:64px;border-radius:20px;background:#f3f5f8;display:grid;place-items:center;overflow:visible}
.ci img{width:50px;height:50px;object-fit:contain;mix-blend-mode:multiply}
.ci b{font-size:22px;color:#9ca3af}
.cico.all .ci b{color:#2563eb;font-size:26px}
.cn{font-size:12px;font-weight:600;line-height:1.3;word-break:keep-all}
.cico.soon{opacity:.45}
.ti,.tg{position:absolute;top:-6px;right:-8px;font-style:normal;font-size:9px;font-weight:900;border-radius:999px;padding:1px 5px;color:#fff;background:#2563eb}
.tg{background:#10b981}
.legend{font-size:12px;color:#6b7280;margin:0 0 14px}
.legend em{position:static;margin:0 4px 0 6px}
.gh{font-size:17px;border:0;margin:18px 0 12px;padding:0}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tile{position:relative;border-radius:16px;padding:16px;min-height:96px;color:#111827;overflow:hidden}
.tile:hover{text-decoration:none}
.tile b{display:block;font-size:16px;font-weight:900;margin:0 0 4px}
.tile span{display:block;font-size:12px;color:#4b5563;max-width:75%}
.tile i{position:absolute;right:12px;bottom:8px;font-style:normal;font-size:34px}
.t1{background:#eef4ff}.t2{background:#f2fbf6}
.hscroll{display:flex;gap:12px;overflow-x:auto;padding:0 0 6px;scrollbar-width:thin}
.pk{flex:0 0 150px;color:#111827}
.pk:hover{text-decoration:none}
.pki{display:grid;place-items:center;width:150px;height:150px;background:#f3f5f8;border-radius:16px;margin:0 0 8px}
.pki img{width:118px;height:118px;object-fit:contain;mix-blend-mode:multiply}
.pk b{display:block;font-size:14px}
.pk span{font-size:11px;color:#9ca3af}
.glist{display:grid;grid-template-columns:repeat(2,1fr);gap:18px 12px}
@media(min-width:700px){.glist{grid-template-columns:repeat(3,1fr);gap:22px 16px}}
.gc{display:flex;flex-direction:column;color:#111827;min-width:0}
.gc:hover{text-decoration:none}.gc:hover .gt{color:#2563eb;text-decoration:underline}
.gci{display:grid;place-items:center;aspect-ratio:4/3;background:#f3f5f8;border-radius:14px;overflow:hidden;margin:0 0 9px}
.gci img{width:82%;height:82%;object-fit:contain;mix-blend-mode:multiply}
.gci.photo{aspect-ratio:1200/630}
.gci.photo img{width:100%;height:100%;object-fit:cover;mix-blend-mode:normal}
.gci.ph b{font-size:32px;color:#9ca3af}
.gcb{display:flex;flex-direction:column;gap:3px;min-width:0}
.gk{display:block;font-size:11.5px;color:#2563eb;font-weight:800}
.gt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:800;font-size:14.5px;line-height:1.4;letter-spacing:-.02em}
.gd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;color:#6b7280;line-height:1.45;margin-top:1px}
.talist{display:grid;gap:10px}
@media(min-width:800px){.talist{grid-template-columns:repeat(3,1fr)}}
.ta{display:flex;gap:12px;border:1px solid #eef0f3;border-radius:14px;padding:12px;color:#111827}
.ta:hover{text-decoration:none;border-color:#bfdbfe}
.tai img{width:72px;height:72px;object-fit:contain;mix-blend-mode:multiply;background:#f3f5f8;border-radius:12px}
.tab{flex:1;min-width:0}.tab b{font-size:14px}
.tab .sbars{margin:6px 0 0;padding:8px}
.hscroll.rv{gap:10px}
.rvi{flex:0 0 270px;display:flex;gap:10px;background:#f8fafc;border-radius:14px;padding:12px;color:#111827}
.rvi:hover{text-decoration:none}
.rvi img{width:56px;height:56px;object-fit:contain;mix-blend-mode:multiply;flex:0 0 auto}
.rvi q{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;line-height:1.5}
.rvi small{display:block;font-size:11px;color:#9ca3af;margin-top:4px}
.wk{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr;gap:4px 20px}
@media(min-width:700px){.wk{grid-template-columns:1fr 1fr}}
.wk li{margin:0}
.wk a{display:flex;align-items:center;gap:10px;padding:8px 0;color:#111827}
.wk a:hover{text-decoration:none}
.wn{width:20px;font-weight:900;color:#2563eb;text-align:center}
.wk img{width:52px;height:52px;object-fit:contain;mix-blend-mode:multiply;background:#f3f5f8;border-radius:10px}
.wk b{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;font-size:14px}
.wk small{font-size:12px;color:#9ca3af}
.about{background:#f8fafc;border-radius:16px;padding:18px}
.about h1{font-size:17px;margin:0 0 6px}.about p{font-size:13px;color:#4b5563;margin:0}
.chead{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:6px 0 12px}
.chead small{font-size:12px;color:#6b7280;font-weight:700}
.chead h1{font-size:24px;margin:2px 0 4px}
.chead p{font-size:12px;color:#6b7280;margin:0}
.chimg{display:flex}
.chimg img{width:60px;height:60px;object-fit:contain;mix-blend-mode:multiply;background:#f3f5f8;border-radius:14px;margin-left:-10px;border:2px solid #fff}
.ctabs{display:flex;gap:2px;overflow-x:auto;border-bottom:1px solid #e5e7eb;margin:0 0 18px;position:sticky;top:58px;background:#fff;z-index:10;scrollbar-width:none}
.ctabs::-webkit-scrollbar{display:none}
.ctabs a,.ctabs span{flex:0 0 auto;padding:11px 12px;font-size:15px;font-weight:800;color:#6b7280;border-bottom:2px solid transparent}
.ctabs a.on{color:#111827;border-color:#111827}
.ctabs a:hover{text-decoration:none;color:#111827}
.ctabs .off{color:#d1d5db;cursor:default}
.pcrow{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.sq{margin:0 0 30px;padding:14px 16px;border:1px solid #e5e7eb;border-radius:14px;background:#fff}
.sq-h{margin:0 0 8px;font-size:15px;font-weight:800;color:#111827}
.sq-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:6px 0}
.sq-tag{flex:none;font-size:12px;font-weight:800;color:#fff;background:#111827;border-radius:6px;padding:3px 8px}
.sq-row a{font-size:14px;color:#1d4ed8;background:#eff6ff;border-radius:999px;padding:5px 11px;line-height:1.35}
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px 10px;margin:0 0 18px}
@media(min-width:700px){.pgrid{grid-template-columns:repeat(4,1fr)}}
.pc{position:relative;display:flex;flex-direction:column;color:#111827;min-width:0}
.pc:hover{text-decoration:none}.pc:hover .pcn{text-decoration:underline}
.pc .no{position:absolute;left:6px;top:6px;z-index:1;background:#111827;color:#fff;font-size:12px;font-weight:900;border-radius:6px;padding:1px 7px}
.pci{display:grid;place-items:center;aspect-ratio:1;background:#f3f5f8;border-radius:14px;margin:0 0 8px;overflow:hidden}
.pci img{width:80%;height:80%;object-fit:contain;mix-blend-mode:multiply}
.pcb{display:flex;flex-direction:column;gap:2px}
.pcbr{font-size:12px;color:#6b7280;font-weight:700}
.pcn{font-size:13px;font-weight:700;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pcp{font-size:15px;font-weight:900}
.pcs{font-size:12px;color:#6b7280}.pcs b{color:#111827}
.rk-ad,.rk{list-style:none;padding:0;margin:0 0 12px}
.rk li{margin:0;border-bottom:1px solid #f1f3f5}
.rk li[hidden]{display:none}
.rk a{display:flex;gap:12px;padding:14px 0;color:#111827;align-items:flex-start}
.rk a:hover{text-decoration:none}
.rno{font-size:18px;font-weight:900;color:#2563eb;width:22px;text-align:center;flex:0 0 auto}
.rk img{width:80px;height:80px;object-fit:contain;mix-blend-mode:multiply;background:#f3f5f8;border-radius:12px;flex:0 0 auto}
.rb{display:flex;flex-direction:column;gap:3px;min-width:0}
.rb>b{font-size:14px;line-height:1.4}
.rsc{font-size:12px;color:#6b7280}
.spk{display:flex;flex-wrap:wrap;gap:4px}
.spk i{font-style:normal;font-size:11px;background:#f3f4f6;border-radius:6px;padding:2px 6px;color:#4b5563}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
.chips button{border:1px solid #d1d5db;background:#fff;border-radius:999px;padding:7px 13px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.chips button.on{background:#eff6ff;border-color:#2563eb;color:#1d4ed8}
.howto{background:#f8fafc;border-radius:14px;padding:14px;margin:10px 0 14px;font-size:13px}
.howto p{margin:8px 0 0;color:#4b5563}
.hw{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.hw span{background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:3px 8px;font-weight:700;font-size:12px}
.rcrit{display:grid;gap:8px}
.rcrit a{display:block;border:1px solid #eef0f3;border-radius:14px;padding:13px 14px;color:#111827}
.rcrit a:hover{text-decoration:none;border-color:#93c5fd}
.rcrit b{display:block;font-size:15px}.rcrit span{font-size:12px;color:#6b7280}
.rkall{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:0 0 14px}
@media(min-width:700px){.rkall{grid-template-columns:repeat(4,1fr)}}
.rkall a{display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid #eef0f3;border-radius:14px;padding:14px 10px;color:#111827;text-align:center}
.rkall a:hover{text-decoration:none;border-color:#93c5fd}
.rkall img{width:96px;height:96px;object-fit:contain;mix-blend-mode:multiply}
.rkc{font-size:12px;font-weight:800;color:#2563eb}.rkall b{font-size:13px}.rkall span{font-size:12px}
.toptabs{display:flex;gap:18px;border-bottom:1px solid #e5e7eb;margin:0 0 14px}
.toptabs a{padding:10px 0;font-weight:900;font-size:16px;color:#9ca3af;border-bottom:2px solid transparent}
.toptabs a.on{color:#111827;border-color:#111827}
.toptabs a:hover{text-decoration:none}
.empty{color:#6b7280;font-size:14px;background:#f8fafc;border-radius:14px;padding:18px}
.bc{font-size:12px;color:#6b7280;margin:4px 0 10px}.bc a{color:#6b7280}
.pdtop{display:grid;gap:18px;margin:0 0 28px}
@media(min-width:800px){.pdtop{grid-template-columns:420px 1fr;align-items:start}}
.pdimg{background:#f3f5f8;border-radius:20px;display:grid;place-items:center;aspect-ratio:1}
.pdimg img{width:82%;height:82%;object-fit:contain;mix-blend-mode:multiply}
.pdinfo h1{font-size:21px;margin:2px 0 8px}
.pdp{font-size:22px;font-weight:900;margin:0 0 4px}.pdp small{font-size:12px;color:#9ca3af;font-weight:600}
.pds{font-size:14px;color:#6b7280;margin:0 0 14px}
.pdrank{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px}
.pdrank a{display:flex;flex-direction:column;background:#eff6ff;border-radius:14px;padding:12px;color:#111827}
.pdrank a:hover{text-decoration:none}
.pdrank small{font-size:12px;color:#4b5563}.pdrank b{font-size:22px;color:#1d4ed8}.pdrank span{font-size:12px;color:#6b7280}
.buy.big{display:block;text-align:center;padding:15px;border-radius:12px;font-size:16px}
.spec{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:0 0 10px}
@media(min-width:700px){.spec{grid-template-columns:repeat(3,1fr)}}
.spec div{background:#f8fafc;border-radius:12px;padding:10px 12px}
.spec small{display:block;font-size:12px;color:#6b7280}.spec b{font-size:14px}
.spall summary{cursor:pointer;font-weight:800;font-size:14px;color:#2563eb;margin:0 0 8px}
.spall th{text-align:left;width:34%;background:#f8fafc;font-size:13px;padding:8px;border-bottom:1px solid #eef0f3}
.spall td{font-size:13px;padding:8px;border-bottom:1px solid #eef0f3}
.score{display:grid;grid-template-columns:130px 1fr;gap:14px;align-items:center;margin:0 0 14px}
.sbig{display:flex;flex-direction:column;align-items:center;justify-content:center;background:#eff6ff;border-radius:16px;padding:16px 8px;text-align:center}
.sbig b{font-size:40px;line-height:1;color:#1d4ed8;font-weight:900}.sbig span{font-size:13px;color:#6b7280}.sbig small{font-size:11px;color:#4b5563;margin-top:6px}
.sdt{font-size:13px;font-weight:800;margin:0 0 4px}
.sdist .sb{grid-template-columns:40px 1fr 40px}
.h3s{font-size:16px;margin:8px 0 6px}
.pcx{display:grid;gap:10px}
@media(min-width:700px){.pcx{grid-template-columns:1fr 1fr}}
.pcx>div{background:#f8fafc;border-radius:14px;padding:14px}
.pcx b{display:block;margin:0 0 6px}
.pcx ul{margin:0;padding-left:18px;font-size:14px}
.buyinfo{display:flex;align-items:center;gap:12px;border:1px solid #eef0f3;border-radius:14px;padding:12px}
.buyinfo img{width:56px;height:56px;object-fit:contain;mix-blend-mode:multiply}
.buyinfo div{flex:1}.buyinfo b{display:block}.buyinfo span{font-size:12px;color:#6b7280}
.buyinfo .buy{padding:10px 14px;border-radius:10px;font-size:14px;min-height:44px;display:inline-grid;place-items:center}
.rk-st,.rk.ex{margin-top:6px}
.slist{display:grid;gap:6px}
.slist a{display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;color:#111827}
.slist a:hover{background:#f8fafc;text-decoration:none}
.slist img{width:48px;height:48px;object-fit:contain;mix-blend-mode:multiply;background:#f3f5f8;border-radius:10px}
.rk-x{}
[hidden]{display:none!important}
.rk .rno{margin-top:26px}
.pc.st .pcs{color:#2563eb;font-weight:700}
.rk i.rk,.rk-i{}
i.rkt{font-style:normal;font-size:11px;color:#0ea5e9;font-weight:800}

/* 글 상단 히어로 (노써치 상품 상세 상단식, 2026-12-11) */
.phx{margin:0 0 26px;border:1px solid #eef0f3;border-radius:20px;padding:16px;background:#fff}
.phx-top{display:grid;gap:16px}
@media(min-width:640px){.phx-top{grid-template-columns:260px 1fr;align-items:center}}
.phx-img{position:relative;display:grid;place-items:center;aspect-ratio:1;background:#f3f5f8;border-radius:16px}
.phx-img img{width:80%;height:80%;object-fit:contain;mix-blend-mode:multiply}
.phx-badge{position:absolute;left:10px;top:10px;background:#2563eb;color:#fff;font-size:12px;font-weight:900;border-radius:8px;padding:3px 9px}
.phx-br{display:block;font-size:13px;color:#6b7280;font-weight:700}
.phx-name{display:block;font-size:19px;line-height:1.4;font-weight:900;color:#111827;margin:2px 0 8px}
.phx-price{font-size:22px;font-weight:900;color:#111827}.phx-price small{font-size:12px;color:#9ca3af;font-weight:600}
.phx-stat{font-size:14px;color:#6b7280;margin:2px 0 12px}
.phx-rank{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 12px}
.phx-rank span{background:#eff6ff;border-radius:12px;padding:8px 6px;text-align:center}
.phx-rank small{display:block;font-size:11px;color:#4b5563}.phx-rank b{font-size:18px;color:#1d4ed8}
.phx-btn{display:block;text-align:center;border-radius:12px;padding:15px;font-size:17px;font-weight:900}
.phx-more{display:block;text-align:center;font-size:13px;font-weight:700;color:#6b7280;margin:10px 0 0}
.phx-others{margin:16px 0 0;border-top:1px solid #f1f3f5;padding:12px 0 0}
.phx-others p{font-size:13px;font-weight:800;margin:0 0 8px}
.phx-ol{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.phx-o{display:flex;gap:8px;align-items:center;color:#111827;border-radius:12px;padding:6px}
.phx-o:hover{text-decoration:none;background:#f8fafc}
.phx-oi{flex:0 0 auto;background:#f3f5f8;border-radius:12px;display:grid;place-items:center;width:64px;height:64px}
.phx-oi img{width:52px;height:52px;object-fit:contain;mix-blend-mode:multiply}
.phx-ob{min-width:0}.phx-ob small{display:block;font-size:11px;color:#6b7280}.phx-ob b{display:block;font-size:13px}.phx-ob span{font-size:11px;color:#6b7280}
.phx-ad{font-size:11px;color:#9ca3af;text-align:center;margin:10px 0 0}
.phx-price small{display:block;margin-top:2px}.phx-ob span{display:block;line-height:1.45;margin:0}.phx-ob b{line-height:1.35}
@media(max-width:560px){.phx-ol{grid-template-columns:1fr}.phx-oi img{width:56px;height:56px}.phx-price{font-size:19px}}

.tai{display:flex;flex-direction:column;align-items:center;gap:4px}
.tai em{font-style:normal;font-size:12px;font-weight:900;color:#1d4ed8;background:#eff6ff;border-radius:999px;padding:1px 8px}
.tab small{display:block;font-size:11px;color:#2563eb;font-weight:800}
.mb{display:grid;grid-template-columns:58px 1fr 36px;align-items:center;gap:6px;margin:5px 0 0}
.mbl{font-size:12px;color:#374151;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mbt{height:6px;background:#e5e7eb;border-radius:999px;overflow:hidden}.mbt i{display:block;height:100%;background:#2563eb;border-radius:999px}
.mbv{font-size:12px;font-weight:800;color:#1d4ed8;text-align:right}
.mb small{grid-column:2/4;font-size:11px;color:#9ca3af;margin-top:-4px}
.ckw{margin:2px 0 0;font-size:13px;color:#4b5563}
.howto .hfit{display:grid;gap:10px;margin:10px 0}
.howto .hfit>div{border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;background:#f8fafc}
.howto .hfit b{display:block;font-size:15px;color:#111827}
.howto .hfit p{margin:4px 0 0;font-size:14px;line-height:1.6;color:#374151}
.howto .hskip{border-left:3px solid #f59e0b;padding:8px 12px;margin:10px 0;background:#fffbeb;border-radius:0 8px 8px 0}
.howto .hskip ul{margin:6px 0 0;padding-left:18px;font-size:14px;line-height:1.6}
.howto ol.hsteps{padding-left:20px;line-height:1.7}
.howto ol.hsteps li{margin:6px 0}
`;
