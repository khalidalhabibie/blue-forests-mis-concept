import React from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardCheck, Clock3, FileImage, FileText, FolderOpen, Globe2, Info, Layers3, LayoutDashboard, Leaf, MapPin, Menu, Paperclip, Plus, Send, ShieldCheck, TrendingUp, UploadCloud, Users, X } from 'lucide-react';
import { demo, mis, type Site, type Indicator } from './data';
import './styles.css';
import { media } from './media';

type Route = 'dashboard' | 'program' | 'indicator' | 'landscapes' | 'field';
const paths: Record<Route,string> = { dashboard:'/dashboard', program:'/programs/coastal-resilience', indicator:'/indicators/mangrove-rehabilitation', landscapes:'/landscapes', field:'/field/evidence' };
function routeFromPath(): Route { const p=location.pathname; return (Object.keys(paths) as Route[]).find(k=>paths[k]===p) || 'dashboard'; }
function useRoute(){ const [route,setRoute]=React.useState<Route>(routeFromPath); React.useEffect(()=>{const f=()=>setRoute(routeFromPath());window.addEventListener('popstate',f);return()=>window.removeEventListener('popstate',f)},[]); const go=(r:Route)=>{history.pushState({},'',paths[r]);setRoute(r);window.scrollTo(0,0)};return {route,go}; }
const pct=(v:number)=>`${Math.max(0,Math.min(v,100))}%`;
function Badge({children,tone='blue'}:{children:React.ReactNode,tone?:'blue'|'green'|'amber'|'slate'}){return <span className={`badge ${tone}`}><span className="badge-dot"/>{children}</span>}
function Progress({value,light=false,label='Target completion'}:{value:number,light?:boolean,label?:string}){return <div className={`progress ${light?'light':''}`} role="progressbar" aria-label={label} aria-valuenow={Math.max(0,Math.min(Math.round(value),100))} aria-valuemin={0} aria-valuemax={100}><span style={{width:pct(value)}}/></div>}
function SectionHeading({eyebrow,title,action}:{eyebrow?:string,title:string,action?:React.ReactNode}){return <div className="section-heading"><div>{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>{action}</div>}
function App(){const {route,go}=useRoute();const [mobileNav,setMobileNav]=React.useState(false);return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to main content</a><aside className={`sidebar ${mobileNav?'open':''}`}><div className="brand"><div className="brand-mark"><span/><span/><span/></div><div className="brand-text"><strong>{demo.product}</strong><small>by {demo.creator}</small></div><button type="button" className="mobile-close" aria-label="Close navigation" onClick={()=>setMobileNav(false)}><X size={18}/></button></div><div className="sidebar-label">WORKSPACE</div><nav className="primary-nav"><NavItem active={route==='dashboard'} icon={<LayoutDashboard/>} label="Overview" onClick={()=>{go('dashboard');setMobileNav(false)}}/><NavItem active={route==='program'} icon={<FolderOpen/>} label="Programs" onClick={()=>{go('program');setMobileNav(false)}}/><NavItem active={route==='indicator'} icon={<Activity/>} label="Evidence review" onClick={()=>{go('indicator');setMobileNav(false)}}/><NavItem active={route==='landscapes'} icon={<Globe2/>} label="Landscapes" onClick={()=>{go('landscapes');setMobileNav(false)}}/><NavItem active={false} icon={<BookOpen/>} label="Knowledge" onClick={()=>{go('program');setMobileNav(false);setTimeout(()=>document.getElementById('knowledge')?.scrollIntoView({behavior:'smooth'}),100)}}/></nav><div className="sidebar-separator"/><div className="sidebar-label">QUICK ACCESS</div><nav className="primary-nav secondary"><NavItem active={route==='field'} icon={<Plus/>} label="Field submission" onClick={()=>{go('field');setMobileNav(false)}}/></nav><div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><Leaf size={17}/></div><strong>Coastal Resilience<br/>Program</strong><span>2026 reporting cycle</span><div className="mini-progress"><span/></div><small>72.7% of annual area target</small></div><div className="sidebar-foot"><span>Preview with sample data</span><details className="demo-details"><summary>About this demo</summary><p>{demo.disclaimer}</p></details></div></div></aside>{mobileNav&&<div className="nav-scrim" onClick={()=>setMobileNav(false)}/>}<div className="main-area"><header className="topbar"><div className="topbar-left"><button type="button" className="menu-button" aria-label="Open navigation" aria-expanded={mobileNav} onClick={()=>setMobileNav(true)}><Menu size={20}/></button><span className="topbar-title">{route==='dashboard'?'Management overview':route==='program'?'Programs':route==='indicator'?'KMEL review':route==='landscapes'?'Landscape explorer':'Field evidence'}</span><span className="topbar-divider"/><span className="topbar-context">Coastal Resilience Program</span></div><div className="topbar-right"><span className="environment-tag" aria-label="Interactive demonstration using sample data">Demo · sample data</span><a className="origin-link" href="https://ourdo.id/" target="_blank" rel="noopener noreferrer" aria-label="Visit Ourdo Indonesia website">Ourdo Indonesia <ArrowUpRight size={15}/></a></div></header><main id="main-content" tabIndex={-1}>{route==='dashboard'?<Dashboard go={go}/>:route==='program'?<Program go={go}/>:route==='indicator'?<IndicatorReview go={go}/>:route==='landscapes'?<Landscapes go={go}/>:<FieldSubmission go={go}/>}</main></div></div>}
function NavItem({icon,label,onClick,active,count}:{icon:React.ReactNode,label:string,onClick:()=>void,active:boolean,count?:string}){return <button className={`nav-item ${active?'active':''}`} aria-current={active ? 'page' : undefined} onClick={onClick}>{icon}<span>{label}</span>{count&&<b>{count}</b>}</button>}
function Filters({landscape=true,indicator=false}:{landscape?:boolean,indicator?:boolean}){return <div className="context-strip" aria-label="Illustrative reporting context"><div><span>Program</span><strong>{mis.program.name}</strong></div>{landscape&&<div><span>Landscape</span><strong>{mis.landscape.name}</strong></div>}{indicator&&<div><span>Indicators</span><strong>All four example indicators</strong></div>}<div><span>Reporting period</span><strong>{mis.reportingPeriod} · sample dataset</strong></div></div>}
function Dashboard({go}:{go:(r:Route)=>void}){
  const rehabilitation=mis.indicators[0];
  const pending=mis.evidence.filter(record=>record.status==='Pending Review').length;
  const onTrack=mis.indicators.filter(indicator=>indicator.status==='On track').length;
  return <div className="page decision-page">
    <header className="decision-heading">
      <div>
        <div className="eyebrow">MANAGEMENT OVERVIEW · 2026 SAMPLE DATA</div>
        <h1>{mis.program.name}</h1>
        <p>A reporting snapshot for the fictional coastal programme. Follow results from indicator targets to supporting evidence.</p>
      </div>
      <button className="text-button" onClick={()=>go('program')}>Program details <ArrowRight size={16}/></button>
    </header>
    <Filters/>
    <div className="decision-lead">
      <section className="decision-action" aria-labelledby="attention-heading">
        <div className="decision-label"><ClipboardCheck size={18}/> REVIEW QUEUE</div>
        <h2 id="attention-heading">{pending} evidence records awaiting review</h2>
        <p>The reported {rehabilitation.achievement} ha rehabilitation achievement includes example supporting records. Open the review to see how an analyst could assess them.</p>
        <button className="decision-primary" onClick={()=>go('indicator')}>Explore review simulation <ArrowRight size={17}/></button>
        <small>Local demonstration only · No approval is recorded</small>
      </section>
      <section className="decision-result" aria-label="Mangrove rehabilitation progress">
        <div className="decision-label">2026 TARGET PROGRESS</div>
        <h2>{rehabilitation.name}</h2>
        <div className="decision-number"><strong>{rehabilitation.achievement}</strong><span>ha rehabilitated</span></div>
        <div className="decision-progress-label"><span>{rehabilitation.progress}% of annual target</span><span>{rehabilitation.target} ha target</span></div>
        <Progress value={rehabilitation.progress} label="Mangrove rehabilitation area target progress"/>
        <div className="decision-baseline">Baseline: {rehabilitation.baseline} ha <span>·</span> Illustrative reporting, not verified field data</div>
        <button className="decision-inline" onClick={()=>go('indicator')}>View indicator evidence <ArrowRight size={15}/></button>
      </section>
    </div>
    <div className="decision-facts" role="list" aria-label="Programme summary">
      <div role="listitem"><strong>{String(mis.sites.length).padStart(2,'0')}</strong><span>Example monitoring sites</span></div>
      <div role="listitem"><strong>{onTrack} / {mis.indicators.length}</strong><span>Indicators on track</span></div>
      <div role="listitem"><strong>{mis.sites.reduce((sum,site)=>sum+site.beneficiaries,0)}</strong><span>Households represented</span></div>
      <div role="listitem"><strong>{mis.indicators.filter(indicator=>indicator.status==='Needs attention').length}</strong><span>Indicator needing attention</span></div>
    </div>
    <div className="decision-body">
      <section className="decision-indicators" aria-labelledby="indicators-heading">
        <div className="decision-section-head">
          <div><div className="eyebrow">RESULTS FRAMEWORK</div><h2 id="indicators-heading">Indicator progress</h2><p>Performance against the example annual targets. Detailed review is available for the rehabilitation indicator.</p></div>
          <button className="decision-inline" onClick={()=>go('program')}>Program framework <ArrowRight size={15}/></button>
        </div>
        <div className="decision-indicator-list">
          {mis.indicators.map(indicator=><div key={indicator.id} className="decision-indicator-row">
            <div className="decision-indicator-name"><strong>{indicator.name}</strong><span>{indicator.code} · {indicator.achievement}{indicator.unit==='%'?'%':` ${indicator.unit}`} / {indicator.target}{indicator.unit==='%'?'%':` ${indicator.unit}`}</span></div>
            <div className="decision-indicator-bar"><Progress value={indicator.progress} label={`${indicator.name} progress`}/><span>{Math.round(indicator.progress)}% of target</span></div>
            <Badge tone={indicator.status==='On track'?'green':'amber'}>{indicator.status}</Badge>
            {indicator.id===rehabilitation.id?<button className="decision-row-link" onClick={()=>go('indicator')}>Review <ArrowRight size={14}/></button>:<span className="decision-row-muted">Overview only</span>}
          </div>)}
        </div>
        <p className="decision-data-note"><Info size={15}/> Values and status labels are illustrative, not results of a live calculation service.</p>
      </section>
      <aside className="decision-site-column" aria-labelledby="site-heading">
        <div className="decision-section-head"><div><div className="eyebrow">LANDSCAPE OVERVIEW</div><h2 id="site-heading">Site monitoring</h2><p>Three fictional site records.</p></div></div>
        <figure className="site-context-photo">
  <img src={media.coastalTide.image} alt={media.coastalTide.alt} width={1260} height={750} loading="lazy" decoding="async"/>
  <figcaption>Reference photo · not a monitored site <a href={media.coastalTide.source} target="_blank" rel="noopener noreferrer">Pexels</a></figcaption>
</figure>
<div className="decision-site-list">
          {mis.sites.map(site=><button key={site.id} onClick={()=>go('landscapes')} className="decision-site-row">
            <div><strong>{site.name}</strong><span>{site.subtitle}</span></div>
            <div><strong>{site.area} ha</strong><span>{site.status}</span></div>
            <ChevronRight size={17}/>
          </button>)}
        </div>
        <p className="decision-site-note">The landscape page shows a conceptual drawing, not georeferenced GIS data.</p>
        <button className="decision-inline" onClick={()=>go('landscapes')}>Explore sample sites <ArrowRight size={15}/></button>
      </aside>
    </div>
    <div className="decision-bottom"><span>Forest Impact MIS is an independent Ourdo portfolio demo. No live data, storage, or approvals.</span><button onClick={()=>go('field')}>Try field entry simulation <ArrowRight size={15}/></button></div>
  </div>
}
function Program({go}:{go:(r:Route)=>void}){const [tab,setTab]=React.useState('Overview');const tabs=['Overview','Indicators','Activities','Beneficiaries','Evidence','Knowledge'];return <div className="page"><div className="breadcrumbs"><button onClick={()=>go('dashboard')}>Programs</button><ChevronRight size={14}/><span>{mis.program.name}</span><ChevronRight size={14}/><strong>{mis.project.name}</strong></div><div className="page-intro project-intro"><div><div className="eyebrow">PROGRAM / PROJECT DETAIL</div><h1>{mis.project.name}</h1><p>{mis.program.name} <span>·</span> {mis.project.code} <span>·</span> {mis.project.period}</p></div><Badge tone="green">Active project</Badge></div><div className="project-banner with-photo"><div><span className="banner-label">PROGRAM PURPOSE</span><h2>Healthy coastal ecosystems, resilient communities.</h2><p>{mis.program.description}</p></div><div className="banner-meta"><div><span>Landscape</span><strong>{mis.landscape.name}</strong></div><div><span>Reporting period</span><strong>2026</strong></div><div><span>Project lead</span><strong>{mis.project.lead}</strong></div></div>
<figure className="project-photo">
  <img src={media.mangroveAerial.image} alt={media.mangroveAerial.alt} width={1260} height={750} loading="eager" decoding="async" fetchPriority="high"/>
  <figcaption><span>Reference photograph · Indonesia</span><a href={media.mangroveAerial.source} target="_blank" rel="noopener noreferrer">Tom Fisk / Pexels</a></figcaption>
</figure>
</div><div className="tabs">{tabs.map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</div>{tab==='Overview'?<><div className="project-grid"><div className="project-main"><section className="panel hierarchy-panel"><SectionHeading eyebrow="RESULTS FRAMEWORK" title="From program to measured change"/><div className="hierarchy"><div className="hierarchy-step"><span>01</span><div><small>PROGRAM</small><strong>{mis.program.name}</strong></div></div><div className="hierarchy-step"><span>02</span><div><small>PROJECT</small><strong>{mis.project.name}</strong></div></div><div className="hierarchy-step"><span>03</span><div><small>LANDSCAPE / SITES</small><strong>{mis.landscape.name}</strong><p>Site A · Site B · Site C</p></div></div><div className="hierarchy-step"><span>04</span><div><small>OUTCOME</small><strong>{mis.outcome}</strong></div></div><div className="hierarchy-step"><span>05</span><div><small>OUTPUT</small><strong>{mis.output}</strong></div></div><div className="hierarchy-step last"><span>06</span><div><small>INDICATORS</small><strong>4 linked indicators</strong><p>Targets, achievements, and supporting evidence</p></div></div></div></section><section className="panel"><SectionHeading eyebrow="2026 PERFORMANCE" title="Indicator progress" action={<button className="link-button" onClick={()=>setTab('Indicators')}>View all <ArrowRight size={15}/></button>}/><div className="program-indicators">{mis.indicators.map(i=><IndicatorLine key={i.id} indicator={i} onClick={()=>go('indicator')}/>)}</div></section></div><div className="project-side"><section className="panel snapshot-panel"><SectionHeading eyebrow="AT A GLANCE" title="Project snapshot"/><div className="snapshot-grid"><div><Activity size={18}/><strong>09</strong><span>Site activities</span></div><div><Users size={18}/><strong>482</strong><span>Beneficiaries</span></div><div><Paperclip size={18}/><strong>55</strong><span>Evidence records</span></div><div><MapPin size={18}/><strong>03</strong><span>Project sites</span></div></div></section><section className="panel knowledge-card" id="knowledge"><SectionHeading eyebrow="KNOWLEDGE TO ACTION" title="Recent learning"/>{mis.learning.map((l,i)=><div className="learning-item" key={l.title}><span className={`learning-icon ${i?'green':''}`}>{i?<CheckCircle2 size={17}/>:<BookOpen size={17}/>}</span><div><small>{l.type} · {l.date}</small><strong>{l.title}</strong></div></div>)}</section><section className="panel place-card"><div className="place-card-top"><MapPin size={19}/><strong>{mis.landscape.name}</strong></div><p>Activities and achievements are linked to site locations and spatial evidence.</p><button className="link-button" onClick={()=>go('landscapes')}>Explore sites <ArrowRight size={15}/></button></section></div></div></>:<ProgramTab tab={tab} go={go}/>}<div className="page-footer">Forest Impact MIS · Sample data only · No live services</div></div>}
function IndicatorLine({indicator:i,onClick}:{indicator:Indicator,onClick:()=>void}){
 const parts=<><div><strong>{i.name}</strong><small>{i.code} · {i.achievement}{i.unit==='%'?'%':` ${i.unit}`} / {i.target}{i.unit==='%'?'%':` ${i.unit}`}</small></div><div className="program-indicator-progress"><Progress value={i.progress} label={`${i.name} progress`}/><span>{Math.round(i.progress)}%</span></div><Badge tone={i.status==='On track'?'green':'amber'}>{i.status}</Badge></>;
 return i.id==='mangrove-rehabilitation'
 ? <button className="program-indicator" onClick={onClick}>{parts}<ChevronRight size={16}/></button>
 : <div className="program-indicator readonly">{parts}<span className="readonly-indicator">Overview only</span></div>;
}
function ProgramTab({tab,go}:{tab:string,go:(r:Route)=>void}){if(tab==='Indicators')return <section className="panel tab-panel"><SectionHeading eyebrow="OUTPUT → INDICATOR" title="Project indicators"/><p className="tab-lead">{mis.output}. Each achievement is linked to a reporting period and evidence.</p><div className="program-indicators">{mis.indicators.map(i=><IndicatorLine key={i.id} indicator={i} onClick={()=>go('indicator')}/>)}</div></section>;if(tab==='Activities')return <section className="panel tab-panel"><SectionHeading eyebrow="FIELD IMPLEMENTATION" title="Recent activities"/>
<div className="activity-photo-intro">
  <figure><img src={media.mangrovePlanting.image} alt={media.mangrovePlanting.alt} width={1260} height={750} loading="lazy" decoding="async"/><figcaption>Reference photograph, not field evidence</figcaption></figure>
  <div><strong>Restoration in practice</strong><p>Mangrove planting is one example of the field work represented in this programme demonstration.</p><a href={media.mangrovePlanting.source} target="_blank" rel="noopener noreferrer">Photo: ADollarForCoral / Pexels</a></div>
</div><div className="simple-table"><div className="table-head"><span>ACTIVITY</span><span>SITE</span><span>DATE</span><span>STATUS</span></div>{mis.activities.map(a=><div key={a.name}><strong>{a.name}</strong><span>{mis.sites.find(s=>s.id===a.siteId)?.name}</span><span>{a.date}</span><Badge tone={a.status==='Completed'?'green':'blue'}>{a.status}</Badge></div>)}</div></section>;if(tab==='Beneficiaries')return <section className="panel tab-panel"><SectionHeading eyebrow="COMMUNITY REACH" title="Beneficiaries by site"/><p className="tab-lead">482 households engaged through restoration, monitoring, and community activities.</p><div className="site-stat-list">{mis.sites.map(s=><div key={s.id}><span>{s.name} — {s.subtitle}</span><Progress value={s.beneficiaries/482*100}/><strong>{s.beneficiaries}</strong></div>)}</div></section>;if(tab==='Evidence')return <section className="panel tab-panel"><SectionHeading eyebrow="TRACEABLE RECORDS" title="Evidence library"/><p className="tab-lead">Sample records connected to the 2026 rehabilitation achievement and project sites.</p><EvidenceList/><button className="secondary-button" onClick={()=>go('indicator')}>Open KMEL review <ArrowRight size={15}/></button></section>;return <section className="panel tab-panel"><SectionHeading eyebrow="ORGANIZATIONAL LEARNING" title="Learning and decisions"/>
<figure className="knowledge-photo">
  <img src={media.coastalTide.image} alt={media.coastalTide.alt} width={1260} height={750} loading="lazy" decoding="async"/>
  <figcaption>Reference photograph · <a href={media.coastalTide.source} target="_blank" rel="noopener noreferrer">one second before sunset / Pexels</a></figcaption>
</figure>
{mis.learning.map(l=><div className="learning-wide" key={l.title}><BookOpen size={20}/><div><small>{l.type} · {l.date}</small><strong>{l.title}</strong><p>Linked to {mis.project.name} and site monitoring records.</p></div></div>)}</section>}
function EvidenceList(){return <div className="evidence-list">{mis.evidence.map(e=><div className="evidence-file" key={e.id}><span className={`file-icon ${e.icon}`}>{e.icon==='image'?<FileImage size={20}/>:e.icon==='map'?<MapPin size={20}/>:<FileText size={20}/>}</span><div><strong>{e.name}</strong><small>{e.type} · {e.size} · {e.date}</small></div><Badge tone={e.status==='Verified'?'green':e.status==='Revision Requested'?'amber':'blue'}>{e.status}</Badge><span className="evidence-placeholder" title="Fictional metadata only. No downloadable file is attached.">Metadata only</span></div>)}</div>}
function IndicatorReview({go}:{go:(r:Route)=>void}){const [status,setStatus]=React.useState<string>('Pending KMEL Review');const [note,setNote]=React.useState('');const indicator=mis.indicators[0];return <div className="page"><div className="breadcrumbs"><button onClick={()=>go('program')}>Programs</button><ChevronRight size={14}/><button onClick={()=>go('program')}>{mis.project.name}</button><ChevronRight size={14}/><span>Indicator review</span></div><div className="page-intro"><div><div className="eyebrow">KMEL / ACHIEVEMENT REVIEW</div><h1>{indicator.name}</h1><p>{indicator.code} <span>·</span> {mis.output}</p></div><Badge tone={status==='Approved'?'green':'amber'}>{status==='Pending KMEL Review'?'Pending review · Sample':`${status} · Preview`}</Badge></div><div className="review-context"><div><span>PROGRAM</span><strong>{mis.program.name}</strong></div><ChevronRight size={17}/><div><span>PROJECT</span><strong>{mis.project.name}</strong></div><ChevronRight size={17}/><div><span>LANDSCAPE / SITE</span><strong>{mis.landscape.name} · Site A</strong></div></div><div className="metric-strip"><div><span>BASELINE</span><strong>120 <small>ha</small></strong><p>At project start</p></div><div><span>2026 TARGET</span><strong>300 <small>ha</small></strong><p>Annual target</p></div><div className="highlight"><span>ACHIEVEMENT</span><strong>218 <small>ha</small></strong><p>Submitted 19 Aug 2026</p></div><div><span>PROGRESS</span><strong>72.7<small>%</small></strong><p>Of annual target</p></div></div><div className="review-grid"><div className="review-left"><section className="panel trend-panel">
  <SectionHeading eyebrow="ACHIEVEMENT TREND" title="Reported rehabilitation area" action={<span className="trend-period">Jan–Aug 2026</span>}/>
  <div className="trend-summary">
    <div><strong>{indicator.achievement}<small> ha</small></strong><span>Latest reported · {mis.submission.date}</span></div>
    <div className="trend-summary-target"><strong>{indicator.progress}% of target</strong><span>{indicator.target} ha annual target</span></div>
  </div>
  <div className="trend-legend" aria-hidden="true"><span><i className="trend-legend-reported"/>Reported area</span><span><i className="trend-legend-target"/>Annual target</span></div>
  <TrendChart/>
  <p className="trend-scroll-hint">Scroll horizontally to view all reporting months.</p>
  <p className="trend-data-note">June–July have no reported values in this example. Missing months are not estimated.</p>
</section><section className="panel evidence-panel"><SectionHeading eyebrow="ACHIEVEMENT → EVIDENCE" title="Supporting evidence package" action={<span className="subtle-count">4 files</span>}/><p className="panel-description">These records support the reported 218 ha achievement and link it to Site A.</p><EvidenceList/></section></div><div className="review-right"><section className="panel submission-panel"><SectionHeading eyebrow="SUBMISSION DETAILS" title="Ready for KMEL review"/><div className="detail-pair"><span>Submitted by</span><strong>{mis.submission.by}<small>{mis.submission.role}</small></strong></div><div className="detail-pair"><span>Submitted on</span><strong>{mis.submission.date}</strong></div><div className="detail-pair"><span>Reporting period</span><strong>{mis.submission.period}</strong></div><div className="detail-pair"><span>Location</span><strong>Site A — Coastal Restoration Area</strong></div><div className="validation-box"><ShieldCheck size={19}/><div><strong>Example validation state</strong><p>Illustrative checks only; there is no validation service or real review workflow.</p></div></div><div className="review-actions"><button className="secondary-button" onClick={()=>setStatus('Revision Requested')}>Simulate revision</button><button className="primary-button" onClick={()=>setStatus('Approved')}><Check size={17}/> Simulate approval</button></div>{status!=='Pending KMEL Review'&&<div className={`decision-notice ${status==='Approved'?'approved':''}`}>{status==='Approved'?'Approval simulated in this screen only. No records or dashboard figures were changed.':'Revision simulated in this screen only. No notification was sent.'}</div>}</section><section className="panel history-panel"><SectionHeading eyebrow="AUDIT TRAIL" title="Validation history"/><div className="timeline"><div><span className="timeline-icon done"><Check size={13}/></span><div><strong>Submitted by program team</strong><small>19 Aug 2026 · {mis.submission.by}</small></div></div><div><span className="timeline-icon done"><Check size={13}/></span><div><strong>System validation passed</strong><small>19 Aug 2026 · Fictional validation step</small></div></div><div><span className="timeline-icon current"><Clock3 size={13}/></span><div><strong>{status==='Pending KMEL Review'?'KMEL review pending':status}</strong><small>{status==='Pending KMEL Review'?'Evidence and achievement await review':'Local preview only · Nothing saved'}</small></div></div></div><label className="review-note-label">Reviewer note<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Add a note for the program team…"/></label></section></div></div><div className="page-footer">Forest Impact MIS · Sample data only · No live services</div></div>}
function TrendChart(){
  const indicator = mis.indicators[0];
  const records = indicator.trend;
  const left = 54, right = 694, top = 22, bottom = 222;
  const yMax = Math.ceil(Math.max(indicator.target, ...records.map(item => item.value ?? 0)) / 100) * 100 + 50;
  const x = (index: number) => left + (right - left) * index / Math.max(1, records.length - 1);
  const y = (value: number) => bottom - value / yMax * (bottom - top);
  const ticks = Array.from({length: Math.floor(yMax / 100) + 1}, (_, i) => i * 100);
  const segments: Array<Array<{index: number; value: number}>> = [];
  let current: Array<{index: number; value: number}> = [];
  records.forEach((record, index) => {
    if (record.value === null) {
      if (current.length) segments.push(current);
      current = [];
    } else {
      current.push({index, value: record.value});
    }
  });
  if (current.length) segments.push(current);
  const latestIndex = records.reduce((last, item, index) => item.value === null ? last : index, -1);
  const latestValue = latestIndex >= 0 ? records[latestIndex].value : null;
  return <div className="trend-chart">
    <svg viewBox="0 0 740 265" role="img" aria-labelledby="rehab-trend-title rehab-trend-description">
      <title id="rehab-trend-title">Reported mangrove rehabilitation area, January to August 2026</title>
      <desc id="rehab-trend-description">Example data: January 120 hectares, February 138, March 157, April 181, May 198, no reporting values for June and July, and August 218 hectares. Annual target 300 hectares. Missing values are not interpolated.</desc>
      {records.map((record, index) => record.value === null
        ? <rect key={record.month} x={x(index) - 35} y={top} width="70" height={bottom - top} fill="#f4f8f9"/>
        : null)}
      {ticks.map(tick => <g key={tick}>
        <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? '#c5d4d9' : '#e6eef0'} strokeDasharray={tick === 0 ? undefined : '4 5'}/>
        <text className="trend-axis-value" x={left - 14} y={y(tick) + 4} textAnchor="end">{tick}</text>
      </g>)}
      <line x1={left} x2={right} y1={y(indicator.target)} y2={y(indicator.target)} stroke="#438572" strokeWidth="1.6" strokeDasharray="7 5"/>
      <text className="trend-target-label" x={right} y={y(indicator.target) - 10} textAnchor="end">Target {indicator.target} ha</text>
      {segments.map((segment, index) => segment.length > 1
        ? <polyline key={index} fill="none" points={segment.map(point => `${x(point.index)},${y(point.value)}`).join(' ')} stroke="#0b6f98" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
        : null)}
      {records.map((record, index) => record.value !== null
        ? <circle key={record.month} cx={x(index)} cy={y(record.value)} r={index === latestIndex ? 6.5 : 4.5} fill={index === latestIndex ? '#0b6f98' : '#fff'} stroke="#0b6f98" strokeWidth="2.4"><title>{record.month}: {record.value} ha</title></circle>
        : null)}
      {latestValue !== null && <text className="trend-latest-label" x={x(latestIndex) - 11} y={y(latestValue) - 13} textAnchor="end">{latestValue} ha</text>}
      {records.map((record, index) => <text key={record.month} className={record.value === null ? 'trend-month trend-month-missing' : 'trend-month'} x={x(index)} y="254" textAnchor="middle">{record.month}</text>)}
    </svg>
  </div>;
}
function MockMap({onSelect,selectedId='site-a'}:{onSelect?:(site:Site)=>void,selectedId?:string}){
  return <div className="landscape-schematic">
    <svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="800" height="480" fill="#dce9eb"/>
      <path d="M315 -60 C418 15 415 94 501 133 C566 163 550 235 642 254 C713 270 717 362 865 395 L870 530 L295 530 C269 462 312 424 265 360 C211 286 273 244 237 195 C186 126 263 51 315 -60 Z" fill="#c6d7c7"/>
      <path d="M392 -30 C460 74 434 110 505 151 C573 186 571 245 644 267 C706 286 754 362 824 386" fill="none" stroke="#99b5ac" strokeWidth="2" strokeDasharray="6 9" opacity=".8"/>
      <path d="M344 -10 C388 76 333 139 374 210 C427 282 388 340 448 412 C482 451 469 478 491 510" fill="none" stroke="#e6f1ec" strokeWidth="24" strokeLinecap="round"/>
      <path d="M344 -10 C388 76 333 139 374 210 C427 282 388 340 448 412 C482 451 469 478 491 510" fill="none" stroke="#9bbfc0" strokeWidth="1.5" strokeDasharray="3 9"/>
      <path d="M138 35 C197 82 144 151 181 195 M70 250 C156 205 140 309 201 365 M195 414 C247 389 229 452 283 469" fill="none" stroke="#f1f7f5" strokeWidth="2.5" strokeLinecap="round" opacity=".6"/>
      <text x="78" y="96" fill="#577a83" fontSize="16" fontWeight="600" letterSpacing="1.5">COASTAL WATERS</text>
      <text x="592" y="98" fill="#668875" fontSize="16" fontWeight="600" letterSpacing="1.5">LAND AREA</text>
    </svg>
    <div className="landscape-diagram-note"><Layers3 size={15}/> Illustrative site arrangement</div>
    {mis.sites.map((s,index)=><button
      type="button"
      key={s.id}
      className={`landscape-diagram-marker ${selectedId===s.id?'selected':''}`}
      style={{left:`${s.x}%`,top:`${s.y}%`}}
      aria-pressed={selectedId===s.id}
      aria-label={`Select ${s.name}: ${s.subtitle}`}
      onClick={()=>onSelect?.(s)}
    ><span className="landscape-marker-number">{index+1}</span><span className="landscape-marker-name">{s.name}</span></button>)}
    <div className="landscape-diagram-scale">NOT TO SCALE</div>
  </div>;
}

function Landscapes({go}:{go:(route:Route)=>void}){
  const [site,setSite]=React.useState<Site>(mis.sites[0]);
  const sampleEvidence=mis.evidence.filter(record=>record.siteId===site.id);
  return <div className="page landscape-v2">
    <header className="landscape-v2-heading">
      <div className="eyebrow">LANDSCAPES</div>
      <div className="landscape-title-row">
        <div><h1>{mis.landscape.name}</h1><p>Explore site activities, reported area and supporting records from the example coastal programme.</p></div>
        <span className="landscape-v2-period">2026 · Sample data</span>
      </div>
    </header>
    <div className="landscape-v2-intro">
      <figure className="landscape-v2-photo">
        <img src={media.mangroveAerial.image} alt={media.mangroveAerial.alt} width={1260} height={750} loading="lazy" decoding="async"/>
        <figcaption>Reference photograph · <a href={media.mangroveAerial.source} target="_blank" rel="noopener noreferrer">Tom Fisk / Pexels</a></figcaption>
      </figure>
      <div className="landscape-v2-intro-text">
        <span>COASTAL RESILIENCE PROGRAM</span>
        <h2>Three sites to monitor</h2>
        <p>Each site has its own activities and reported results. Choose a site below to inspect its sample records.</p>
        <div className="landscape-v2-overview"><strong>{mis.sites.reduce((sum,current)=>sum+current.area,0)} ha</strong><span>Reported area across the three example sites</span></div>
      </div>
    </div>
    <section className="landscape-site-selector" aria-labelledby="landscape-selector-title">
      <div className="landscape-site-selector-heading"><div><h2 id="landscape-selector-title">Site overview</h2><p>Select a site to inspect its reporting details.</p></div><span>{mis.sites.length} sites</span></div>
      <div className="landscape-site-list" role="group" aria-label="Choose a site">
        {mis.sites.map((item,index)=><button key={item.id} type="button" className={`landscape-site-choice ${site.id===item.id?'selected':''}`} aria-pressed={site.id===item.id} onClick={()=>setSite(item)}>
          <span className="landscape-choice-index">{String(index+1).padStart(2,'0')}</span>
          <span className="landscape-choice-name"><strong>{item.name}</strong><small>{item.subtitle}</small></span>
          <span className="landscape-choice-progress">{item.progress}%</span>
        </button>)}
      </div>
    </section>
    <div className="landscape-workspace">
      <section className="landscape-map-section" aria-label="Conceptual site diagram">
        <div className="landscape-map-head"><h2>Site arrangement</h2><span>Conceptual diagram</span></div>
        <MockMap onSelect={setSite} selectedId={site.id}/>
        <p className="landscape-map-caption"><Info size={15}/> The markers show a fictional arrangement, not actual coordinates, GIS boundaries or field locations.</p>
      </section>
      <aside className="landscape-detail" aria-label="Selected site information" aria-live="polite">
        <div className="landscape-detail-head"><div><span>SELECTED SITE</span><h2>{site.name}</h2><p>{site.subtitle}</p></div><Badge tone={site.status==='On track'?'green':'amber'}>{site.status}</Badge></div>
        <div className="landscape-detail-area"><strong>{site.area}<small> ha</small></strong><span>Area reported at this example site</span></div>
        <div className="landscape-detail-progress">
          <div><span>Site progress</span><strong>{site.progress}%</strong></div>
          <Progress value={site.progress} label={`${site.name} rehabilitation progress`}/>
        </div>
        <dl className="landscape-detail-stats">
          <div><dt>Activities</dt><dd>{site.activities}</dd></div>
          <div><dt>Beneficiaries</dt><dd>{site.beneficiaries}</dd></div>
          <div><dt>Evidence records</dt><dd>{site.evidence}</dd></div>
        </dl>
        <div className="landscape-evidence-details">
          <h3>Example evidence</h3>
          {sampleEvidence.length
            ? <ul>{sampleEvidence.map(record=><li key={record.id}><FileText size={16}/><span>{record.name}<small>{record.status} · Metadata only</small></span></li>)}</ul>
            : <p>No example document metadata is linked to this site.</p>}
        </div>
        <button type="button" className="landscape-detail-action" onClick={()=>go('indicator')}>Open programme indicator <ArrowRight size={16}/></button>
        <p className="landscape-detail-note">Opens a programme-level review example, not a site-specific approval.</p>
      </aside>
    </div>
    <div className="page-footer">Forest Impact MIS · Sample data · No live GIS services</div>
  </div>;
}
function FieldSubmission({go}:{go:(r:Route)=>void}){const [achievement,setAchievement]=React.useState('86');const [notes,setNotes]=React.useState('Survival count from August monitoring transects.');const [files,setFiles]=React.useState<string[]>([]);const [status,setStatus]=React.useState('Draft');const [site,setSite]=React.useState('Site A');const validAchievement=achievement.trim()!==''&&Number.isFinite(Number(achievement))&&Number(achievement)>=0&&Number(achievement)<=100;return <div className="field-page"><div className="field-top"><button onClick={()=>go('dashboard')} aria-label="Back to overview"><ArrowLeft size={21}/></button><span>Field evidence</span><span className="field-mode">DEMO</span></div><div className="field-content"><div className="field-header"><div className="field-header-icon"><UploadCloud size={24}/></div><div className="eyebrow">PROGRAM TEAM / NEW SUBMISSION</div><h1>Field evidence preview</h1><p>Explore how an achievement and supporting information could be submitted. Nothing is uploaded or saved.</p></div><p className="field-step-summary"><Info size={16}/> One-screen example: enter an achievement, choose optional evidence, then preview a simulated submission.</p><div className="field-form"><div className="form-section-title"><span>01</span><strong>Context</strong></div><label>Project<div className="input-wrap"><select disabled><option>{mis.project.name}</option></select><ChevronDown size={17}/></div></label><label>Location / site<div className="input-wrap"><select value={site} onChange={e=>setSite(e.target.value)}>{mis.sites.map(s=><option key={s.id}>{s.name}</option>)}</select><ChevronDown size={17}/></div></label><div className="location-confirm"><MapPin size={16}/> {site}, {mis.landscape.name}</div><div className="form-section-title second"><span>02</span><strong>Achievement</strong></div><label>Indicator<div className="input-wrap"><select disabled><option>Mangrove survival rate</option></select><ChevronDown size={17}/></div></label><div className="field-two"><label>Reporting period<div className="input-wrap"><select disabled><option>August 2026</option></select><ChevronDown size={17}/></div></label><label>Achievement<div className="achievement-input"><input type="number" inputMode="decimal" min="0" max="100" step="0.1" aria-invalid={!validAchievement} value={achievement} onChange={e=>setAchievement(e.target.value)}/><span>%</span></div></label></div><div className="target-context"><TrendingUp size={16}/><span>2026 target <strong>85%</strong></span><span className="target-separator">·</span><span>Current entry <strong>{achievement || '0'}%</strong></span></div>{!validAchievement&&<p className="field-error" role="alert">Enter a percentage between 0 and 100 to continue.</p>}<div className="form-section-title second"><span>03</span><strong>Evidence & notes</strong></div><label className="upload-zone"><input type="file" multiple accept="image/*,.pdf,.geojson" onChange={e=>setFiles(Array.from(e.target.files||[]).map(f=>f.name))}/><span><UploadCloud size={23}/></span><strong>Add photo or file</strong><small>Choose local files to preview filenames only · no upload</small></label>{files.length>0&&<div className="attached-files">{files.map(f=><div key={f}><Paperclip size={15}/>{f}</div>)}</div>}<label>Field notes<textarea rows={4} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Add observations from the site…"/></label><div className="field-status" role="status" aria-live="polite"><ShieldCheck size={17}/><div><strong>{status==='Submitted preview'?'Submission simulated':status==='Draft preview'?'Draft preview':'Demo form ready'}</strong><span>{status==='Submitted preview'?'Local preview only. No data was sent, uploaded, or stored.':'Inputs exist only in this browser session and reset on refresh.'}</span></div></div><div className="field-actions"><button className="secondary-button" disabled={!validAchievement} onClick={()=>setStatus('Draft preview')}>Preview draft</button><button className="primary-button" disabled={!validAchievement} onClick={()=>setStatus('Submitted preview')}><Send size={16}/> Simulate submit</button></div></div><p className="field-disclaimer">Forest Impact MIS · Fictional demonstration · No upload, backend, or persistent storage</p></div></div>}

createRoot(document.getElementById('root')!).render(<App/>);
