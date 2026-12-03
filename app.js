var T=[
{n:"Research company",t:"Research the company",d:"Top priorities, recent news and an exec quote for a new prospect.",f:[["company","Company","e.g. Airox Technologies"]],
 p:function(v){return "Research "+v.company+". Give me their top 3 priorities this year, recent news and one exec quote. Cite every source. If you cannot verify a source or quote, say so clearly instead of inventing one."}},
{n:"Find the owner",t:"Find who owns it",d:"Identify who owns the problem’s strategy and budget.",f:[["company","Company","e.g. Airox Technologies"],["problem","Problem","e.g. field-service scheduling"]],
 p:function(v){return "Who at "+v.company+" owns "+v.problem+" strategy and budgets? Give me their roles, what each one cares about and what they said in public lately. Do not invent names or quotes; if you are unsure, describe the likely roles and say what to verify."}},
{n:"First email",t:"Write the first email",d:"A cold email with a personal opener and a 15-minute ask.",f:[["name","Prospect name","e.g. Priya Sharma"],["company","Company (optional)","e.g. Airox Technologies"],["outcome","Outcome you deliver","e.g. cut scheduling time by 30%"]],
 p:function(v){return "Write a cold email to "+v.name+(v.company?" at "+v.company:"")+". Open with something about them, tie one of their priorities to "+v.outcome+". Ask for 15 mins. Keep it short."}},
{n:"Prep discovery",t:"Prep discovery",d:"Five discovery questions and three likely objections.",f:[["title","Their title","e.g. VP Operations"],["company","Company","e.g. Airox Technologies"],["problems","Problems to explore","e.g. missed SLAs, technician utilisation"]],
 p:function(v){return "I am meeting "+v.title+" at "+v.company+". Give me 5 discovery questions on "+v.problems+" and 3 objections they will likely raise."}},
{n:"Rehearse call",t:"Rehearse the call",d:"Role-play with a busy, skeptical buyer. One question at a time.",chat:1,f:[["title","Buyer title","e.g. CFO"],["company","Company","e.g. Airox Technologies"]],
 p:function(v){return "Play a busy, skeptical "+v.title+" at "+v.company+". Push back like a real buyer. One question at a time. Wait for my answer. Stay in character and do not give coaching until I ask. Start the call now with your first line."}},
{n:"Handle pushback",t:"Handle pushback",d:"Three responses that keep the deal moving without giving away margin.",f:[["objection","What they said","e.g. Your price is 20% above a competitor"]],
 p:function(v){return "They said \u201c"+v.objection+"\u201d. Give me 3 ways to respond that keep the deal moving without giving away margin."}},
{n:"Business case",t:"Build the business case",d:"A one-page case from a call transcript.",f:[["transcript","Call transcript","Paste the transcript here",1]],
 p:function(v){return "Use this call transcript to write a one page business case: the problem, the cost of doing nothing, the plan, the metrics and the baseline and target.\n\nTranscript:\n"+v.transcript}},
{n:"Revive deal",t:"Revive a quiet deal",d:"Likely reasons it went quiet, plus a non-pushy follow-up.",f:[["name","Prospect name","e.g. Priya Sharma"],["step","Last step","e.g. sent proposal two weeks ago"]],
 p:function(v){return v.name+" went quiet after "+v.step+". List the likely reasons, then write a short, non-pushy follow-up that reopens the door."}}
];
var cur=0,msgs=[],busy=false,$=function(i){return document.getElementById(i)};
function nav(){var h=$("nav");h.textContent="";T.forEach(function(x,i){var b=document.createElement("button");b.textContent=(i+1)+". "+x.n;b.className=i===cur?"on":"";b.onclick=function(){cur=i;nav();form()};h.appendChild(b)});var s=document.createElement("button");s.textContent="⚙ Settings";s.className=cur===-1?"on":"";s.onclick=function(){cur=-1;nav();form()};h.appendChild(s)}
function form(){if(cur===-1){settings();return}var x=T[cur],c=$("tool");c.textContent="";var h=document.createElement("h2");h.textContent=x.t;c.appendChild(h);var p=document.createElement("p");p.textContent=x.d;c.appendChild(p);
 x.f.forEach(function(f){var l=document.createElement("label");l.textContent=f[1];l.htmlFor="f_"+f[0];c.appendChild(l);var e=document.createElement(f[3]?"textarea":"input");e.id="f_"+f[0];e.placeholder=f[2];if(f[3])e.style.minHeight="160px";c.appendChild(e)});
 var r=document.createElement("div");r.className="row";var b=document.createElement("button");b.className="btn";b.id="run";b.textContent=x.chat?"Start rehearsal":"Run";b.onclick=run;r.appendChild(b);c.appendChild(r);
 $("resCard").classList.add("hide");msgs=[]}
function vals(){var v={};T[cur].f.forEach(function(f){v[f[0]]=$("f_"+f[0]).value.trim()});return v}
function ctx(){var o=$("offer").value.trim();try{localStorage.setItem("spl_offer",o)}catch(e){}return o?"\n\nContext about me and what I sell: "+o:""}
function err(e){var m=e&&e.code==="no_key"?e.message:e&&e.code==="not_granted"?"Permission to use Claude was declined. Reload and allow it to continue.":e&&e.code==="rate_limited"?"Too many requests. Wait a moment and try again.":"Something went wrong"+(e&&e.message?": "+e.message:".");$("out").textContent=m}
var PV={anthropic:{n:"Anthropic (Claude)",m:"claude-sonnet-5-5"},openai:{n:"OpenAI",m:"gpt-4o"},gemini:{n:"Google Gemini",m:"gemini-2.0-flash"}};
function getCfg(){var r=null;try{r=sessionStorage.getItem("spl_cfg")||localStorage.getItem("spl_cfg")}catch(e){}try{return r?JSON.parse(r):{}}catch(e){return{}}}
function saveCfg(c,rem){try{localStorage.removeItem("spl_cfg");sessionStorage.removeItem("spl_cfg");if(c.key)(rem?localStorage:sessionStorage).setItem("spl_cfg",JSON.stringify(c))}catch(e){}}
async function api(g,m){var p=g.provider||"anthropic",mod=g.model||PV[p].m,u,h={"Content-Type":"application/json"},b,r,d;
 if(p==="anthropic"){u="https://api.anthropic.com/v1/messages";h["x-api-key"]=g.key;h["anthropic-version"]="2023-06-01";h["anthropic-dangerous-direct-browser-access"]="true";b={model:mod,max_tokens:2500,messages:m}}
 else if(p==="openai"){u="https://api.openai.com/v1/chat/completions";h.Authorization="Bearer "+g.key;b={model:mod,messages:m}}
 else{u="https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(mod)+":generateContent";h["x-goog-api-key"]=g.key;b={contents:m.map(function(x){return{role:x.role==="user"?"user":"model",parts:[{text:x.content}]}})}}
 r=await fetch(u,{method:"POST",headers:h,body:JSON.stringify(b)});d=await r.json().catch(function(){return{}});
 if(!r.ok)throw{message:(d.error&&(d.error.message||JSON.stringify(d.error)))||("HTTP "+r.status)};
 return p==="anthropic"?d.content.map(function(x){return x.text||""}).join(""):p==="openai"?d.choices[0].message.content:d.candidates[0].content.parts.map(function(x){return x.text||""}).join("")}
async function ask(input,cb){var g=getCfg(),m=typeof input==="string"?[{role:"user",content:input}]:input;
 if(g.key){var t=await api(g,m);cb(t);return{text:t}}
 var s=window.claude?await window.claude.use("sample"):null;
 if(!s)throw{code:"no_key",message:"No AI account linked yet. Open the Settings tab and add your API key."};
 return await s(input,{cache:false,onText:function(o){cb(o.text)}})}
function claudeSettings(){var c=$("tool");
 c.innerHTML='<h2>Settings</h2><p>This page is running inside claude.ai, so every tool uses your own Claude account automatically. No API key is needed.</p><div class="row"><button class="btn" id="s_t">Test connection</button></div><div class="note" id="s_x">Press Test connection to check that Claude is available for this page.</div><p class="note">Keys for the Anthropic API, OpenAI or Gemini cannot be used on this page, because claude.ai pages are not allowed to contact other services. To use those keys, host the three-file version (index.html, style.css, app.js) on your own site, where this tab shows the key form.</p>';
 $("s_t").onclick=async function(){$("s_x").textContent="Testing\u2026";
  try{var r=await ask("Reply with the single word OK.",function(){});$("s_x").textContent="Connected. Claude replied: "+r.text.slice(0,40)}
  catch(e){$("s_x").textContent=e&&e.code==="not_granted"?"Permission was declined. Reload the page and allow it.":"Test failed: "+((e&&e.message)||"unknown error")}}}
function settings(){$("resCard").classList.add("hide");msgs=[];if(window.claude){claudeSettings();return}var c=$("tool"),g=getCfg();
 c.innerHTML='<h2>Settings</h2><p>Link your own AI account. Your key is kept in this browser and sent only to the provider you choose. Never share a page or screen where it is visible.</p><label for="s_p">AI provider</label><select id="s_p"></select><label for="s_k">API key</label><input id="s_k" type="password" autocomplete="off" placeholder="Paste your API key"><label for="s_m">Model (optional)</label><input id="s_m"><label style="display:flex;gap:8px;align-items:center;font-weight:400"><input id="s_r" type="checkbox" style="width:auto"> Remember on this device</label><div class="row"><button class="btn" id="s_s">Save</button><button class="btn ghost" id="s_t">Test connection</button><button class="btn ghost" id="s_c">Remove key</button></div><div class="note" id="s_x"></div>';
 var sel=$("s_p");Object.keys(PV).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=PV[k].n;sel.appendChild(o)});
 sel.value=g.provider||"anthropic";$("s_k").value=g.key||"";$("s_m").value=g.model||"";$("s_m").placeholder=PV[sel.value].m;
 try{$("s_r").checked=!!localStorage.getItem("spl_cfg")}catch(e){}
 function stat(t){$("s_x").textContent=t}
 stat(g.key?"A key is saved for "+PV[g.provider||"anthropic"].n+".":window.claude?"No key saved. Inside claude.ai the tools use your Claude account automatically.":"No key saved yet.");
 sel.onchange=function(){$("s_m").placeholder=PV[sel.value].m;$("s_m").value=""};
 function save(){var k=$("s_k").value.trim();saveCfg({provider:sel.value,key:k,model:$("s_m").value.trim()},$("s_r").checked);return k}
 $("s_s").onclick=function(){stat(save()?"Saved.":"Enter an API key first.")};
 $("s_c").onclick=function(){saveCfg({},false);$("s_k").value="";stat("Key removed.")};
 $("s_t").onclick=async function(){if(!save()){stat("Enter an API key first.");return}stat("Testing\u2026");
  try{var r=await ask("Reply with the single word OK.",function(){});stat("Connected. The provider replied: "+r.text.slice(0,40))}
  catch(e){stat("Test failed: "+((e&&e.message)||"unknown error")+". Check the key, model name and your network.")}}}
async function run(){var x=T[cur],v=vals();for(var i=0;i<x.f.length;i++){if(!v[x.f[i][0]]&&!(x.f[i][1].indexOf("optional")>-1)){$("f_"+x.f[i][0]).focus();return}}
 var prompt=x.p(v)+ctx();$("resCard").classList.remove("hide");$("chat").classList.add("hide");$("chatIn").classList.add("hide");$("resActions").textContent="";var out=$("out");out.textContent="Thinking\u2026";$("run").disabled=true;
 try{if(x.chat){msgs=[{role:"user",content:prompt}];$("chat").classList.remove("hide");out.textContent="";var r=await ask(msgs,function(t){draw(t)});msgs.push({role:"assistant",content:r.text});draw();$("chatIn").classList.remove("hide")}
 else{var r2=await ask(prompt,function(t){out.textContent=t});out.textContent=r2.text;var b=document.createElement("button");b.className="btn ghost";b.textContent="Copy";b.onclick=function(){try{navigator.clipboard.writeText(out.textContent);b.textContent="Copied"}catch(e){b.textContent="Select text to copy"}};$("resActions").appendChild(b)}}
 catch(e){err(e)}$("run").disabled=false}
function draw(live){var c=$("chat");c.textContent="";msgs.slice(1).forEach(function(m){bub(c,m)});if(live)bub(c,{role:"assistant",content:live});else if(msgs.length===1){}
 if(msgs.length===1&&!live)return}
function bub(c,m){var d=document.createElement("div");d.className="b "+(m.role==="user"?"me":"ai");d.textContent=m.content;c.appendChild(d)}
async function turn(text){if(busy)return;busy=true;$("send").disabled=true;msgs.push({role:"user",content:text});
 try{var r=await ask(msgs,function(t){var c=$("chat");c.textContent="";msgs.slice(1).forEach(function(m){bub(c,m)});bub(c,{role:"assistant",content:t})});msgs.push({role:"assistant",content:r.text});draw()}
 catch(e){msgs.pop();err(e)}busy=false;$("send").disabled=false}
function init(){try{$("offer").value=localStorage.getItem("spl_offer")||""}catch(e){}
 $("send").onclick=function(){var t=$("reply").value.trim();if(!t)return;$("reply").value="";turn(t)};
 $("endChat").onclick=function(){turn("Stop the role-play. As a sales coach, give me honest feedback on how I handled that call: what worked, what to fix, and a better answer to my weakest moment.")};
 nav();form()}
init();
