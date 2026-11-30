---
layout: post
title: "How Antigravity Autonomously Solved 1989 Prince of Persia"
date: 2026-11-30 12:00:00 -0800
tags: antigravity gemini decisions-api sdlpop agents
---

*Prince of Persia (1989)* runs at `12` Hz (`83` ms/tick) and drops an unarmed player into a multi-room dungeon of pits, spikes, timed gates, potions, and guards. By letting **Antigravity** autonomously design, test, debug, and iterate on an agent powered by the **Gemini Decisions API (`gemini-decision-1`, `0` output tokens)**, it figured out how to clear **both Level 1 and Level 2 with `0` deaths**—hitting **3-of-3 consecutive clears on Level 1 (`7`–`18` API calls, `83`–`115` steps)** and clearing **Level 2 in `77` steps, `7` API calls, and `5` guards defeated**—with zero hardcoded routes, zero map spoilers, and no vision model.

---

## How Antigravity Figured It Out

Instead of hand-crafting a solver, Antigravity ran live episodes against stock `SDLPoP`, inspected failure telemetry, built `182` offline unit tests, and converged on a clean separation between **strategic room-level decisions** and **local `12` Hz physics**:

- **Live `10×3` State Readout (`~56` ms):** Rather than waiting `~418` ms per raw frame and guessing edges from pixels, the controller reads the active room's `10×3` tile grid, character coordinates, and potion types directly from the running game.
- **Commit-Per-Room Decisions (`gemini-decision-1`, `0` output tokens):** Early runs gave the model `16` micro-actions per step (`~150` API calls/level), where small per-step errors compounded into `2`–`5` deaths. Antigravity narrowed the model's choice space to only the `2`–`5` reachable room-level goals (`GO_LEFT`, `GO_RIGHT`, `GO_UP`, `GO_DOWN`, `PRESS_BUTTON`, `PICKUP_SWORD`, `DRINK_POTION`, `FIGHT_GUARD`, `ENTER_EXIT_DOOR`) and committed to each chosen goal until the room or objective changed—cutting cloud decisions by **>85%** down to `7`–`18` calls per level.
- **30-Tile `RoomNavigator`:** Sees only the current room's `30` tiles and executes exact `12` Hz motor skills (`walk_to`, `standing_jump`, `running_jump`, `climb_ledge`, `safe_hang_drop`, `drink_potion`, `fight_guard`).
- **Self-Learned `FogOfWarMap`:** Starts completely empty (`{}`) on a new level and persists discovered room layouts, switches, gates, landmarks, and fatal pits across restarts—just like a human player remembering rooms they already explored.

---

## The Map the Agent Built on Its Own

Starting with zero knowledge in Room `1`, the Prince dropped into Room `2`, explored west across spike pits and timed gates to locate the Sword in Room `15`, backed out of a spiked dead-end in Room `14` after a single visit, and retraced its own discovered graph east to defeat the Guard in Room `3` and open the Exit Door in Room `9`:

<div id="pop-l1-map" style="border:1px solid #334155;border-radius:12px;padding:16px;background:#0f172a;color:#e2e8f0;font-family:system-ui,-apple-system,sans-serif;margin:1.25rem 0;">
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
    <strong style="font-size:14px;">Self-Discovered Level 1 Fog-of-War Map (Click any room)</strong>
    <div id="pop-phases" style="display:flex;gap:6px;flex-wrap:wrap;"></div>
  </div>
  <svg id="pop-svg" viewBox="0 0 900 225" style="width:100%;height:auto;display:block;background:#020617;border-radius:8px;border:1px solid #1e293b;">
    <line x1="650" y1="38" x2="650" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="650" y1="110" x2="550" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="550" y1="110" x2="450" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="450" y1="110" x2="350" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="350" y1="110" x2="250" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="250" y1="110" x2="150" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="150" y1="110" x2="50" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="350" y1="110" x2="350" y2="182" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 3" opacity="0.9"/>
    <line x1="650" y1="110" x2="750" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <line x1="750" y1="110" x2="850" y2="110" stroke="#38bdf8" stroke-width="3" opacity="0.9"/>
    <g><rect x="607" y="12" width="86" height="52" rx="8" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/><text x="650" y="35" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 1</text><text x="650" y="53" text-anchor="middle" fill="#3b82f6" font-size="12">Start</text></g>
    <g><rect x="607" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#6366f1" stroke-width="2"/><text x="650" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 2</text><text x="650" y="125" text-anchor="middle" fill="#6366f1" font-size="12">Hub</text></g>
    <g><rect x="507" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="2"/><text x="550" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 6</text><text x="550" y="125" text-anchor="middle" fill="#ef4444" font-size="12">Spikes</text></g>
    <g><rect x="407" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="450" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 8</text><text x="450" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Timed Gate</text></g>
    <g><rect x="307" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="350" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 7</text><text x="350" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Gate Hub</text></g>
    <g><rect x="307" y="156" width="86" height="52" rx="8" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><text x="350" y="179" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 14</text><text x="350" y="197" text-anchor="middle" fill="#94a3b8" font-size="12">Dead-End</text></g>
    <g><rect x="207" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="250" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 20</text><text x="250" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Switches</text></g>
    <g><rect x="107" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="150" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 12</text><text x="150" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Gate</text></g>
    <g><rect x="7" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="3"/><text x="50" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 15</text><text x="50" y="125" text-anchor="middle" fill="#10b981" font-size="12">Sword!</text></g>
    <g><rect x="707" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="2"/><text x="750" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 3</text><text x="750" y="125" text-anchor="middle" fill="#ec4899" font-size="12">Guard</text></g>
    <g><rect x="807" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#a855f7" stroke-width="2"/><text x="850" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Room 9</text><text x="850" y="125" text-anchor="middle" fill="#a855f7" font-size="12">Exit!</text></g>
  </svg>
  <div id="pop-insp" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;padding:10px 12px;background:#020617;border-radius:8px;border:1px solid #1e293b;">
    <div style="flex:1 1 260px;">
      <div id="pop-title" style="font-weight:600;font-size:14px;">Room 15 — Sword! (10 visits)</div>
      <div id="pop-desc" style="font-size:12px;color:#94a3b8;margin-top:4px;">Picked up Sword (0 -> 1), then retraced east.</div>
    </div>
    <div id="pop-grid" style="display:grid;grid-template-columns:repeat(10,20px);gap:3px;"></div>
  </div>
</div>
<script>
(function(){
  const R={1:{x:600,y:12,t:"Start",v:5,c:"#3b82f6",p:["all","w"],d:"Drop through pit to Room 2.",g:["___.....WW","TT.P_WWWWW","WWWWDP_..W"]},2:{x:600,y:84,t:"Hub",v:6,c:"#6366f1",p:["all","w","e"],d:"Crossroads: west to Sword, east to Guard.",g:["__WWWW__WW","T.PT.PD.P.","WWWWWWWWWW"]},6:{x:500,y:84,t:"Spikes",v:8,c:"#ef4444",p:["all","w","e"],d:"Jump 1-tile spike pit and hit switch (0,2).",g:["T.B_P..T.P","WWW_WWWWWW","WWWssWWWWW"]},8:{x:400,y:84,t:"Timed Gate",v:18,c:"#f59e0b",p:["all","w","e"],d:"Hang-drop, hit switch (1,7), cross gate left.",g:["______B..O","TT.__.PB.W","WWW__WWWWW"]},7:{x:300,y:84,t:"Gate Hub",v:24,c:"#f59e0b",p:["all","w","s","e"],d:"Multi-level junction with loose floor and drop to 14.",g:["__B.P_LPTO","T.P.P__WWW","WWW_PD.P.W"]},14:{x:300,y:156,t:"Dead-End",v:1,c:"#94a3b8",p:["all","s"],d:"Spiked dead-end visited once; climbed back to 7.",g:["WWWDP+T__W","WWWWWWP__W","WWWWWWWssP"]},20:{x:200,y:84,t:"Switches",v:33,c:"#f59e0b",p:["all","w","s","e"],d:"Switches (1,4) & (1,7) open the gate west.",g:["__________","T.T.bL.B..","WWWWW_WWWW"]},12:{x:100,y:84,t:"Gate",v:29,c:"#f59e0b",p:["all","w","s","e"],d:"Spike pit + switch (0,3) into the Sword room.",g:[".__B__.P.O","PDDW__WWWW","WWWWs_WWWW"]},15:{x:0,y:84,t:"Sword!",v:10,c:"#10b981",p:["all","s"],d:"Picked up Sword (0 -> 1), then retraced east.",g:["P____P....","P____PTT.P","W..XDP_WWW"]},3:{x:700,y:84,t:"Guard",v:3,c:"#ec4899",p:["all","e"],d:"Defeated Guard at (1,4) with 0 deaths.",g:["WWWWWWWWWW","P..T.T...P","WWWWWWWWWW"]},9:{x:800,y:84,t:"Exit!",v:8,c:"#a855f7",p:["all","e"],d:"Switch (0,0) opened Exit Door (1,3) -> Level 2.",g:["B________W","P.TEET...W","WWWWWWWWWW"]}};
  const E=[[1,2,["all","w"]],[2,6,["all","w","e"]],[6,8,["all","w","e"]],[8,7,["all","w","e"]],[7,20,["all","w","s","e"]],[20,12,["all","w","s","e"]],[12,15,["all","s"]],[7,14,["all","s"]],[2,3,["all","e"]],[3,9,["all","e"]]];
  const P=[["all","Full Run"],["w","1. West"],["s","2. Sword"],["e","3. Guard -> Exit"]];
  const W=86,H=52; let sel=15,ph="all";
  const svg=document.getElementById("pop-svg"),phBox=document.getElementById("pop-phases");
  function col(ch){return ch==="W"?["#334155","#cbd5e1"]:ch==="s"?["#450a0a","#f87171"]:(ch==="B"||ch==="b")?["#451a03","#fbbf24"]:ch==="O"?["#064e3b","#34d399"]:ch==="E"?["#3b0764","#c084fc"]:ch==="_"?["#0c4a6e","#38bdf8"]:ch==="X"?["#065f46","#34d399","S"]:["#1e293b","#94a3b8",ch==="."?"·":ch];}
  function draw(){
    svg.innerHTML="";
    E.forEach(([a,b,ps])=>{const on=ps.includes(ph),l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("x1",R[a].x+W/2+7);l.setAttribute("y1",R[a].y+H/2);l.setAttribute("x2",R[b].x+W/2+7);l.setAttribute("y2",R[b].y+H/2);l.setAttribute("stroke",on?"#38bdf8":"#334155");l.setAttribute("stroke-width",on?3:1.5);if(a===7&&b===14)l.setAttribute("stroke-dasharray","4 3");l.setAttribute("opacity",on?0.9:0.3);svg.appendChild(l);});
    Object.entries(R).forEach(([k,r])=>{const id=+k,on=r.p.includes(ph),g=document.createElementNS("http://www.w3.org/2000/svg","g");g.style.cursor="pointer";g.setAttribute("opacity",on?1:0.28);g.onclick=()=>{sel=id;draw();insp();};
      const bx=document.createElementNS("http://www.w3.org/2000/svg","rect");bx.setAttribute("x",r.x+7);bx.setAttribute("y",r.y);bx.setAttribute("width",W);bx.setAttribute("height",H);bx.setAttribute("rx",8);bx.setAttribute("fill","#0f172a");bx.setAttribute("stroke",id===sel?r.c:"#334155");bx.setAttribute("stroke-width",id===sel?3:1.5);g.appendChild(bx);
      const t1=document.createElementNS("http://www.w3.org/2000/svg","text");t1.setAttribute("x",r.x+7+W/2);t1.setAttribute("y",r.y+23);t1.setAttribute("text-anchor","middle");t1.setAttribute("fill","#f8fafc");t1.setAttribute("font-size",12);t1.setAttribute("font-weight",600);t1.textContent="Room "+id;g.appendChild(t1);
      const t2=document.createElementNS("http://www.w3.org/2000/svg","text");t2.setAttribute("x",r.x+7+W/2);t2.setAttribute("y",r.y+41);t2.setAttribute("text-anchor","middle");t2.setAttribute("fill",r.c);t2.setAttribute("font-size",12);t2.textContent=r.t;g.appendChild(t2);svg.appendChild(g);});
  }
  function insp(){
    const r=R[sel];document.getElementById("pop-title").textContent="Room "+sel+" — "+r.t+" ("+r.v+" visits)";document.getElementById("pop-desc").textContent=r.d;
    const gr=document.getElementById("pop-grid");gr.innerHTML="";
    r.g.forEach(row=>{for(const ch of row){const [bg,fg,lb]=col(ch),d=document.createElement("div");d.style.cssText="width:20px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:3px;font-size:12px;font-weight:600;background:"+bg+";color:"+fg;d.textContent=lb||ch;gr.appendChild(d);}});
  }
  P.forEach(([id,lb])=>{const b=document.createElement("button");b.textContent=lb;b.style.cssText="padding:4px 8px;border-radius:6px;border:1px solid #334155;font-size:12px;cursor:pointer;background:"+(id===ph?"#38bdf8":"#1e293b")+";color:"+(id===ph?"#020617":"#e2e8f0");b.onclick=()=>{ph=id;Array.from(phBox.children).forEach((c,i)=>{c.style.background=P[i][0]===ph?"#38bdf8":"#1e293b";c.style.color=P[i][0]===ph?"#020617":"#e2e8f0";});draw();};phBox.appendChild(b);});
  draw();insp();
})();
</script>

---

## Results

| Run | Mode | Cleared | Deaths | Motor Steps | API Calls | Guards Defeated |
| :--- | :--- | :---: | :---: | ---: | ---: | ---: |
| **Level 1 (Cold Start)** | Blank map | **Yes** | **`0`** | `115` | `18` | `1` |
| **Level 1 (Warm Restart #1)** | Self-learned map | **Yes** | **`0`** | **`83`** | **`7`** | `1` |
| **Level 1 (Warm Restart #2)** | Self-learned map | **Yes** | **`0`** | `108` | `12` | `1` |
| **Level 2 (Full Clear)** | Self-learned map | **Yes** | **`0`** | **`77`** | **`7`** | **`5`** |

Most failures that looked like model mistakes turned out to be `12` Hz physics or perception bugs: holding `UP` for `1.3` s so ledge pull-ups finish, switching to zero-skid steps near pits (while disabling `LEFTSHIFT` near blue poison potions so careful-stepping doesn't drink them), distinguishing open (`O`) from closed (`G`) border gates, and discovering that Level 2's infamous 2-tile-island return jump over a 3-tile chasm needs a pixel-lip standing edge-jump plus mid-air `LEFTSHIFT` ledge grab (`x=95 → c=5`) rather than a running jump. Once Antigravity separated strategic room goals (`gemini-decision-1`) from single-room physics and gave the agent persistent fog-of-war memory, both Level 1 and Level 2 cleared cleanly with zero deaths.
