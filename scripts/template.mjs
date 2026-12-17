import { NS_CSS } from './ns-css.mjs';
import { SITE, CATEGORIES } from '../content/site.mjs';
import { SRC, POST_SOURCES, CHECKED, CHECKED_LABEL } from '../content/sources.mjs';
import { afterPicksStack, thumbForPost } from './article-sections.mjs';
import { PINDA_MAP } from '../content/pinda-map.mjs';
import { videoForPost } from '../content/youtube-videos.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const CSS = `
/* 노써치식 헤더·하단 탭 (2026-12-11) */
.nsh{background:#fff;border-bottom:1px solid #eef0f3;position:sticky;top:0;z-index:30}
.nsh .wrap{display:flex;align-items:center;gap:14px;min-height:58px}
.logo{display:flex;align-items:center;color:#111827;white-space:nowrap;flex:0 0 auto;line-height:1}
.logo .wm{font-weight:900;font-size:24px;letter-spacing:-.07em;color:#111827;position:relative;padding-right:7px}
.logo .wm em{font-style:normal;color:#2563eb}
.logo .wm::after{content:"";position:absolute;right:0;top:2px;width:6px;height:6px;border-radius:50%;background:#2563eb}
.logo:hover{text-decoration:none}
.sch{flex:1;display:flex;align-items:center;background:#f3f4f6;border-radius:999px;padding:0 6px 0 16px;max-width:520px;min-width:0}
.sch input{flex:1;border:0;background:transparent;font:inherit;font-size:14px;padding:10px 0;outline:0;min-width:0}
.sch button{border:0;background:transparent;color:#374151;cursor:pointer;padding:6px;display:grid;place-items:center}
.tnav{display:none;gap:4px;margin-left:auto}
.tnav a{padding:8px 12px;border-radius:10px;font-weight:800;font-size:14px;color:#4b5563}
.tnav a.on{color:#2563eb;background:#eff6ff}
.tnav a:hover{text-decoration:none;background:#f3f4f6}
.btab{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:1px solid #e5e7eb;display:grid;grid-template-columns:repeat(4,1fr);padding:6px 0 calc(6px + env(safe-area-inset-bottom))}
.btab a{display:flex;flex-direction:column;align-items:center;gap:2px;color:#9ca3af;font-size:11px;font-weight:700;padding:4px 0;min-height:44px}
.btab a.on{color:#111827}
.btab a:hover{text-decoration:none}
body{padding-bottom:calc(70px + env(safe-area-inset-bottom))}
@media(min-width:900px){.tnav{display:flex}.btab{display:none}body{padding-bottom:0}.logo .wm{font-size:26px}}
@media(max-width:520px){.logo .wm{font-size:22px}}
.fico{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 18px}
.fico a{display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px 4px;font-size:12px;font-weight:700;color:#374151}
.fico a span{font-size:20px}
.fico a:hover{text-decoration:none;border-color:#93c5fd}

*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#f8f9fa;color:#1f2937;font-family:Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;line-height:1.75;font-size:16px;overflow-wrap:break-word}
img{max-width:100%;height:auto}
a{color:#2563eb;text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:760px;margin:0 auto;padding:0 20px}
.wide{max-width:1100px}

/* 헤더 */
.topbar{background:#0f172a;color:#cbd5e1;font-size:12px;padding:7px 0}
.topbar .wrap{display:flex;gap:10px;align-items:center;justify-content:space-between}
.topbar b{background:#2563eb;color:#fff;padding:2px 6px;border-radius:4px;font-size:10px;white-space:nowrap}
.topbar .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.topbar .meta{display:none;color:#94a3b8;white-space:nowrap}
header.site{background:#fff;border-bottom:1px solid #e5e7eb;position:sticky;top:0;z-index:20}
header.site .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:60px}
.brand{font-weight:900;font-size:16px;color:#111827;white-space:nowrap;letter-spacing:-.02em;flex:0 0 auto}
.brand span{display:none;font-size:11px;font-weight:600;color:#6b7280}
nav.main{display:flex;gap:2px;flex-wrap:nowrap;justify-content:flex-end;min-width:0}
nav.main a{padding:7px 8px;border-radius:9px;font-size:13px;font-weight:700;color:#4b5563;white-space:nowrap}
nav.main a:hover{background:#f3f4f6;color:#111827;text-decoration:none}
nav.main a.cta{background:#2563eb;color:#fff}
nav.main a.cta:hover{background:#1d4ed8}

/* 카테고리 바 */
.catbar{background:#fff;border-bottom:1px solid #eef2f7;overflow-x:auto;-webkit-overflow-scrolling:touch}
.catbar::-webkit-scrollbar{display:none}
.catbar .row{display:flex;gap:8px;padding:11px 20px;min-width:max-content;max-width:1100px;margin:0 auto}
.catbar a{padding:7px 14px;border-radius:999px;background:#fff;border:1px solid #e5e7eb;font-size:13px;font-weight:700;color:#374151;white-space:nowrap}
.catbar a.on{background:#2563eb;border-color:#2563eb;color:#fff}
.catbar a:hover{text-decoration:none;border-color:#9ca3af}

/* 본문 */
main{padding:28px 0 56px}
h1{font-size:26px;line-height:1.35;font-weight:900;letter-spacing:-.02em;margin:0 0 12px;color:#111827}
h2{font-size:20px;font-weight:800;margin:38px 0 12px;padding-top:14px;border-top:1px solid #e5e7eb;letter-spacing:-.01em;color:#111827}
h3{font-size:17px;font-weight:800;margin:26px 0 8px;color:#111827}
p{margin:0 0 15px}
ul,ol{margin:0 0 15px;padding-left:22px}
li{margin:0 0 7px}
.lead{font-size:17px;color:#374151;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:16px 18px;margin:0 0 26px}
.lead .tldr{display:block;font-size:13px;color:#2563eb;margin-bottom:4px}
.meta{color:#6b7280;font-size:13px;margin:0 0 22px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.chip{background:#eff6ff;color:#1d4ed8;border:1px solid #dbeafe;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}
.box{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px 18px;margin:0 0 22px}
.box.warn{background:#fffbeb;border-color:#fde68a}
.box.tip{background:#f0f9ff;border-color:#bae6fd}
.box .bt{font-weight:800;margin:0 0 7px;font-size:15px}
table{width:100%;border-collapse:collapse;margin:0 0 22px;font-size:14px;background:#fff}
.tscroll{overflow-x:auto;margin:0 0 22px}
.tscroll table{margin:0;min-width:420px}
.skip-link{position:absolute;left:-999px;top:8px;background:#2563eb;color:#fff;padding:8px 12px;border-radius:8px;z-index:100}
.skip-link:focus{left:8px}
.tool-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:0 0 16px}
.tool-columns fieldset{border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;margin:0;background:#fff}
.tool-columns legend{font-weight:800;padding:0 6px}
.tool-columns label{display:block;font-size:13px;font-weight:700;color:#374151;margin:0 0 10px}
.tool-columns input{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 10px;border:1px solid #d1d5db;border-radius:8px;font:inherit;font-weight:400}
.action{display:inline-block;background:#2563eb;color:#fff;border:0;border-radius:10px;padding:11px 18px;font:inherit;font-weight:800;cursor:pointer;margin:0 0 18px}
.action.secondary{background:#fff;color:#1f2937;border:1px solid #d1d5db}
.tool-result:not(:empty){background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px;margin:0 0 22px}
.home-intro p{font-size:16px}
@media(max-width:640px){.tool-columns{grid-template-columns:1fr}}
/* 가전핀다 TOP3 구매 카드 (2026-12-11) */
.picks-h{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;margin:0 0 6px}
.picks-h b{font-size:17px;color:#9a3412}
.picks-h span{font-size:12px;color:#9a3412;opacity:.8}
.picks-ad{font-size:12px;color:#6b7280;margin:0 0 12px;line-height:1.5}
.pimg img{width:110px;height:110px;object-fit:contain;border-radius:10px;background:#fff;display:block}
.pbadge{display:inline-block;background:#2563eb;color:#fff;font-size:12px;font-weight:800;border-radius:999px;padding:2px 10px;margin:0 0 6px}
.pick:not(.top) .pbadge{background:#fff;color:#1d4ed8;border:1px solid #93c5fd}
.pname{font-weight:900;font-size:16px;line-height:1.4;color:#111827;margin:0 0 4px}
.pstat{font-size:13px;color:#b45309;font-weight:700;margin:0 0 8px}
.pick .why{font-size:14px;margin:0 0 6px}
.ppros{margin:0 0 6px;padding-left:18px;font-size:14px}
.ppros li{margin:0 0 3px}
.pcon{font-size:13px;color:#6b7280;margin:0 0 10px}
.pbtns{display:flex;gap:8px;flex-wrap:wrap}
.pbtns a{border-radius:10px;padding:10px 14px;font-weight:800;font-size:14px;text-decoration:none}
.pbtns a.rv{background:#fff;color:#9a3412;border:1px solid #fdba74}
.picks-more{font-size:13px;margin:4px 0 10px}
.phero{margin:6px 0 18px;background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:14px;box-shadow:0 2px 10px rgba(15,23,42,.05)}
.hmain{position:relative;text-align:center}
.hmain img{width:100%;max-width:480px;height:auto;aspect-ratio:1/1;object-fit:contain;border-radius:14px;background:#f8fafc}
.hbadge{position:absolute;left:8px;top:8px;background:#2563eb;color:#fff;font-weight:800;font-size:13px;padding:5px 10px;border-radius:999px;z-index:1}
.phero .hero-btn{display:block;margin:12px 0 8px;border-radius:12px;padding:16px 18px;font-weight:900;font-size:18px;box-shadow:0 6px 16px rgba(37,99,235,.28)}
.hcap{display:flex;flex-direction:column;gap:2px}.hcap b{font-size:16px}.hcap span{font-size:13px;color:#64748b}
.htiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.ht{border:1px solid #e5e7eb;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:4px;text-align:center}
.ht img{width:100%;height:auto;aspect-ratio:1/1;object-fit:contain;background:#f8fafc;border-radius:10px}
.ht b{font-size:13.5px;line-height:1.35}.ht span{font-size:12px;color:#64748b}
.ht a.buy.sm{margin-top:4px;border-radius:10px;padding:10px 6px;font-weight:800;font-size:14px;min-height:44px;display:grid;place-items:center}
.phero .hero-ad{font-size:11px;color:#94a3b8;margin:10px 0 0;text-align:center}
.picks{border:0;background:transparent;padding:0}
.picks-h b{color:#0f172a;font-size:19px}.picks-h span{color:#64748b}
.pick{display:block;background:#fff;border:1px solid #e5e7eb;border-radius:18px;padding:16px;margin:0 0 16px;box-shadow:0 2px 10px rgba(15,23,42,.05)}
.pick.top{border:2px solid #2563eb;box-shadow:0 6px 18px rgba(37,99,235,.14)}
.pk-no~.pk-head .pbadge{display:none}
.pk-no{display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px;margin:0 0 12px;color:#0f172a}
.pk-no span{display:inline-grid;place-items:center;width:30px;height:30px;background:#0f172a;color:#fff;border-radius:6px;font-size:16px}
.pk-head{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center}
.pimg img{width:150px;height:150px;object-fit:contain;background:#f8fafc;border-radius:12px}
.pname{font-weight:800;font-size:16px;line-height:1.4}
.pprice{font-size:19px;font-weight:900;margin:4px 0;color:#0f172a}.pstat{font-size:13px;color:#64748b}.pstat .star{color:#f59e0b;font-weight:800}
.sbars{margin:14px 0 6px;padding:12px;background:#f8fafc;border-radius:12px}
.sb{display:grid;grid-template-columns:82px 1fr 40px;gap:8px;align-items:center;font-size:13px;margin:6px 0}
.sb-l{font-weight:700;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-t{height:10px;background:#e2e8f0;border-radius:10px;overflow:hidden}.sb-t i{display:block;height:100%;background:linear-gradient(90deg,#60a5fa,#2563eb);border-radius:10px}
.sb-v{font-weight:900;text-align:right;color:#1d4ed8}.sb-a{grid-column:2/4;font-size:11px;color:#94a3b8;margin-top:-4px}
.pk-line{font-weight:900;font-size:17px;line-height:1.45;margin:14px 0 6px;color:#0f172a}
.pick .why{font-size:14px;color:#334155;margin:0 0 8px}.pick .why b{color:#1d4ed8;margin-right:4px}
.rqs{margin:12px 0}.rqs-h{font-size:12.5px;font-weight:800;color:#1d4ed8;margin:0 0 8px}
.rq{position:relative;margin:0 0 8px;padding:12px 14px 10px 40px;background:#eff6ff;border-radius:14px}
.rq:before{content:"“";position:absolute;left:12px;top:2px;font-size:34px;font-weight:900;color:#93c5fd;line-height:1.2}
.rq p{margin:0;font-size:15px;line-height:1.6;color:#0f172a}.rq cite{display:block;margin-top:5px;font-size:11.5px;color:#64748b;font-style:normal}
.rq.neg{background:#f1f5f9}.rq.neg:before{color:#cbd5e1}
.rqs.more{border:1px dashed #bfdbfe;border-radius:16px;padding:12px;background:#fff}
.pcon{font-size:14px;color:#475569}.pcon b{color:#64748b;margin-right:4px}
.pbtns{display:grid;grid-template-columns:1fr;gap:8px;margin-top:12px}.pbtns a{text-align:center;padding:14px 10px;font-size:16px;border-radius:12px;font-weight:800}
.pbtns a.rv{background:#fff;border:1.5px solid #2563eb;color:#2563eb}
.pbtns a.buy,a.buy{background:#2563eb;color:#fff}.pbtns a.buy:hover,a.buy:hover{background:#1d4ed8;text-decoration:none}
.pstrip{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:center;border:1px solid #dbeafe;background:#f8fbff;border-radius:16px;padding:10px;margin:16px 0}
.pstrip img{width:72px;height:72px;object-fit:contain;border-radius:10px;background:#fff}
.pstrip b{display:block;font-size:14px;line-height:1.35}.pstrip span{font-size:12px;color:#64748b}
.pstrip a.buy.sm{border-radius:10px;padding:11px 14px;font-weight:800;font-size:14px;white-space:nowrap;min-height:44px;display:inline-grid;place-items:center}
a.tprod{display:flex;align-items:center;gap:8px}a.tprod img{width:52px;height:52px;object-fit:contain;flex:none;background:#f8fafc;border-radius:8px}
.buy-wrap a.buy{box-shadow:0 6px 16px rgba(37,99,235,.25)!important}
@media(max-width:520px){.pk-head{grid-template-columns:112px 1fr}.pimg img{width:112px;height:112px}.pstrip{grid-template-columns:64px 1fr}.pstrip a.buy.sm{grid-column:1/3;text-align:center}}
.buy-wrap{text-align:center;margin:20px 0}
.buy-wrap a.buy{display:inline-block;border-radius:12px;padding:14px 22px;font-weight:900;font-size:16px;}
@media(max-width:520px){.pick{padding:12px}.pname{font-size:15px}.buy-wrap a.buy{display:block}}
/* 쿠팡 CTA 띠 (상단·중단·결론 직전 배치, placeCoupangCtas) */
.cta-strip{margin:18px 0}
.cta-strip a{display:flex;align-items:center;gap:12px;background:#eff6ff;border:1.5px solid #2563eb;border-radius:14px;padding:12px 14px;color:#111827;min-height:56px}
.cta-strip a:hover{text-decoration:none;background:#dbeafe}
.cta-tx{flex:1;min-width:0}
.cta-tx b{display:block;font-size:15px;line-height:1.4}
.cta-tx small{display:block;font-size:11.5px;color:#64748b;margin-top:2px;line-height:1.5}
.cta-strip em{flex:0 0 auto;font-style:normal;background:#2563eb;color:#fff;font-weight:900;font-size:14px;border-radius:10px;padding:12px 14px;white-space:nowrap}
@media(max-width:520px){.cta-strip em{padding:12px 10px;font-size:13px}.cta-tx b{font-size:14px}}

th,td{border:1px solid #e5e7eb;padding:9px 11px;text-align:left;vertical-align:top}
th{background:#f9fafb;font-weight:800;white-space:nowrap}

/* 카드 목록 (썸네일 카드형) */
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px 12px;margin:0 0 30px}
.card{display:flex;flex-direction:column;background:#fff;border:1px solid #eef0f3;border-radius:14px;padding:10px 10px 14px;color:inherit;min-width:0}
.card:hover{border-color:#93c5fd;text-decoration:none;box-shadow:0 4px 14px rgba(37,99,235,.08)}
.card .cthumb{display:grid;place-items:center;aspect-ratio:4/3;background:#f3f5f8;border-radius:10px;overflow:hidden;margin:0 0 10px}
.card .cthumb img{width:82%;height:82%;object-fit:contain;mix-blend-mode:multiply}
.card .cthumb.photo{aspect-ratio:1200/630}
.card .cthumb.photo img{width:100%;height:100%;object-fit:cover;mix-blend-mode:normal}
.card .cthumb.ph b{font-size:32px;color:#9ca3af}
.card .k{font-size:11.5px;font-weight:800;color:#2563eb;margin:0 0 4px}
.card .t{font-size:14.5px;font-weight:800;color:#111827;line-height:1.4;margin:0 0 5px;letter-spacing:-.02em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .d{font-size:12.5px;color:#6b7280;margin:0;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sec-title{font-size:21px;font-weight:900;margin:34px 0 6px;letter-spacing:-.02em}
.sec-desc{color:#6b7280;font-size:14px;margin:0 0 16px}

/* 도해 */
.fig{margin:0 0 26px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px 16px 12px}
.fig-t{font-size:15px;font-weight:800;color:#111827;padding-bottom:11px;margin-bottom:14px;border-bottom:1px solid #e5e7eb}
.fig figcaption{font-size:12.5px;color:#6b7280;margin-top:12px;line-height:1.6}
.fig ul,.fig ol{list-style:none;margin:0;padding:0}

.fl{display:flex;flex-direction:column;gap:8px;counter-reset:none}
.fl-step{display:flex;align-items:center;gap:10px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;padding:11px 13px;margin:0}
.fl-step:first-child{background:#eff6ff;border-color:#bfdbfe}
.fl-n{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:#2563eb;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}
.fl-l{font-size:14px;font-weight:700;color:#111827;line-height:1.45}

.pts{display:flex;flex-direction:column;gap:9px}
.pt{display:flex;gap:11px;padding:12px 13px;border-radius:10px;margin:0;border:1px solid}
.pt-high{background:#fef2f2;border-color:#fecaca}
.pt-mid{background:#fffbeb;border-color:#fde68a}
.pt-low{background:#eff6ff;border-color:#bfdbfe}
.pt-n{flex:0 0 auto;width:24px;height:24px;border-radius:50%;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}
.pt-high .pt-n{background:#dc2626}
.pt-mid .pt-n{background:#d97706}
.pt-low .pt-n{background:#2563eb}
.pt-b{min-width:0;flex:1}
.pt-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin-bottom:3px}
.pt-h b{font-size:14.5px;color:#111827}
.pt-tag{font-size:11.5px;font-weight:800}
.pt-high .pt-tag{color:#dc2626}
.pt-mid .pt-tag{color:#b45309}
.pt-low .pt-tag{color:#1d4ed8}
.pt-d{font-size:13px;color:#4b5563;line-height:1.6}

.scs{display:flex;flex-direction:column;gap:9px}
.sc{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;padding:11px 13px;margin:0;border-radius:10px;background:#f8fafc;border:1px solid #e5e7eb;border-left:5px solid var(--sc)}
.sc-k{font-size:14px;font-weight:800;color:var(--sc)}
.sc-r{font-size:14px;font-weight:800;color:#111827}
.sc-n{font-size:13px;color:#6b7280;flex:1 1 100%}

.cps{display:flex;flex-direction:column;gap:10px}
.cp{border-radius:10px;padding:13px 15px;border:1px solid}
.cp-blue{background:#eff6ff;border-color:#bfdbfe}
.cp-green{background:#ecfdf5;border-color:#a7f3d0}
.cp-n{font-size:15px;font-weight:800;margin-bottom:2px}
.cp-blue .cp-n{color:#1d4ed8}
.cp-green .cp-n{color:#047857}
.cp-w{font-size:12.5px;font-weight:700;color:#6b7280;margin-bottom:9px}
.cp ul{display:flex;flex-direction:column;gap:5px}
.cp li{font-size:13.5px;color:#1f2937;padding-left:13px;position:relative;margin:0}
.cp li::before{content:"·";position:absolute;left:2px;font-weight:800}

.dc-q{background:#eff6ff;border:1.5px solid #2563eb;border-radius:10px;padding:13px 15px;font-size:14.5px;font-weight:800;color:#111827;text-align:center;margin-bottom:12px;line-height:1.5}
.dc-r{display:flex;flex-direction:column;gap:9px}
.dc-y,.dc-n{border-radius:10px;padding:12px 14px;border:1px solid}
.dc-y{background:#ecfdf5;border-color:#a7f3d0}
.dc-n{background:#fffbeb;border-color:#fde68a}
.dc-r b{display:block;font-size:12.5px;margin-bottom:3px}
.dc-y b{color:#047857}
.dc-n b{color:#b45309}
.dc-r span{font-size:14px;font-weight:700;color:#111827}

/* 푸터 */
footer{background:#fff;border-top:1px solid #e5e7eb;padding:26px 0 40px;font-size:13px;color:#6b7280}
footer .fnav{display:flex;gap:14px;flex-wrap:wrap;margin:0 0 14px}
footer .fnav a{color:#4b5563;font-weight:600}
.notice{background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:13px 15px;font-size:12.5px;line-height:1.65;color:#6b7280;margin:0 0 14px}

@media (min-width:640px){
  .topbar .meta{display:block}
  .brand{font-size:18px}
  .brand span{display:block}
  nav.main{gap:4px}
  nav.main a{padding:7px 11px;font-size:14px}
  h1{font-size:31px}
  .grid{grid-template-columns:repeat(3,1fr);gap:22px 16px}
  .fig{padding:18px 20px 14px}
  /* 흐름도를 가로로 펴고 단계 사이에 화살표를 넣는다 */
  .fl{flex-direction:row;align-items:stretch}
  .fl-step{flex:1;flex-direction:column;align-items:flex-start;gap:8px;position:relative}
  .fl-step+.fl-step{margin-left:16px}
  .fl-step+.fl-step::before{content:"";position:absolute;left:-12px;top:50%;width:8px;height:8px;
    border-top:2px solid #cbd5e1;border-right:2px solid #cbd5e1;transform:translateY(-50%) rotate(45deg)}
  .cps{flex-direction:row}
  .cp{flex:1;min-width:0}
  .dc-r{flex-direction:row}
  .dc-y,.dc-n{flex:1;min-width:0}
  .sc-n{flex:1 1 auto}
}
@media (min-width:1024px){
  h1{font-size:34px}
  .brand{font-size:20px}
}
`;

export function head({ title, description, canonical, keywords, noindex = false, type = 'article', image = '' }) {
  const ogImage = image ? (image.startsWith('http') ? image : SITE.domain + image) : `${SITE.domain}/img/humidifier-filter-thumb.jpg`;
  return `<!doctype html>
<html lang="ko">
<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-EZ5BGF36SW"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-EZ5BGF36SW');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href||'';var t=/link\.coupang\.com|coupang\.com/.test(h)?'coupang':/gajun\.pinda\.kr/.test(h)?'pinda':/naver\.me|smartstore|shopping\.naver|brandconnect/.test(h)?'naver':'';if(!t)return;gtag('event','affiliate_click',{link_type:t,link_url:h,link_text:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,80),page_path:location.pathname,transport_type:'beacon'});},true);</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="naver-site-verification" content="a87b8613b42ab0b92255599ec27bd41b66770f9f">
<meta name="google-site-verification" content="7drVp4OLR6ICyDhzBLV0rR7vAP-ZpUEY2GxN9Y0m30Q">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">` : ''}
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
${ogImage ? `<meta property="og:image" content="${esc(ogImage)}">\n<meta name="twitter:image" content="${esc(ogImage)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="google-adsense-account" content="ca-pub-4030620718116834">
${noindex ? '' : '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4030620718116834" crossorigin="anonymous"></script>'}
<link rel="alternate" type="application/rss+xml" title="가전비교연구소 RSS" href="${SITE.domain}/rss.xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
<style>${CSS}${NS_CSS}</style>
</head>
<body><a class="skip-link" href="#main-content">본문 바로가기</a>`;
}

export function header(activeCat, tab) {
  const t = tab || (activeCat === 'home' ? 'home' : activeCat === 'hub' || CATEGORIES.some((c) => c.id === activeCat) ? 'guide' : '');
  const cats = CATEGORIES.map(
    (c) =>
      `<a href="/guide/category/${c.id}/"${activeCat === c.id ? ' class="on"' : ''}>${esc(c.name)}</a>`
  ).join('');
  const showCatbar = activeCat === 'hub' || CATEGORIES.some((c) => c.id === activeCat && tab === 'list');
  const nav = [['home', '/', '홈'], ['category', '/category/', '카테고리'], ['guide', '/contents/guide/', '구매가이드'], ['store', '/store/', '스토어']];
  return `
<header class="nsh"><div class="wrap wide">
  <a class="logo" href="/" aria-label="가비랩 ${esc(SITE.name)} 홈"><span class="wm" aria-hidden="true">가비<em>랩</em></span></a>
  <form class="sch" action="/search/" role="search"><input name="q" type="search" placeholder="어떤 가전을 찾고 계세요?" aria-label="검색어"><button aria-label="검색">${ICON.search}</button></form>
  <nav class="tnav">${nav.map(([k, h, n]) => `<a href="${h}"${t === k ? ' class="on"' : ''}>${n}</a>`).join('')}</nav>
</div></header>${showCatbar ? `
<div class="catbar"><div class="row">
  <a href="/guide/"${activeCat === 'hub' ? ' class="on"' : ''}>전체</a>${cats}
</div></div>` : ''}
<nav class="btab" aria-label="하단 메뉴">${nav.map(([k, h, n]) => `<a href="${h}"${t === k ? ' class="on"' : ''}>${ICON[k]}<span>${n}</span></a>`).join('')}</nav>`;
}

export const ICON = {
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  category: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  guide: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h6M8 12h6"/></svg>',
  store: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16l-1.5 12a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
};

export function footer() {
  return `
<footer><div class="wrap wide">
  <div class="fico"><a href="/guide/contact/"><span>💬</span>의견 보내기</a><a href="/guide/about/"><span>🔎</span>사이트 소개</a><a href="/guide/editorial/"><span>📐</span>평가 기준</a><a href="/guide/contact/"><span>✉️</span>제휴·문의</a></div>
  <div class="notice">${esc(SITE.affiliateNotice)} <a href="/guide/disclosure/">자세히 보기</a></div>
  <div class="fnav">
    <a href="/guide/">가전 꿀팁</a>
    <a href="/compare/">비용 비교</a>
    <a href="/guide/about/">사이트 소개</a>
    <a href="/guide/editorial/">편집 원칙</a>
    <a href="/guide/disclosure/">제휴·수익 고지</a>
    <a href="/guide/privacy/">개인정보처리방침</a>
    <a href="/guide/terms/">이용약관</a>
    <a href="/guide/contact/">문의하기</a>
  </div>
  <div>© ${new Date().getFullYear()} ${esc(SITE.name)} (gajun.kr). 본 사이트의 정보는 일반적인 참고용이며,
  제품별 실제 사양과 조치 방법은 제조사 사용설명서와 공식 서비스센터 안내를 우선합니다.</div>
</div></footer>
</body></html>`;
}

/** 도입부 다음(첫 h2 직전)에 그림을 넣는다. 읽기 흐름을 끊지 않는 자리다. */
function insertFigure(body, figure) {
  if (!figure) return body;
  const at = body.indexOf('<h2>');
  if (at === -1) return body + figure;
  return body.slice(0, at) + figure + '\n' + body.slice(at);
}

/** FAQ 섹션 HTML */
function faqSection(list) {
  if (!list?.length) return '';
  return `<h2>자주 묻는 질문</h2>
${list
  .map(
    (f) => `<div class="box">
  <div class="bt">Q. ${esc(f.q)}</div>
  <p style="margin:0">${esc(f.a)}</p>
</div>`
  )
  .join('\n')}`;
}

/** 글 하단 '확인한 출처' 섹션 (출처 URL은 직접 열어 확인한 것만 sources.mjs에 둔다) */
function sourcesSection(post) {
  if (post.sources?.length) return `<h2>참고한 공식 자료</h2><div class="box"><p>확인일: ${esc(post.reviewed)}. 아래 자료는 해당 제조사·기관의 안내입니다. 모든 제품에 동일하게 적용되는 시험 결과로 해석하지 마세요.</p><ul>${post.sources.map(s=>`<li>${esc(s.org)} — <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.doc)}</a></li>`).join('')}</ul></div>`;
  const ids = POST_SOURCES[post.slug];
  if (!ids?.length) return '';
  const items = ids
    .map((id) => SRC[id])
    .filter(Boolean)
    .map(
      (s) =>
        `<li>${esc(s.org)} — ${esc(s.doc)}. <a href="${esc(s.url)}" target="_blank" rel="noopener nofollow">${esc(s.url.replace(/^https?:\/\//, '').split('/')[0])}</a> (확인일 ${CHECKED_LABEL})</li>`
    )
    .join('\n');
  return `<h2>확인한 출처</h2>
<div class="box">
  <p style="margin:0 0 8px">아래 자료를 ${CHECKED_LABEL}에 직접 열어 내용을 확인했습니다. 수치와 기준은 이후 바뀔 수 있으니 중요한 결정 전에는 원문을 다시 확인하세요.</p>
  <ul style="margin:0">
${items}
  </ul>
</div>`;
}

/** 제휴 링크에 rel="sponsored nofollow" 표시 (Google 스팸 정책·쿠팡 파트너스 요건) */
function markSponsored(html) {
  return html.replace(/<a ([^>]*href="https?:\/\/(?:link\.coupang\.com|lpweb\.kr|naver\.me)[^"]*"[^>]*)>/g, (m, attrs) =>
    /rel=/.test(attrs)
      ? m.replace(/rel="([^"]*)"/, (_, r) => `rel="${/sponsored/.test(r) ? r : `sponsored nofollow ${r}`}"`)
      : `<a ${attrs} rel="sponsored nofollow noopener">`
  );
}

/**
 * 쿠팡 CTA 배치: 글에 이미 있는 실제 발급 링크만 재사용해 클릭 위치의 빈자리만 채운다.
 * - 픽(히어로+TOP3 카드+중간 띠)이 있는 글은 상단·중단이 이미 있으므로, 결론 직전에
 *   가까운 링크가 없을 때만 1개를 더한다.
 * - 픽이 없는 글은 도입 문단 뒤(상단)에 1개, 첫 링크가 후반부에 몰려 있으면 중간
 *   소제목 앞에 1개, 그렇지 않고 결론 직전이 비어 있으면 거기에 1개를 더한다.
 * 추가는 글당 최대 2개. 새 링크를 만들지 않으므로 주제와 맞는 링크만 노출된다.
 */
function placeCoupangCtas(html, hasPicks) {
  const anchors = [...html.matchAll(/<a\b[^>]*href="(https:\/\/link\.coupang\.com\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  if (!anchors.length) return html;
  const cleanLabel = (inner) => {
    const alt = (inner.match(/<img[^>]*alt="([^"]*)"/) || [])[1] || '';
    const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    let label = (alt && alt.length > text.length ? alt : text)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/^쿠팡에서\s*/, '')
      .replace(/\s*(가격\s*)?확인하기$/, '')
      .replace(/\s*확인$/, '')
      .trim();
    if (/^(리뷰 보러가기|할인가격 보기|쿠팡에서 가격 확인|가격 확인|바로가기)$/.test(label)) label = '';
    return label.length > 56 ? label.slice(0, 56).trim() + '…' : label;
  };
  const candidates = [];
  const seenHref = new Set();
  for (const a of anchors) {
    if (seenHref.has(a[1])) continue;
    seenHref.add(a[1]);
    candidates.push({ href: a[1], label: cleanLabel(a[2]), at: a.index });
  }
  const labelled = candidates.filter((c) => c.label.length >= 4);
  const pickCand = (i) => labelled[Math.min(i, labelled.length - 1)] || candidates[0];
  const cta = (cand, pos) =>
    `<p class="cta-strip" data-cta-pos="${pos}"><a href="${esc(cand.href)}" target="_blank" rel="nofollow sponsored noopener"><span class="cta-tx"><b>${esc(cand.label || '이 글에서 소개한 제품')}</b><small>쿠팡 파트너스 링크 · 가격과 재고는 쿠팡에서 확인하세요</small></span><em>할인가격 보기 →</em></a></p>\n`;

  const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({
    at: m.index,
    text: m[1].replace(/<[^>]+>/g, '').trim(),
  }));
  const concl = h2s.find((h) => /결론|마무리/.test(h.text));
  const hasNear = (at, span) => anchors.some((a) => a.index < at && a.index >= at - span);
  const insertions = [];

  if (hasPicks) {
    if (concl && !hasNear(concl.at, 4000)) insertions.push({ at: concl.at, html: cta(pickCand(0), 'conclusion') });
  } else {
    const firstH2At = h2s.length ? h2s[0].at : -1;
    const pEnd = html.indexOf('</p>');
    const topAt = pEnd !== -1 && (firstH2At === -1 || pEnd < firstH2At) ? pEnd + 4 : Math.max(firstH2At, 0);
    const firstAt = anchors[0].index;
    if (firstAt > topAt + 800) insertions.push({ at: topAt, html: cta(pickCand(0), 'top') });

    const h2BeforeFirst = h2s.filter((h) => h.at < firstAt).length;
    const midMissing = h2BeforeFirst >= 3;
    let placedMid = false;
    if (midMissing) {
      const eligible = h2s.filter(
        (h) => h.at > topAt + 400 && h.at < firstAt - 500 && !/결론|마무리|출처|자주 묻는/.test(h.text)
      );
      if (eligible.length) {
        const target = html.length * 0.45;
        const mid = eligible.reduce((best, h) => (Math.abs(h.at - target) < Math.abs(best.at - target) ? h : best));
        insertions.push({ at: mid.at, html: cta(pickCand(1), 'mid') });
        placedMid = true;
      }
    }
    if (!placedMid && concl && !hasNear(concl.at, 3500)) {
      insertions.push({ at: concl.at, html: cta(pickCand(labelled.length - 1), 'conclusion') });
    }
  }

  let out = html;
  for (const ins of insertions.sort((a, b) => b.at - a.at)) {
    out = out.slice(0, ins.at) + ins.html + out.slice(ins.at);
  }
  return out;
}

/** 제휴 링크가 들어 있는 글 상단 고지 */
function affiliateTop(body) {
  const hasCoupang = /link\.coupang\.com/.test(body), hasNaver = /href="https?:\/\/naver\.me\//.test(body);
  if (!hasCoupang && !hasNaver) return '';
  const prog = hasCoupang && hasNaver ? '쿠팡 파트너스와 네이버 쇼핑 커넥트' : hasNaver ? '네이버 쇼핑 커넥트' : '쿠팡 파트너스';
  return `<div class="notice" role="note"><strong>제휴 고지</strong> — 이 글에는 ${prog} 제휴 링크가 포함되어 있으며, 링크를 통해 구매하시면 사이트가 일정액의 수수료를 받을 수 있습니다. 수수료는 구매 가격에 영향을 주지 않으며 글의 결론에도 영향을 주지 않습니다. <a href="/guide/disclosure/">자세히 보기</a></div>`;
}

/** 작성자·발행일·업데이트일 (E-E-A-T). 자체 측정이 아니라는 사이트 소개의 원칙과 맞춘다. */
function byline(iso, modIso) {
  return `<div class="box byline" aria-label="작성자 정보">
  <p style="margin:0 0 6px"><strong>작성</strong> <a href="/guide/about/">가전비교연구소 편집팀</a> — 제조사 공개 사양과 공공기관 자료를 1차 근거로 가전 선택·관리 기준을 정리합니다. 자체 측정 값이 아니며, 기준은 <a href="/guide/editorial/">편집 원칙</a>에 밝혔습니다.</p>
  <p style="margin:0"><strong>최초 발행일</strong> <time datetime="${iso}">${iso}</time> · <strong>최종 업데이트</strong> <time datetime="${modIso}">${modIso}</time></p>
</div>`;
}

/** 글 상세 페이지 */

// 구매가이드 상세 화면 (카테고리 제목·탭·히어로+사이드바). 상세 페이지에만 적용한다.
const DETAIL_CSS = `
.post-detail{scroll-margin-top:70px}
.pd-cat{position:relative;text-align:center;margin:6px 0 10px}
.pd-cat summary{list-style:none;cursor:pointer;font-size:22px;font-weight:900;letter-spacing:-.03em;display:inline-block}
.pd-cat summary::-webkit-details-marker{display:none}
.pd-cat summary span{font-size:15px;color:#6b7280}
.pd-cat nav{position:absolute;left:50%;transform:translateX(-50%);top:calc(100% + 8px);z-index:20;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 12px 32px rgba(17,24,39,.14);padding:8px;display:grid;grid-template-columns:1fr 1fr;min-width:280px;text-align:left}
.pd-cat nav a{padding:8px 10px;border-radius:8px;color:#111827;font-size:14px;font-weight:600}
.pd-cat nav a:hover{background:#f3f5f8;text-decoration:none}
.pd-tabs{display:flex;gap:4px;justify-content:center;border-bottom:1px solid #e5e7eb;margin:0 0 18px;overflow-x:auto;scrollbar-width:none}
.pd-tabs::-webkit-scrollbar{display:none}
.pd-tabs a{flex:0 0 auto;padding:9px 12px;font-size:15px;font-weight:700;color:#6b7280;border-bottom:2px solid transparent;margin-bottom:-1px}
.pd-tabs a:hover{text-decoration:none;color:#111827}
.pd-tabs a.on{color:#2563eb;border-bottom-color:#2563eb}
.pd-hero-row{display:grid;grid-template-columns:1fr;gap:12px;margin:0 0 20px}
@media(min-width:760px){.pd-hero-row{grid-template-columns:minmax(0,1fr) 190px;align-items:start}}
.pd-hero{display:grid;place-items:center;aspect-ratio:16/10;background:#f3f5f8;border-radius:18px;overflow:hidden}
.pd-hero img{width:78%;height:86%;object-fit:contain;mix-blend-mode:multiply}
.pd-hero.gen{aspect-ratio:3/2;background:#e5edf7}
.pd-hero.gen img{width:100%;height:100%;object-fit:cover;mix-blend-mode:normal}
.pd-hero span{font-size:56px;font-weight:900;color:#9ca3af}
.pd-side{border:1px solid #e5e7eb;border-radius:16px;padding:16px;background:#fff}
@media(min-width:760px){.pd-side{position:sticky;top:76px}}
.pd-actions{display:flex;justify-content:space-around;gap:8px;margin:0 0 14px}
.pd-actions button{border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:#374151;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 8px;min-height:44px}
.pd-actions i{font-style:normal;font-size:20px;line-height:1}
.pd-actions button[aria-pressed="true"]{color:#2563eb}
.pd-pick-btn{display:grid;place-items:center;text-align:center;border:1.5px solid #2563eb;color:#2563eb;font-weight:800;border-radius:999px;padding:10px 12px;min-height:44px}
.pd-pick-btn:hover{background:#eef4ff;text-decoration:none}
.pd-hero.playing{aspect-ratio:16/9;background:#000}
.pd-hero iframe{width:100%;height:100%;border:0;display:block}
.pd-vid-btn{display:block;width:100%;margin:8px 0 0;border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:#6b7280;cursor:pointer;min-height:40px}
.pd-vid-btn:hover{color:#111827}
.post-detail h1,.post-detail h2,.post-detail h3,.post-detail p,.post-detail li,.post-detail td,.post-detail th,.post-detail .lead,.post-detail .phx,.post-detail .notice,.post-detail .cta-strip{word-break:keep-all;overflow-wrap:break-word}
.post-detail .phx,.post-detail .picks,.post-detail .ap-sec{scroll-margin-top:80px}
@media(max-width:759px){
.pd-hero-row{gap:8px;margin:0 0 16px}
.pd-hero{aspect-ratio:2/1}
.pd-hero-row.has-phx:not(.vid-on) .pd-hero{display:none}
  .pd-hero-row.has-phx:not(.vid-on) .pd-hero.gen{display:grid;aspect-ratio:3/2}
.pd-side{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:6px;padding:8px 10px;border-radius:14px}
.pd-actions{display:contents}
.pd-actions button{flex-direction:row;font-size:13px;padding:4px 6px}
.pd-actions i{font-size:16px}
.pd-pick-btn{padding:8px 10px;font-size:14px}
.pd-vid-btn{grid-column:1/-1;margin:0;min-height:34px}
.pd-share-msg{grid-column:1/-1;margin:0}
.pd-share-msg:empty{display:none}
.post-detail h1{font-size:25px;margin:6px 0 12px}
.pd-cat{margin:2px 0 6px}.pd-cat summary{font-size:19px}
.pd-tabs{margin:0 0 12px;justify-content:flex-start}
}
.pd-share-msg{font-size:12px;color:#6b7280;text-align:center;margin:8px 0 0;min-height:1em}
.post-detail h1{font-size:30px;line-height:1.3;letter-spacing:-.03em;margin:10px 0 14px}
@media(min-width:760px){.post-detail h1{font-size:34px}}
.post-detail p{line-height:1.85;margin:0 0 16px}
/* 가독성 보강 2026-12-17 */
.pbody{font-size:16.5px;color:#1f2937}
.pbody p{line-height:1.9;margin:0 0 18px}
.pbody .answer{background:linear-gradient(135deg,#eff6ff,#f0fdf4);border:1px solid #bfdbfe;border-left:5px solid #2563eb;border-radius:14px;padding:16px 18px 6px;margin:0 0 22px}
.pbody .answer .ans-k{display:inline-block;background:#2563eb;color:#fff;font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;margin:0 0 8px}
.pbody .answer p{font-size:17px;font-weight:700;color:#111827;line-height:1.75;margin:0 0 10px}
.pbody .toc{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px 16px;margin:0 0 26px}
.pbody .toc b{display:block;font-size:14px;color:#2563eb;margin:0 0 8px}
.pbody .toc ol{margin:0;padding-left:20px}
.pbody .toc li{margin:0 0 6px;font-size:15px;line-height:1.55}
.pbody .toc a{color:#1f2937}
.pbody h2{font-size:21px;line-height:1.4;scroll-margin-top:80px}
.pbody h2.num{display:flex;gap:10px;align-items:flex-start;border-top:0;padding-top:22px;margin-top:40px}
.pbody h2 .h2n{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;border-radius:10px;background:#2563eb;color:#fff;font-size:15px;font-weight:900;margin-top:-2px}
.pbody h2.concl{background:#111827;color:#fff;border:0;border-radius:12px;padding:12px 16px;font-size:19px}
.pbody h2.concl+p{background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px}
.pbody>ul{list-style:none;padding:14px 16px;margin:0 0 20px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px}
.pbody>ul>li{position:relative;padding-left:26px;margin:0 0 9px;line-height:1.7}
.pbody>ul>li:last-child{margin-bottom:0}
.pbody>ul>li::before{content:"✓";position:absolute;left:0;top:1px;width:19px;height:19px;border-radius:50%;background:#dbeafe;color:#1d4ed8;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}
.pbody ol li{line-height:1.7;margin:0 0 9px}
.pbody .pfig{margin:8px 0 26px}
.pbody .pfig img{display:block;width:100%;height:auto;border-radius:14px}
.post-hero-gen{display:block;width:100%;height:auto;border-radius:16px;margin:0 0 20px;aspect-ratio:3/2;object-fit:cover}
.pbody table.tcard{min-width:0;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb}
.pbody table.tcard th{background:#eff6ff;color:#1e3a8a}
@media (max-width:759px){
  .pbody{font-size:16px}
  .pbody table.tcard,.pbody table.tcard tbody,.pbody table.tcard tr,.pbody table.tcard td{display:block;width:100%;box-sizing:border-box}
  .pbody table.tcard{border:0;background:transparent;overflow:visible}
  .pbody table.tcard thead{display:none}
  .pbody table.tcard tr{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:12px 14px;margin:0 0 10px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
  .pbody table.tcard td{border:0;padding:4px 0;font-size:15px;line-height:1.6}
  .pbody table.tcard td::before{content:attr(data-label);display:block;font-size:12px;font-weight:800;color:#2563eb;margin:0 0 1px}
  .pbody table.tcard td:first-child{font-weight:800;font-size:16px;color:#111827;border-bottom:1px dashed #e5e7eb;padding-bottom:8px;margin-bottom:4px}
}
.post-detail .picks{scroll-margin-top:80px}
`;

/** 글의 최종 업데이트일(ISO). 구조화 데이터 dateModified·작성자 박스·sitemap lastmod 가 같은 값을 쓴다. */
export function postModIso(post) {
  const iso = post.date.replace(/\./g, '-');
  const hasSources = Boolean(post.sources?.length || (POST_SOURCES[post.slug] ?? []).length);
  // reviewed 는 '2026년 12월 2일' 형식이라 ISO 날짜로 바꾼다
  const reviewedIso = post.reviewed
    ? post.reviewed.replace(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*/, (_, y, m, d) => `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`)
    : null;
  return reviewedIso ?? (hasSources && CHECKED > iso ? CHECKED : iso);
}


/**
 * 가독성 보강 (2026-12-17): 모바일에서 글이 벽처럼 보이지 않게 한다.
 * - 첫 <p><strong>…</strong></p> 답 문단 → '한 줄 답' 카드
 * - 본문 h2(결론·출처·FAQ 제외)에 번호·앵커 → '이 글의 순서' 목차(3개 이상일 때)
 * - 표는 열 제목을 data-label로 복사해 모바일에서 카드형으로 펼친다(3열 이상)
 * - 결론 h2에 class, 글 전용 이미지(post.images.mid)는 두 번째 본문 h2 앞에 넣는다
 */
function enhanceReadability(html, post) {
  let out = html.replace(/^\s*<p><strong>([\s\S]*?)<\/strong><\/p>/, (m, inner) =>
    `<div class="answer" role="note" aria-label="한 줄 답"><span class="ans-k">한 줄 답</span><p>${inner}</p></div>`);
  const items = [];
  let n = 0;
  out = out.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner0) => {
    let inner = inner0;
    const text = inner.replace(/<[^>]+>/g, '').trim();
    if (/^결론/.test(text)) return `<h2 class="concl">${inner}</h2>`;
    if (/^(출처|참고|자주 묻는)/.test(text)) return m;
    n += 1;
    inner = inner.replace(/^\s*\d{1,2}\.\s+/, '');
    const id = `sec${n}`;
    items.push({ id, text: text.replace(/^\d{1,2}\.\s+/, '') });
    return `<h2 id="${id}" class="num"><span class="h2n" aria-hidden="true">${String(n).padStart(2, '0')}</span>${inner}</h2>`;
  });
  if (post.images?.mid && items.length >= 2) {
    const fig = `<figure class="pfig"><img src="${esc(post.images.mid)}" alt="${esc(post.images.midAlt || '')}" width="1200" height="800" loading="lazy" decoding="async"></figure>\n`;
    out = out.replace('<h2 id="sec2"', fig + '<h2 id="sec2"');
  }
  out = out.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner) => {
    const heads = [...(inner.match(/<thead>[\s\S]*?<\/thead>/) || [''])[0].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1].replace(/<[^>]+>/g, '').replace(/"/g, '').trim());
    if (heads.length < 3) return m;
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (tr, cells) => {
      let i = 0;
      return `<tr>${cells.replace(/<td>/g, () => `<td data-label="${heads[i++] || ''}">`)}</tr>`;
    });
    return `<table class="tcard">${body}</table>`;
  });
  const toc = items.length >= 3
    ? `<nav class="toc" aria-label="이 글의 순서"><b>이 글의 순서</b><ol>${items.map((it) => `<li><a href="#${it.id}">${esc(it.text)}</a></li>`).join('')}</ol></nav>`
    : '';
  if (toc) out = /<\/div>/.test(out) && out.startsWith('<div class="answer"') ? out.replace('</p></div>', '</p></div>' + toc) : toc + out;
  return { html: out, toc: '' };
}

/** 글 끝 이전 글·다음 글(같은 카테고리, 날짜순) + 많이 읽은 글. 세션당 페이지 수를 늘리려는 장치. */
const PV_CSS = '.pd-nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:28px 0 8px}.pd-nav a{display:block;border:1px solid #e5e7eb;border-radius:10px;padding:12px 14px;text-decoration:none;color:inherit;line-height:1.45}.pd-nav a:hover{border-color:#2563eb}.pd-nav small{display:block;color:#6b7280;font-size:12px;margin-bottom:4px}.pd-nav .nx{text-align:right}.pd-pop{margin:18px 0 8px;padding:14px 16px;background:#f8fafc;border-radius:10px}.pd-pop h2{font-size:16px;margin:0 0 8px}.pd-pop ol{margin:0;padding-left:20px}.pd-pop li{margin:4px 0}@media(max-width:560px){.pd-nav{grid-template-columns:1fr}.pd-nav .nx{text-align:left}}';
function pvNav(prev, next) {
  if (!prev && !next) return '';
  const a = (p, label, cls) => (p ? `<a class="${cls}" href="/guide/${p.slug}/"><small>${label}</small>${esc(p.title)}</a>` : '<span></span>');
  return `<nav class="pd-nav" aria-label="이전 글과 다음 글">${a(prev, '← 이전 글', 'pv')}${a(next, '다음 글 →', 'nx')}</nav>`;
}
function pvPopular(list) {
  if (!list?.length) return '';
  return `<section class="pd-pop" aria-label="많이 읽은 글"><h2>요즘 많이 읽은 글</h2><ol>${list.map((p) => `<li><a href="/guide/${p.slug}/">${esc(p.title)}</a></li>`).join('')}</ol></section>`;
}

export function renderPost(post, related = [], figure = '', faqList = [], options = {}) {
  const url = `${SITE.domain}/guide/${post.slug}/`;
  // 픽 다음 스택: 글목록 → 관련 유튜브 → 이번주 인기 상품 → 구매가이드 (article-sections.mjs)
  const rel = related.length
    ? afterPicksStack({
        posts: related,
        categoryKey: post.category,
        keyword: post.keywords?.[0] || catName(post.category),
        pindaCat: (PINDA_MAP[post.slug] || [])[0] || '',
        postCategory: post.category,
        articleMore: `/guide/category/${post.category}/`,
        weeklyMore: '/store/',
        banners: [
          { badge: '랭킹 NEW', title: '다양한 기준으로 제품 순위 확인하기', sub: '구매후기 만족도 점수 순으로 줄 세운 카테고리별 랭킹', href: '/ranking/' },
          { badge: '맞춤추천', title: '조건에 맞는 제품 찾기', sub: '예산과 조건을 고르면 맞는 제품을 좁혀 드립니다', href: '/finder/', cls: 'alt' },
        ],
      })
    : '';
  // 글 전용 생성 이미지(post.images.hero)가 있으면 대표 이미지로 쓴다. 없으면 기존 제품 썸네일.
  const heroImg = post.images?.hero || thumbForPost(post);
  const vid = videoForPost(post);
  const hasPicks = post.body.includes('class="picks"');
  const picksHref = hasPicks ? '#picks' : '#weekly';
  // 픽 블록은 <section class="picks"> 로 나가므로 section/div 양쪽에 id를 붙인다 (#picks 앵커)
  const hasWeekly = /id="weekly"/.test(rel);
  // 상단 고지(affiliateTop)가 있으면 본문 안의 같은 한 줄 고지는 빼서 중복을 없앤다
  const stripDupDisclosure = (html) => html.replace(/<p>\s*이 글에는 (?:쿠팡 파트너스|네이버 쇼핑 커넥트)[^<]{0,40}링크가 포함되어 있으며,?\s*구매 시 일정액의 수수료를 제공받습니다\.?\s*<\/p>\s*/g, '');
  const bodyHtml = stripDupDisclosure(placeCoupangCtas(markSponsored(insertFigure(post.body, figure)), hasPicks))
    .replace('<section class="picks"', '<section class="picks" id="picks"')
    .replace('<div class="picks">', '<div class="picks" id="picks">')
    .replace('<p class="cta-strip"', '<p class="cta-strip" id="cta1"');
  const hasCta = /id="cta1"/.test(bodyHtml);
  const { html: readable, toc } = enhanceReadability(bodyHtml, post);

  const iso = post.date.replace(/\./g, '-');
  const hasSources = Boolean(post.sources?.length || (POST_SOURCES[post.slug] ?? []).length);
  const modIso = postModIso(post);
  const graph = [
    {
      '@type': 'Article',
      headline: post.title,
      description: post.summary,
      datePublished: iso,
      dateModified: modIso,
      inLanguage: 'ko',
      author: { '@type': 'Organization', name: SITE.name, url: SITE.domain },
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.domain },
      mainEntityOfPage: url,
      ...(heroImg ? { image: heroImg.startsWith('http') ? heroImg : SITE.domain + heroImg } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '가전 상식', item: `${SITE.domain}/guide/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: catName(post.category),
          item: `${SITE.domain}/guide/category/${post.category}/`,
        },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (faqList?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqList.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  const ld = { '@context': 'https://schema.org', '@graph': graph };

  return (
    head({
      title: `${post.title} | ${SITE.name}`,
      description: post.summary,
      canonical: url,
      keywords: post.keywords.join(', '),
      noindex: options.noindex ?? false,
      image: post.images?.hero || post.thumb || (String(post.body).match(/src="(\/img\/(?!btn_)[^"]+)"/) || [])[1] || (String(post.body).match(/<img[^>]+src="(https:\/\/[^"]+)"/) || [])[1] || heroImg || '',
    }) +
    header(post.category) +
    `<main id="main-content"><div class="wrap post-detail" id="top">
  <style>${DETAIL_CSS}</style>
  <details class="pd-cat"><summary>${esc(catName(post.category))} <span aria-hidden="true">▾</span></summary><nav>${CATEGORIES.map((c) => `<a href="/guide/category/${c.id}/">${esc(c.name)}</a>`).join('')}</nav></details>
  <nav class="pd-tabs" aria-label="글 안 이동"><a href="#top" class="on">통합</a>${hasPicks ? '<a href="#picks">추천제품</a>' : ''}${hasWeekly ? '<a href="#weekly">인기상품</a>' : ''}${rel ? '<a href="#articles">관련 글</a><a href="#guides">구매가이드</a>' : ''}</nav>
  <div class="meta"><span class="chip">${esc(catName(post.category))}</span><span>${esc(
      post.date
    )} 작성</span>${post.reviewed ? `<span>${esc(post.reviewed)} 내용 수정</span>` : ''}<a href="/guide/editorial/">가전비교연구소 · 편집 기준</a></div>
  <h1>${esc(post.title)}</h1>
  <div class="lead" role="note" aria-label="핵심 요약"><strong class="tldr">핵심 요약</strong> ${esc(post.summary)}</div>
  ${affiliateTop(post.body + (post.hero || ''))}
  <div class="pd-hero-row${post.hero ? ' has-phx' : ''}">
    <div class="pd-hero${post.images?.hero ? ' gen' : ''}" data-pd-hero>${heroImg ? `<img src="${esc(heroImg)}" alt="${esc(post.images?.heroAlt || post.title + ' 대표 이미지')}"${post.images?.hero ? ' width="1200" height="800" fetchpriority="high"' : ''}>` : `<span aria-hidden="true">${esc(catName(post.category).slice(0, 1))}</span>`}</div>
    <aside class="pd-side">
      <div class="pd-actions">
        <button type="button" data-pd-bookmark aria-pressed="false"><i aria-hidden="true">🔖</i>북마크</button>
        <button type="button" data-pd-share><i aria-hidden="true">↗</i>공유</button>
      </div>
      ${(hasPicks || post.hero || hasWeekly || hasCta) ? `<a class="pd-pick-btn" href="${hasPicks ? '#picks' : post.hero ? '#phx' : hasCta ? '#cta1' : '#weekly'}" data-pd-jump>추천제품 보기 ↓</a>` : ''}
      ${vid ? `<button type="button" class="pd-vid-btn" data-pd-video="${esc(vid.id)}" title="${esc(vid.title)}">▶ 관련 영상 보기</button>` : ''}
      <p class="pd-share-msg" data-pd-msg role="status" aria-live="polite"></p>
    </aside>
  </div>
  ${post.hero ? post.hero.replace('<section class="phx"', '<section class="phx" id="phx"') : ''}
  <div class="box tip" aria-label="글 검증 정보">
    <div class="bt">${hasSources ? '확인한 출처와 확인일' : '이 글의 기준'}</div>
    <p style="margin:0">${
      hasSources
        ? '참고한 자료와 확인일은 글 하단에 적었습니다. 공개 자료를 바탕으로 정리한 안내이며 자체 시험·실사용 후기가 아닙니다. 모델별 설명서와 다른 경우 해당 제품의 공식 안내를 우선하세요.'
        : post.category === 'digital' || /추천|비교|vs|고르는|구매|가성비/i.test(post.title)
          ? '제조사 공개 사양과 판매처 정보를 바탕으로 고르는 기준을 정리한 안내입니다. 개별 모델을 직접 시험한 결과가 아니며, 가격·구성은 구매 전 판매처에서 다시 확인하세요.'
          : '일반적인 확인 순서를 정리한 안내입니다. 개별 모델을 직접 시험하거나 고장을 진단한 결과가 아니며, 작업 전 해당 모델의 설명서와 서비스센터 안내를 확인하세요.'
    }</p>
  </div>
  ${toc}
  <div class="pbody">${readable}</div>
  ${faqSection(faqList)}
  ${sourcesSection(post)}
  ${byline(iso, modIso)}
  <style>${PV_CSS}</style>${pvNav(options.prev, options.next)}${pvPopular(options.popular)}
  ${rel}
  <script>(function(){var msg=document.querySelector('[data-pd-msg]');function say(t){if(msg){msg.textContent='';setTimeout(function(){msg.textContent=t},30)}}var jb=document.querySelector('[data-pd-jump]');if(jb)jb.addEventListener('click',function(e){var t=document.querySelector(jb.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',jb.getAttribute('href'))}});var vb=document.querySelector('[data-pd-video]'),hero=document.querySelector('[data-pd-hero]');if(vb&&hero)vb.addEventListener('click',function(){if(vb.dataset.played)return;vb.dataset.played='1';var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+vb.dataset.pdVideo+'?autoplay=1&rel=0&playsinline=1';f.title=vb.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;hero.innerHTML='';hero.classList.add('playing');hero.parentNode.classList.add('vid-on');hero.appendChild(f);vb.hidden=true;hero.scrollIntoView({behavior:'smooth',block:'center'})});var share=document.querySelector('[data-pd-share]');if(share)share.addEventListener('click',function(){var data={title:document.title,url:location.href};var mobile=matchMedia('(pointer:coarse)').matches;if(mobile&&navigator.share){navigator.share(data).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){say('링크를 복사했습니다. 붙여넣어 공유하세요.')}).catch(function(){say('주소창의 링크를 복사해 공유하세요.')})}else{say('주소창의 링크를 복사해 공유하세요.')}});var bm=document.querySelector('[data-pd-bookmark]');if(bm){var key='pd-bookmark:'+location.pathname;try{bm.setAttribute('aria-pressed',localStorage.getItem(key)?'true':'false')}catch(e){}bm.addEventListener('click',function(){var on=bm.getAttribute('aria-pressed')!=='true';bm.setAttribute('aria-pressed',String(on));try{on?localStorage.setItem(key,'1'):localStorage.removeItem(key)}catch(e){}say(on?'이 브라우저에 북마크했습니다.':'북마크를 해제했습니다.')})}})()</script>
</div></main>` +
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>` +
    footer()
  );
}

/** 썸네일 카드 HTML */
function thumbCardHtml(p, label) {
  const src = thumbForPost(p);
  const photoCls = src && src.startsWith('/img/') ? ' photo' : '';
  const thumb = src
    ? `<div class="cthumb${photoCls}"><img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy"></div>`
    : `<div class="cthumb ph" aria-hidden="true"><b>${esc(String(label || p.title).slice(0, 1))}</b></div>`;
  return `<a class="card" href="/guide/${p.slug}/">${thumb}<div class="k">${esc(label)}</div><div class="t">${esc(p.title)}</div><div class="d">${esc(p.summary)}</div></a>`;
}

/** 목록(허브·카테고리) 페이지 */
export function renderList({ title, description, canonical, heading, intro, groups, activeCat }) {
  const body = groups
    .map(
      (g) => `<h2 class="sec-title">${esc(g.name)}</h2>
<p class="sec-desc">${esc(g.desc)}</p>
<div class="grid">${g.posts
        .map((p) => thumbCardHtml(p, p.keywords[0] || g.name))
        .join('')}</div>`
    )
    .join('');

  return (
    head({ title, description, canonical, type: 'website' }) +
    header(activeCat, 'list') +
    `<main id="main-content"><div class="wrap wide">
  <h1>${esc(heading)}</h1>
  <div class="lead">${esc(intro)}</div>
  ${body}
</div></main>` +
    footer()
  );
}

/** 정책·소개 등 단일 문서 */
export function renderPage({ title, description, slug, heading, html, path }) {
  const url = `${SITE.domain}${path ?? `/guide/${slug}/`}`;
  return (
    head({ title: `${title} | ${SITE.name}`, description, canonical: url }) +
    header(null) +
    `<main id="main-content"><div class="wrap"><h1>${esc(heading)}</h1>${html}</div></main>` +
    footer()
  );
}

/** 홈(/) — 서버에서 완성된 HTML. 제휴 링크 없이 소개·카테고리·최신 글만 싣는다. */
export function renderHome({ categories, latest }) {
  const card = (p) => thumbCardHtml(p, catName(p.category));
  const catSections = categories
    .map(
      ({ cat, posts, total }) => `<h2 class="sec-title">${esc(cat.name)}</h2>
<p class="sec-desc">${esc(cat.intro)}</p>
<div class="grid">${posts.map(card).join('')}</div>
<p style="margin:-8px 0 26px"><a href="/guide/category/${cat.id}/">${esc(cat.name)} 글 ${total}편 모두 보기 →</a></p>`
    )
    .join('');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
    inLanguage: 'ko',
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.domain, email: SITE.email },
  };
  return (
    head({
      title: `${SITE.name} | 가전 관리·수명·전기요금, 공식 자료로 정리한 가이드`,
      description: SITE.description,
      canonical: `${SITE.domain}/`,
      type: 'website',
    }) +
    header('home') +
    `<main id="main-content"><div class="wrap wide home-intro">
  <h1>${esc(SITE.name)}</h1>
  <div class="lead">가전은 사는 순간보다 쓰는 기간이 훨씬 깁니다. 세탁기에서 쉰내가 날 때, 에어컨에서 물이 떨어질 때, 전기요금이 갑자기 오를 때 무엇부터 확인해야 하는지를 제조사 사용설명서와 공공기관 공개 자료를 근거로 정리합니다.</div>
  <h2>이 사이트가 하는 일</h2>
  <p>가전비교연구소는 광고 문구 대신 확인할 수 있는 수치와 공개 자료를 기준으로 가전 정보를 정리하는 사이트입니다. 글마다 참고한 자료와 확인한 날짜를 적고, 자체 시험이나 실사용 후기가 아니라는 점을 분명히 밝힙니다. 모델마다 다른 내용은 단정하지 않고 사용설명서에서 어디를 보면 되는지 확인 방법을 함께 적습니다.</p>
  <p>안전과 관련된 작업은 직접 하도록 권하지 않습니다. 냉매, 전기 배선, 가스처럼 자격이 필요한 일은 서비스센터나 전문가에게 맡길 범위로 따로 표시하고, 수리비나 설치비처럼 지역과 업체에 따라 달라지는 금액은 보장하지 않고 비교 기준만 제시합니다. 자세한 기준은 <a href="/guide/editorial/">편집 원칙</a>과 <a href="/guide/about/">사이트 소개</a>에 있습니다.</p>
  <h2>어떻게 읽으면 좋은가</h2>
  <ol>
    <li><strong>증상이 있다면</strong> 아래 카테고리에서 해당 가전을 고르고, 글의 확인 순서를 위에서부터 따라가 보세요. 대부분의 글은 원인 진단, 직접 할 수 있는 조치, 전문가에게 맡길 범위 순서로 적혀 있습니다.</li>
    <li><strong>사기 전이라면</strong> <a href="/guide/category/common/">가전 공통 상식</a>에서 효율등급과 소비전력 읽는 법을 먼저 보고, <a href="/compare/">비용 비교 도구</a>에 두 제품의 구매가와 전력량을 넣어 사용 기간 전체의 비용을 견주어 보세요.</li>
    <li><strong>전기요금이 걱정이라면</strong> 소비전력(W)과 전력량(kWh)을 구분하는 글부터 보세요. 실제 청구액은 가구 전체 사용량과 누진 구간에 따라 달라지므로, 이 사이트의 계산은 비교용 가정값입니다.</li>
  </ol>
  <h2>최근 올라온 글</h2>
  <div class="grid">${latest.map(card).join('')}</div>
  ${catSections}
  <h2>도구</h2>
  <div class="grid">
    <a class="card" href="/compare/"><div class="k">계산기</div><div class="t">두 제품의 사용 비용 비교</div><div class="d">구매가, 설치비, 월 전력량, 소모품 비용을 넣으면 사용 기간 전체의 비용과 차액 회수 시점을 계산합니다. 입력값은 저장하지 않습니다.</div></a>
    <a class="card" href="/finder/"><div class="k">사양 찾기</div><div class="t">제품 사양 한눈에 보기</div><div class="d">제조사 공개 사양을 같은 항목으로 나란히 놓고 보는 화면입니다. 판매처 링크는 제휴 링크이며, 이용 시 사이트가 수수료를 받을 수 있습니다.</div></a>
  </div>
</div></main>` +
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>` +
    footer()
  );
}

export function catName(id) {
  return CATEGORIES.find((c) => c.id === id)?.name ?? '가전 상식';
}
