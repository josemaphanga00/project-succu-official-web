(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  $("#year").textContent=new Date().getFullYear();

  /* mobile nav */
  var btn=$(".menu-btn"), nav=$("#site-nav");
  function setNav(open){nav.classList.toggle("is-open",open);btn.setAttribute("aria-expanded",open);btn.setAttribute("aria-label",open?"Close menu":"Open menu");document.documentElement.classList.toggle("menu-open",open);$("main").inert=open;$(".footer").inert=open;if(open&&!reduce.matches)$$("[data-ndecode]").forEach(function(el,i){decode(el,200+i*320)})}
  btn.addEventListener("click",function(){setNav(!nav.classList.contains("is-open"))});
  nav.addEventListener("click",function(e){if(e.target.closest("a"))setNav(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("is-open")){setNav(false);btn.focus()}});

  /* active nav link */
  var links={};$$(".nav ul a").forEach(function(a){links[a.getAttribute("href").slice(1)]=a});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].removeAttribute("aria-current")});var l=links[e.target.id];if(l)l.setAttribute("aria-current","true")}
    })},{rootMargin:"-45% 0px -50% 0px"});
    ["top","services","work","about","contact"].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
  }

  /* work tabs */
  var tabs=$$(".tab");
  function selectTab(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute("aria-controls")).hidden=!on});if(focus)t.focus()}
  tabs.forEach(function(t,i){
    t.addEventListener("click",function(){selectTab(t)});
    t.addEventListener("keydown",function(e){
      var n=e.key==="ArrowRight"?i+1:e.key==="ArrowLeft"?i-1:e.key==="Home"?0:e.key==="End"?tabs.length-1:null;
      if(n===null)return;e.preventDefault();selectTab(tabs[(n+tabs.length)%tabs.length],true);
    });
  });

  /* hero: reactive code reveal */
  var hero=$("#top"), layer=$(".hero__code"), pre=$("#code-field");
  var snippets=[
    "const experience = createDigitalSolution();",
    "function buildWithPurpose(brief) { return design(brief).then(build); }",
    "<section class=\"digital-experience\">",
    "SELECT * FROM projects WHERE quality = 'exceptional';",
    "return innovation + execution;",
    "export const studio = { name: 'project_succulent', focus: ['design', 'build'] };",
    "@media (min-width: 860px) { .layout { display: grid; } }",
    "if (!understood(problem)) { keepAsking(); }",
    "<main id=\"main\" class=\"calm-terminal\">",
    "await Promise.all([design(), engineer()]);",
    "const precision = measure(twice) && cut(once);",
    "import { intention } from './craft';",
    ".prompt::after { content: '_'; animation: blink 1.4s steps(1) infinite; }",
    "git commit -m \"ship: launch client site\"",
    "<a class=\"link\" href=\"#contact\">start</a>"
  ];
  var kw=/\b(const|function|return|await|import|from|export|if|SELECT|FROM|WHERE)\b/g;
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  function build(){
    var w=hero.clientWidth,h=hero.clientHeight,cols=Math.ceil(w/6.6)+12,rows=Math.ceil(h/22)+1,out=[];
    for(var r=0;r<rows;r++){
      var line="",i=r*3+(r%4);
      line+=new Array((r%3)*2+1).join(" ");
      while(line.length<cols){line+=snippets[i%snippets.length]+"      ";i+=5}
      out.push(esc(line.slice(0,cols)).replace(kw,'<span class="k">$1</span>'));
    }
    pre.innerHTML=out.join("\n");
  }
  var rt;function rebuild(){clearTimeout(rt);rt=setTimeout(build,150)}
  build();addEventListener("resize",rebuild);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);

  var fine=matchMedia("(hover:hover) and (pointer:fine)"), reduce=matchMedia("(prefers-reduced-motion:reduce)");
  var tx=0,ty=0,x=0,y=0,raf=0,seen=false;
  function paint(){layer.style.setProperty("--x",x.toFixed(1)+"px");layer.style.setProperty("--y",y.toFixed(1)+"px")}
  function tick(){x+=(tx-x)*.16;y+=(ty-y)*.16;paint();raf=(Math.abs(tx-x)>.4||Math.abs(ty-y)>.4)?requestAnimationFrame(tick):0}
  function onMove(e){
    if(e.pointerType==="touch")return;
    var r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;
    if(!seen){x=tx;y=ty;seen=true;paint();layer.classList.add("is-live")}
    if(!raf)raf=requestAnimationFrame(tick);
  }
  function onLeave(){layer.classList.remove("is-live");seen=false}
  function mode(){
    var live=fine.matches&&!reduce.matches;
    hero.classList.toggle("is-static",!live);
    hero.removeEventListener("pointermove",onMove);hero.removeEventListener("pointerleave",onLeave);
    layer.classList.remove("is-live");layer.style.removeProperty("--x");layer.style.removeProperty("--y");
    if(live){hero.addEventListener("pointermove",onMove,{passive:true});hero.addEventListener("pointerleave",onLeave)}
  }
  mode();fine.addEventListener("change",mode);reduce.addEventListener("change",mode);

  /* hero: headline decodes from code glyphs into words, once, on landing */
  function decode(el,delay){
    var text=el.dataset.t||(el.dataset.t=el.textContent),tok=(el._k=(el._k||0)+1),chars=Array.from(text),pool="{}[]()<>/\\;:=+-_*#&01",rnd=function(){return pool.charAt(Math.floor(Math.random()*pool.length))};
    var wrap=document.createElement("span");wrap.setAttribute("aria-hidden","true");
    var n=chars.length,st=[],en=[],nx=[],sp=chars.map(function(c,i){
      var e=document.createElement("span");e.textContent=c===" "?" ":rnd();if(c!==" ")e.className="dc";wrap.appendChild(e);
      st[i]=delay+i*9+Math.random()*60;en[i]=st[i]+130+Math.random()*100;nx[i]=0;return e});
    el.setAttribute("aria-label",text);el.textContent="";el.appendChild(wrap);el.style.visibility="visible";
    var t0=performance.now(),last=en.reduce(function(a,b){return Math.max(a,b)},0);
    (function frame(now){
      if(el._k!==tok)return;
      var t=now-t0,done=true;
      for(var i=0;i<n;i++){
        var c=chars[i];if(c===" ")continue;
        if(t>=en[i]){if(sp[i].className){sp[i].textContent=c;sp[i].className=""}}
        else{done=false;if(t>=st[i]&&t>=nx[i]){sp[i].textContent=rnd();nx[i]=t+80}}
      }
      if(t<last+30&&!done)requestAnimationFrame(frame);
      else{el.textContent=text;el.removeAttribute("aria-label")}
    })(t0);
  }
  var decodeEls=$$("[data-decode]");
  if(document.documentElement.classList.contains("js")){
    var go=function(){decodeEls.forEach(function(el,i){try{decode(el,i*240)}catch(e){el.style.visibility="visible"}})};
    var ready=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(function(r){setTimeout(r,450)})]):Promise.resolve();
    ready.then(go);
  }

  /* project explorer */
  var modal=$("#project-modal"),projects=$$(".project"),cur=0,modalT=0;
  function pad2(n){return n<10?"0"+n:""+n}
  function fill(i){
    var a=projects[i];
    $("#pm-plate").innerHTML="";$("#pm-plate").appendChild($(".canvas",a).cloneNode(true));
    $("#pm-title").textContent=$("h3",a).textContent;
    $("#pm-type").textContent=$(".project__type",a).textContent;
    $("#pm-ind").textContent=$(".project__type",a).textContent;
    $("#pm-desc").textContent=$(".project__desc",a).textContent;
    $("#pm-count").textContent="// "+pad2(i+1)+" of "+pad2(projects.length);
    var l=$(".project__link",a),lk=$("#pm-link");
    if(l){lk.href=l.href;lk.hidden=false}else{lk.hidden=true;lk.removeAttribute("href")}
    modal.classList.remove("play");void modal.offsetWidth;requestAnimationFrame(function(){modal.classList.add("play")});
  }
  function openAt(i){
    cur=i;fill(i);
    if(!modal.open){modal.showModal();document.documentElement.classList.add("modal-open");requestAnimationFrame(function(){modal.classList.add("open")})}
  }
  function closeModal(){
    if(!modal.open)return;clearTimeout(modalT);modal.classList.remove("open");
    var done=function(){modal.close();modal.classList.remove("play");document.documentElement.classList.remove("modal-open")};
    if(reduce.matches)done();else modalT=setTimeout(done,280);
  }
  projects.forEach(function(a,i){
    $(".explore",a).addEventListener("click",function(e){e.stopPropagation();openAt(i)});
    a.addEventListener("click",function(e){if(e.target.closest("a,button"))return;openAt(i);});
  });
  $("#pm-close").addEventListener("click",closeModal);
  $("#pm-next").addEventListener("click",function(){openAt((cur+1)%projects.length)});
  $("#pm-prev").addEventListener("click",function(){openAt((cur-1+projects.length)%projects.length)});
  modal.addEventListener("cancel",function(e){e.preventDefault();closeModal()});
  modal.addEventListener("click",function(e){if(e.target===modal)closeModal()});
  modal.addEventListener("keydown",function(e){
    if(e.key==="ArrowRight"){openAt((cur+1)%projects.length)}
    else if(e.key==="ArrowLeft"){openAt((cur-1+projects.length)%projects.length)}
  });

  /* scroll reveals (skipped entirely when motion is reduced or JS fails) */
  if(document.documentElement.classList.contains("js")){
    var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");(e.target.__c||[]).forEach(function(c){c.classList.add("in")});rio.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
    $$(".rv,.rv-clip,.rv-label,.rvg").forEach(function(el){
      if(el.classList.contains("rv-clip")){var h=el.parentNode;(h.__c=h.__c||[]).push(el);rio.observe(h)}else rio.observe(el)});
    window.__rv=1;
  }

  /* project plates: a crosshair snaps to the grid and reads out Cartesian coordinates */
  if(fine.matches&&!reduce.matches){
    $$(".plate").forEach(function(p){
      var xy=$(".plate__xy",p),ptr=$(".ptr",p),raf=0,ex=0,ey=0;
      p.addEventListener("pointermove",function(e){
        ex=e.clientX;ey=e.clientY;
        if(raf)return;
        raf=requestAnimationFrame(function(){
          raf=0;var r=p.getBoundingClientRect(),
          u=Math.round((ex-r.left)/r.width*40-8),v=Math.round((ey-r.top)/r.height*26-1);
          ptr.setAttribute("transform","translate("+u+" "+v+")");
          xy.textContent="x:"+(u-12)+" y:"+(12-v);
        });
      },{passive:true});
    });
  }

  /* signature detail: a terminal prompt resolves into a coordinate mark */
  var mkEl=$("#mark");
  if(mkEl){
    var mkA=$("#mk-a"),mkB=$("#mk-b"),mkC=$("#mk-c"),m=0,mraf=0;
    var S={a:[5,7,11,12,5,17],b:[13,17,19,17]},E={a:[12,5,12,12,12,19],b:[5,12,19,12]};
    var mix=function(a,b,t){return a.map(function(v,i){return +(v+(b[i]-v)*t).toFixed(2)})};
    var drawMark=function(t){var a=mix(S.a,E.a,t),b=mix(S.b,E.b,t);
      mkA.setAttribute("d","M"+a[0]+" "+a[1]+"L"+a[2]+" "+a[3]+"L"+a[4]+" "+a[5]);
      mkB.setAttribute("d","M"+b[0]+" "+b[1]+"L"+b[2]+" "+b[3]);mkC.setAttribute("opacity",t.toFixed(2))};
    var moveMark=function(to,dur){
      cancelAnimationFrame(mraf);var from=m,t0=performance.now();
      if(reduce.matches){m=to;drawMark(m);return}
      (function step(now){var p=Math.min(1,(now-t0)/dur),k=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;m=from+(to-from)*k;drawMark(m);if(p<1)mraf=requestAnimationFrame(step)})(t0);
    };
    var mio=new IntersectionObserver(function(es){if(es[0].isIntersecting){mio.disconnect();setTimeout(function(){moveMark(1,800)},reduce.matches?0:550)}},{threshold:1});
    mio.observe(mkEl);
    if(fine.matches){var lab=mkEl.parentNode;
      lab.addEventListener("pointerenter",function(){if(m>.5)moveMark(0,450)});
      lab.addEventListener("pointerleave",function(){if(m<.5&&m>=0)moveMark(1,450)});}
  }

  /* thank-you terminal, drawn on the Cartesian plane */
  var ty=$("#thanks"),tyStage=$(".ty__stage",ty),tyWin=$(".ty__win",ty),tyBody=$(".ty__lines",ty),tyT=[],tyTimer=0,tyLines=[];
  function tyClear(){tyT.forEach(clearTimeout);tyT=[]}
  function tyLayout(){
    var w=tyStage.clientWidth,W=Math.max(240,Math.min(528,Math.floor((w-32)/48)*48));
    tyWin.style.width=W+"px";tyWin.style.height="auto";tyBody.innerHTML="";
    tyLines.forEach(function(l){var p=document.createElement("p");p.className="tl "+(l.cls||"");p.textContent=l.text;tyBody.appendChild(p)});
    var H=Math.ceil(tyWin.offsetHeight/48)*48,SH=H+144,x=W/2,y=H/2;
    tyWin.style.height=H+"px";tyStage.style.height=SH+"px";
    var plane=$(".ty__plane",ty);plane.setAttribute("viewBox",(-w/2)+" "+(-SH/2)+" "+w+" "+SH);plane.setAttribute("width",w);plane.setAttribute("height",SH);
    $("#ty-frame").setAttribute("d","M"+(-x)+" "+(-y)+"H"+x+"V"+y+"H"+(-x)+"Z");
    $("#ty-bar").setAttribute("d","M"+(-x)+" "+(-y+48)+"H"+x);
    $("#ty-ax").setAttribute("d","M"+(-w/2)+" 0H"+(w/2));
    $("#ty-ay").setAttribute("d","M0 "+(-SH/2)+"V"+(SH/2));
    var cs=[[-x,-y,"start"],[x,-y,"end"],[x,y,"end"],[-x,y,"start"]];
    $$(".ty__node",ty).forEach(function(n,i){var c=cs[i],t=$("text",n);
      n.setAttribute("transform","translate("+c[0]+" "+c[1]+")");
      t.textContent="("+(c[0]/24)+","+(-c[1]/24)+")";t.setAttribute("text-anchor",c[2]);t.setAttribute("y",i<2?-9:18);t.setAttribute("x",i%3===0?0:0);
    });
  }
  function tyFinish(){
    tyClear();var ps=$$(".tl",tyBody);
    ps.forEach(function(p,i){p.textContent=tyLines[i].text});
    $$(".cur",tyBody).forEach(function(c){c.remove()});
    var c=document.createElement("span");c.className="cur";ps[ps.length-1].appendChild(c);
  }
  function tyType(){
    var ps=$$(".tl",tyBody),i=0,cur=document.createElement("span");cur.className="cur";
    ps.forEach(function(p){p.textContent=""});
    (function next(){
      if(i>=ps.length)return;
      var p=ps[i],l=tyLines[i],node=document.createTextNode(""),j=0,speed=l.fast?7:15;
      p.appendChild(node);p.appendChild(cur);
      (function ch(){
        if(j<=l.text.length){node.nodeValue=l.text.slice(0,j++);tyT.push(setTimeout(ch,speed))}
        else{i++;if(i<ps.length)tyT.push(setTimeout(next,l.pause||110))}
      })();
    })();
  }
  function showThanks(d,preview){
    var first=(d.name||"").trim().split(/\s+/)[0].slice(0,24);
    tyLines=[
      {text:"$ project_succulent --enquiry",cls:"tl--dim",fast:1},
      {text:"[ok] enquiry received",cls:"tl--ok",fast:1,pause:200},
      {text:"Thank you, "+first+".",cls:"tl--big",pause:200},
      {text:"We'll review your details and send you a quote."},
      {text:"// reply goes to "+d.email,cls:"tl--dim"}
    ];
    if(preview)tyLines.push({text:"// preview: this form isn't connected to an inbox yet",cls:"tl--dim"});
    tyClear();clearTimeout(tyTimer);ty.classList.remove("open","go");
    if(!ty.open){ty.showModal();document.documentElement.classList.add("modal-open")}
    tyLayout();
    requestAnimationFrame(function(){ty.classList.add("open");requestAnimationFrame(function(){
      ty.classList.add("go");
      if(reduce.matches)tyFinish();else{$$(".tl",tyBody).forEach(function(p){p.textContent=""});tyT.push(setTimeout(tyType,1150))}
    })});
    $(".ty__close",ty).focus({preventScroll:true});
  }
  function closeThanks(){
    if(!ty.open)return;tyClear();ty.classList.remove("open");
    var done=function(){ty.close();ty.classList.remove("go");document.documentElement.classList.remove("modal-open")};
    if(reduce.matches)done();else tyTimer=setTimeout(done,280);
  }
  $(".ty__close",ty).addEventListener("click",closeThanks);
  ty.addEventListener("cancel",function(e){e.preventDefault();closeThanks()});
  ty.addEventListener("click",function(e){if(e.target===ty)closeThanks();else if(e.target.closest(".ty__win"))tyFinish()});

  /* enquiry form */
  var form=$("#enquiry"), status=$("#form-status");
  function say(msg,state){status.textContent=msg;status.dataset.state=state||""}
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var d=Object.fromEntries(new FormData(form).entries());
    if(d.website)return;
    if(!d.name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||!d.message.trim()){say("Add your name, a valid email and a few words about the project.","error");return}
    if(d.phone&&!/^[+()\d\s-]{7,}$/.test(d.phone.trim())){say("Check your phone number. Use digits, spaces, + or -.","error");return}
    var url=form.dataset.endpoint;
    if(!url){say("");form.reset();showThanks(d,true);return}
    say("Sending…");
    fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:d.name,email:d.email,phone:d.phone||"",message:d.message})})
      .then(function(r){if(!r.ok)throw 0;form.reset();say("");showThanks(d,false)})
      .catch(function(){say("Couldn't send your message. Please try again.","error")});
  });
})();
