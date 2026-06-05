(function(){
  'use strict';
  const KEY = 'eventos_demo_state_v14_configuration';
  const tabs = ['attendees','speakers','sponsors','exhibitors'];
  const labels = {attendees:'Attendees',speakers:'Speakers',sponsors:'Sponsors',exhibitors:'Exhibitors'};
  const singular = {attendees:'attendee',speakers:'speaker',sponsors:'sponsor',exhibitors:'exhibitor'};
  const app = document.getElementById('app');
  const overlayRoot = document.getElementById('overlay-root');
  const toastRoot = document.getElementById('toast-root');
  const routeParams = new URLSearchParams(window.location.search);
  const captureState = routeParams.get('state');
  let routeBuilder = null;

  const icons = {
    bell:'<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21h-3.4"/></svg>',
    chevron:'<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    left:'<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    calendar:'<svg viewBox="0 0 24 24"><path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/></svg>',
    pin:'<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></svg>',
    website:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18M8 12h8M8 16h5"/></svg>',
    mobile:'<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    ticket:'<svg viewBox="0 0 24 24"><path d="M3 9a3 3 0 0 0 0 6v3h18v-3a3 3 0 0 0 0-6V6H3Z"/><path d="M13 6v12"/></svg>',
    userplus:'<svg viewBox="0 0 24 24"><path d="M15 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>',
    megaphone:'<svg viewBox="0 0 24 24"><path d="m3 11 18-5v12L3 14zM11.6 16.4 13 21H8l-1.2-5"/></svg>',
    chart:'<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-9"/></svg>',
    wallet:'<svg viewBox="0 0 24 24"><path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v10a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6"/><path d="M16 13h2"/></svg>',
    check:'<svg viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></svg>',
    circle:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>',
    info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    form:'<svg viewBox="0 0 24 24"><path d="M9 5h10M9 12h10M9 19h10"/><path d="m3 5 1 1 2-2M3 12l1 1 2-2M3 19l1 1 2-2"/></svg>',
    logic:'<svg viewBox="0 0 24 24"><path d="M6 3v6M18 15v6M6 9c0 5 12 1 12 6M6 9c0 2 3 3 6 3"/><circle cx="6" cy="3" r="2"/><circle cx="18" cy="21" r="2"/></svg>',
    reuse:'<svg viewBox="0 0 24 24"><path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    filter:'<svg viewBox="0 0 24 24"><path d="M4 5h16M7 12h10M10 19h4"/></svg>',
    download:'<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
    columns:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>',
    edit:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    code:'<svg viewBox="0 0 24 24"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14"/></svg>',
    copy:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>',
    plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    more:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>',
    pause:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg>',
    play:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/></svg>',
    lock:'<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    x:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    undo:'<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 1 1 0 12h-3"/></svg>',
    text:'<svg viewBox="0 0 24 24"><path d="M5 4h14M12 4v16M8 20h8"/></svg>',
    number:'<svg viewBox="0 0 24 24"><path d="M4 9h16M3 15h16M10 3 8 21M16 3l-2 18"/></svg>',
    clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file:'<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>',
    grid:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    list:'<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/></svg>',
    up:'<svg viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>',
    down:'<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    duplicate:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>',
    drag:'<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></svg>'
  };
  const icon = (name, cls='') => `<span class="icon ${cls}">${icons[name]||icons.circle}</span>`;
  const nowText=()=>new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  const id=()=>Math.random().toString(36).slice(2,10);

  const standardLists = {
    countries:{label:'Country names',description:'Countries and regions',options:['India','United States','United Kingdom','Australia','Canada','Germany','France','Japan','Singapore','United Arab Emirates','Other']},
    professions:{label:'Profession names',description:'Common professional roles',options:['Product manager','Designer','Software engineer','Marketing manager','Sales manager','Founder','Consultant','Student','Other']},
    salutations:{label:'Salutations',description:'Common titles',options:['Mr','Ms','Mrs','Dr','Prof']},
    genders:{label:'Gender options',description:'Inclusive gender choices',options:['Woman','Man','Non-binary','Prefer not to say','Self-describe']}
  };
  function inferStandardList(label=''){
    const text=String(label).toLowerCase();
    if(text.includes('salutation')||text.includes('title'))return 'salutations';
    if(text.includes('profession')||text.includes('designation')||text.includes('role'))return 'professions';
    if(text.includes('gender'))return 'genders';
    return 'countries';
  }

function defaultSections(){return [{id:id(),title:'Tell us about you',layout:'grid',questions:[
  q('Salutation','string','single',true,true,{options:['Mr','Ms','Mrs','Dr','Prof']}),
  q('First name','string','plain',true,true),
  q('Last name','string','plain',true,true),
  q('Email ID','string','email',true,true),
  q('Country code','string','single',true,false,{options:['+91 India','+1 United States','+44 United Kingdom','+61 Australia','+65 Singapore']}),
  q('Phone number','numeric','phone',true,true),
  q('Company','string','plain',false,false),
  q('Currently located at','string','location',false,false),
  q('Nationality','string','single',false,false,{options:['Indian','American','British','Australian','Canadian','German','French','Japanese','Singaporean','Other']})
]}];}
function q(label,dataType='string',inputType='plain',mandatory=false,essential=false,config={}){return {
  id:id(),label,dataType,inputType,mandatory,essential,
  helperEnabled:false,helperText:'Add helpful context for this question.',
  options:config.options||defaultOptions(label,dataType,inputType),
  validation:{rules:{},listMode:'standard',standardList:config.standardList||inferStandardList(label),customOptions:[]},
  conditions:[],
  conditionAction:'show',
  ticketConfig:dataType==='ticket'?{ticketIds:[],allowDiscount:false,soldOut:'waitlist'}:null
}}

  function defaultOptions(label,dataType,inputType){
    if(label==='Nationality')return ['Indian','American','British','Australian','Canadian','German','French','Japanese','Singaporean','Other'];
    if(label==='Salutation')return ['Mr','Ms','Mrs','Dr','Prof'];
    if(label==='Country code')return ['+91 India','+1 United States','+44 United Kingdom','+61 Australia','+65 Singapore'];
    if(dataType==='ticket')return hasTicketTypes()?ticketingState().tickets.map(t=>t.name):[];
    if(inputType==='single'||inputType==='multi')return ['Option 1','Option 2','Option 3'];
    return [];
  }

function freshFormConfig(){return {
  primaryIdentifier:'',
  successMessage:'Your registration has been submitted successfully.',
  failureMessage:'We could not submit your registration. Please review your details and try again.',
  emailEnabled:true,
  emailMessage:'Your registration for Tech Summit 2024 is confirmed. We look forward to seeing you at the event.',
  smsEnabled:false,
  smsMessage:'Your Tech Summit 2024 registration is confirmed.',
  endDate:'',
  confirmed:false
}}
function ensureFormConfig(f){
  if(!f.config)f.config=freshFormConfig();
  const defaults=freshFormConfig();
  Object.keys(defaults).forEach(k=>{if(typeof f.config[k]==='undefined')f.config[k]=defaults[k]});
  return f.config;
}
function formQuestions(f=activeForm()){return (f.sections||[]).flatMap(sec=>(sec.questions||[]).map(x=>({section:sec,question:x})))}
function identifierCandidates(f=activeForm()){
  return formQuestions(f).map(x=>x.question).filter(x=>!['file','ticket'].includes(x.dataType));
}
function formHasPaidTickets(f=activeForm()){
  return (f.sections||[]).some(sec=>(sec.questions||[]).some(x=>{
    if(x.dataType!=='ticket')return false;
    const ids=x.ticketConfig&&Array.isArray(x.ticketConfig.ticketIds)&&x.ticketConfig.ticketIds.length?x.ticketConfig.ticketIds:ticketTypes().map(t=>t.id);
    return ticketTypes().some(t=>t.priceMode==='paid'&&ids.includes(t.id));
  }));
}
function configFieldIssues(f=activeForm()){
  const cfg=ensureFormConfig(f),qs=formQuestions(f).map(x=>x.question),issues=[];
  if(!cfg.primaryIdentifier)issues.push('Choose a primary identifier from the form fields.');
  else if(!qs.some(x=>x.id===cfg.primaryIdentifier))issues.push('The selected primary identifier is no longer available in the form.');
  if(!String(cfg.successMessage||'').trim())issues.push('Add a success message.');
  if(!String(cfg.failureMessage||'').trim())issues.push('Add a failure message.');
  if(cfg.emailEnabled&&!String(cfg.emailMessage||'').trim())issues.push('Add an email confirmation message or turn email confirmation off.');
  if(cfg.smsEnabled&&!String(cfg.smsMessage||'').trim())issues.push('Add an SMS confirmation message or turn SMS confirmation off.');
  if(!cfg.endDate)issues.push('Set a registration end date.');
  return issues;
}
function formPropertyConflicts(f=activeForm()){
  const issues=[];
  for(const {question:x} of formQuestions(f)){
    if(!String(x.label||'').trim())issues.push('Every question needs a label.');
    if(x.helperEnabled&&!String(x.helperText||'').trim())issues.push(`Add helper text for “${x.label||'Untitled question'}” or turn helper text off.`);
    const rules=(x.validation&&x.validation.rules)||{};
    const num=k=>rules[k]&&rules[k].value!==''?Number(rules[k].value):null;
    const str=k=>rules[k]&&String(rules[k].value||'').trim();
    if(num('text-length-greater-than')!==null&&num('text-length-less-than')!==null&&num('text-length-greater-than')>=num('text-length-less-than'))issues.push(`Resolve conflicting text-length rules for “${x.label}”.`);
    if(num('greater-than')!==null&&num('less-than')!==null&&num('greater-than')>=num('less-than'))issues.push(`Resolve conflicting number rules for “${x.label}”.`);
    if(str('date-after')&&str('date-before')&&str('date-after')>=str('date-before'))issues.push(`Resolve conflicting date rules for “${x.label}”.`);
    if(str('time-after')&&str('time-before')&&str('time-after')>=str('time-before'))issues.push(`Resolve conflicting time rules for “${x.label}”.`);
    if(rules['regex-pattern']&&str('regex-pattern')){try{new RegExp(str('regex-pattern'))}catch(_){issues.push(`Fix the regular-expression rule for “${x.label}”.`)}}
    if(x.dataType==='ticket'){
      const ids=x.ticketConfig&&Array.isArray(x.ticketConfig.ticketIds)&&x.ticketConfig.ticketIds.length?x.ticketConfig.ticketIds:ticketTypes().map(t=>t.id);
      if(!ids.length)issues.push('Configure at least one ticket type before publishing the ticket-selection question.');
    }
  }
  if(formHasPaidTickets(f)&&!gatewayActive())issues.push('Connect an active live payment gateway before publishing paid registrations.');
  return [...new Set(issues)];
}
function publishIssues(f=activeForm()){
  const cfg=ensureFormConfig(f),issues=[...configFieldIssues(f),...formPropertyConflicts(f)];
  if(!cfg.confirmed)issues.unshift('Review and save the form configuration before publishing.');
  return [...new Set(issues)];
}
function publishReady(f=activeForm()){return publishIssues(f).length===0}
function isLockedForm(f=activeForm()){return ['published','paused','closed'].includes(f.status)}
function publishActiveForm({fromOverlay=false}={}){
  const f=activeForm(),issues=publishIssues(f);
  if(issues.length){toast(issues[0]);if(fromOverlay&&!isLockedForm(f)){f.drawer='configure';save();overlayRoot.innerHTML=builder(false);bindOverlay()}return false}
  f.status='published';f.drawer=null;f.previewMode=true;save();return true;
}
function freshForm(){return {status:'none',sections:[],records:[],lastEdited:'—',lastRegistered:'—',query:'',selectedQuestion:null,selectedSection:null,activeSection:null,focusMode:'default',drawer:null,ticketPopover:false,history:[],previewValues:{},previewTouched:{},previewErrors:{},previewDiscount:{code:'',message:'',applied:null},openDropdown:null,config:freshFormConfig()}}
  function freshTicketing(){return {activeTab:'tickets',query:'',selectedId:null,returnToBuilder:false,returnFormTab:'attendees',tickets:[],discounts:[],passes:[],gateway:{status:'none',provider:'',mode:'live',currency:'INR',methods:[]}}}
  function initialState(){return {view:'home',activeTab:'attendees',ticketingConfigured:false,ticketing:freshTicketing(),forms:{attendees:freshForm(),speakers:freshForm(),sponsors:freshForm(),exhibitors:freshForm()}}}
  function ticketingState(){if(!state.ticketing)state.ticketing=freshTicketing();return state.ticketing}
  function hasTicketTypes(){return ticketingState().tickets.length>0}
  function ticketTypes(){return ticketingState().tickets}
  function gatewayActive(){return ticketingState().gateway&&ticketingState().gateway.status==='active'}
  function paidTicketTypes(){return ticketTypes().filter(t=>t.priceMode==='paid')}
  function syncTicketing(){state.ticketingConfigured=hasTicketTypes()}
  let state=captureState?initialState():load();
  function load(){try{return JSON.parse(sessionStorage.getItem(KEY))||initialState()}catch(e){return initialState()}}
  function save(){syncTicketing();sessionStorage.setItem(KEY,JSON.stringify(state))}
  function reset(){state=initialState();save();render();toast('Session reset')}
  function activeForm(){const f=state.forms[state.activeTab];ensureFormConfig(f);return f}
  function mutate(fn,{history=true}={}){const f=activeForm();if(history && f.status!=='none'){f.history=f.history||[];f.history.push(JSON.stringify({sections:f.sections,status:f.status}));if(f.history.length>18)f.history.shift()}fn();if(f.status!=='none')f.lastEdited='Today, '+nowText();save();render()}
  function toast(msg){toastRoot.innerHTML=`<div class="toast">${icon('check','small-icon')}<span>${msg}</span></div>`;setTimeout(()=>{toastRoot.innerHTML=''},2200)}
  function eventSetupStatus(){const a=state.forms.attendees.status;return a==='none'?'Not started':a==='draft'?'Draft':a==='ready'?'Ready to publish':'Configured'}
  function render(){app.innerHTML=header()+ (state.view==='home'?home():state.view==='ticketing'?ticketing():registration()); bind();}
  function header(){return `<header class="header"><div class="brand">EventOS</div><nav class="nav-pill"><button class="nav-btn active" data-view="home">${state.view!=='home'?icon('left','small-icon'):''} Events</button><span class="nav-btn static-nav">Team</span><span class="nav-btn static-nav">Settings</span></nav><div class="header-actions"><span class="icon-btn static-icon">${icon('bell')}</span><div class="avatar">SK</div></div></header>`}
  function home(){return `<main class="page"><div class="home-grid"><section class="home-main">${banner()}<div class="workspace-grid">${workspace('Website Setup','Branding, pages, publishing and SEO','website','#edf4ff','#2f6fed','Website draft')} ${workspace('Mobile Application','Branding, layout and attendee content','mobile','#f6eeff','#8c4eff','Not started')} ${workspace('Ticketing & Monetization','Ticket types, passes, discounts and payments','ticket','#ecfbf3','#17a45b',hasTicketTypes()?'Configured':'Optional',hasTicketTypes()?'Ticket types are available in forms.':'Optional for free or invite-only events.','ticketing')} ${workspace('Registration','Forms and real-time participant management','userplus','#fff3e7','#f47b22',eventSetupStatus(),'Tip: Set up ticketing first so attendees can choose their pass or interest type.','registration')} ${workspace('Communication & Engagement','Invites, mailers, announcements and engagement','megaphone','#fff0f3','#ed4264','Not started')} ${workspace('Analytics & Insights','Registration, attendance and performance','chart','#f3f6fb','#607089','Reports after launch')}</div></section>${homeRail()}</div></main>`}
  function banner(){return `<section class="event-banner"><div class="banner-content"><div><span class="eyebrow">Setup in progress</span><h1 class="event-title">Tech Summit 2024</h1><div class="metadata"><span>${icon('calendar','small-icon')}12–14 Sep 2024 · 09:00–18:00 IST</span><span>${icon('pin','small-icon')}Bengaluru Convention Centre, Bengaluru</span></div><div class="chips"><span class="chip">In-person event</span><span class="chip">Public event</span></div></div><div class="countdown"><div class="count-grid"><div><div class="count-number">46</div><div class="count-label">Days</div></div><div><div class="count-number">12</div><div class="count-label">Hours</div></div><div><div class="count-number">04</div><div class="count-label">Minutes</div></div></div><div class="count-footer">Until 12 Sept 2024</div></div></div></section>`}
  function workspace(title,desc,ico,bg,color,badge,tip,action=null){const inner=`<span class="workspace-badge">${badge}</span><span class="workspace-icon" style="background:${bg};color:${color}">${icon(ico)}</span><h3>${title}</h3><p>${desc}</p>${tip?`<p class="card-tip">${icon('info','small-icon')}<span>${tip}</span></p>`:''}`;return action?`<button class="workspace-card interactive" data-action="${action}" style="border-color:#eee7e5">${inner}</button>`:`<article class="workspace-card" style="border-color:#eee7e5">${inner}</article>`}
  function homeRail(){const setup=[['Event type','Complete',1],['Venue','Complete',1],['Agenda','Not started',0],['Speakers','Not started',0],['Sponsors','Optional',0],['Stays','Optional',0],['Badges','Not started',0]];return `<aside class="rail"><section class="setup-card"><div class="card-header"><h2>Event setup</h2><span class="mini-count">2 / 7</span></div><div class="setup-list">${setup.map(x=>`<div class="setup-item ${x[2]?'complete':''}">${icon(x[2]?'check':'circle','small-icon')}<div><span class="setup-title">${x[0]}</span><span class="setup-state">${x[1]}</span></div>${icon('chevron','small-icon')}</div>`).join('')}</div></section><section class="budget-card"><div class="budget-head"><span class="budget-icon">${icon('wallet')}</span> Budgeting &amp; approvals</div><div class="budget-status">${icon('check','small-icon')}<span>No pending approvals</span></div></section></aside>`}

  const ticketTabs=['tickets','discounts','passes','gateway'];
  const ticketTabLabels={tickets:'Tickets',discounts:'Discounts',passes:'Passes',gateway:'Payment gateway'};
  function ticketing(){const t=ticketingState();return `<main class="page registration-page ticketing-page"><h1 class="page-title module-title"><span class="event-context">Tech Summit 2024</span><span class="module-chevron">›</span><span>Ticketing &amp; Monetization</span></h1>${ticketingTabbar()}<div class="reg-grid"><section class="reg-main">${ticketingMain()}</section><aside class="reg-rail">${ticketingContextCard()}${ticketingOverview()}</aside></div></main>`}
  function ticketingTabbar(){const t=ticketingState();return `<div class="tabs">${ticketTabs.map(x=>`<button class="tab-btn ${t.activeTab===x?'active':''}" data-ticket-tab="${x}">${ticketTabLabels[x]}</button>`).join('')}</div>`}
  function collectionFor(type=ticketingState().activeTab){const t=ticketingState();return type==='tickets'?t.tickets:type==='discounts'?t.discounts:type==='passes'?t.passes:[]}
  function ticketingMain(){const tab=ticketingState().activeTab;if(tab==='gateway')return gatewayMain();const items=collectionFor(tab);return items.length?ticketingList(tab,items):ticketingEmpty(tab)}
  function ticketingEmpty(tab){const copy={tickets:['No ticket types created yet','Create ticket types for paid, free or invite-only registration paths. Ticketing remains optional for events that do not need segmented access.','Create ticket type','ticket'],discounts:['No discounts created yet','Create reusable discount codes or automatic pricing rules for eligible paid ticket types.','Create discount','discount'],passes:['No passes created yet','Define access entitlements such as all-access, day, workshop or VIP lounge passes.','Create pass','pass']}[tab],sampleButton=tab==='tickets'?`<button class="btn" style="margin-left:10px" data-seed-ticketing>Load sample ticket types</button>`:tab==='discounts'?`<button class="btn" style="margin-left:10px" data-seed-discounts>Load sample discount codes</button>`:`<button class="btn" style="margin-left:10px" data-seed-passes>Load sample passes</button>`;return `<section class="empty-panel ticket-empty"><div class="empty-icon">${icon(copy[3]==='ticket'?'ticket':copy[3]==='discount'?'reuse':'form')}</div><h2>${copy[0]}</h2><p>${copy[1]}</p><div class="ticket-empty-tips">${tab==='tickets'?tip('ticket','Tickets are participant-facing','A ticket is the option selected during registration. It can be free or paid.')+tip('form','Connect tickets to forms','Once tickets exist, add a Ticket type question from the form builder.'):tab==='discounts'?tip('reuse','Reusable pricing rules','Apply codes or automatic reductions to selected ticket types.')+tip('calendar','Control eligibility','Set validity windows, usage limits and eligible ticket types.'):tip('form','Passes define access','A pass is the entitlement issued after registration, not the option selected by a registrant.')+tip('logic','Link tickets to passes','One ticket may issue one or more passes automatically.')}</div><button class="btn primary" data-create-${copy[3]}>${icon('plus','small-icon')} ${copy[2]}</button>${sampleButton}</section>`}
  function ticketingToolbar(tab){const placeholder={tickets:'Search tickets...',discounts:'Search discounts...',passes:'Search passes...'}[tab], action={tickets:'ticket',discounts:'discount',passes:'pass'}[tab];return `<div class="table-toolbar"><div class="search-wrap">${icon('search')}<input class="search-input" data-ticket-query placeholder="${placeholder}" value="${esc(ticketingState().query||'')}"></div><button class="btn sm" disabled>${icon('filter','small-icon')} Filters</button><button class="btn sm" disabled>${icon('columns','small-icon')} Columns</button><button class="btn sm" disabled>${icon('download','small-icon')} Export</button><button class="btn primary sm" data-create-${action}>${icon('plus','small-icon')} Create ${action==='ticket'?'ticket type':action}</button></div>`}
  function ticketingList(tab,items){const q=(ticketingState().query||'').toLowerCase();const rows=items.filter(x=>!q||Object.values(x).join(' ').toLowerCase().includes(q));return `<section class="table-card ticket-table-card">${ticketingToolbar(tab)}<div class="table-scroll">${tab==='tickets'?ticketTable(rows):tab==='discounts'?discountTable(rows):passTable(rows)}</div><div class="table-footer"><span>Showing ${rows.length} of ${items.length} ${ticketTabLabels[tab].toLowerCase()}</span><div class="pages"><span>‹</span><span class="page-dot">1</span><span>›</span></div></div></section>`}
  function ticketTable(rows){return `<table class="data-table ticket-table"><thead><tr><th>Ticket type</th><th>Status</th><th>Price</th><th>Inventory</th><th>Usage</th><th>Waitlist</th><th>Registration usage</th><th>Actions</th></tr></thead><tbody>${rows.map(x=>`<tr class="selectable-row ${ticketingState().selectedId===x.id?'selected-row':''}" data-select-ticket="${x.id}"><td><div class="item-name">${esc(x.name)}</div><div class="item-sub">${esc(x.description)}</div></td><td>${adminStatus(x.status)}</td><td>${ticketPrice(x)}</td><td>${x.inventoryMode==='limited'?esc(x.quantity):'Unlimited'}</td><td>${ticketUsage(x)}</td><td>${x.waitlist?`${x.waitlistCount||0} waiting`:'Disabled'}</td><td>${x.exposed?'Included in form':'Not linked'}</td><td><button class="icon-btn" title="Edit ticket" data-edit-ticket="${x.id}">${icon('edit','small-icon')}</button></td></tr>`).join('')}</tbody></table>`}
  function discountTable(rows){return `<table class="data-table"><thead><tr><th>Discount</th><th>Code</th><th>Type</th><th>Value</th><th>Applies to</th><th>Usage</th><th>Validity</th><th>Status</th><th>Actions</th></tr></thead><tbody>${rows.map(x=>`<tr class="selectable-row ${ticketingState().selectedId===x.id?'selected-row':''}" data-select-discount="${x.id}"><td><div class="item-name">${esc(x.name)}</div></td><td><span class="table-badge">${esc(x.code||'Automatic')}</span></td><td>${cap(x.type)}</td><td>${x.type==='percentage'?`${x.value}%`:`${esc(x.currency)} ${esc(x.value)}`}</td><td>${x.ticketIds.length} tickets</td><td>${x.used||0} / ${x.limit||'∞'}</td><td>${esc(x.validity||'Always')}</td><td>${adminStatus(x.status)}</td><td><button class="icon-btn" title="Edit discount" data-edit-discount="${x.id}">${icon('edit','small-icon')}</button></td></tr>`).join('')}</tbody></table>`}
  function passTable(rows){return `<table class="data-table"><thead><tr><th>Pass</th><th>Status</th><th>Access scope</th><th>Linked tickets</th><th>Holders</th><th>Entry rule</th><th>Validity</th><th>Actions</th></tr></thead><tbody>${rows.map(x=>`<tr class="selectable-row ${ticketingState().selectedId===x.id?'selected-row':''}" data-select-pass="${x.id}"><td><div class="item-name">${esc(x.name)}</div><div class="item-sub">${esc(x.description||'')}</div></td><td>${adminStatus(x.status)}</td><td>${esc(x.scope)}</td><td>${x.ticketIds.length}</td><td>${x.holders||0}</td><td>${x.entryMode==='limited'?`${x.entryCount} entries`:'Unlimited'}</td><td>${esc(x.validity||'Event duration')}</td><td><button class="icon-btn" title="Edit pass" data-edit-pass="${x.id}">${icon('edit','small-icon')}</button></td></tr>`).join('')}</tbody></table>`}
  function adminStatus(st){const cls=['active','published','live'].includes(st)?'live':st==='sold-out'?'closed':st;return `<span class="status-pill ${cls}"><span class="dot"></span>${esc(st.replace(/-/g,' '))}</span>`}
  function ticketPrice(x){return x.priceMode==='free'?'<b>Free</b>':`<b>${esc(x.currency)} ${Number(x.amount||0).toLocaleString('en-IN')}</b>`}
  function ticketUsage(x){if(x.inventoryMode!=='limited')return `<span>${x.claimed||0} claimed</span>`;const total=Number(x.quantity||0),used=Number(x.claimed||0),pct=total?Math.min(100,Math.round(used/total*100)):0;return `<div class="usage-cell"><span>${used} / ${total}</span><div class="mini-bar"><span style="width:${pct}%"></span></div></div>`}
  function selectedTicket(){return ticketingState().tickets.find(x=>x.id===ticketingState().selectedId)}
  function selectedDiscount(){return ticketingState().discounts.find(x=>x.id===ticketingState().selectedId)}
  function selectedPass(){return ticketingState().passes.find(x=>x.id===ticketingState().selectedId)}
  function ticketingContextCard(){const tab=ticketingState().activeTab;if(tab==='gateway')return gatewayContext();const item=tab==='tickets'?selectedTicket():tab==='discounts'?selectedDiscount():selectedPass();if(!item){const meta={tickets:['Ticket types','Create ticket types so registrants can choose the access option that suits them.','ticket'],discounts:['Discounts','Create reusable codes or automatic reductions for eligible tickets.','discount'],passes:['Passes','Define access entitlements that can be issued after registration.','pass']}[tab];return `<section class="form-card"><div class="form-card-head"><h3>${meta[0]}</h3></div><div class="form-card-body"><span class="status-pill none"><span class="dot"></span>Not selected</span><p class="form-note">${meta[1]}</p><button class="btn primary" data-create-${meta[2]}>${icon('plus','small-icon')} Create ${meta[2]==='ticket'?'ticket type':meta[2]}</button></div></section>`}if(tab==='tickets')return `<section class="form-card"><div class="form-card-head"><h3>${esc(item.name)}</h3></div><div class="form-card-body">${adminStatus(item.status)}<p class="form-note">${esc(item.description)}</p><div class="form-meta"><span>Price</span><b>${ticketPrice(item)}</b><span>Inventory</span><b>${item.inventoryMode==='limited'?`${item.claimed||0} / ${item.quantity} claimed`:'Unlimited'}</b><span>Waitlist</span><b>${item.waitlist?`${item.waitlistCount||0} waiting`:'Disabled'}</b><span>Registration form</span><b>${item.exposed?'Included':'Not linked'}</b></div><div class="form-actions"><button class="btn sm" data-edit-ticket="${item.id}">${icon('edit','small-icon')} Edit</button><button class="btn sm" data-duplicate-ticket="${item.id}">${icon('duplicate','small-icon')} Duplicate</button></div></div></section>`;if(tab==='discounts')return `<section class="form-card"><div class="form-card-head"><h3>${esc(item.name)}</h3></div><div class="form-card-body">${adminStatus(item.status)}<div class="form-meta"><span>Code</span><b>${esc(item.code||'Automatic')}</b><span>Value</span><b>${item.type==='percentage'?`${item.value}%`:`${item.currency} ${item.value}`}</b><span>Usage</span><b>${item.used||0} / ${item.limit||'∞'}</b><span>Eligible tickets</span><b>${item.ticketIds.length}</b></div><button class="btn sm" data-edit-discount="${item.id}">${icon('edit','small-icon')} Edit</button></div></section>`;return `<section class="form-card"><div class="form-card-head"><h3>${esc(item.name)}</h3></div><div class="form-card-body">${adminStatus(item.status)}<p class="form-note">${esc(item.description||'')}</p><div class="form-meta"><span>Scope</span><b>${esc(item.scope)}</b><span>Linked tickets</span><b>${item.ticketIds.length}</b><span>Holders</span><b>${item.holders||0}</b><span>Entry rule</span><b>${item.entryMode==='limited'?`${item.entryCount} entries`:'Unlimited'}</b></div><button class="btn sm" data-edit-pass="${item.id}">${icon('edit','small-icon')} Edit</button></div></section>`}
  function ticketingOverview(){const tab=ticketingState().activeTab,t=ticketingState();if(tab==='gateway')return `<section class="overview-card"><h3>Payment readiness</h3><p class="overview-placeholder">${gatewayActive()?'Paid registration forms can be published.':'Free registration remains available. Connect a live gateway before publishing paid registration flows.'}</p></section>`;if(tab==='tickets'){const claimed=t.tickets.reduce((n,x)=>n+Number(x.claimed||0),0),revenue=t.tickets.reduce((n,x)=>n+(x.priceMode==='paid'?Number(x.claimed||0)*Number(x.amount||0):0),0);return `<section class="overview-card"><h3>Overview</h3>${metric('Ticket types',t.tickets.length)}${metric('Claimed tickets',claimed)}${metric('Revenue',`INR ${revenue.toLocaleString('en-IN')}`)}${metric('Waitlist',t.tickets.reduce((n,x)=>n+Number(x.waitlistCount||0),0))}</section>`}if(tab==='discounts')return `<section class="overview-card"><h3>Overview</h3>${metric('Active discounts',t.discounts.filter(x=>x.status==='active').length)}${metric('Redemptions',t.discounts.reduce((n,x)=>n+Number(x.used||0),0))}</section>`;return `<section class="overview-card"><h3>Overview</h3>${metric('Passes',t.passes.length)}${metric('Issued passes',t.passes.reduce((n,x)=>n+Number(x.holders||0),0))}</section>`}
  function metric(label,value){return `<div class="metric"><div class="metric-label">${label}</div><div class="metric-value">${value}</div></div>`}
  function gatewayMain(){const g=ticketingState().gateway;if(g.status==='none')return `<section class="empty-panel ticket-empty"><div class="empty-icon">${icon('wallet')}</div><h2>No payment gateway connected</h2><p>Connect a live payment gateway when you are ready to publish paid ticket types. Free registration paths remain available without a gateway.</p><button class="btn primary" data-connect-gateway>${icon('plus','small-icon')} Connect gateway</button></section>`;return `<section class="table-card asset-table-card"><div class="asset-card-header"><div><span class="eyebrow">Payment gateway</span><h2>${esc(g.provider)}</h2><p>Live payments are enabled for paid registration flows.</p></div><span class="status-pill live"><span class="dot"></span>Active</span></div><div class="asset-metric-grid">${metric('Environment',cap(g.mode))}${metric('Settlement currency',g.currency)}${metric('Payment methods',g.methods.join(', '))}${metric('Last sync','Today, 10:24 AM')}</div></section>`}
  function gatewayContext(){const g=ticketingState().gateway;if(g.status==='none')return `<section class="form-card"><div class="form-card-head"><h3>Payment gateway</h3></div><div class="form-card-body"><span class="status-pill none"><span class="dot"></span>Not connected</span><p class="form-note">Gateway setup is optional for free events. Connect a live gateway before publishing a paid registration flow.</p><button class="btn primary" data-connect-gateway>Connect gateway</button></div></section>`;return `<section class="form-card"><div class="form-card-head"><h3>${esc(g.provider)}</h3></div><div class="form-card-body"><span class="status-pill live"><span class="dot"></span>Active</span><div class="form-meta"><span>Environment</span><b>${cap(g.mode)}</b><span>Currency</span><b>${esc(g.currency)}</b><span>Methods</span><b>${esc(g.methods.join(', '))}</b></div><button class="btn sm" disabled>Manage gateway</button></div></section>`}
  function ticketFormModal(ticketId=null){const t=ticketingState(),x=t.tickets.find(y=>y.id===ticketId)||{id:'',name:'',description:'',perks:[],priceMode:'free',amount:'',currency:'INR',inventoryMode:'unlimited',quantity:'',waitlist:false,visibility:'public',status:'active',claimed:0,waitlistCount:0,exposed:false,linkedPass:''};overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal wide-modal asset-modal"><div class="simple-head"><div><h3>${ticketId?'Edit':'Create'} ticket type</h3><p>Define the participant-facing offer that appears during registration.</p></div><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><div class="form-grid"><label><span class="field-label">Ticket name</span><input class="control" id="ticket-name" value="${esc(x.name)}" placeholder="VIP All-Access"></label><label><span class="field-label">Visibility</span><select class="control" id="ticket-visibility"><option value="public" ${x.visibility==='public'?'selected':''}>Public</option><option value="hidden" ${x.visibility==='hidden'?'selected':''}>Hidden</option><option value="invite-only" ${x.visibility==='invite-only'?'selected':''}>Invite-only</option></select></label><label class="span-2"><span class="field-label">Description</span><textarea class="control" id="ticket-description" rows="3" placeholder="Explain who this ticket is for">${esc(x.description)}</textarea></label><label class="span-2"><span class="field-label">Perks <small>One per line</small></span><textarea class="control" id="ticket-perks" rows="4" placeholder="Keynotes and workshops\nVIP lounge\nNetworking dinner">${esc((x.perks||[]).join('\n'))}</textarea></label><label><span class="field-label">Price mode</span><select class="control" id="ticket-price-mode"><option value="free" ${x.priceMode==='free'?'selected':''}>Free</option><option value="paid" ${x.priceMode==='paid'?'selected':''}>Paid</option></select></label><label data-ticket-paid><span class="field-label">Amount</span><div class="input-pair"><select class="control compact" id="ticket-currency"><option>INR</option><option>USD</option><option>EUR</option></select><input class="control" id="ticket-amount" type="number" min="0" value="${esc(x.amount)}" placeholder="7999"></div></label><label><span class="field-label">Inventory mode</span><select class="control" id="ticket-inventory-mode"><option value="unlimited" ${x.inventoryMode==='unlimited'?'selected':''}>Unlimited</option><option value="limited" ${x.inventoryMode==='limited'?'selected':''}>Limited</option></select></label><label data-ticket-limited><span class="field-label">Number of tickets</span><input class="control" id="ticket-quantity" type="number" min="1" value="${esc(x.quantity)}" placeholder="250"></label><label class="check-line" data-ticket-limited><input type="checkbox" id="ticket-waitlist" ${x.waitlist?'checked':''}><span><b>Enable waitlist</b><small>Let people join a waitlist when this ticket sells out.</small></span></label><label><span class="field-label">Initial status</span><select class="control" id="ticket-status"><option value="active" ${x.status==='active'?'selected':''}>Active</option><option value="draft" ${x.status==='draft'?'selected':''}>Draft</option></select></label></div></div><div class="simple-footer"><button class="btn" data-close-overlay>Cancel</button><button class="btn primary" data-save-ticket="${x.id}">${t.returnToBuilder?'Save and return to form builder':'Save ticket type'}</button></div></div></div>`;bindOverlay();bindTicketModalVisibility()}
  function discountFormModal(discountId=null){const t=ticketingState(),x=t.discounts.find(y=>y.id===discountId)||{id:'',name:'',code:'',description:'',type:'percentage',value:'',currency:'INR',ticketIds:ticketTypes().map(t=>t.id),limit:'',used:0,validity:'Always',status:'active',stackable:false};overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal wide-modal asset-modal"><div class="simple-head"><h3>${discountId?'Edit':'Create'} discount</h3><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><div class="form-grid"><label><span class="field-label">Discount name</span><input class="control" id="discount-name" value="${esc(x.name)}" placeholder="Early-bird offer"></label><label><span class="field-label">Code</span><input class="control" id="discount-code" value="${esc(x.code)}" placeholder="EARLY20"></label><label><span class="field-label">Type</span><select class="control" id="discount-type"><option value="percentage">Percentage</option><option value="fixed">Fixed amount</option></select></label><label><span class="field-label">Value</span><input class="control" id="discount-value" type="number" value="${esc(x.value)}" placeholder="20"></label><div class="span-2"><span class="field-label">Eligible ticket types</span><div class="check-grid">${ticketTypes().map(t=>`<label class="check-line"><input type="checkbox" data-discount-ticket="${t.id}" ${x.ticketIds.includes(t.id)?'checked':''}><span>${esc(t.name)}</span></label>`).join('')||'<p class="muted">Create ticket types first.</p>'}</div></div><label><span class="field-label">Usage limit</span><input class="control" id="discount-limit" type="number" value="${esc(x.limit)}" placeholder="Unlimited"></label><label class="check-line"><input type="checkbox" id="discount-stackable" ${x.stackable?'checked':''}><span>Allow stacking</span></label></div></div><div class="simple-footer"><button class="btn" data-close-overlay>Cancel</button><button class="btn primary" data-save-discount="${x.id}">Save discount</button></div></div></div>`;bindOverlay()}
  function passFormModal(passId=null){const t=ticketingState(),x=t.passes.find(y=>y.id===passId)||{id:'',name:'',description:'',scope:'Entire event',ticketIds:[],holders:0,entryMode:'unlimited',entryCount:'',validity:'Event duration',status:'active',transferable:false};overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal wide-modal asset-modal"><div class="simple-head"><h3>${passId?'Edit':'Create'} pass</h3><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><div class="form-grid"><label><span class="field-label">Pass name</span><input class="control" id="pass-name" value="${esc(x.name)}" placeholder="VIP lounge pass"></label><label><span class="field-label">Access scope</span><select class="control" id="pass-scope"><option>Entire event</option><option>Selected days</option><option>Selected sessions</option><option>Selected zones</option></select></label><label class="span-2"><span class="field-label">Description</span><textarea class="control" id="pass-description" rows="3">${esc(x.description)}</textarea></label><div class="span-2"><span class="field-label">Linked ticket types</span><div class="check-grid">${ticketTypes().map(t=>`<label class="check-line"><input type="checkbox" data-pass-ticket="${t.id}" ${x.ticketIds.includes(t.id)?'checked':''}><span>${esc(t.name)}</span></label>`).join('')||'<p class="muted">Tickets can be linked later.</p>'}</div></div><label><span class="field-label">Entry rule</span><select class="control" id="pass-entry-mode"><option value="unlimited">Unlimited</option><option value="limited">Limited</option></select></label><label><span class="field-label">Entry count</span><input class="control" id="pass-entry-count" type="number" value="${esc(x.entryCount)}" placeholder="2"></label><label class="check-line"><input type="checkbox" id="pass-transferable" ${x.transferable?'checked':''}><span>Transferable pass</span></label></div></div><div class="simple-footer"><button class="btn" data-close-overlay>Cancel</button><button class="btn primary" data-save-pass="${x.id}">Save pass</button></div></div></div>`;bindOverlay()}
  function gatewayModal(){overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal asset-modal"><div class="simple-head"><h3>Connect payment gateway</h3><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><div class="stack"><label><span class="field-label">Provider</span><select class="control" id="gateway-provider"><option>Razorpay</option><option>Stripe</option><option>PayPal</option></select></label><label><span class="field-label">Environment</span><select class="control" id="gateway-mode"><option value="live">Live</option><option value="test">Test</option></select></label><label><span class="field-label">Settlement currency</span><select class="control" id="gateway-currency"><option>INR</option><option>USD</option><option>EUR</option></select></label><div class="info-line">${icon('info','small-icon')} This prototype simulates a successful provider connection.</div></div></div><div class="simple-footer"><button class="btn" data-close-overlay>Cancel</button><button class="btn primary" data-save-gateway>Connect gateway</button></div></div></div>`;bindOverlay()}
  function bindTicketModalVisibility(){const price=document.getElementById('ticket-price-mode'),inv=document.getElementById('ticket-inventory-mode');const update=()=>{document.querySelectorAll('[data-ticket-paid]').forEach(x=>x.style.display=price&&price.value==='paid'?'block':'none');document.querySelectorAll('[data-ticket-limited]').forEach(x=>x.style.display=inv&&inv.value==='limited'?'flex':'none')};if(price)price.onchange=update;if(inv)inv.onchange=update;update()}
  function sampleTicketTypes(){return [{id:id(),name:'VIP All-Access',description:'Complete access with premium networking and lounge entry.',perks:['All keynotes and workshops','VIP lounge','Networking dinner'],priceMode:'paid',amount:7999,currency:'INR',inventoryMode:'limited',quantity:250,claimed:184,waitlist:true,waitlistCount:12,visibility:'public',status:'active',exposed:true},{id:id(),name:'Standard',description:'Core conference access for both event days.',perks:['All keynote sessions','Expo floor access','Networking app'],priceMode:'paid',amount:3499,currency:'INR',inventoryMode:'limited',quantity:700,claimed:522,waitlist:false,waitlistCount:0,visibility:'public',status:'active',exposed:true},{id:id(),name:'Workshop Only',description:'Focused access to the hands-on workshop track.',perks:['Workshop track','Learning resources'],priceMode:'paid',amount:1499,currency:'INR',inventoryMode:'limited',quantity:146,claimed:146,waitlist:true,waitlistCount:18,visibility:'public',status:'sold-out',exposed:true},{id:id(),name:'Community Pass',description:'Free access to the expo and community stage.',perks:['Expo floor','Community stage'],priceMode:'free',amount:0,currency:'INR',inventoryMode:'unlimited',quantity:'',claimed:96,waitlist:false,waitlistCount:0,visibility:'public',status:'active',exposed:true}]}
  function ensureSampleTickets(t){let added=false;if(!t.tickets.length){t.tickets=sampleTicketTypes();added=true}return added}
  function seedTicketing(){const t=ticketingState();if(t.tickets.length){toast('Ticket types already exist');return}t.tickets=sampleTicketTypes();t.selectedId=t.tickets[0].id;syncTicketing();save();render();toast('Sample ticket types added')}
  function sampleDiscountCodes(tickets){const vip=tickets[0],standard=tickets[1]||tickets[0],workshop=tickets[2]||tickets[0];return [{id:id(),name:'Early-bird offer',code:'EARLY20',description:'20% off selected passes before launch.',type:'percentage',value:20,currency:'INR',ticketIds:[vip,standard].filter(Boolean).map(x=>x.id),limit:200,used:74,validity:'1–30 Jul 2024',status:'active',stackable:false},{id:id(),name:'Community partner code',code:'COMMUNITY500',description:'Fixed-value partner discount for standard admission.',type:'fixed',value:500,currency:'INR',ticketIds:[standard].filter(Boolean).map(x=>x.id),limit:120,used:52,validity:'Always',status:'active',stackable:false},{id:id(),name:'Student workshop offer',code:'STUDENT15',description:'Student discount for workshop access.',type:'percentage',value:15,currency:'INR',ticketIds:[workshop].filter(Boolean).map(x=>x.id),limit:80,used:31,validity:'Until 31 Aug 2024',status:'active',stackable:false}]}
  function samplePassTypes(tickets){const vip=tickets[0],standard=tickets[1]||tickets[0],workshop=tickets[2]||tickets[0],community=tickets[3]||tickets[1]||tickets[0];return [{id:id(),name:'All-access pass',description:'Access across the complete summit experience.',scope:'Entire event',ticketIds:[vip].filter(Boolean).map(x=>x.id),holders:184,entryMode:'unlimited',entryCount:0,validity:'12–14 Sep 2024',status:'active',transferable:false},{id:id(),name:'Workshop access',description:'Access to the hands-on workshop track.',scope:'Selected workshops',ticketIds:[workshop].filter(Boolean).map(x=>x.id),holders:146,entryMode:'unlimited',entryCount:0,validity:'13 Sep 2024',status:'active',transferable:false},{id:id(),name:'Expo & community pass',description:'Expo floor and community-stage access.',scope:'Expo floor · Community stage',ticketIds:[standard,community].filter(Boolean).map(x=>x.id),holders:618,entryMode:'unlimited',entryCount:0,validity:'12–14 Sep 2024',status:'active',transferable:false},{id:id(),name:'VIP lounge pass',description:'Premium lounge and networking-dinner entitlement.',scope:'VIP lounge · Networking dinner',ticketIds:[vip].filter(Boolean).map(x=>x.id),holders:184,entryMode:'limited',entryCount:4,validity:'12–14 Sep 2024',status:'active',transferable:false}]}
  function seedDiscounts(){const t=ticketingState(),addedTickets=ensureSampleTickets(t);if(t.discounts.length){toast('Discount codes already exist');return}t.discounts=sampleDiscountCodes(t.tickets);t.activeTab='discounts';t.selectedId=t.discounts[0].id;syncTicketing();save();render();toast(addedTickets?'Sample ticket types and discount codes added':'Sample discount codes added')}
  function seedPasses(){const t=ticketingState(),addedTickets=ensureSampleTickets(t);if(t.passes.length){toast('Passes already exist');return}t.passes=samplePassTypes(t.tickets);t.activeTab='passes';t.selectedId=t.passes[0].id;syncTicketing();save();render();toast(addedTickets?'Sample ticket types and passes added':'Sample passes added')}

  function registration(){return `<main class="page registration-page"><h1 class="page-title module-title"><span class="event-context">Tech Summit 2024</span><span class="module-chevron">›</span><span>Registration</span></h1>${tabbar()}<div class="reg-grid"><section class="reg-main">${registrationMain()}</section><aside class="reg-rail">${formCard()}${helpCard()}${overview()}</aside></div></main>`}
  function tabbar(){return `<div class="tabs">${tabs.map(t=>`<button class="tab-btn ${state.activeTab===t?'active':''}" data-tab="${t}">${labels[t]}</button>`).join('')}</div>`}
  function registrationMain(){const f=activeForm();if(f.status==='none')return emptyState();return tableCard();}
  function emptyState(){const s=singular[state.activeTab];const title=`No ${s} registration form created yet`;return `<section class="empty-panel"><div class="empty-icon">${icon('form')}</div><h2>${title}</h2><p>Create a registration form to start collecting participant details for this event. Customize fields, add logic, and enable payments when relevant.</p><div class="tip-grid">${tip('form','Essential fields by default','Name, email and contact details are automatically included to help you start quickly.')} ${tip('logic','Conditional visibility','Show specific questions based on ticket type, participant role or previous answers.')} ${tip('reuse','Profile data reuse','Collected information can populate participant profiles across the event app and website.')} ${tip('ticket','Paid registrations','For paid registrations, configure ticket types and your payment gateway before publishing.')}</div><div class="btn-row"><button class="btn primary" data-create-form>Create ${s} form</button><button class="btn" data-preview-default>Preview default fields</button></div></section>`}
  function tip(i,t,p){return `<div class="tip-card">${icon(i)}<h4>${t}</h4><p>${p}</p></div>`}
  function toolbar(){return `<div class="table-toolbar"><div class="search-wrap">${icon('search')}<input class="search-input" data-search placeholder="Search by name, email or company..." value="${esc(activeForm().query||'')}"></div><button class="btn sm" disabled>${icon('filter','small-icon')} Filters</button><button class="btn sm" disabled>${icon('columns','small-icon')} Columns</button><button class="btn sm" data-export>${icon('download','small-icon')} Export</button>${activeForm().status==='closed'?'':`<button class="btn primary sm" data-add-record>${icon('userplus','small-icon')} Add ${cap(singular[state.activeTab])}</button>`}</div>`}
  function tableCard(){const f=activeForm(), records=filteredRecords();return `<section class="table-card">${toolbar()}<div class="table-scroll">${records.length?renderTable(records):`<div class="empty-table">${f.status==='draft'||f.status==='ready'?'No registrations yet. Publish your form to start.':'No registrations yet. Embed or share the form to promote.'}</div>`}</div><div class="table-footer"><span>${records.length?`Showing 1–${records.length} of ${records.length} ${labels[state.activeTab].toLowerCase()}`:'No entry'}</span><div class="pages"><span>‹</span><span class="page-dot">1</span><span>›</span></div></div></section>`}
  function filteredRecords(){const q=(activeForm().query||'').toLowerCase();return activeForm().records.filter(r=>!q||Object.values(r).join(' ').toLowerCase().includes(q))}
  function renderTable(records){const cols=columns(state.activeTab);return `<table class="data-table"><thead><tr>${cols.map(c=>`<th>${c.label}</th>`).join('')}</tr></thead><tbody>${records.map(r=>`<tr>${cols.map(c=>`<td>${cell(r,c.key)}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
  function cell(r,key){if(key==='ticket')return `<span class="table-badge">${esc(r[key]||'General')}</span>`;if(key==='status')return `<span class="status-text ${r[key]==='Confirmed'?'green':r[key]==='Waitlisted'?'red':r[key]==='Pending'?'amber':'grey'}"><span class="dot"></span>${esc(r[key]||'—')}</span>`;if(key==='payment')return `<span class="status-text ${r[key]==='Paid'?'green':r[key]==='Pending'?'amber':'grey'}"><span class="dot"></span>${esc(r[key]||'—')}</span>`;return esc(r[key]||'—')}
  function columns(t){if(t==='speakers')return [['id','Speaker ID'],['name','Name'],['email','Email ID'],['phone','Contact number'],['designation','Designation'],['company','Company'],['session','Session(s)'],['status','Speaker status'],['profile','Profile completeness'],['registered','Submitted on']].map(a=>({key:a[0],label:a[1]}));if(t==='sponsors')return [['id','Sponsor ID'],['company','Organization'],['name','Contact person'],['ticket','Package'],['email','Email ID'],['phone','Contact number'],['agreement','Agreement status'],['payment','Payment status'],['status','Registration status'],['registered','Registered on']].map(a=>({key:a[0],label:a[1]}));if(t==='exhibitors')return [['id','Exhibitor ID'],['company','Organization'],['name','Contact person'],['ticket','Booth / Package'],['booth','Booth number'],['email','Email ID'],['phone','Contact number'],['team','Team members'],['payment','Payment status'],['status','Registration status'],['registered','Registered on']].map(a=>({key:a[0],label:a[1]}));return [['id','Attendee ID'],['name','Name'],['ticket','Ticket type'],['email','Email ID'],['phone','Contact number'],['whatsapp','WhatsApp'],['designation','Designation'],['company','Company'],['status','Reg. status'],['payment','Payment status'],['registered','Registered on']].map(a=>({key:a[0],label:a[1]}))}
  function formCard(){const f=activeForm(), s=cap(singular[state.activeTab]), st=f.status; if(st==='none')return `<section class="form-card"><div class="form-card-head"><h3>${s} Registration Form</h3></div><div class="form-card-body"><span class="status-pill none"><span class="dot"></span>Not created</span><p class="form-note">Create a form to begin collecting ${s.toLowerCase()} responses. Metrics will appear once the form is live.</p><div class="form-actions"><button class="btn primary" data-create-form>${icon('plus','small-icon')} Create form</button></div></div></section>`;
    const locked=isLockedForm(f),cfg=ensureFormConfig(f),note={draft:'Saved as draft. Configure the form and review the questions before publishing.',ready:publishReady(f)?'Configuration is complete. Publish the registration form when you are ready.':'Configuration is saved. Resolve the remaining publishing checks.',published:'The form is live. Responses can be paused or the registration window can be ended.',paused:'New responses are paused. Existing records remain available.',closed:'The registration window has ended. Records remain available for review and export.'}[st];
    const editButton=locked?`<button class="btn sm" disabled title="Editing not allowed once published">${icon('edit','small-icon')} Edit</button>`:`<button class="btn sm" data-edit-form>${icon('edit','small-icon')} Edit</button>`;
    return `<section class="form-card"><div class="form-card-head"><h3>${s} Registration Form</h3></div><div class="form-card-body"><span class="status-pill ${st==='published'?'live':st}"><span class="dot"></span>${statusLabel(st)}</span><p class="form-note">${note}</p><div class="form-meta"><span>Last edited</span><b>${f.lastEdited}</b><span>Latest registration</span><b>${f.lastRegistered}</b>${cfg.endDate?`<span>Registration ends</span><b>${esc(cfg.endDate)}</b>`:''}</div><div class="form-actions">${editButton}<button class="btn sm" data-preview-form>${icon('eye','small-icon')} Preview</button>${st==='published'||st==='paused'||st==='closed'?`<button class="btn sm icon-only" title="Embed & share" data-embed>${icon('code','small-icon')}</button>`:''}</div><div class="form-action-footer">${lifecycleAction(st)}</div></div></section>`}
  function lifecycleAction(st){if(st==='draft')return `<button class="link-btn" data-configure-form>Configure registration form →</button>`;if(st==='ready'){const ready=publishReady(activeForm()),reason=publishIssues(activeForm())[0]||'';return ready?`<button class="link-btn" data-publish-form style="color:#0a7037">Publish registration form →</button>`:`<div class="stack compact-stack"><button class="link-btn" disabled title="${esc(reason)}">Publish registration form →</button><small class="muted">${esc(reason)}</small></div>`}if(st==='published')return `<div class="btn-row"><button class="link-btn" data-pause-form style="color:#a04d00">Pause responses ${icon('pause','small-icon')}</button><button class="link-btn danger-link" data-close-form>End registration window →</button></div>`;if(st==='paused')return `<div class="btn-row"><button class="link-btn" data-resume-form style="color:#0a7037">Resume responses ${icon('play','small-icon')}</button><button class="link-btn danger-link" data-close-form>End registration window →</button></div>`;if(st==='closed')return `<span class="muted">Registration window ended</span>`;return ''}
  function helpCard(){return `<section class="help-card"><h4>Need help?</h4><p>Read the registration guide · View documentation ↗</p></section>`}
  function overview(){const f=activeForm();if(f.status==='none'||f.status==='draft'||f.status==='ready')return `<section class="overview-card"><h3>Overview</h3><p class="overview-placeholder">${f.status==='none'?'Registration metrics will appear here once the form is live.':'Readiness summary will appear here before publishing.'}</p>${f.status!=='none'?`<div class="metric"><div class="metric-label">Default questions</div><div class="metric-value">${f.sections.reduce((n,s)=>n+s.questions.length,0)}</div></div><div class="metric"><div class="metric-label">Ticketing</div><div class="metric-trend">${hasTicketTypes()?'Configured':'Optional · not configured'}</div></div>`:''}</section>`;const total=f.records.length;return `<section class="overview-card"><h3>Overview</h3><div class="metric"><div class="metric-label">Total registered</div><div class="metric-value">${total}</div><div class="metric-trend">${total?'↗ 12% from last week':'Waiting for first registration'}</div><div class="bar"><span style="width:${Math.min(100,total?72:0)}%"></span></div></div><div class="metric"><div class="metric-label">Ticket types</div><div class="metric-value">${new Set(f.records.map(r=>r.ticket).filter(Boolean)).size}</div></div>${total===0?`<button class="btn sm" style="margin-top:12px" data-seed-records>Simulate registrations</button>`:''}</section>`}
  function statusLabel(st){return ({draft:'Configuration pending',ready:'Ready to publish',published:'Published',paused:'Paused',closed:'Closed'})[st]||st}
function openBuilder(previewOnly=false,options={}){const f=activeForm();if(previewOnly&&f.status==='none'){overlayRoot.innerHTML=builder(true,defaultSections());bindOverlay();return}if(f.status==='none'){f.status='draft';f.sections=defaultSections();f.lastEdited='Today, '+nowText();f.activeSection=f.sections[0]&&f.sections[0].id;f.focusMode='default';ensureFormConfig(f);save()}if(isLockedForm(f))previewOnly=true;if(options.configure&&!isLockedForm(f))f.drawer='configure';initialiseBuilderFocus(f);f.previewMode=previewOnly;overlayRoot.innerHTML=builder(previewOnly); bindOverlay()}
function builderHeaderActions(previewOnly=false){
  const f=activeForm(),locked=isLockedForm(f),ready=publishReady(f),reason=publishIssues(f)[0]||'Publish registration form';
  if(locked){
    const lockTitle='Editing not allowed once published';
    const lifecycle=f.status==='published'?`<button class="btn primary" data-builder-pause>${icon('pause','small-icon')} Pause responses</button>`:f.status==='paused'?`<button class="btn primary" data-builder-resume>${icon('play','small-icon')} Resume responses</button>`:`<span class="status-pill closed"><span class="dot"></span>Registration ended</span>`;
    return `<button class="btn" disabled title="${lockTitle}">${icon('edit','small-icon')} Edit</button><button class="btn" disabled title="${lockTitle}">Configure</button>${lifecycle}${f.status!=='closed'?`<button class="btn danger-outline" data-builder-end>End registration window</button>`:''}`;
  }
  return `${previewOnly?`<button class="btn" data-builder-edit>${icon('edit','small-icon')} Edit</button>`:`<button class="btn" data-undo>${icon('undo','small-icon')} Undo</button><button class="btn" data-builder-preview>${icon('eye','small-icon')} Preview</button>`}<button class="btn ${f.drawer==='configure'?'active-outline':''}" data-builder-configure>Configure</button><button class="btn primary" data-builder-publish ${ready?'':`disabled title="${esc(reason)}"`}>Publish</button>`;
}
function builder(previewOnly=false,sectionsOverride=null){
  const f=activeForm(), sections=sectionsOverride||f.sections;
  return `<div class="overlay"><div class="builder-modal ${previewOnly?'preview-mode':''}">
    <div class="modal-top">
      <div class="modal-title">${cap(singular[state.activeTab])} Registration form</div>
      <div class="autosave">${previewOnly?'Interactive preview':'All changes auto saved'}</div>
      ${builderHeaderActions(previewOnly)}
      <button class="icon-btn" data-close-overlay>${icon('x')}</button>
    </div>
    <div class="builder-body" data-builder-blank data-builder-preview-mode="${previewOnly?'true':'false'}">
      <div class="form-canvas-wrap" data-clear-selection>${sections.map(sec=>renderSection(sec,previewOnly)).join('')}${previewOnly?previewSubmitBar(sections):''}</div>
      ${f.drawer&&(!previewOnly||f.drawer==='configure')?drawer(f.drawer):''}
      ${previewOnly?'':`<div class="toolbar-wrap">${builderToolbar()}</div>`}
    </div>
  </div></div>`
}
function renderSection(sec,previewOnly=false){const f=initialiseBuilderFocus(),mode=builderFocusMode(f);return `<section class="form-section ${!previewOnly&&mode==='section'&&f.selectedSection===sec.id?'selected':''} ${!previewOnly&&f.activeSection===sec.id?'active-target':''}" data-section="${sec.id}">
  <div class="section-head" ${previewOnly?'':`data-select-section-header="${sec.id}"`}>
    ${previewOnly?`<h3 class="preview-section-title">${esc(sec.title)}</h3>`:`<input class="section-title-input" data-section-title="${sec.id}" value="${esc(sec.title)}">`}
    ${previewOnly?'':`<span class="layout-chip">${sec.layout} layout</span>`}
  </div>
  <div class="question-grid ${sec.layout==='column'?'column':''}">${sec.questions.map(x=>renderQuestion(x,previewOnly)).join('')}</div>
</section>`}
function renderQuestion(x,previewOnly=false){
  if(previewOnly){
    const error=activeForm().previewTouched[x.id]?(activeForm().previewErrors[x.id]||previewValidationMessage(x)):'';
    const dropdownOpen=activeForm().openDropdown===x.id;
    return `<div class="question preview-question ${x.dataType==='ticket'?'ticket-question-wide':''} ${error?'has-error':''} ${dropdownOpen?'dropdown-open':''}" data-preview-question="${x.id}">
      <label class="preview-label">${esc(x.label)}${x.mandatory?' <span aria-hidden="true">*</span>':''}</label>
      ${previewControl(x)}
      ${x.helperEnabled?`<div class="field-helper">${esc(x.helperText)}</div>`:''}
      <div class="preview-error" data-preview-error="${x.id}" aria-live="polite">${esc(error)}</div>
    </div>`;
  }
  return `<div class="question ${x.dataType==='ticket'?'ticket-question-wide':''} ${builderFocusMode()==='question'&&activeForm().selectedQuestion===x.id?'selected':''}" data-select-question="${x.id}">
    <input class="question-label-input" data-question-label="${x.id}" value="${esc(x.label)}${x.mandatory?' *':''}">
    ${editorControl(x)}
    ${x.helperEnabled?`<input class="helper-text-input" data-helper-text="${x.id}" value="${esc(x.helperText)}" aria-label="Helper text">`:''}
    ${x.essential?`<span class="essential-lock" title="Essential field">${icon('lock','small-icon')}</span>`:''}
  </div>`
}
function fieldPlaceholder(x){if(x.inputType==='single')return 'Select an option';if(x.inputType==='multi')return 'Select one or more options';if(x.dataType==='date')return x.inputType==='range'?'Select date range':'Select date';if(x.dataType==='time')return x.inputType==='range'?'Select time range':'Select time';if(x.dataType==='file')return 'Upload file';if(x.dataType==='ticket')return 'Choose ticket';return ''}

function editorControl(x){
  if(x.dataType==='date')return x.inputType==='range'
    ?`<div class="range-mock"><input class="native-field" data-editor-control="${x.id}" type="date"><span>to</span><input class="native-field" data-editor-control="${x.id}" type="date"></div>`
    :`<input class="native-field" data-editor-control="${x.id}" type="date">`;
  if(x.dataType==='time')return x.inputType==='range'
    ?`<div class="range-mock"><input class="native-field" data-editor-control="${x.id}" type="time"><span>to</span><input class="native-field" data-editor-control="${x.id}" type="time"></div>`
    :`<input class="native-field" data-editor-control="${x.id}" type="time">`;
  if(x.dataType==='file')return `<input class="native-field" data-editor-control="${x.id}" type="file" ${x.inputType==='image'?'accept="image/*"':x.inputType==='media'?'accept="audio/*,video/*"':''}>`;
  if(x.inputType==='multi')return `<div class="editor-check-list" data-editor-control="${x.id}">${optionValues(x).slice(0,4).map(o=>`<label><input type="checkbox" disabled> <span>${esc(o)}</span></label>`).join('')}</div>`;
  if(x.dataType==='ticket')return `<div class="editor-ticket-preview" data-editor-control="${x.id}"><b>Ticket selector</b><span>${ticketTypes().length?ticketTypes().map(t=>t.name).join(' · '):'Configure ticket types first'}</span></div>`;
  if(x.inputType==='single')return `<div class="field-mock dropdown-mock" data-editor-control="${x.id}">${fieldPlaceholder(x)} ${icon('down','small-icon')}</div>`;
  return `<div class="field-mock" data-editor-control="${x.id}">${fieldPlaceholder(x)}</div>`;
}
function previewControl(x){
  const value=activeForm().previewValues[x.id]||'',start=activeForm().previewValues[`${x.id}:start`]||'',end=activeForm().previewValues[`${x.id}:end`]||'';
  if(x.dataType==='date')return x.inputType==='range'
    ?`<div class="preview-range"><input class="preview-input native-picker" data-preview-input="${x.id}:start" data-native-picker type="date" value="${esc(start)}"><span>to</span><input class="preview-input native-picker" data-preview-input="${x.id}:end" data-native-picker type="date" value="${esc(end)}"></div>`
    :`<input class="preview-input native-picker" data-preview-input="${x.id}" data-native-picker type="date" value="${esc(value)}">`;
  if(x.dataType==='time')return x.inputType==='range'
    ?`<div class="preview-range"><input class="preview-input native-picker" data-preview-input="${x.id}:start" data-native-picker type="time" value="${esc(start)}"><span>to</span><input class="preview-input native-picker" data-preview-input="${x.id}:end" data-native-picker type="time" value="${esc(end)}"></div>`
    :`<input class="preview-input native-picker" data-preview-input="${x.id}" data-native-picker type="time" value="${esc(value)}">`;
  if(x.dataType==='file')return `<input class="preview-input" data-preview-input="${x.id}" type="file" ${x.inputType==='image'?'accept="image/*"':x.inputType==='media'?'accept="audio/*,video/*"':''}>`;
  if(x.dataType==='ticket')return ticketSelector(x,value);
  if(x.inputType==='single')return customSingle(x,value);
  if(x.inputType==='multi')return customMulti(x,value);
  const type=x.inputType==='email'?'email':x.dataType==='numeric'?'tel':'text';
  const placeholder=x.inputType==='location'?'Search location':x.dataType==='numeric'?'Enter number':'Type your answer';
  return `<input class="preview-input" data-preview-input="${x.id}" type="${type}" placeholder="${placeholder}" value="${esc(value)}">`;
}

  function ticketSelector(x,value){
    const config=x.ticketConfig||(x.ticketConfig={ticketIds:[],allowDiscount:false,soldOut:'waitlist'}),allowed=config.ticketIds&&config.ticketIds.length?config.ticketIds:ticketTypes().map(t=>t.id),choices=ticketTypes().filter(t=>allowed.includes(t.id)),selected=choices.find(t=>t.id===value),discount=activeForm().previewDiscount||{};
    const cards=choices.map(t=>{const sold=t.status==='sold-out'||(t.inventoryMode==='limited'&&Number(t.claimed||0)>=Number(t.quantity||0));const remaining=t.inventoryMode==='limited'?Math.max(0,Number(t.quantity||0)-Number(t.claimed||0)):null;const selectedState=value===t.id;return `<button type="button" class="ticket-choice ${selectedState?'selected':''} ${sold&&!t.waitlist?'unavailable':''}" data-preview-ticket="${x.id}" data-ticket-id="${t.id}" ${sold&&!t.waitlist?'disabled':''}><span class="ticket-choice-top"><span class="ticket-choice-radio"></span><span class="ticket-choice-title"><b>${esc(t.name)}</b><small>${t.visibility==='invite-only'?'Invite-only':'Registration ticket'}</small></span>${sold?`<span class="table-badge">${t.waitlist?'Waitlist available':'Sold out'}</span>`:''}</span><span class="ticket-choice-desc">${esc(t.description)}</span><span class="ticket-choice-perks">${(t.perks||[]).slice(0,3).map(p=>`<span>${icon('check','small-icon')} ${esc(p)}</span>`).join('')}</span><span class="ticket-choice-footer"><span class="ticket-choice-price">${t.priceMode==='free'?'Free':`${esc(t.currency)} ${Number(t.amount||0).toLocaleString('en-IN')}`}</span><small>${remaining!==null?`${remaining} remaining`:'Unlimited availability'}</small>${sold&&t.waitlist?'<small class="waitlist-copy">Join waitlist</small>':''}</span></button>`}).join('');
    const discounts=config.allowDiscount?`<div class="discount-preview"><div class="discount-preview-head"><div><label class="field-label">Discount code</label><p>Apply an eligible code to your selected ticket.</p></div>${icon('ticket','small-icon')}</div><div class="discount-row"><input class="preview-input" data-discount-code placeholder="Enter discount code" value="${esc(discount.code||'')}"><button type="button" class="btn sm" data-apply-discount="${x.id}">Apply</button></div>${ticketingState().discounts.length?'':`<p class="discount-message">No discount codes have been configured yet.</p>`}${discount.message?`<p class="discount-message ${discount.applied?'success':''}">${esc(discount.message)}</p>`:''}${selected&&discount.applied?`<p class="discount-total"><span>${selected.currency} ${Number(selected.amount||0).toLocaleString('en-IN')}</span><b>${selected.currency} ${Math.max(0,Number(selected.amount||0)-Number(discount.applied.amount||0)).toLocaleString('en-IN')}</b></p>`:''}</div>`:'';
    return `<div class="ticket-selector-preview" data-ticket-selector="${x.id}"><div class="ticket-choice-grid">${cards||'<div class="info-line">No ticket types are available for this question.</div>'}</div>${discounts}</div>`
  }

  function allPreviewQuestions(sections=activeForm().sections){return sections.flatMap(sec=>sec.questions)}
  function hasTicketQuestion(sections=activeForm().sections){return allPreviewQuestions(sections).some(x=>x.dataType==='ticket')}
  function previewCanSubmit(sections=activeForm().sections){return allPreviewQuestions(sections).every(x=>!previewValidationMessage(x))}
  function previewSubmitBar(sections=activeForm().sections){const ready=previewCanSubmit(sections),withTicket=hasTicketQuestion(sections),submitted=!!activeForm().previewSubmitted;return `<div class="preview-submit-bar"><div><h4>${withTicket?'Ready to reserve your place?':'Ready to submit?'}</h4><p>${submitted?'Your preview submission has been recorded for this session.':ready?'All required information is complete.':'Complete the mandatory fields and resolve validation errors to continue.'}</p></div><button type="button" class="btn primary preview-submit-btn" data-preview-submit ${ready?'':'disabled'}>${withTicket?'Book your slot':'Submit registration'}</button></div>`}
  function validateAllPreview(){const f=activeForm();let valid=true;allPreviewQuestions().forEach(x=>{const error=validatePreviewQuestion(x.id,false);if(error)valid=false});refreshPreviewSubmitState();return valid}
  function refreshPreviewSubmitState(){const button=overlayRoot.querySelector('[data-preview-submit]');const bar=overlayRoot.querySelector('.preview-submit-bar');if(!button||!bar)return;const ready=previewCanSubmit();button.disabled=!ready;const copy=bar.querySelector('p');if(copy)copy.textContent=activeForm().previewSubmitted?'Your preview submission has been recorded for this session.':ready?'All required information is complete.':'Complete the mandatory fields and resolve validation errors to continue.'}

  function optionValues(x){
    if(x.dataType==='ticket')return ticketTypes().map(t=>t.name);
    if(x.validation&&x.validation.listMode==='custom'&&Array.isArray(x.validation.customOptions)&&x.validation.customOptions.length)return x.validation.customOptions;
    return Array.isArray(x.options)&&x.options.length?x.options:defaultOptions(x.label,x.dataType,x.inputType);
  }

  function customSingle(x,value){
    const open=activeForm().openDropdown===x.id;
    return `<div class="custom-select ${open?'open':''}" data-custom-select="${x.id}">
      <button type="button" class="custom-select-trigger preview-input" data-dropdown-toggle="${x.id}" aria-haspopup="listbox" aria-expanded="${open?'true':'false'}"><span>${value?esc(value):esc(fieldPlaceholder(x)||'Select an option')}</span>${icon('down','small-icon')}</button>
      <div class="custom-select-menu" role="listbox">${optionValues(x).map(o=>`<button type="button" role="option" aria-selected="${value===o?'true':'false'}" class="custom-option ${value===o?'selected':''}" data-select-option="${x.id}" data-option="${esc(o)}">${value===o?icon('check','small-icon'):''}<span>${esc(o)}</span></button>`).join('')}</div>
      <input type="hidden" data-preview-hidden="${x.id}" value="${esc(value)}">
    </div>`;
  }

  function customMulti(x,value){
    const values=Array.isArray(value)?value:String(value||'').split(',').filter(Boolean),open=activeForm().openDropdown===x.id;
    return `<div class="custom-select multi ${open?'open':''}" data-custom-select="${x.id}">
      <button type="button" class="custom-select-trigger preview-input" data-dropdown-toggle="${x.id}" aria-expanded="${open?'true':'false'}"><span>${values.length?esc(values.join(', ')):'Select one or more options'}</span>${icon('down','small-icon')}</button>
      <div class="custom-select-menu checkbox-menu">${optionValues(x).map(o=>`<label class="multi-option"><input type="checkbox" data-multi-option="${x.id}" value="${esc(o)}" ${values.includes(o)?'checked':''}><span>${esc(o)}</span></label>`).join('')}</div>
      <input type="hidden" data-preview-hidden="${x.id}" value="${esc(values.join(','))}">
    </div>`;
  }

  function builderFocusMode(f=activeForm()){
    if(f.selectedQuestion&&findQuestion(f.selectedQuestion))return 'question';
    if(f.selectedSection&&findSection(f.selectedSection))return 'section';
    return 'default';
  }
  function initialiseBuilderFocus(f=activeForm()){
    if(!Object.prototype.hasOwnProperty.call(f,'activeSection'))f.activeSection=f.sections&&f.sections.length?f.sections[0].id:null;
    if(f.activeSection&&!findSection(f.activeSection))f.activeSection=null;
    f.focusMode=builderFocusMode(f);
    if(f.focusMode==='question'){
      const location=locateQuestion(f.selectedQuestion);
      if(location)f.activeSection=location.sec.id;
    }
    if(f.focusMode==='section')f.activeSection=f.selectedSection;
    return f;
  }
  function setBuilderFocus(mode,targetId=null,activeSectionId=undefined,{closeDrawer=true}={}){
    const f=initialiseBuilderFocus();
    f.selectedQuestion=null;
    f.selectedSection=null;
    f.focusMode=mode;
    if(mode==='question'){
      const location=locateQuestion(targetId);
      if(location){f.selectedQuestion=targetId;f.activeSection=location.sec.id;}
      else f.focusMode='default';
    }else if(mode==='section'){
      if(findSection(targetId)){f.selectedSection=targetId;f.activeSection=targetId;}
      else f.focusMode='default';
    }else if(activeSectionId!==undefined){
      f.activeSection=activeSectionId&&findSection(activeSectionId)?activeSectionId:null;
    }
    if(closeDrawer)f.drawer=null;
    f.ticketPopover=false;
    save();
  }
  function builderToolbar(){const f=initialiseBuilderFocus(), mode=builderFocusMode(f), question=mode==='question'?findQuestion(f.selectedQuestion):null, sec=mode==='section'?findSection(f.selectedSection):null;if(question)return questionToolbar(question);if(sec)return sectionToolbar(sec);return idleToolbar()}
  function idleToolbar(){return `<div class="builder-toolbar"><span class="tool-label">Add a question</span>${addTool('String','text','string')}${addTool('Numeral','number','numeric')}${addTool('Date','calendar','date')}${addTool('Time','clock','time')}${addTool('File','file','file')}${addTool('Ticket type','ticket','ticket',!hasTicketTypes())}<span class="tool-divider"></span><span class="tool-label">Add a section</span><button class="tool-btn" data-add-section="column">${icon('list','small-icon')} Column</button><button class="tool-btn" data-add-section="grid">${icon('grid','small-icon')} Grid</button><span class="tool-divider"></span><button class="tool-btn" data-open-drawer="rearrange">${icon('drag','small-icon')} Rearrange</button>${activeForm().ticketPopover?ticketPopover():''}</div>`}
  function ticketPopover(){return `<div class="popover"><h4>Ticket types are not configured yet</h4><p>Create ticket types before adding ticket selection to your registration form.</p><div class="btn-row"><button class="btn primary sm" data-go-ticket-creation>Go to ticket creation</button><button class="btn sm" data-dismiss-ticket-popover>Cancel</button></div></div>`}
  function addTool(label,ico,type,disabled=false){return `<button class="tool-btn ${disabled?'warn':''}" data-add-question="${type}" ${disabled?'data-soft-disabled="true" aria-label="Ticket type unavailable. Configure ticket types to add this question."':''}>${icon(ico,'small-icon')} ${label}</button>`}
  function sectionToolbar(sec){return `<div class="builder-toolbar"><span class="tool-label">Section selected</span><button class="tool-btn ${sec.layout==='grid'?'active':''}" data-set-layout="grid">${icon('grid','small-icon')} Grid</button><button class="tool-btn ${sec.layout==='column'?'active':''}" data-set-layout="column">${icon('list','small-icon')} Column</button><span class="tool-divider"></span><button class="tool-btn" data-duplicate-section>${icon('duplicate','small-icon')} Duplicate</button><button class="tool-btn" data-move-section="up">${icon('up','small-icon')} Up</button><button class="tool-btn" data-move-section="down">${icon('down','small-icon')} Down</button><button class="tool-btn danger" data-delete-section>${icon('trash','small-icon')} Delete</button></div>`}
function questionToolbar(x){const opts=inputOptions(x.dataType),f=activeForm();return `<div class="builder-toolbar">${opts.map(o=>`<button class="tool-btn ${x.inputType===o[0]?'active':''}" data-input-type="${o[0]}">${o[1]}</button>`).join('')}<span class="tool-divider"></span><label class="tool-check"><input type="checkbox" data-toggle-mandatory ${x.mandatory?'checked':''}> <span>Mandatory</span></label><label class="tool-check"><input type="checkbox" data-toggle-helper ${x.helperEnabled?'checked':''}> <span>Helper text</span></label><button class="tool-btn ${f.drawer==='validation'?'active':''}" data-open-drawer="validation">Validation</button><button class="tool-btn ${f.drawer==='condition'?'active':''}" data-open-drawer="condition">Condition</button><span class="tool-divider"></span><button class="tool-btn" data-move-question="up">${icon('up','small-icon')}</button><button class="tool-btn" data-move-question="down">${icon('down','small-icon')}</button><button class="tool-btn danger" data-remove-question ${x.essential?'disabled':''}>${icon('trash','small-icon')} Remove</button></div>`}
  function inputOptions(t){return ({string:[['plain','Plain text'],['single','Single-select'],['multi','Multi-select'],['email','Email'],['location','Location']],numeric:[['plain','Plain number'],['phone','Phone number'],['pincode','Pincode']],date:[['single','Single date'],['range','Date range']],time:[['single','Single time'],['range','Time range']],file:[['image','Image'],['document','Document'],['media','Media']],ticket:[['single','Single ticket']]})[t]||[]}
function drawer(type){
  const x=findQuestion(activeForm().selectedQuestion);
  if(type==='rearrange')return rearrangeDrawer();
  if(type==='configure')return configurationDrawer();
  if(type==='validation')return `<aside class="drawer overlay-drawer"><div class="drawer-head"><h3>Validation rules</h3><button class="icon-btn" data-close-drawer>${icon('x')}</button></div><div class="drawer-body">${validationBody(x)}</div><div class="drawer-footer"><button class="btn primary" data-close-drawer>Save changes</button></div></aside>`;
  return `<aside class="drawer overlay-drawer"><div class="drawer-head"><h3>Conditional logic</h3><button class="icon-btn" data-close-drawer>${icon('x')}</button></div><div class="drawer-body">${conditionBody(x)}</div><div class="drawer-footer"><button class="btn" data-add-condition>${icon('plus','small-icon')} Add condition</button><button class="btn primary" data-close-drawer>Save conditions</button></div></aside>`
}
function configurationDrawer(){return `<aside class="drawer overlay-drawer config-drawer"><div class="drawer-head"><div><h3>Registration configuration</h3><p>Set identifiers, messages and the response window.</p></div><button class="icon-btn" data-close-drawer>${icon('x')}</button></div><div class="drawer-body">${configurationBody()}</div><div class="drawer-footer"><button class="btn primary" data-save-config>Save configuration</button></div></aside>`}
function configurationBody(){
  const f=activeForm(),cfg=ensureFormConfig(f),candidates=identifierCandidates(f),issues=[...configFieldIssues(f),...formPropertyConflicts(f)];
  const check=(label,ok,detail='')=>`<div class="readiness-item ${ok?'ok':'pending'}">${icon(ok?'check':'circle','small-icon')}<div><b>${esc(label)}</b>${detail?`<small>${esc(detail)}</small>`:''}</div></div>`;
  return `<div class="stack config-stack">
    <div class="info-line">${icon('info','small-icon')} Publishing is enabled after the essential configuration is saved and no form rules conflict.</div>
    <label><span class="field-label">Primary identifier</span><select class="control" data-config-key="primaryIdentifier"><option value="">Select a form field</option>${candidates.map(x=>`<option value="${x.id}" ${cfg.primaryIdentifier===x.id?'selected':''}>${esc(x.label)}</option>`).join('')}</select><small class="config-help">Use the field that uniquely identifies each registrant, such as email ID or phone number.</small></label>
    <label><span class="field-label">Registration end date</span><input class="control" type="date" data-config-key="endDate" value="${esc(cfg.endDate||'')}"></label>
    <label><span class="field-label">Success message</span><textarea class="control" rows="3" data-config-key="successMessage">${esc(cfg.successMessage||'')}</textarea></label>
    <label><span class="field-label">Failure message</span><textarea class="control" rows="3" data-config-key="failureMessage">${esc(cfg.failureMessage||'')}</textarea></label>
    <section class="config-section acknowledgement-section"><div class="config-section-label">Registration acknowledgement</div>
      <label class="check-line acknowledgement-toggle"><input type="checkbox" data-config-key="emailEnabled" ${cfg.emailEnabled?'checked':''}><span><b>Send email confirmation</b></span></label>
      ${cfg.emailEnabled?`<div class="acknowledgement-nested"><label><span class="field-label">Email confirmation</span><textarea class="control" rows="4" data-config-key="emailMessage">${esc(cfg.emailMessage||'')}</textarea></label><small class="config-inline-note">Using youreventname@eventos.com</small><button class="link-btn smtp-link" type="button">Setup SMTP</button></div>`:''}
      <label class="check-line acknowledgement-toggle"><input type="checkbox" data-config-key="smsEnabled" ${cfg.smsEnabled?'checked':''}><span><b>Send SMS confirmation</b></span></label>
      ${cfg.smsEnabled?`<div class="acknowledgement-nested"><label><span class="field-label">SMS confirmation</span><textarea class="control" rows="3" maxlength="320" data-config-key="smsMessage">${esc(cfg.smsMessage||'')}</textarea></label></div>`:''}
    </section>
    <div class="readiness-panel"><div class="readiness-head"><h4>Publish readiness</h4><span>${issues.length?`${issues.length} item${issues.length===1?'':'s'} to review`:'Ready after saving'}</span></div>
      ${check('Primary identifier',!!cfg.primaryIdentifier)}
      ${check('Response window',!!cfg.endDate)}
      ${check('Success and failure messages',!!String(cfg.successMessage||'').trim()&&!!String(cfg.failureMessage||'').trim())}
      ${check('Confirmation messages',(!cfg.emailEnabled||!!String(cfg.emailMessage||'').trim())&&(!cfg.smsEnabled||!!String(cfg.smsMessage||'').trim()))}
      ${check('Form rules',formPropertyConflicts(f).length===0,formPropertyConflicts(f)[0]||'No conflicts detected')}
    </div>
  </div>`
}
function validationBody(x){
  if(!x)return '<p>Select a question to configure validation.</p>';
  const v=x.validation||(x.validation={rules:{},listMode:'standard',customOptions:[]});
  if(x.dataType==='ticket'){
    const cfg=x.ticketConfig||(x.ticketConfig={ticketIds:[],allowDiscount:false,soldOut:'waitlist'}),shown=cfg.ticketIds&&cfg.ticketIds.length?cfg.ticketIds:ticketTypes().map(t=>t.id);
    return `<div class="stack"><div class="info-line">${icon('info','small-icon')} Choose which tickets are available in this question and how pricing should behave.</div><div class="validation-rule enabled"><h4>Ticket types shown in this question</h4><div class="stack">${ticketTypes().map(t=>`<label class="ticket-validation-row"><input type="checkbox" data-ticket-visible="${t.id}" ${shown.includes(t.id)?'checked':''}><span><b>${esc(t.name)}</b><small>${ticketPrice(t)} · ${t.inventoryMode==='limited'?Math.max(0,Number(t.quantity||0)-Number(t.claimed||0))+' remaining':'Unlimited'}${t.waitlist?' · waitlist enabled':''}</small></span></label>`).join('')||'<p class="muted">No ticket types created yet.</p>'}</div></div><label class="check-line"><input type="checkbox" data-ticket-discount ${cfg.allowDiscount?'checked':''}><span><b>Allow discount code</b><small>Show a code field beneath the ticket cards in preview and published forms.</small></span></label><label><span class="field-label">Sold-out behaviour</span><select class="control" data-ticket-soldout><option value="unavailable" ${cfg.soldOut==='unavailable'?'selected':''}>Make ticket unavailable</option><option value="waitlist" ${cfg.soldOut!=='unavailable'?'selected':''}>Show waitlist when enabled</option></select></label></div>`
  }
  if(x.dataType==='string'&&(x.inputType==='single'||x.inputType==='multi')){
    const selectedKey=v.standardList||inferStandardList(x.label);
    const selectedList=standardLists[selectedKey]||standardLists.countries;
    if(v.listMode!=='custom' && (!Array.isArray(x.options) || x.options.length===0 || x.options.every(o=>/^Option \d+$/i.test(String(o)))))x.options=selectedList.options.slice();
    return `<div class="stack"><div class="info-line">${icon('info','small-icon')} Select one option source. Only one can be active.</div>
      <label class="radio-row"><input type="radio" name="list-mode" data-list-mode="standard" ${v.listMode!=='custom'?'checked':''}><span>Choose from standard list</span></label>
      ${v.listMode!=='custom'?`<div class="standard-list-area">
        <div class="field-label">Select a pre-set list</div>
        <div class="standard-list-options">${Object.entries(standardLists).map(([key,list])=>`<label class="standard-list-row ${selectedKey===key?'selected':''}"><input type="radio" name="standard-list" data-standard-list="${key}" ${selectedKey===key?'checked':''}><span><b>${esc(list.label)}</b><small>${esc(list.description)} · ${list.options.length} options</small></span></label>`).join('')}</div>
        <div class="field-label">Included options</div>
        <div class="list-preview">${selectedList.options.map(o=>`<span class="list-pill">${esc(o)}</span>`).join('')}</div>
      </div>`:''}
      <label class="radio-row"><input type="radio" name="list-mode" data-list-mode="custom" ${v.listMode==='custom'?'checked':''}><span>Create custom list</span></label>
      ${v.listMode==='custom'?`<div class="custom-list-area"><label class="field-label">Custom options</label><textarea class="control" rows="6" data-custom-options placeholder="One option per line">${esc((v.customOptions||[]).join('\n'))}</textarea></div>`:''}
    </div>`;
  }
  const options=validationOptions(x);
  return `<div class="stack"><div class="info-line">${icon('info','small-icon')} Rules shown for ${cap(x.dataType)} · ${x.inputType}</div>${options.map(rule=>validationRuleRow(x,rule)).join('')}</div>`
}

  function validationOptions(x){
    if(x.dataType==='string'&&(x.inputType==='plain'||x.inputType==='email'))return ['Text equals','Contains','Does not contain','Is not','Regex pattern','Text length greater than','Text length less than'];
    if(x.dataType==='string'&&x.inputType==='location')return ['Street level','City level','State level','Country level'];
    if(x.dataType==='numeric')return ['Number of digits','Greater than','Less than'];
    if(x.dataType==='date')return x.inputType==='range'?['Start date before','Start date after','End date before','End date after']:['Date before','Date after'];
    if(x.dataType==='time')return x.inputType==='range'?['Start time before','Start time after','End time before','End time after']:['Time before','Time after'];
    if(x.dataType==='file')return ['Allowed file type','File size limit','Number of files allowed'];
    if(x.dataType==='ticket')return ['Limit selected tickets','Allow sold-out waitlist'];
    return [];
  }

  function validationRuleRow(x,rule){
    const key=ruleKey(rule),cfg=(x.validation.rules||{})[key],enabled=!!cfg;
    const noValue=['Street level','City level','State level','Country level','Allow sold-out waitlist'].includes(rule);
    const type=rule.toLowerCase().includes('date')?'date':rule.toLowerCase().includes('time')?'time':rule.toLowerCase().includes('number')||rule.toLowerCase().includes('length')||rule.toLowerCase().includes('digits')||rule.toLowerCase().includes('size')?'number':'text';
    return `<div class="validation-rule ${enabled?'enabled':''}"><label class="switch-row"><span>${rule}</span><input type="checkbox" class="check" data-validation-toggle="${key}" ${enabled?'checked':''}></label>${enabled&&!noValue?`<input class="control" data-validation-value="${key}" type="${type}" placeholder="Enter value" value="${esc(cfg.value||'')}">`:''}</div>`
  }

  function ruleKey(rule){return rule.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}

  function allQuestions(){return activeForm().sections.flatMap(sec=>sec.questions.map(q=>({id:q.id,label:q.label})))}

  function conditionBody(x){
    if(!x)return '<p>Select a question to configure conditions.</p>';
    if(!Array.isArray(x.conditions))x.conditions=[];
    const rows=x.conditions.length?x.conditions:[{id:id(),join:'AND',field:'',operator:'equals',value:''}];
    if(!x.conditions.length)x.conditions=rows;
    return `<div class="stack"><div class="info-line">${icon('info','small-icon')} Combine multiple rules with AND or OR.</div>${rows.map((c,i)=>`${conditionRow(c,i)}${i<rows.length-1?conditionJoin(rows[i+1]):''}`).join('')}<div class="condition-outcome"><label class="field-label">Then</label><select class="control" data-condition-action><option value="show" ${x.conditionAction!=='hide'?'selected':''}>Show this question</option><option value="hide" ${x.conditionAction==='hide'?'selected':''}>Hide this question</option></select></div></div>`
  }

  function conditionJoin(next){return `<div class="condition-join-row"><span></span><select class="join-select" data-condition-join="${next.id}"><option value="AND" ${next.join!=='OR'?'selected':''}>AND</option><option value="OR" ${next.join==='OR'?'selected':''}>OR</option></select><span></span></div>`}

  function conditionRow(c,index){
    return `<div class="condition-card" data-condition-id="${c.id}">
      ${index===0?`<span class="condition-if">IF</span>`:''}
      <label class="field-label">Question</label>
      <select class="control" data-condition-field="${c.id}"><option value="">Select question</option>${allQuestions().map(q=>`<option value="${q.id}" ${c.field===q.id?'selected':''}>${esc(q.label)}</option>`).join('')}</select>
      <label class="field-label">Operator</label>
      <select class="control" data-condition-operator="${c.id}"><option value="equals" ${c.operator==='equals'?'selected':''}>is</option><option value="is-not" ${c.operator==='is-not'?'selected':''}>is not</option><option value="is-any-of" ${c.operator==='is-any-of'?'selected':''}>is any of</option><option value="is-none-of" ${c.operator==='is-none-of'?'selected':''}>is none of</option><option value="contains" ${c.operator==='contains'?'selected':''}>contains</option><option value="does-not-contain" ${c.operator==='does-not-contain'?'selected':''}>does not contain</option></select>
      <label class="field-label">Value</label>
      ${conditionValueControl(c)}
      ${index?`<button class="link-btn danger-link remove-condition" data-remove-condition="${c.id}">${icon('trash','small-icon')} Remove condition</button>`:''}
    </div>`
  }

  function conditionValueControl(c){const source=findQuestion(c.field);if(source&&source.dataType==='ticket')return `<select class="control" data-condition-value="${c.id}"><option value="">Select ticket type</option>${ticketTypes().map(t=>`<option value="${esc(t.id)}" ${c.value===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select>`;return `<input class="control" data-condition-value="${c.id}" value="${esc(c.value||'')}" placeholder="Enter a value">`}

  function rearrangeDrawer(){return `<aside class="drawer overlay-drawer"><div class="drawer-head"><h3>Rearrange questions</h3><button class="icon-btn" data-close-drawer>${icon('x')}</button></div><div class="drawer-body">${activeForm().sections.map(sec=>`<div class="reorder-group"><div class="reorder-title">${esc(sec.title)}</div>${sec.questions.map(x=>`<div class="reorder-item" draggable="true">${icon('drag','small-icon drag')}<span>${esc(x.label)}</span></div>`).join('')}</div>`).join('')}</div><div class="drawer-footer"><button class="btn primary" data-close-drawer>Save changes</button><button class="btn" data-close-drawer>Close panel</button></div></aside>`}
  function findQuestion(qid){for(const sec of activeForm().sections){const x=sec.questions.find(q=>q.id===qid);if(x)return x}return null}
  function findSection(sid){return activeForm().sections.find(s=>s.id===sid)}
  function locateQuestion(qid){for(const sec of activeForm().sections){const idx=sec.questions.findIndex(q=>q.id===qid);if(idx>-1)return {sec,idx,q:sec.questions[idx]}}return null}
  function modalAddRecord(){const s=cap(singular[state.activeTab]);overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal"><div class="simple-head"><h3>Add ${s}</h3><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><div class="form-grid"><label><span class="field-label">Name</span><input class="control" id="rec-name" placeholder="Full name"></label><label><span class="field-label">Email</span><input class="control" id="rec-email" placeholder="name@example.com"></label><label><span class="field-label">Company</span><input class="control" id="rec-company" placeholder="Organization"></label><label><span class="field-label">Contact number</span><input class="control" id="rec-phone" placeholder="+91 98765 43210"></label><label><span class="field-label">Ticket / Package</span><input class="control" id="rec-ticket" placeholder="General admission"></label><label><span class="field-label">Designation</span><input class="control" id="rec-designation" placeholder="Role"></label></div></div><div class="simple-footer"><button class="btn" data-close-overlay>Cancel</button><button class="btn primary" data-save-record>Save ${s}</button></div></div></div>`;bindOverlay()}
  function embedModal(){overlayRoot.innerHTML=`<div class="overlay"><div class="simple-modal"><div class="simple-head"><h3>Embed & share registration form</h3><button class="icon-btn" data-close-overlay>${icon('x')}</button></div><div class="simple-body"><label class="field-label">Public link</label><div class="info-line" style="margin:8px 0 18px">eventos.demo/register/${state.activeTab}</div><label class="field-label">Embed code</label><textarea class="control" rows="4">&lt;iframe src=&quot;https://eventos.demo/register/${state.activeTab}&quot;&gt;&lt;/iframe&gt;</textarea></div><div class="simple-footer"><button class="btn" data-copy-link>${icon('copy','small-icon')} Copy link</button><button class="btn primary" data-close-overlay>Done</button></div></div></div>`;bindOverlay()}
  function seedRecords(){const base={attendees:[['#EV-9021','Eleanor Pena','VIP Pass','eleanor.pena@example.com','+1 202-555-0143','+1 202-555-0143','Creative Director','Design Co.','Confirmed','Paid'],['#EV-9022','Arlene McCoy','Standard','arlene.mccoy@acme.com','+44 7700 900077','+44 7700 900077','Tech Lead','Acme Corp','Confirmed','Paid'],['#EV-9023','Bessie Cooper','VIP Pass','bessie.coop@web.com','+61 491 570 156','+61 491 570 156','VP Sales','Global Web','Invited','Pending'],['#EV-9024','Robert Fox','Standard','robert.fox@startup.io','+1 415-555-2671','+1 415-555-2671','Founder','Stealth Mode','Confirmed','Paid'],['#EV-9025','Cody Fisher','Standard','cody.f@agency.com','+1 312-555-8290','+1 312-555-8290','Manager','Agency X','Waitlisted','Pending']],speakers:[['SPK-001','Elena Smith','Keynote','elena.s@quantum.io','+91 98765 11001','', 'Head of Product','Quantum Systems','Confirmed','—'],['SPK-002','Marcus Chen','Panel','m.chen@nebula.com','+91 98765 11002','','Lead Developer','Nebula Cloud','Pending','—']],sponsors:[['SPR-001','Maya Rao','Gold','maya@novalabs.com','+91 99887 77001','','Partnership Lead','Nova Labs','Confirmed','Paid']],exhibitors:[['EXH-001','Anika Jain','Booth A','anika@visiontech.com','+91 99887 77002','','Marketing Head','VisionTech','Confirmed','Paid']]}[state.activeTab];activeForm().records=base.map((a,i)=>({id:a[0],name:a[1],ticket:a[2],email:a[3],phone:a[4],whatsapp:a[5],designation:a[6],company:a[7],status:a[8],payment:a[9],registered:'Today, '+(10+i)+':24 AM',session:a[2],profile:'85%',agreement:'Signed',booth:'A-'+(i+1),team:String(i+3)}));activeForm().lastRegistered='Today, 10:24 AM';save();render();toast('Sample registrations added')}
  function bind(){
    document.querySelectorAll('[data-view]').forEach(el=>el.onclick=()=>{state.view=el.dataset.view;save();render()});
    document.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>{state.activeTab=el.dataset.tab;save();render()});
    const reg=document.querySelector('[data-action="registration"]');if(reg)reg.onclick=()=>{state.view='registration';save();render()};
    const tick=document.querySelector('[data-action="ticketing"]');if(tick)tick.onclick=()=>{state.view='ticketing';save();render()};
    document.querySelectorAll('[data-ticket-tab]').forEach(el=>el.onclick=()=>{const t=ticketingState();t.activeTab=el.dataset.ticketTab;t.selectedId=null;t.query='';save();render()});
    const ticketQuery=document.querySelector('[data-ticket-query]');if(ticketQuery)ticketQuery.oninput=e=>{ticketingState().query=e.target.value;const pos=e.target.selectionStart||0;save();render();const next=document.querySelector('[data-ticket-query]');if(next){next.focus();next.setSelectionRange(pos,pos)}};
    document.querySelectorAll('[data-create-ticket]').forEach(el=>el.onclick=()=>ticketFormModal());document.querySelectorAll('[data-edit-ticket]').forEach(el=>el.onclick=e=>{e.stopPropagation();ticketFormModal(el.dataset.editTicket)});document.querySelectorAll('[data-select-ticket]').forEach(el=>el.onclick=()=>{ticketingState().selectedId=el.dataset.selectTicket;save();render()});
    document.querySelectorAll('[data-duplicate-ticket]').forEach(el=>el.onclick=()=>{const src=ticketingState().tickets.find(x=>x.id===el.dataset.duplicateTicket);if(src){const clone={...src,id:id(),name:src.name+' copy',status:'draft',claimed:0,waitlistCount:0};ticketingState().tickets.push(clone);ticketingState().selectedId=clone.id;save();render();toast('Ticket duplicated')}});
    document.querySelectorAll('[data-create-discount]').forEach(el=>el.onclick=()=>discountFormModal());document.querySelectorAll('[data-edit-discount]').forEach(el=>el.onclick=e=>{e.stopPropagation();discountFormModal(el.dataset.editDiscount)});document.querySelectorAll('[data-select-discount]').forEach(el=>el.onclick=()=>{ticketingState().selectedId=el.dataset.selectDiscount;save();render()});
    document.querySelectorAll('[data-create-pass]').forEach(el=>el.onclick=()=>passFormModal());document.querySelectorAll('[data-edit-pass]').forEach(el=>el.onclick=e=>{e.stopPropagation();passFormModal(el.dataset.editPass)});document.querySelectorAll('[data-select-pass]').forEach(el=>el.onclick=()=>{ticketingState().selectedId=el.dataset.selectPass;save();render()});
    document.querySelectorAll('[data-connect-gateway]').forEach(el=>el.onclick=gatewayModal);document.querySelectorAll('[data-seed-ticketing]').forEach(el=>el.onclick=seedTicketing);document.querySelectorAll('[data-seed-discounts]').forEach(el=>el.onclick=seedDiscounts);document.querySelectorAll('[data-seed-passes]').forEach(el=>el.onclick=seedPasses);
    document.querySelectorAll('[data-create-form]').forEach(el=>el.onclick=()=>openBuilder(false));document.querySelectorAll('[data-preview-default]').forEach(el=>el.onclick=()=>openBuilder(true));document.querySelectorAll('[data-edit-form]').forEach(el=>el.onclick=()=>openBuilder(isLockedForm(activeForm())));document.querySelectorAll('[data-preview-form]').forEach(el=>el.onclick=()=>openBuilder(true));document.querySelectorAll('[data-embed]').forEach(el=>el.onclick=embedModal);
    document.querySelectorAll('[data-configure-form]').forEach(el=>el.onclick=()=>openBuilder(false,{configure:true}));
    document.querySelectorAll('[data-publish-form]').forEach(el=>el.onclick=()=>{if(publishActiveForm()){render();toast('Registration form published')}});
    document.querySelectorAll('[data-pause-form]').forEach(el=>el.onclick=()=>{activeForm().status='paused';save();render();toast('Responses paused')});document.querySelectorAll('[data-resume-form]').forEach(el=>el.onclick=()=>{activeForm().status='published';save();render();toast('Responses resumed')});document.querySelectorAll('[data-reopen-form]').forEach(el=>el.onclick=()=>{activeForm().status='published';save();render();toast('Registrations reopened')});document.querySelectorAll('[data-close-form]').forEach(el=>el.onclick=()=>{activeForm().status='closed';save();render();toast('Registration window ended')});
    const search=document.querySelector('[data-search]');if(search)search.oninput=e=>{activeForm().query=e.target.value;const pos=e.target.selectionStart||0;save();render();const next=document.querySelector('[data-search]');if(next){next.focus();next.setSelectionRange(pos,pos)}};
    document.querySelectorAll('[data-add-record]').forEach(el=>el.onclick=modalAddRecord);document.querySelectorAll('[data-seed-records]').forEach(el=>el.onclick=seedRecords);document.querySelectorAll('[data-export]').forEach(el=>el.onclick=()=>toast('CSV export prepared'));
  }
function bindOverlay(){
  const rerender=(preview=false)=>{overlayRoot.innerHTML=builder(preview);bindOverlay()};
  const previewActive=()=>!!overlayRoot.querySelector('[data-builder-preview-mode="true"]');
  const syncFocusUI=()=>{
    const f=initialiseBuilderFocus(),mode=builderFocusMode(f);
    overlayRoot.querySelectorAll('[data-section]').forEach(el=>{
      const sectionId=el.dataset.section;
      el.classList.toggle('selected',mode==='section'&&f.selectedSection===sectionId);
      el.classList.toggle('active-target',f.activeSection===sectionId);
    });
    overlayRoot.querySelectorAll('[data-select-question]').forEach(el=>el.classList.toggle('selected',mode==='question'&&f.selectedQuestion===el.dataset.selectQuestion));
  };
  const refreshToolbar=()=>{
    syncFocusUI();
    // Validation and condition drawers belong to the focused question.
    // When focus changes, remove the stale drawer immediately instead of
    // leaving an orphaned panel visible until the next full render.
    if(!activeForm().drawer){const existingDrawer=overlayRoot.querySelector('.overlay-drawer');if(existingDrawer)existingDrawer.remove()}
    const wrap=overlayRoot.querySelector('.toolbar-wrap');
    if(!wrap)return;
    wrap.innerHTML=builderToolbar();
    bindToolbarControls();
  };
  const focusQuestion=qid=>{setBuilderFocus('question',qid);refreshToolbar()};
  const focusSection=sid=>{setBuilderFocus('section',sid);refreshToolbar()};
  const focusDefault=activeSectionId=>{setBuilderFocus('default',null,activeSectionId);refreshToolbar()};

  overlayRoot.querySelectorAll('[data-close-overlay]').forEach(el=>el.onclick=()=>{overlayRoot.innerHTML='';render()});
  overlayRoot.querySelectorAll('[data-close-drawer]').forEach(el=>el.onclick=()=>{activeForm().drawer=null;save();rerender(previewActive())});
  overlayRoot.querySelectorAll('[data-builder-preview]').forEach(el=>el.onclick=()=>rerender(true));
  overlayRoot.querySelectorAll('[data-builder-edit]').forEach(el=>el.onclick=()=>rerender(false));

  // Explicit focus state machine:
  // section header -> section toolbar; question -> question toolbar;
  // section whitespace -> default toolbar targeting that section;
  // canvas whitespace -> default toolbar without a target section.
  overlayRoot.querySelectorAll('[data-clear-selection]').forEach(el=>el.onclick=e=>{if(e.target===el)focusDefault(null)});
  overlayRoot.querySelectorAll('[data-section]').forEach(el=>el.onclick=e=>{
    if(e.target.closest('.section-head,[data-editor-control],[data-question-label],[data-helper-text],button,label,input,textarea,select'))return;
    e.stopPropagation();focusDefault(el.dataset.section);
  });
  overlayRoot.querySelectorAll('[data-select-section-header]').forEach(el=>el.onclick=e=>{e.stopPropagation();focusSection(el.dataset.selectSectionHeader)});
  overlayRoot.querySelectorAll('[data-select-question]').forEach(el=>el.onclick=e=>{
    if(e.target.closest('[data-editor-control],[data-question-label],[data-helper-text]'))return;
    e.stopPropagation();focusQuestion(el.dataset.selectQuestion);
  });
  overlayRoot.querySelectorAll('[data-editor-control]').forEach(el=>{
    const activate=e=>{e.stopPropagation();focusQuestion(el.dataset.editorControl)};
    el.onclick=activate;el.onfocus=activate;
  });
  overlayRoot.querySelectorAll('[data-section-title]').forEach(el=>{
    const activate=e=>{e.stopPropagation();focusSection(el.dataset.sectionTitle)};
    el.onfocus=activate;el.onclick=activate;
    el.oninput=e=>{const section=findSection(el.dataset.sectionTitle);if(section)section.title=e.target.value;save()};
  });
  overlayRoot.querySelectorAll('[data-question-label]').forEach(el=>{
    const activate=e=>{e.stopPropagation();focusQuestion(el.dataset.questionLabel)};
    el.onfocus=activate;el.onclick=activate;
    el.oninput=e=>{const x=findQuestion(el.dataset.questionLabel);if(x)x.label=e.target.value.replace(/\s\*$/,'');save()};
  });
  overlayRoot.querySelectorAll('[data-helper-text]').forEach(el=>{
    const activate=e=>{e.stopPropagation();focusQuestion(el.dataset.helperText)};
    el.onfocus=activate;el.onclick=activate;
    el.oninput=e=>{const x=findQuestion(el.dataset.helperText);if(x)x.helperText=e.target.value;save()};
  });

  function bindToolbarControls(){
    overlayRoot.querySelectorAll('[data-add-question]').forEach(el=>el.onclick=()=>{
      const type=el.dataset.addQuestion;
      if(type==='ticket'&&!hasTicketTypes()){activeForm().ticketPopover=true;save();refreshToolbar();return}
      mutate(()=>{
        const f=initialiseBuilderFocus();
        let sec=findSection(f.activeSection)||f.sections[f.sections.length-1];
        if(!sec){sec={id:id(),title:'New section',layout:'column',questions:[]};f.sections.push(sec)}
        const input={string:'plain',numeric:'plain',date:'single',time:'single',file:'document',ticket:'single'}[type];
        const x=q('New question',type,input,false,false);
        sec.questions.push(x);
        f.activeSection=sec.id;f.selectedQuestion=x.id;f.selectedSection=null;f.focusMode='question';
      });
      rerender(false);
    });
    overlayRoot.querySelectorAll('[data-add-section]').forEach(el=>el.onclick=()=>{mutate(()=>{const f=activeForm(),sec={id:id(),title:'New section',layout:el.dataset.addSection,questions:[]};f.sections.push(sec);f.activeSection=sec.id;f.selectedSection=sec.id;f.selectedQuestion=null;f.focusMode='section'});rerender(false)});
    overlayRoot.querySelectorAll('[data-dismiss-ticket-popover]').forEach(el=>el.onclick=()=>{activeForm().ticketPopover=false;save();refreshToolbar()});
    overlayRoot.querySelectorAll('[data-go-ticket-creation]').forEach(el=>el.onclick=()=>{const t=ticketingState();t.returnToBuilder=true;t.returnFormTab=state.activeTab;activeForm().ticketPopover=false;save();overlayRoot.innerHTML='';state.view='ticketing';t.activeTab='tickets';render();setTimeout(()=>ticketFormModal(),0)});
    overlayRoot.querySelectorAll('[data-set-layout]').forEach(el=>el.onclick=()=>{const sec=findSection(activeForm().selectedSection);if(!sec)return;mutate(()=>sec.layout=el.dataset.setLayout);rerender(false)});
    overlayRoot.querySelectorAll('[data-duplicate-section]').forEach(el=>el.onclick=()=>{mutate(()=>{const f=activeForm(),sec=findSection(f.selectedSection);if(!sec)return;const clone=JSON.parse(JSON.stringify(sec));clone.id=id();clone.title+=' copy';clone.questions.forEach(x=>x.id=id());f.sections.push(clone);f.activeSection=clone.id;f.selectedSection=clone.id;f.selectedQuestion=null;f.focusMode='section'});rerender(false)});
    overlayRoot.querySelectorAll('[data-delete-section]').forEach(el=>el.onclick=()=>{mutate(()=>{const f=activeForm(),sid=f.selectedSection;if(!sid)return;if(f.sections.length>1)f.sections=f.sections.filter(s=>s.id!==sid);f.activeSection=f.sections[0]?f.sections[0].id:null;f.selectedSection=null;f.selectedQuestion=null;f.focusMode='default'});rerender(false)});
    overlayRoot.querySelectorAll('[data-move-section]').forEach(el=>el.onclick=()=>{mutate(()=>moveItem(activeForm().sections,activeForm().sections.findIndex(s=>s.id===activeForm().selectedSection),el.dataset.moveSection));rerender(false)});
    overlayRoot.querySelectorAll('[data-input-type]').forEach(el=>el.onclick=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;mutate(()=>{x.inputType=el.dataset.inputType;if(x.inputType==='single'||x.inputType==='multi')x.options=x.options&&x.options.length?x.options:defaultOptions(x.label,x.dataType,x.inputType)});rerender(false)});
    overlayRoot.querySelectorAll('[data-toggle-mandatory]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;mutate(()=>x.mandatory=el.checked);rerender(false)});
    overlayRoot.querySelectorAll('[data-toggle-helper]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;mutate(()=>x.helperEnabled=el.checked);rerender(false)});
    overlayRoot.querySelectorAll('[data-open-drawer]').forEach(el=>el.onclick=()=>{const type=el.dataset.openDrawer;if((type==='validation'||type==='condition')&&!findQuestion(activeForm().selectedQuestion))return;activeForm().drawer=type;save();rerender(false)});
    overlayRoot.querySelectorAll('[data-move-question]').forEach(el=>el.onclick=()=>{mutate(()=>{const l=locateQuestion(activeForm().selectedQuestion);if(l)moveItem(l.sec.questions,l.idx,el.dataset.moveQuestion)});rerender(false)});
    overlayRoot.querySelectorAll('[data-remove-question]').forEach(el=>el.onclick=()=>{mutate(()=>{const f=activeForm(),l=locateQuestion(f.selectedQuestion);if(l&&!l.q.essential)l.sec.questions.splice(l.idx,1);f.selectedQuestion=null;f.selectedSection=null;f.focusMode='default'});rerender(false)});
  }
  bindToolbarControls();

  overlayRoot.querySelectorAll('[data-validation-toggle]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion),key=el.dataset.validationToggle;if(!x)return;x.validation.rules=x.validation.rules||{};if(el.checked)x.validation.rules[key]={value:''};else delete x.validation.rules[key];save();rerender(false)});
  overlayRoot.querySelectorAll('[data-validation-value]').forEach(el=>el.oninput=()=>{const x=findQuestion(activeForm().selectedQuestion),key=el.dataset.validationValue;if(!x)return;x.validation.rules[key]=x.validation.rules[key]||{};x.validation.rules[key].value=el.value;save()});
  overlayRoot.querySelectorAll('[data-list-mode]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;x.validation.listMode=el.dataset.listMode;if(el.dataset.listMode==='standard'){const key=x.validation.standardList||inferStandardList(x.label);x.validation.standardList=key;x.options=(standardLists[key]||standardLists.countries).options.slice()}save();rerender(false)});
  overlayRoot.querySelectorAll('[data-standard-list]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion),key=el.dataset.standardList;if(!x)return;x.validation.listMode='standard';x.validation.standardList=key;x.options=(standardLists[key]||standardLists.countries).options.slice();save();rerender(false)});
  overlayRoot.querySelectorAll('[data-custom-options]').forEach(el=>el.oninput=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;x.validation.customOptions=el.value.split('\n').map(v=>v.trim()).filter(Boolean);save()});
  overlayRoot.querySelectorAll('[data-add-condition]').forEach(el=>el.onclick=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;x.conditions=x.conditions||[];x.conditions.push({id:id(),join:'AND',field:'',operator:'equals',value:''});save();rerender(false)});
  overlayRoot.querySelectorAll('[data-remove-condition]').forEach(el=>el.onclick=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;x.conditions=(x.conditions||[]).filter(c=>c.id!==el.dataset.removeCondition);save();rerender(false)});
  overlayRoot.querySelectorAll('[data-condition-join]').forEach(el=>el.onchange=()=>updateCondition(el.dataset.conditionJoin,'join',el.value));
  overlayRoot.querySelectorAll('[data-condition-field]').forEach(el=>el.onchange=()=>{updateCondition(el.dataset.conditionField,'field',el.value);rerender(false)});
  overlayRoot.querySelectorAll('[data-condition-operator]').forEach(el=>el.onchange=()=>updateCondition(el.dataset.conditionOperator,'operator',el.value));
  overlayRoot.querySelectorAll('[data-condition-value]').forEach(el=>{const update=()=>updateCondition(el.dataset.conditionValue,'value',el.value);el.oninput=update;el.onchange=update});
  overlayRoot.querySelectorAll('[data-condition-action]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(x){x.conditionAction=el.value;save()}});
  overlayRoot.querySelectorAll('[data-undo]').forEach(el=>el.onclick=()=>{const f=activeForm(),prev=f.history&&f.history.pop();if(prev){const x=JSON.parse(prev);f.sections=x.sections;f.status=x.status;f.selectedQuestion=null;f.selectedSection=null;f.focusMode='default';f.activeSection=f.sections[0]?f.sections[0].id:null;save();rerender(false);toast('Last change undone')}else toast('Nothing to undo')});
  overlayRoot.querySelectorAll('[data-builder-configure]').forEach(el=>el.onclick=()=>{const f=activeForm();if(isLockedForm(f))return;f.drawer='configure';save();rerender(previewActive())});
  overlayRoot.querySelectorAll('[data-builder-publish]').forEach(el=>el.onclick=()=>{if(el.disabled)return;if(publishActiveForm()){rerender(true);toast('Registration form published')}});
  overlayRoot.querySelectorAll('[data-builder-pause]').forEach(el=>el.onclick=()=>{activeForm().status='paused';save();rerender(true);toast('Responses paused')});
  overlayRoot.querySelectorAll('[data-builder-resume]').forEach(el=>el.onclick=()=>{activeForm().status='published';save();rerender(true);toast('Responses resumed')});
  overlayRoot.querySelectorAll('[data-builder-end]').forEach(el=>el.onclick=()=>{activeForm().status='closed';save();rerender(true);toast('Registration window ended')});
  overlayRoot.querySelectorAll('[data-config-key]').forEach(el=>{const sync=()=>{const cfg=ensureFormConfig(activeForm()),key=el.dataset.configKey;cfg[key]=el.type==='checkbox'?el.checked:el.value;cfg.confirmed=false;save();if(el.type==='checkbox')rerender(previewActive())};el.oninput=sync;el.onchange=sync});
  overlayRoot.querySelectorAll('[data-save-config]').forEach(el=>el.onclick=()=>{const f=activeForm(),cfg=ensureFormConfig(f),issues=configFieldIssues(f);if(issues.length){toast(issues[0]);return}cfg.confirmed=true;if(f.status==='draft')f.status='ready';f.drawer=null;save();rerender(previewActive());toast('Configuration saved')});
  bindPreviewControls(rerender);
  bindAssetOverlayControls();
  overlayRoot.querySelectorAll('[data-preview-submit]').forEach(el=>el.onclick=()=>{if(!validateAllPreview()){toast('Complete the required fields before submitting');return}activeForm().previewSubmitted=true;save();refreshPreviewSubmitState();toast(hasTicketQuestion()?'Your slot has been reserved in this preview':'Registration submitted in this preview')});
  overlayRoot.querySelectorAll('[data-copy-link]').forEach(el=>el.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText('https://eventos.demo/register/'+state.activeTab);toast('Registration link copied')});
  overlayRoot.querySelectorAll('[data-save-record]').forEach(el=>el.onclick=()=>{const g=id=>document.getElementById(id).value.trim();const name=g('rec-name')||'New participant';activeForm().records.push({id:'#EV-'+Math.floor(1000+Math.random()*8999),name,email:g('rec-email')||'participant@example.com',company:g('rec-company')||'—',phone:g('rec-phone')||'—',whatsapp:g('rec-phone')||'—',ticket:g('rec-ticket')||'General',designation:g('rec-designation')||'—',status:'Confirmed',payment:'Paid',registered:'Today, '+nowText()});activeForm().lastRegistered='Today, '+nowText();save();overlayRoot.innerHTML='';render();toast(cap(singular[state.activeTab])+' added')});
}


  function bindAssetOverlayControls(){
    overlayRoot.querySelectorAll('[data-save-ticket]').forEach(el=>el.onclick=()=>{const g=id=>document.getElementById(id),v=id=>g(id)?g(id).value.trim():'';const t=ticketingState(),existing=t.tickets.find(x=>x.id===el.dataset.saveTicket);const obj={id:existing?existing.id:id(),name:v('ticket-name')||'Untitled ticket',description:v('ticket-description')||'Ticket details',perks:v('ticket-perks').split('\n').map(x=>x.trim()).filter(Boolean),priceMode:v('ticket-price-mode')||'free',amount:Number(v('ticket-amount')||0),currency:v('ticket-currency')||'INR',inventoryMode:v('ticket-inventory-mode')||'unlimited',quantity:Number(v('ticket-quantity')||0),waitlist:!!(g('ticket-waitlist')&&g('ticket-waitlist').checked),visibility:v('ticket-visibility')||'public',status:v('ticket-status')||'active',claimed:existing?existing.claimed:0,waitlistCount:existing?existing.waitlistCount:0,exposed:existing?existing.exposed:false,linkedPass:existing?existing.linkedPass:''};if(existing)Object.assign(existing,obj);else t.tickets.push(obj);t.selectedId=obj.id;syncTicketing();save();overlayRoot.innerHTML='';if(t.returnToBuilder){t.returnToBuilder=false;state.activeTab=t.returnFormTab||'attendees';state.view='registration';save();render();setTimeout(()=>openBuilder(false),0);toast('Ticket created. Ticket type is now available in the form builder.')}else{state.view='ticketing';t.activeTab='tickets';render();toast('Ticket type saved')}});
    overlayRoot.querySelectorAll('[data-save-discount]').forEach(el=>el.onclick=()=>{const g=id=>document.getElementById(id),v=id=>g(id)?g(id).value.trim():'';const t=ticketingState(),existing=t.discounts.find(x=>x.id===el.dataset.saveDiscount),ticketIds=[...overlayRoot.querySelectorAll('[data-discount-ticket]:checked')].map(x=>x.dataset.discountTicket);const obj={id:existing?existing.id:id(),name:v('discount-name')||'Untitled discount',code:(v('discount-code')||'SAVE10').toUpperCase(),description:'',type:v('discount-type')||'percentage',value:Number(v('discount-value')||10),currency:'INR',ticketIds,limit:Number(v('discount-limit')||0)||'',used:existing?existing.used:0,validity:'Always',status:'active',stackable:!!(g('discount-stackable')&&g('discount-stackable').checked)};if(existing)Object.assign(existing,obj);else t.discounts.push(obj);t.activeTab='discounts';t.selectedId=obj.id;save();overlayRoot.innerHTML='';state.view='ticketing';render();toast('Discount saved')});
    overlayRoot.querySelectorAll('[data-save-pass]').forEach(el=>el.onclick=()=>{const g=id=>document.getElementById(id),v=id=>g(id)?g(id).value.trim():'';const t=ticketingState(),existing=t.passes.find(x=>x.id===el.dataset.savePass),ticketIds=[...overlayRoot.querySelectorAll('[data-pass-ticket]:checked')].map(x=>x.dataset.passTicket);const obj={id:existing?existing.id:id(),name:v('pass-name')||'Untitled pass',description:v('pass-description'),scope:v('pass-scope')||'Entire event',ticketIds,holders:existing?existing.holders:0,entryMode:v('pass-entry-mode')||'unlimited',entryCount:Number(v('pass-entry-count')||0),validity:'Event duration',status:'active',transferable:!!(g('pass-transferable')&&g('pass-transferable').checked)};if(existing)Object.assign(existing,obj);else t.passes.push(obj);t.activeTab='passes';t.selectedId=obj.id;save();overlayRoot.innerHTML='';state.view='ticketing';render();toast('Pass saved')});
    overlayRoot.querySelectorAll('[data-save-gateway]').forEach(el=>el.onclick=()=>{const t=ticketingState();t.gateway={status:'active',provider:document.getElementById('gateway-provider').value,mode:document.getElementById('gateway-mode').value,currency:document.getElementById('gateway-currency').value,methods:['Cards','UPI','Net banking']};t.activeTab='gateway';save();overlayRoot.innerHTML='';state.view='ticketing';render();toast('Payment gateway connected')});
    overlayRoot.querySelectorAll('[data-ticket-visible]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(!x)return;const cfg=x.ticketConfig||(x.ticketConfig={ticketIds:[],allowDiscount:false,soldOut:'waitlist'});cfg.ticketIds=[...overlayRoot.querySelectorAll('[data-ticket-visible]:checked')].map(y=>y.dataset.ticketVisible);save()});
    overlayRoot.querySelectorAll('[data-ticket-discount]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(x){x.ticketConfig=x.ticketConfig||{};x.ticketConfig.allowDiscount=el.checked;save()}});
    overlayRoot.querySelectorAll('[data-ticket-soldout]').forEach(el=>el.onchange=()=>{const x=findQuestion(activeForm().selectedQuestion);if(x){x.ticketConfig=x.ticketConfig||{};x.ticketConfig.soldOut=el.value;save()}});
  }


  function updateCondition(conditionId,key,value){const x=findQuestion(activeForm().selectedQuestion),c=(x.conditions||[]).find(c=>c.id===conditionId);if(c){c[key]=value;save()}}

  function bindPreviewControls(rerender){
    overlayRoot.querySelectorAll('[data-preview-input]').forEach(el=>{
      const update=()=>{
        const key=el.dataset.previewInput,qid=key.split(':')[0],f=activeForm();
        f.previewValues[key]=el.value;
        if(f.previewTouched[qid])validatePreviewQuestion(qid,false);else save();refreshPreviewSubmitState();
      };
      el.oninput=update;el.onchange=update;
      el.onblur=()=>validatePreviewQuestion(el.dataset.previewInput.split(':')[0],false);
    });
    overlayRoot.querySelectorAll('[data-preview-ticket]').forEach(el=>el.onclick=()=>{const qid=el.dataset.previewTicket,ticketId=el.dataset.ticketId,f=activeForm();f.previewValues[qid]=ticketId;f.previewTouched[qid]=true;save();rerender(true)});
    overlayRoot.querySelectorAll('[data-discount-code]').forEach(el=>el.oninput=()=>{const f=activeForm();f.previewDiscount=f.previewDiscount||{};f.previewDiscount.code=el.value;save();refreshPreviewSubmitState()});
    overlayRoot.querySelectorAll('[data-apply-discount]').forEach(el=>el.onclick=()=>{const f=activeForm(),qid=el.dataset.applyDiscount,ticketId=f.previewValues[qid],code=(f.previewDiscount&&f.previewDiscount.code||'').trim().toUpperCase(),discount=ticketingState().discounts.find(d=>d.status==='active'&&String(d.code).toUpperCase()===code&&d.ticketIds.includes(ticketId)),ticket=ticketTypes().find(t=>t.id===ticketId);f.previewDiscount=f.previewDiscount||{};if(!ticket){f.previewDiscount.message='Select a ticket before applying a discount.';f.previewDiscount.applied=null}else if(!discount){f.previewDiscount.message='This discount code is not valid for the selected ticket.';f.previewDiscount.applied=null}else{const amount=discount.type==='percentage'?Math.round(Number(ticket.amount||0)*Number(discount.value||0)/100):Number(discount.value||0);f.previewDiscount.message=`${discount.code} applied successfully.`;f.previewDiscount.applied={discountId:discount.id,amount}}save();rerender(true)});
    overlayRoot.querySelectorAll('[data-native-picker]').forEach(el=>{
      el.onclick=()=>{try{if(typeof el.showPicker==='function')el.showPicker()}catch(_){/* Native picker still opens on focus in supporting browsers. */}};
    });
    overlayRoot.querySelectorAll('[data-dropdown-toggle]').forEach(el=>{el.onclick=e=>{e.stopPropagation();const qid=el.dataset.dropdownToggle;activeForm().openDropdown=activeForm().openDropdown===qid?null:qid;save();rerender(true)};el.onblur=()=>setTimeout(()=>{if(!activeForm().openDropdown)validatePreviewQuestion(el.dataset.dropdownToggle)},0)});
    overlayRoot.querySelectorAll('[data-select-option]').forEach(el=>el.onclick=e=>{e.stopPropagation();const qid=el.dataset.selectOption;activeForm().previewValues[qid]=el.dataset.option;activeForm().openDropdown=null;activeForm().previewTouched[qid]=true;save();rerender(true);setTimeout(()=>validatePreviewQuestion(qid),0)});
    overlayRoot.querySelectorAll('[data-multi-option]').forEach(el=>el.onchange=e=>{e.stopPropagation();const qid=el.dataset.multiOption,checked=[...overlayRoot.querySelectorAll(`[data-multi-option="${qid}"]:checked`)].map(x=>x.value);activeForm().previewValues[qid]=checked;activeForm().previewTouched[qid]=true;save();rerender(true);setTimeout(()=>validatePreviewQuestion(qid),0)});
    overlayRoot.addEventListener('click',e=>{if(activeForm().openDropdown&&!e.target.closest('.custom-select')){activeForm().openDropdown=null;save();rerender(true)}},{once:true});
  }

  function validatePreviewQuestion(qid,rerenderPreview=false){
    const x=findQuestion(qid);if(!x)return '';
    const f=activeForm();f.previewTouched[qid]=true;
    const error=previewValidationMessage(x);
    f.previewErrors=f.previewErrors||{};
    if(error)f.previewErrors[qid]=error;else delete f.previewErrors[qid];
    const target=overlayRoot.querySelector(`[data-preview-error="${qid}"]`);
    const wrap=overlayRoot.querySelector(`[data-preview-question="${qid}"]`);
    if(target)target.textContent=error||'';
    if(wrap)wrap.classList.toggle('has-error',!!error);
    save();
    if(rerenderPreview){overlayRoot.innerHTML=builder(true);bindOverlay()}
    return error;
  }

  function previewValidationMessage(x){
    const f=activeForm(),raw=f.previewValues[x.id],start=f.previewValues[`${x.id}:start`],end=f.previewValues[`${x.id}:end`];
    const empty=x.dataType==='ticket'? !raw : x.dataType==='date'||x.dataType==='time' ? (x.inputType==='range'?(!start||!end):!raw) : x.inputType==='multi'?(!Array.isArray(raw)||!raw.length):!String(raw||'').trim();
    if(x.mandatory&&empty)return 'This field is required.';
    if(empty)return '';
    const value=Array.isArray(raw)?raw.join(', '):String(raw||'');
    if(x.inputType==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return 'Enter a valid email address.';
    if(x.dataType==='numeric'&&x.inputType==='phone'&&String(value).replace(/\D/g,'').length<7)return 'Enter a valid phone number.';
    const rules=(x.validation&&x.validation.rules)||{};
    if(rules['text-equals']&&rules['text-equals'].value&&value!==String(rules['text-equals'].value))return `Must equal “${rules['text-equals'].value}”.`;
    if(rules['is-not']&&rules['is-not'].value&&value===String(rules['is-not'].value))return `Must not equal “${rules['is-not'].value}”.`;
    if(rules['regex-pattern']&&rules['regex-pattern'].value){try{if(!(new RegExp(rules['regex-pattern'].value)).test(value))return 'Enter a value matching the required pattern.'}catch(_){return 'The configured validation pattern is invalid.'}}
    if(rules['text-length-greater-than']&&value.length<=Number(rules['text-length-greater-than'].value||0))return `Use more than ${rules['text-length-greater-than'].value||0} characters.`;
    if(rules['text-length-less-than']&&value.length>=Number(rules['text-length-less-than'].value||0))return `Use fewer than ${rules['text-length-less-than'].value||0} characters.`;
    if(rules['contains']&&rules['contains'].value&&!value.includes(rules['contains'].value))return `Must contain “${rules['contains'].value}”.`;
    if(rules['does-not-contain']&&rules['does-not-contain'].value&&value.includes(rules['does-not-contain'].value))return `Must not contain “${rules['does-not-contain'].value}”.`;
    if(rules['number-of-digits']&&String(value).replace(/\D/g,'').length!==Number(rules['number-of-digits'].value))return `Use exactly ${rules['number-of-digits'].value} digits.`;
    if(rules['greater-than']&&Number(value)<=Number(rules['greater-than'].value))return `Enter a number greater than ${rules['greater-than'].value}.`;
    if(rules['less-than']&&Number(value)>=Number(rules['less-than'].value))return `Enter a number less than ${rules['less-than'].value}.`;
    if(x.dataType==='date'){
      if(x.inputType==='range'){
        if(start&&end&&start>end)return 'End date must be on or after the start date.';
        if(rules['start-date-before']&&rules['start-date-before'].value&&start>=rules['start-date-before'].value)return `Start date must be before ${formatDateRule(rules['start-date-before'].value)}.`;
        if(rules['start-date-after']&&rules['start-date-after'].value&&start<=rules['start-date-after'].value)return `Start date must be after ${formatDateRule(rules['start-date-after'].value)}.`;
        if(rules['end-date-before']&&rules['end-date-before'].value&&end>=rules['end-date-before'].value)return `End date must be before ${formatDateRule(rules['end-date-before'].value)}.`;
        if(rules['end-date-after']&&rules['end-date-after'].value&&end<=rules['end-date-after'].value)return `End date must be after ${formatDateRule(rules['end-date-after'].value)}.`;
      }else{
        if(rules['date-before']&&rules['date-before'].value&&value>=rules['date-before'].value)return `Choose a date before ${formatDateRule(rules['date-before'].value)}.`;
        if(rules['date-after']&&rules['date-after'].value&&value<=rules['date-after'].value)return `Choose a date after ${formatDateRule(rules['date-after'].value)}.`;
      }
    }
    if(x.dataType==='time'){
      if(x.inputType==='range'){
        if(start&&end&&start>end)return 'End time must be at or after the start time.';
        if(rules['start-time-before']&&rules['start-time-before'].value&&start>=rules['start-time-before'].value)return `Start time must be before ${formatTimeRule(rules['start-time-before'].value)}.`;
        if(rules['start-time-after']&&rules['start-time-after'].value&&start<=rules['start-time-after'].value)return `Start time must be after ${formatTimeRule(rules['start-time-after'].value)}.`;
        if(rules['end-time-before']&&rules['end-time-before'].value&&end>=rules['end-time-before'].value)return `End time must be before ${formatTimeRule(rules['end-time-before'].value)}.`;
        if(rules['end-time-after']&&rules['end-time-after'].value&&end<=rules['end-time-after'].value)return `End time must be after ${formatTimeRule(rules['end-time-after'].value)}.`;
      }else{
        if(rules['time-before']&&rules['time-before'].value&&value>=rules['time-before'].value)return `Choose a time before ${formatTimeRule(rules['time-before'].value)}.`;
        if(rules['time-after']&&rules['time-after'].value&&value<=rules['time-after'].value)return `Choose a time after ${formatTimeRule(rules['time-after'].value)}.`;
      }
    }
    return '';
  }

  function formatDateRule(value){
    if(!value)return '';
    const parts=String(value).split('-');
    if(parts.length!==3)return String(value);
    const d=new Date(Number(parts[0]),Number(parts[1])-1,Number(parts[2]));
    return Number.isNaN(d.getTime())?String(value):d.toLocaleDateString([], {day:'numeric',month:'short',year:'numeric'});
  }

  function formatTimeRule(value){
    if(!value)return '';
    const parts=String(value).split(':');
    if(parts.length<2)return String(value);
    const d=new Date();d.setHours(Number(parts[0]),Number(parts[1]),0,0);
    return Number.isNaN(d.getTime())?String(value):d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
  }

  function ensureCaptureForm(){const f=activeForm();f.status='draft';f.sections=defaultSections();f.lastEdited='Today, 10:24 AM';f.activeSection=f.sections[0]&&f.sections[0].id;f.focusMode='default';ensureFormConfig(f);return f}

  function applyCaptureState(name){
    if(!name)return;
    state=initialState();
    const tab=routeParams.get('tab');if(tab&&tabs.includes(tab))state.activeTab=tab;
    const f=activeForm();
    if(name==='home'){state.view='home';return}
    state.view='registration';
    if(name.startsWith('ticketing-')){
      state.view='ticketing';const t=ticketingState();
      if(name.includes('discount'))t.activeTab='discounts';else if(name.includes('pass'))t.activeTab='passes';else if(name.includes('gateway'))t.activeTab='gateway';else t.activeTab='tickets';
      if(!name.endsWith('-empty'))seedTicketingCapture(t);
      if(name==='ticketing-ticket-create')setTimeout(()=>ticketFormModal(),0);
      if(name==='ticketing-ticket-edit')setTimeout(()=>ticketFormModal(t.tickets[0]&&t.tickets[0].id),0);
      if(name==='ticketing-discount-create')setTimeout(()=>discountFormModal(),0);
      if(name==='ticketing-discounts-populated'){if(!t.discounts.length)t.discounts=[sampleDiscount(t.tickets)];t.selectedId=t.discounts[0]&&t.discounts[0].id;}
      if(name==='ticketing-pass-create')setTimeout(()=>passFormModal(),0);
      if(name==='ticketing-passes-populated'){if(!t.passes.length)t.passes=[samplePass(t.tickets)];t.selectedId=t.passes[0]&&t.passes[0].id;}
      if(name==='ticketing-ticket-sold-out'||name==='ticketing-waitlist-active')t.selectedId=t.tickets.find(x=>x.status==='sold-out')?.id||t.selectedId;
      if(name==='ticketing-gateway-active')t.gateway={status:'active',provider:'Razorpay',mode:'live',currency:'INR',methods:['Cards','UPI','Net banking']};
      return;
    }
    if(name.startsWith('registration-')){
      if(name==='registration-empty')return;
      ensureCaptureForm();
      if(name==='registration-draft')f.status='draft';
      if(name==='registration-ready')f.status='ready';
      if(name==='registration-published-empty')f.status='published';
      if(name==='registration-published-populated'){f.status='published';seedRecordsFor(f)}
      if(name==='registration-paused'){f.status='paused';seedRecordsFor(f)}
      if(name==='registration-closed'){f.status='closed';seedRecordsFor(f)}
      return;
    }
    if(name.startsWith('builder-')){
      const form=ensureCaptureForm(),sec=form.sections[0];
      routeBuilder={preview:false};
      if(name==='builder-section'){form.selectedSection=sec.id;form.activeSection=sec.id;form.focusMode='section'};
      if(name==='builder-question'){form.selectedQuestion=sec.questions[6].id;form.activeSection=sec.id;form.focusMode='question'}
      if(name==='builder-helper-text'){form.selectedQuestion=sec.questions[6].id;sec.questions[6].helperEnabled=true;sec.questions[6].helperText='Add your organisation name as it should appear on your attendee profile.'}
      if(name==='builder-validation'){form.selectedQuestion=sec.questions[6].id;sec.questions[6].validation.rules['text-length-greater-than']={value:'3'};form.drawer='validation'}
      if(name==='builder-list-validation'){form.selectedQuestion=sec.questions[0].id;form.drawer='validation'}
      if(name==='builder-condition'){form.selectedQuestion=sec.questions[6].id;sec.questions[6].conditions=[{id:id(),join:'AND',field:sec.questions[0].id,operator:'equals',value:'Dr'},{id:id(),join:'OR',field:sec.questions[8].id,operator:'equals',value:'Indian'}];form.drawer='condition'}
      if(name==='builder-multi-select'){const nq=q('Topics of interest','string','multi',false,false,{options:['AI','Cloud','Design systems','Developer tools']});sec.questions.push(nq);form.selectedQuestion=nq.id}
      if(name==='builder-preview'){routeBuilder.preview=true}
      if(name==='builder-preview-errors'){routeBuilder.preview=true;form.previewValues[sec.questions[3].id]='not-an-email';form.previewTouched[sec.questions[3].id]=true;form.previewErrors[sec.questions[3].id]='Enter a valid email address.';sec.questions[6].validation.rules['text-length-greater-than']={value:'4'};form.previewValues[sec.questions[6].id]='ABC';form.previewTouched[sec.questions[6].id]=true;form.previewErrors[sec.questions[6].id]='Use more than 4 characters.'}
      if(name==='builder-native-pickers'){const dq=q('Preferred event date','date','single',true,false),tq=q('Preferred arrival time','time','single',true,false);sec.questions.push(dq,tq);routeBuilder.preview=true}
      if(name==='builder-dropdown-open'){form.openDropdown=sec.questions[8].id;routeBuilder.preview=true}
      if(name==='builder-date-time-errors'){
        const dq=q('Preferred event date','date','single',true,false),tq=q('Preferred arrival time','time','single',true,false),dr=q('Travel dates','date','range',false,false),tr=q('Arrival window','time','range',false,false);
        dq.validation.rules['date-after']={value:'2026-01-01'}; tq.validation.rules['time-after']={value:'09:00'};
        dr.validation.rules['start-date-after']={value:'2026-01-01'}; tr.validation.rules['end-time-before']={value:'18:00'};
        sec.questions.push(dq,tq,dr,tr);
        form.previewValues[dq.id]='2025-12-20'; form.previewValues[tq.id]='08:30';
        form.previewValues[`${dr.id}:start`]='2025-12-20'; form.previewValues[`${dr.id}:end`]='2026-01-05';
        form.previewValues[`${tr.id}:start`]='17:00'; form.previewValues[`${tr.id}:end`]='19:30';
        [dq,tq,dr,tr].forEach(x=>form.previewTouched[x.id]=true);
        routeBuilder.preview=true;
      }
      if(name==='builder-rearrange')form.drawer='rearrange';
      if(name==='builder-configure'){form.drawer='configure'}
      if(name==='builder-configure-ready'){const cfg=ensureFormConfig(form);cfg.primaryIdentifier=sec.questions[3].id;cfg.endDate='2024-09-10';cfg.confirmed=true;form.status='ready';form.drawer='configure'}
      if(name==='builder-published'){const cfg=ensureFormConfig(form);cfg.primaryIdentifier=sec.questions[3].id;cfg.endDate='2024-09-10';cfg.confirmed=true;form.status='published';routeBuilder.preview=true}
      if(name==='builder-paused'){const cfg=ensureFormConfig(form);cfg.primaryIdentifier=sec.questions[3].id;cfg.endDate='2024-09-10';cfg.confirmed=true;form.status='paused';routeBuilder.preview=true}
      if(name==='builder-closed'){const cfg=ensureFormConfig(form);cfg.primaryIdentifier=sec.questions[3].id;cfg.endDate='2024-09-10';cfg.confirmed=true;form.status='closed';routeBuilder.preview=true}
      if(name==='builder-ticket-disabled'){form.ticketPopover=true}
      if(name==='builder-ticket-enabled'||name==='builder-ticket-configured'||name==='builder-ticket-validation'||name==='builder-ticket-preview'||name==='builder-ticket-preview-discount'){seedTicketingCapture(ticketingState());const nq=q('Choose your ticket','ticket','single',true,false);nq.ticketConfig.ticketIds=ticketTypes().map(t=>t.id);nq.ticketConfig.allowDiscount=name==='builder-ticket-preview-discount';sec.questions.push(nq);form.selectedQuestion=nq.id;if(name==='builder-ticket-validation')form.drawer='validation';if(name==='builder-ticket-preview'||name==='builder-ticket-preview-discount')routeBuilder.preview=true}
    }
  }


  function seedTicketingCapture(t){if(t.tickets.length)return;t.tickets=[{id:'ticket-vip',name:'VIP All-Access',description:'Complete access with premium networking and lounge entry.',perks:['All keynotes and workshops','VIP lounge','Networking dinner'],priceMode:'paid',amount:7999,currency:'INR',inventoryMode:'limited',quantity:250,claimed:184,waitlist:true,waitlistCount:12,visibility:'public',status:'active',exposed:true},{id:'ticket-standard',name:'Standard',description:'Core conference access for both event days.',perks:['All keynote sessions','Expo floor access','Networking app'],priceMode:'paid',amount:3499,currency:'INR',inventoryMode:'limited',quantity:700,claimed:522,waitlist:false,waitlistCount:0,visibility:'public',status:'active',exposed:true},{id:'ticket-workshop',name:'Workshop Only',description:'Focused access to the hands-on workshop track.',perks:['Workshop track','Learning resources'],priceMode:'paid',amount:1499,currency:'INR',inventoryMode:'limited',quantity:146,claimed:146,waitlist:true,waitlistCount:18,visibility:'public',status:'sold-out',exposed:true},{id:'ticket-community',name:'Community Pass',description:'Free access to the expo and community stage.',perks:['Expo floor','Community stage'],priceMode:'free',amount:0,currency:'INR',inventoryMode:'unlimited',quantity:'',claimed:96,waitlist:false,waitlistCount:0,visibility:'public',status:'active',exposed:true}];t.selectedId=t.tickets[0].id;t.discounts=sampleDiscountCodes(t.tickets);t.passes=samplePassTypes(t.tickets);syncTicketing()}
  function sampleDiscount(tickets){return sampleDiscountCodes(tickets)[0]}
  function samplePass(tickets){return samplePassTypes(tickets)[0]}

  function seedRecordsFor(f){if(f.records.length)return;const rows=[['#EV-9021','Eleanor Pena','VIP pass','eleanor.pena@example.com','+1 202-555-0143','+1 202-555-0143','Creative Director','Design Co.','Confirmed','Paid'],['#EV-9022','Arlene McCoy','Standard','arlene.mccoy@acme.com','+44 7700 900077','+44 7700 900077','Tech Lead','Acme Corp','Confirmed','Paid'],['#EV-9023','Bessie Cooper','VIP pass','bessie.coop@web.com','+61 491 570 156','+61 491 570 156','VP Sales','Global Web','Invited','Pending'],['#EV-9024','Robert Fox','Standard','robert.fox@startup.io','+1 415-555-2671','+1 415-555-2671','Founder','Stealth Mode','Confirmed','Paid'],['#EV-9025','Cody Fisher','Standard','cody.f@agency.com','+1 312-555-8290','+1 312-555-8290','Manager','Agency X','Waitlist','Pending']];f.records=rows.map((a,i)=>({id:a[0],name:a[1],ticket:a[2],email:a[3],phone:a[4],whatsapp:a[5],designation:a[6],company:a[7],status:a[8],payment:a[9],registered:'Today, '+(10+i)+':24 AM',session:a[2],profile:'85%',agreement:'Signed',booth:'A-'+(i+1),team:String(i+3)}));f.lastRegistered='Today, 10:24 AM'}

  function moveItem(arr,index,dir){if(index<0)return;const next=dir==='up'?index-1:index+1;if(next<0||next>=arr.length)return;[arr[index],arr[next]]=[arr[next],arr[index]]}
  function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
  function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
  window.EventOSDemo={reset,seedRecords,seedTicketing,seedDiscounts,seedPasses};
  applyCaptureState(captureState);
  render();
  if(routeBuilder){setTimeout(()=>{overlayRoot.innerHTML=builder(!!routeBuilder.preview);bindOverlay();if(captureState==='builder-preview-errors'){setTimeout(()=>validatePreviewQuestion(activeForm().sections[0].questions[3].id),20)}},0)}
})();
