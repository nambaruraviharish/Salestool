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
function nav(){var h=$("nav");h.textContent="";T.forEach(function(x,i){var b=document.createElement("button");b.textContent=(i+1)+". "+x.n;b.className=i===cur?"on":"";b.onclick=function(){cur=i;nav();form()};h.appendChild(b)})}
function form(){var x=T[cur],c=$("tool");c.textContent="";var h=document.createElement("h2");h.textContent=x.t;c.appendChild(h);var p=document.createElement("p");p.textContent=x.d;c.appendChild(p);
 x.f.forEach(function(f){var l=document.createElement("label");l.textContent=f[1];l.htmlFor="f_"+f[0];c.appendChild(l);var e=document.createElement(f[3]?"textarea":"input");e.id="f_"+f[0];e.placeholder=f[2];if(f[3])e.style.minHeight="160px";c.appendChild(e)});
 var r=document.createElement("div");r.className="row";var b=document.createElement("button");b.className="btn";b.id="run";b.textContent=x.chat?"Start rehearsal":"Run";b.onclick=run;r.appendChild(b);c.appendChild(r);
 $("resCard").classList.add("hide");msgs=[]}
function vals(){var v={};T[cur].f.forEach(function(f){v[f[0]]=$("f_"+f[0]).value.trim()});return v}
function ctx(){var o=$("offer").value.trim();try{localStorage.setItem("spl_offer",o)}catch(e){}return o?"\n\nContext about me and what I sell: "+o:""}
function err(e){var m=e&&e.code==="not_granted"?"Permission to use Claude was declined. Reload and allow it to continue.":e&&e.code==="rate_limited"?"Too many requests. Wait a moment and try again.":"Something went wrong"+(e&&e.message?": "+e.message:".");$("out").textContent=m}
async function ask(input,cb){var s=window.claude?await window.claude.use("sample"):null;if(!s)throw{message:"Claude is not available in this view."};return await s(input,{cache:false,onText:function(o){cb(o.text)}})}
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
