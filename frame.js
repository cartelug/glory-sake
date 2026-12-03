// Glorysake page skeleton — 3 December 2026.
// Section order and page structure follow the reference wireframe the owner chose:
//   header → hero card → stats strip → three steps → six features → trust band → FAQ → closing card → compact footer,
//   split sign-in pages, narrow document pages, and a grouped member sidebar with a balance top bar.
// The look stays Glorysake "Dusk" (glow.css, visuals.css, frame.css). Practice points and sample credits never represent money.
import {icon} from './icons.js?v=20261203';
import {tasks,faqs,countries} from './data.js?v=20261203';
import {art,taskArt,backdrop,progressPanel,goalsPanel} from './experience.js?v=20261203';
import {BADGES,levelFor,streakFor} from './progress.js?v=20261203';
import {activityBreakdown} from './extras-data.js?v=20261203';
import {languageSwitch} from './i18n.js?v=20261203';

const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>'UGX '+Number(v).toLocaleString('en-UG');
const year=()=>new Date().getFullYear();
const firstName=name=>esc(String(name||'').trim().split(/\s+/)[0]||'there');

export const brand=()=>`<a href="#/" class="brand w-brand" aria-label="Glorysake home" translate="no"><img src="./assets/logo-white.png" alt="" width="34" height="34"><span>glorysake<span class="brand-dot">.</span></span></a>`;

// In-page links work from any page: "#/?to=how" opens the home page and scrolls to the section.
const JUMPS=[['how','How it works'],['features','Features'],['faq','FAQ']];
const jumpLinks=()=>JUMPS.map(([id,t])=>`<a href="#/?to=${id}" data-to="${id}">${t}</a>`).join('');

// ---------- Public header and footer ----------
export function siteHeader({staticMode,announcement=''}){
  const ghost=staticMode?'<a class="g-btn g-btn-secondary g-btn-sm w-ghost" href="#/explore">Activities</a>':'<a class="g-btn g-btn-secondary g-btn-sm w-ghost" href="#/login">Log in</a>';
  const primary=`<a class="g-btn g-btn-primary g-btn-sm w-cta" href="#/${staticMode?'demo':'register'}">${staticMode?'Try the demo':'Get started'}</a>`;
  return `${announcement?`<div class="v-announcement">${esc(announcement)}</div>`:''}${navigator.onLine?'':'<div class="v-offline-status">You’re offline. Saved practice is still here.</div>'}<header class="public-header g-header w-header"><div class="g-wrap w-header-in">${brand()}<nav class="desktop-nav w-nav" aria-label="Main navigation">${jumpLinks()}</nav><div class="w-header-actions"><button class="v-install" data-action="install" hidden>Install app</button>${ghost}${primary}<button class="g-menu w-burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-action="menu">${icon('menu')}</button></div></div><nav class="mobile-nav g-mobile-nav w-mobile-nav" id="mobile-menu" hidden aria-label="Mobile navigation">${jumpLinks()}<a href="#/explore">Activities</a><a href="#/support">Help</a>${staticMode?'':'<a href="#/login">Log in</a>'}${languageSwitch()}</nav></header>`;
}

export function siteFooter({staticMode}){
  const links=[['#/?to=how','How it works','how'],['#/explore','Activities'],['#/?to=faq','FAQ','faq'],['#/support','Help'],['#/about','About'],['#/partners','Partners'],['#/pay','How to pay'],['#/terms','Terms'],['#/privacy','Privacy'],['#/risk','Risk']];
  return `<footer class="g-footer w-footer"><div class="g-wrap w-footer-row">${brand()}<nav class="w-footer-links" aria-label="Footer">${links.map(([h,t,to])=>`<a href="${h}"${to?` data-to="${to}"`:''}>${t}</a>`).join('')}</nav><p class="w-footer-copy">© ${year()} Glorysake</p></div><div class="g-wrap w-footer-fine"><p>Preview release. Practice points and sample credits have no cash value. Earnings are never guaranteed.</p><div class="w-footer-tools">${languageSwitch()}<button type="button" class="n-motion" data-motion aria-pressed="false">Pause animations</button><span>Fonts: <a href="https://www.onlinewebfonts.com" rel="noopener">Web Fonts</a>, CC BY 4.0${staticMode?'':' · <a href="#/admin">Operations</a>'}</span></div></div></footer>`;
}

// ---------- Home page ----------
const FEATURES=[
  ['message','Chat lounge','Say hello to members across East Africa and swap tips. Your first good message each day adds practice points.'],
  ['bolt','Daily activities and games','Fix Tap, Color Match, quizzes, Math Rush, typing sprints and sponsor spotlights. Quick daily actions that add up.'],
  ['gift','Daily free spin','One free spin a day for 10–60 practice points. Nothing to stake, nothing to buy, and no casino.'],
  ['play','Short clips and music','Watch short vertical clips on mobile-money safety and play a quick listening game, then answer three questions.'],
  ['target','Marketplace and library','Browse small local services, list your own, and read short guides on safety, budgeting and work skills.'],
  ['wallet','A clear wallet history','Every point and sample credit is logged with its reason and date. Payouts stay switched off in the preview.']
];
const TRUST=[
  ['No activation fee','Joining and practice are free. We never ask for a fee, a stake or a deposit to take part.'],
  ['Rules before you start','Every activity shows its time, completion criteria and sample reward before you begin.'],
  ['Points are never money','Practice points measure participation. Paid tasks open only after a sponsor has funded them.'],
  ['Help with a reference','Every question gets a reference number, so you can follow it up until it is resolved.']
];
const HOME_FAQ=['Do I need to pay to join?','How will withdrawals work?','What if my country isn’t listed?','Is my progress tracked properly?','Is there an activation fee, casino or loan?'];

export function homePage({staticMode}){
  const [pRoute,pText]=staticMode?['demo','Try the demo']:['register','Create free account'];
  const [sRoute,sText]=staticMode?['explore','Browse activities']:['login','I already have an account'];
  const chips=[['shield','Free to join, no activation fee'],['clock','2–5 minutes an activity'],['check','Rules shown before you start'],['message','Real human support']];
  const stats=[[`<span data-count="${tasks.length}">${tasks.length}</span>`,'ways to practise every day'],['2–5','minutes an activity'],['<span data-count="3">3</span>','countries in the preview'],['UGX 0','to join, now and later']];
  const steps=[['Join free','Create your free account and pick your country in under a minute. There is no activation fee, now or later.'],['Pick an activity','Choose a quiz, survey, game or lesson. The time, the rules and the sample reward are shown before you start.'],['Practise and track','Finish daily activities, collect practice points and follow every credit in your wallet history.']];
  const faqList=HOME_FAQ.map(q=>faqs.find(f=>f[0]===q)).filter(Boolean);
  return `<main id="main" class="w-home">
<section class="w-hero" aria-labelledby="hero-h"><div class="g-wrap"><div class="w-hero-card">${backdrop('hero-dusk',true)}<div class="w-hero-inner"><span class="w-pill n-status"><i></i>Preview open in Uganda, Kenya and Tanzania</span><h1 id="hero-h"><span><b>Make the</b></span> <span><b>in-between</b></span> <span><b>minutes count.</b></span></h1><p class="w-hero-sub">Short quizzes, surveys, games and skill lessons you can finish on a taxi ride, with the time, the rules and a sample reward shown before you start, and a dashboard that tracks every point.</p><div class="w-hero-actions"><a class="g-btn g-btn-primary" href="#/${pRoute}">${pText} ${icon('arrow')}</a><a class="g-btn g-btn-secondary" href="#/${sRoute}">${sText}</a></div><ul class="w-hero-trust">${chips.map(([i,t])=>`<li>${icon(i)}<span>${t}</span></li>`).join('')}</ul></div><div class="w-hero-brand" aria-hidden="true"><div class="w-brand-tile"><span class="w-halo"><i></i><i></i></span><img src="./assets/logo-white.png" alt="" width="120" height="120"><strong translate="no">glorysake<span>.</span></strong></div>${art('quiz','w-float one',true)}${art('math','w-float two')}${art('lesson','w-float three')}</div></div></div></section>
<section class="w-section w-stats-wrap" aria-label="Glorysake in numbers"><div class="g-wrap"><ul class="w-stats">${stats.map(([n,l],i)=>`<li data-reveal style="--d:${i*70}ms"><strong>${n}</strong><span>${l}</span></li>`).join('')}</ul></div></section>
<section id="how" class="w-section" aria-labelledby="how-h"><div class="g-wrap"><header class="w-section-head" data-reveal><span class="w-eyebrow">How it works</span><h2 id="how-h">Three simple steps to your first small win.</h2></header><ol class="w-steps">${steps.map(([h,p],i)=>`<li class="w-step" data-reveal style="--d:${i*90}ms"><span class="w-step-num" aria-hidden="true">${i+1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol><p class="w-more-link"><a class="g-link" href="#/how-it-works">Read the full guide ${icon('arrow')}</a></p></div></section>
<section id="features" class="w-section" aria-labelledby="features-h"><div class="g-wrap"><header class="w-section-head" data-reveal><span class="w-eyebrow">Everything in one place</span><h2 id="features-h">Everything you need, in one dashboard.</h2></header><div class="w-features">${FEATURES.map(([i,h,p],n)=>`<article class="w-feature" data-reveal style="--d:${n%3*70}ms"><span class="w-feature-icon">${icon(i)}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div><p class="w-more-link"><a class="g-link" href="#/explore">See all ${tasks.length} activities ${icon('arrow')}</a></p></div></section>
<section class="w-section" aria-labelledby="trust-h"><div class="g-wrap"><div class="w-trust-band" data-reveal>${backdrop('trust-horizon')}<div class="w-trust-head"><h2 id="trust-h">Why people trust Glorysake</h2><p>We built Glorysake around one idea: you should always see the rules, the time and the outcome before you spend a single minute.</p></div><ul class="w-trust-grid">${TRUST.map(([h,p])=>`<li><span class="w-tick">${icon('check')}</span><div><strong>${h}</strong><p>${p}</p></div></li>`).join('')}</ul><p class="w-more-link"><a class="g-link" href="#/trust">Why trust us ${icon('arrow')}</a></p></div></div></section>
<section id="faq" class="w-section" aria-labelledby="faq-h"><div class="g-wrap w-narrow"><header class="w-section-head" data-reveal><span class="w-eyebrow">FAQ</span><h2 id="faq-h">Frequently asked questions</h2></header><div class="faqs w-faq" data-reveal>${faqList.map(([q,a])=>`<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div><p class="w-more-link"><a class="g-link" href="#/support">More answers in the help center ${icon('arrow')}</a></p></div></section>
<section class="w-section w-last" aria-labelledby="cta-h"><div class="g-wrap"><div class="w-cta-card" data-reveal>${backdrop('closing-aurora')}<h2 id="cta-h">Ready to get started?</h2><p>Registration takes less than a minute. Joining is free in every country we cover, and you can try every activity in the demo first.</p><div class="w-cta-actions">${staticMode?`<a class="g-btn g-btn-primary" href="#/demo">Try the demo ${icon('arrow')}</a><a class="g-btn g-btn-secondary" href="#/explore">Browse activities</a>`:`<a class="g-btn g-btn-primary" href="#/register">Register now ${icon('arrow')}</a><a class="g-btn g-btn-secondary" href="#/demo">Try the demo</a>`}</div></div></div></section></main>`;
}

// ---------- Document pages (about, guides, legal) ----------
export function docPage(kind,[title,eyebrow,lead,body]){
  const legal=['terms','privacy','risk'].includes(kind);
  const scene=kind==='trust'?'trust-horizon':kind==='partners'?'community-glow':'learning-path';
  return `<main id="main" class="g-page w-doc${legal?' is-legal':''}"><div class="g-wrap${legal?' w-narrow':''}"><header class="w-doc-head${legal?'':' v-page-art'}">${legal?'':backdrop(scene)}<span class="w-eyebrow">${eyebrow}</span><h1>${title}</h1><p class="g-lead">${lead}</p></header>${legal?`<div class="w-doc-card">${body}</div><div class="w-alert" role="note"><strong>Preview notice.</strong> This page describes a product preview. It will be reviewed and updated before any paid activity, payout or new country goes live.</div>`:`<div class="w-doc-body">${body}</div>`}</div></main>`;
}

// ---------- Sign-in pages (split layout, no site header) ----------
const field=(id,label,control,hint='')=>`<div class="w-field"><label for="${id}">${label}</label>${control}${hint?`<small class="w-hint" id="${id}-hint">${hint}</small>`:''}</div>`;
const countryOptions=()=>Object.entries(countries).map(([k,c])=>`<option value="${k}">${c.flag} ${c.name}</option>`).join('');
const consent='<label class="w-check"><input type="checkbox" name="consent" required><span>I am 18 or older and agree to the <a href="#/terms">Terms</a> and <a href="#/privacy">Privacy notice</a>.</span></label>';

function authSide(register){
  const pills=register?[`${tasks.length} activities to try`,'Uganda, Kenya and Tanzania','No activation fee, ever']:['Daily goals waiting','Full wallet history','Progress saved to your account'];
  return `<aside class="w-auth-side">${backdrop('closing-aurora')}${brand()}<div class="w-auth-pitch"><h2>${register?'Start with a spare minute.':'Welcome back.'}</h2><p>${register?'Join in under a minute. Every activity shows its time, rules and sample reward before you begin.':'Your daily goals reset at midnight East Africa time. Pick up where you left off.'}</p><ul class="w-pills">${pills.map(t=>`<li>${icon('check')}${t}</li>`).join('')}</ul></div><p class="w-auth-note">${register?'Joining is free. Glorysake never charges an activation fee.':`© ${year()} Glorysake`}</p></aside>`;
}
const authFrame=(register,card)=>`<main id="main" class="w-auth">${authSide(register)}<section class="w-auth-main"><a class="w-auth-back" href="#/">${icon('arrow')}<span>Back to the website</span></a><div class="w-auth-card">${card}</div></section></main>`;

export function authView({register,referral=''}){
  const password=`<div class="w-reveal"><input id="f-password" name="password" type="password" minlength="12" maxlength="128" required autocomplete="${register?'new-password':'current-password'}"${register?' aria-describedby="f-password-hint"':''}><button type="button" class="w-reveal-btn" data-action="reveal" aria-label="Show password" aria-pressed="false">${icon('eye')}</button></div>`;
  return authFrame(register,`<span class="w-auth-badge ${register?'is-leaf':'is-violet'}">${icon(register?'users':'lock')}</span><h1>${register?'Create your account':'Welcome back'}</h1><p class="w-auth-sub">${register?'Join Glorysake and start practising today.':'Log in to your Glorysake account.'}</p><form id="auth-form" class="w-form" data-register="${register}">${register?field('f-name','Your name','<input id="f-name" name="name" autocomplete="name" required maxlength="80" aria-describedby="f-name-hint">','This is how we greet you on your dashboard.'):''}${field('f-email','Email address','<input id="f-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com">')}${field('f-password','Password',password,register?'At least 12 characters. Keep it somewhere safe.':'')}${register?field('f-country','Country',`<div class="w-country"><select id="f-country" name="country" aria-describedby="f-country-hint">${countryOptions()}</select></div>`,'Choose where you live. Practice amounts are shown in UGX.')+field('f-ref','Invite code (optional)',`<input id="f-ref" name="referral" maxlength="15" autocomplete="off" value="${esc(referral)}" aria-describedby="f-ref-hint">`,'Leave blank if nobody invited you. There are no referral cash rewards.')+consent:''}<p class="form-error" role="alert"></p><button class="g-btn g-btn-primary w-block" type="submit">${register?'Create account':'Log in'}</button></form>${register?'':'<p class="w-auth-link"><a href="#/support">Forgot password?</a></p>'}<p class="w-auth-link">${register?'Already have an account? <a href="#/login">Log in</a>':'Don’t have an account? <a href="#/register">Register</a>'}</p><div class="w-divider"><span>or</span></div><a class="g-btn g-btn-secondary w-block" href="#/demo">Explore the demo first</a><p class="w-auth-fine">Preview release. No activation fees or live cash rewards.</p>`);
}

export function cloudAuthView({user,identity,signIn,referral=''}){
  const card=user?`<span class="w-auth-badge is-leaf">${icon('check')}</span><h1>You’re signed in</h1><p class="w-auth-sub">Your Glorysake account is ready.</p><a class="g-btn g-btn-primary w-block" href="#/dashboard">Open dashboard</a>`
    :!identity?`<span class="w-auth-badge is-violet">${icon('lock')}</span><h1>Sign in to Glorysake</h1><p class="w-auth-sub">Use your ChatGPT account to sign in securely. No separate Glorysake password is needed.</p><a class="g-btn g-btn-primary w-block" href="${signIn}" target="_top">Continue with ChatGPT</a>`
    :`<span class="w-auth-badge is-leaf">${icon('users')}</span><h1>Finish your free profile</h1><p class="w-auth-sub">Signed in as ${esc(identity.email)}. Confirm your profile to save activities and submissions.</p><form id="auth-form" class="w-form" data-register="true">${field('c-name','Name',`<input id="c-name" name="name" required maxlength="80" autocomplete="name" value="${esc(identity.name)}">`)}${field('c-country','Country',`<div class="w-country"><select id="c-country" name="country">${countryOptions()}</select></div>`)}${field('c-ref','Invite code (optional)',`<input id="c-ref" name="referral" maxlength="15" autocomplete="off" value="${esc(referral)}">`)}${consent}<p class="form-error" role="alert"></p><button class="g-btn g-btn-primary w-block" type="submit">Create my Glorysake profile</button></form>`;
  return authFrame(!user&&!!identity,`${card}<div class="w-divider"><span>or</span></div><a class="g-btn g-btn-secondary w-block" href="#/demo">Explore the demo first</a><p class="w-auth-fine">Free account activities are open. Cash rewards and withdrawals are not available.</p>`);
}

// ---------- Member area: grouped sidebar and balance top bar ----------
const FOLD_ROUTES=['work','submissions','tasks','games','spin','chat'];
const QUICK=['fixtap','color','quiz','math','clips','ads','music'];
export const PAGE_NAMES={dashboard:'Dashboard',team:'My team',leaderboard:'Leaderboard',wallet:'Wallet and withdrawals',work:'Account activities',submissions:'My submissions',tasks:'All activities',games:'Games',spin:'Free spin',chat:'Chat lounge',marketplace:'Marketplace',library:'Content library',learning:'Learn',achievements:'Achievements',messages:'Messages and help',notifications:'Notifications',settings:'Profile and settings',security:'Security',reviews:'Submission reviews'};

export function memberShell({route,content,who,demo,balance=0,unread=0,announcement='',hasAccount=false}){
  const link=(r,i,extra='')=>`<a href="#/${r}" class="w-side-link${route===r?' is-active':''}"${route===r?' aria-current="page"':''}>${icon(i)}<span>${PAGE_NAMES[r]}</span>${extra}</a>`;
  const fold=[...(hasAccount?[['work','spark'],['submissions','check']]:[]),['tasks','spark',`<small>${tasks.length}</small>`],['games','bolt'],['spin','gift'],['chat','message']];
  const quick=QUICK.map(id=>tasks.find(t=>t.id===id)).filter(Boolean).map(t=>`<button type="button" class="w-side-link is-quick" data-task="${t.id}"><span class="w-side-art">${taskArt(t)}</span><span>${esc(t.short)}</span></button>`).join('');
  const side=`<aside class="w-side" id="w-side" aria-label="Member menu">${brand()}<nav class="w-side-nav" aria-label="Member navigation">${link('dashboard','grid')}${link('team','users')}${link('leaderboard','trophy')}${link('wallet','wallet')}<details class="w-fold"${FOLD_ROUTES.includes(route)?' open':''}><summary class="w-side-link">${icon('bolt')}<span>Tasks and games</span><span class="w-fold-arrow">${icon('chevron')}</span></summary><div class="w-fold-items">${fold.map(([r,i,x])=>link(r,i,x||'')).join('')}<p class="w-fold-label">Quick start</p>${quick}</div></details>${link('marketplace','target')}${link('library','book')}${link('learning','book')}${link('achievements','medal')}${link('messages','message')}${link('notifications','bell',unread?`<small>${unread}</small>`:'')}</nav><div class="w-side-foot">${link('settings','settings')}${link('security','shield')}<a href="#/" class="w-side-link">${icon('globe')}<span>Back to the website</span></a><button class="w-side-link" type="button" data-action="logout">${icon('logout')}<span>${demo?'Leave demo':'Log out'}</span></button></div></aside><button class="w-scrim" type="button" data-action="side" aria-label="Close menu" tabindex="-1"></button>`;
  const top=`<header class="w-top"><button class="w-side-toggle" type="button" data-action="side" aria-controls="w-side" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button><div class="w-top-title"><p class="w-top-h">${PAGE_NAMES[route]||'Your space'}</p><p class="w-top-sub">Welcome back, ${firstName(who.name)}</p></div><div class="w-top-actions"><div class="w-balance"><small>${demo?'Sample balance':'Balance'}</small><strong>${money(balance)}</strong></div><a class="w-icon-btn" href="#/notifications" aria-label="Notifications${unread?`, ${unread} unread`:''}">${icon('bell')}${unread?`<small>${unread}</small>`:''}</a><a class="w-avatar" href="#/settings" aria-label="Profile and settings">${esc(String(who.name||'M').charAt(0).toUpperCase())}</a></div></header>`;
  return `<div class="w-app">${side}<div class="w-main">${top}${announcement?`<div class="v-announcement">${esc(announcement)}</div>`:''}<div class="preview-banner w-banner">${icon('spark')}<span>${demo?'You are in the demo. Tasks and rewards here are for practice and are not real money.':'This is a preview. Live paid tasks and withdrawals are not open yet.'}</span>${demo?'<button data-action="reset-demo">Reset demo</button>':''}</div><div class="app-content w-content">${content}</div></div></div>`;
}

// ---------- Dashboard ----------
const EXTRA_NAMES={chat:'Chat lounge',spin:'Free spin',library:'Content library'};
export function dashboardPage({demo,user,progress:p,staticMode}){
  const who=demo||user||{name:''};
  const names={...Object.fromEntries(tasks.map(t=>[t.id,t.short])),...EXTRA_NAMES};
  const rows=activityBreakdown(p.events,demo?.transactions||[],names),byId=Object.fromEntries(rows.map(r=>[r.id,r]));
  const gameIds=new Set(tasks.filter(t=>t.category==='Games').map(t=>t.id).concat('spin'));
  const games=rows.filter(r=>gameIds.has(r.id)).reduce((a,r)=>a+r.sample,0),activities=rows.filter(r=>!gameIds.has(r.id)).reduce((a,r)=>a+r.sample,0);
  const pending=demo?.pending||[],pendingSum=pending.reduce((a,t)=>a+(Number(t.reward)||0),0),streak=streakFor(p),level=levelFor(p.points);
  const cards=[
    ['is-main','wallet','Sample balance',money(demo?.balance||0),demo?'Virtual, not real money':'Live rewards are not open yet'],
    ['is-slate','download','Total withdrawn','UGX 0','Withdrawals are off in the preview'],
    ['is-amber','star','Practice points',String(p.points),`Level ${level.number} · ${level.name}`],
    ['is-brick','clock','Pending review',String(pending.length),money(pendingSum)],
    ['is-green','spark','Activities wallet',money(activities),'Quizzes, surveys and lessons'],
    ['is-plum','bolt','Games wallet',money(games),'Games and the free spin'],
    ['is-info','flame','Day streak',`${streak} ${streak===1?'day':'days'}`,'Check in daily to keep it'],
    ['is-violet','medal','Badges',`${p.badges.length}/${BADGES.length}`,'Small wins collected']
  ];
  const tiles=[...tasks.map(t=>({id:t.id,name:t.short,art:taskArt(t)})),{id:'spin',name:'Free spin',art:`<span class="w-earn-ico">${icon('gift')}</span>`},{id:'chat',name:'Chat lounge',art:`<span class="w-earn-ico">${icon('message')}</span>`}];
  const account=user&&!demo?'<section class="panel w-account"><div><h2>Activities saved to your account</h2><p>Submit an activity, receive operator feedback and follow your review across devices. Account practice has no cash value.</p></div><div class="button-row"><a class="btn primary small" href="#/work">Account activities</a><a class="btn outline small" href="#/submissions">My submissions</a></div></section>':'';
  const like=demo?`<section class="w-like" data-reveal><span class="w-like-ico">${icon('spark')}</span><h2>Like what you see?</h2><p>${staticMode?'Accounts open with the public launch. Until then, every activity is here to try, free.':'A signed-in account saves your activities, submissions and reviews across devices.'}</p><a class="g-btn g-btn-primary" href="#/${staticMode?'tasks':'register'}">${staticMode?'Browse all activities':'Create your account'} ${icon('arrow')}</a></section>`:'';
  return `<main id="main" class="w-dash"><div class="w-dash-head"><h1>Welcome back, ${firstName(who.name)}</h1><button class="btn outline small" data-action="tour">Take a quick tour ${icon('arrow')}</button></div>${account}
<section class="w-total" aria-label="Practice totals"><p class="w-total-label">Total sample credits</p><p class="w-total-value">${money(activities+games)}</p><div class="w-total-split"><span>Practice points</span><strong>${p.points}</strong></div></section>
<div class="w-money-grid">${cards.map(([tone,i,label,value,sub])=>`<section class="w-money ${tone}"><span class="w-money-chip">${icon(i)}</span><p class="w-money-label">${label}</p><p class="w-money-value">${value}</p><p class="w-money-sub">${sub}</p></section>`).join('')}</div>
<section class="w-earn" aria-labelledby="earn-h"><div class="w-earn-head"><span class="w-earn-head-ico">${icon('chart')}</span><div><h2 id="earn-h">Activity earnings</h2><p>All practice income, activity by activity</p></div></div><ul class="w-earn-grid">${tiles.map(t=>{const r=byId[t.id];return `<li class="w-earn-tile${r?' is-done':''}">${t.art}<span><span class="w-earn-name">${esc(t.name)}</span><span class="w-earn-value">${money(r?.sample||0)}</span><span class="w-earn-meta">${r?`${r.points} pts · ${r.times}×`:'Not tried yet'}</span></span></li>`;}).join('')}</ul><div class="w-earn-foot"><a class="g-btn g-btn-primary g-btn-sm" href="#/tasks">Go to tasks and games ${icon('arrow')}</a><a class="text-link" href="#/wallet">Wallet history ${icon('arrow')}</a></div></section>
<p class="w-dash-hint">${demo?'Figures come from your own demo activity. They are virtual samples with no cash value and cannot be withdrawn.':'Account practice has no cash value. Live rewards are not open yet.'}</p>
<div class="w-dash-more">${progressPanel(p)}${goalsPanel(p)}</div>${like}</main>`;
}
