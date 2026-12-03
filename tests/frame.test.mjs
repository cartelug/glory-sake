import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {tasks} from '../data.js';
import {freshProgress,recordActivity} from '../progress.js';

Object.defineProperty(globalThis,'navigator',{value:{onLine:true},configurable:true});
const frame=await import('../frame.js');

test('home page follows the reference wireframe order',()=>{
  const html=frame.homePage({staticMode:false});
  let last=-1;
  for(const marker of ['class="w-hero"','class="w-stats"','id="how"','id="features"','class="w-trust-band"','id="faq"','class="w-cta-card"']){const at=html.indexOf(marker);assert.ok(at>last,`${marker} is missing or out of order`);last=at;}
  assert.equal(html.match(/class="w-step"/g).length,3);
  assert.equal(html.match(/class="w-feature"/g).length,6);
  assert.equal(html.match(/<details>/g).length,5);
  assert.equal(html.match(/<li data-reveal/g).length,4);
});

test('header and footer links reach every home section and the legal pages',()=>{
  const html=frame.siteHeader({staticMode:false})+frame.siteFooter({staticMode:false});
  for(const id of ['how','features','faq'])assert.match(html,new RegExp(`href="#/\\?to=${id}" data-to="${id}"`));
  for(const page of ['terms','privacy','risk','support','about'])assert.match(html,new RegExp(`href="#/${page}"`));
});

test('static hosting never links to account sign-up or sign-in',()=>{
  const html=frame.siteHeader({staticMode:true})+frame.homePage({staticMode:true})+frame.siteFooter({staticMode:true});
  assert.doesNotMatch(html,/href="#\/(register|login)"/);
  assert.match(html,/href="#\/demo"/);
});

test('public copy keeps the no-fee boundary and offers no loan, investment or casino module',()=>{
  const html=frame.homePage({staticMode:false});
  assert.match(html,/no activation fee/i);
  assert.doesNotMatch(html,/<h3>[^<]*(Loan|Invest|Casino)/i);
});

test('sign-up form keeps the fields the account API expects and escapes the invite code',()=>{
  const html=frame.authView({register:true,referral:'"><script>x</script>'});
  for(const name of ['name','email','password','country','referral','consent'])assert.match(html,new RegExp(`name="${name}"`));
  assert.doesNotMatch(html,/<script>/);
  assert.match(html,/data-action="reveal"/);
  const login=frame.authView({register:false});
  assert.doesNotMatch(login,/name="(name|referral|consent)"/);
});

test('dashboard totals come only from recorded practice',()=>{
  const math=tasks.find(t=>t.id==='math');
  const progress=recordActivity(freshProgress(),math).progress;
  const html=frame.dashboardPage({demo:{name:'Amina Nakato',balance:500,pending:[],completed:['math'],transactions:[{name:math.short,amount:500}]},user:null,progress,staticMode:true});
  assert.match(html,/w-total-value">UGX 500</);
  assert.match(html,/Total withdrawn<\/p><p class="w-money-value">UGX 0</);
  assert.equal(html.match(/class="w-earn-tile/g).length,tasks.length+2);
  assert.match(html,/Welcome back, Amina/);
  assert.doesNotMatch(html,/href="#\/register"/);
});

test('member sidebar groups tasks, hides account routes in the demo and marks the active page',()=>{
  const demo=frame.memberShell({route:'wallet',content:'',who:{name:'A'},demo:true});
  assert.doesNotMatch(demo,/href="#\/work"/);
  assert.match(demo,/href="#\/wallet" class="w-side-link is-active" aria-current="page"/);
  assert.match(demo,/<details class="w-fold">/);
  const member=frame.memberShell({route:'work',content:'',who:{name:'A'},demo:false,hasAccount:true});
  assert.match(member,/<details class="w-fold" open>/);
  assert.match(member,/href="#\/work"/);
});

test('the skeleton files are cached offline and packaged',async()=>{
  const [sw,build,html]=await Promise.all(['sw.js','scripts/build.mjs','index.html'].map(f=>readFile(f,'utf8')));
  for(const f of ['frame.js','frame.css']){assert.match(sw,new RegExp(f.replace('.','\\.')));assert.match(build,new RegExp(f.replace('.','\\.')));}
  assert.match(html,/frame\.css\?v=/);
});
