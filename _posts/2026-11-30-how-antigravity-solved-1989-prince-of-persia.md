---
layout: post
title: "How Antigravity Autonomously Solved 1989 Prince of Persia"
date: 2026-11-30 12:00:00 -0800
tags: antigravity gemini decisions-api sdlpop agents
---

*Prince of Persia (1989)* runs at `12` Hz (`83` ms/tick) and drops an unarmed player into a multi-room dungeon of pits, spikes, timed gates, potions, and guards. By letting **Antigravity** autonomously design, test, debug, and iterate on an agent powered by the **Gemini Decisions API (`gemini-decision-1`, `0` output tokens)**, it figured out how to clear **both Level 1 and Level 2 with `0` deaths**—hitting **3-of-3 consecutive clears on Level 1 (`7`–`18` API calls, `83`–`115` steps)** and **2-of-2 consecutive clears on Level 2 (`6`–`7` API calls, `69`–`77` steps, `5` guards defeated)**—with zero hardcoded routes, zero map spoilers, and no vision model.

Full code and offline test suite (`184` tests): [github.com/MahadevanSrinivasan/pop-gemini-agent](https://github.com/MahadevanSrinivasan/pop-gemini-agent)

---

## How Antigravity Figured It Out

Instead of hand-crafting a solver, Antigravity ran live episodes against stock `SDLPoP`, inspected failure telemetry, built `184` offline unit tests, and converged on a clean separation between **strategic room-level decisions** and **local `12` Hz physics**:

- **Live `10×3` State Readout (`~56` ms):** Rather than waiting `~418` ms per raw frame and guessing edges from pixels, the controller reads the active room's `10×3` tile grid, character coordinates, and potion types directly from the running game.
- **Commit-Per-Room Decisions (`gemini-decision-1`, `0` output tokens):** Early runs gave the model `16` micro-actions per step (`~150` API calls/level), where small per-step errors compounded into `2`–`5` deaths. Antigravity narrowed the model's choice space to only the `2`–`5` reachable room-level goals (`GO_LEFT`, `GO_RIGHT`, `GO_UP`, `GO_DOWN`, `PRESS_BUTTON`, `PICKUP_SWORD`, `DRINK_POTION`, `FIGHT_GUARD`, `ENTER_EXIT_DOOR`) and committed to each chosen goal until the room or objective changed—cutting cloud decisions by **>85%** down to `6`–`18` calls per level.
- **30-Tile `RoomNavigator`:** Sees only the current room's `30` tiles and executes exact `12` Hz motor skills (`walk_to`, `standing_jump`, `running_jump`, `climb_ledge`, `safe_hang_drop`, `drink_potion`, `fight_guard`).
- **Self-Learned `FogOfWarMap`:** Starts completely empty (`{}`) on a new level and persists discovered room layouts, switches, gates, landmarks, and fatal pits across restarts—just like a human player remembering rooms they already explored.

---

## Example Decision Input & Output

When the Prince enters a room with more than one reachable goal, `simple_agent.py` sends a compact fog-of-war summary plus only the currently legal room goals to `gemini-decision-1` (`v1beta`):

**Input (`decisions.create`):**
```json
{
  "model": "gemini-decision-1",
  "input": "target_exit_dir: LEFT  entered_from: 6\nfrontier: here->rm8[left->7]\nvisited=[1, 2, 6, 8] sword=0\nrecent_rooms: 1->2->6->8\n*rm8(v=1)[BTN]:ex[left->?UNVISITED,right->6]\nroom=8 c=7 r=1 hp=3\ngrid:\nr0:______B..O\nr1:TT.__.PK.W\nr2:WWW__WWWWW",
  "questions": {
    "goal": {
      "type": "choice",
      "criteria": {
        "PRESS_BUTTON": "Press button r=1 c=7",
        "GO_LEFT": "Exit left to rm7",
        "GO_RIGHT": "Exit right to rm6"
      }
    }
  }
}
```

**Output (`0` output tokens generated):**
```json
{
  "answers": {
    "goal": {
      "choice": "PRESS_BUTTON",
      "confidence": 0.962,
      "probabilities": {
        "PRESS_BUTTON": 0.962,
        "GO_LEFT": 0.031,
        "GO_RIGHT": 0.007
      }
    }
  }
}
```

Once `PRESS_BUTTON` opens the border gate (`G → O`), the local `RoomNavigator` commits to the chosen goal across every intra-room step without re-querying the model until the room or objective changes.

---

## The Maps the Agent Built on Its Own

Starting from empty fog-of-war graphs in both levels, the Prince mapped **11 rooms on Level 1** (exploring west for the Sword in Room `15`, backing out of a spiked dead-end in Room `14` after a single visit, and backtracking east to defeat the Guard in Room `3` and open the Exit in Room `9`) and **17 rooms on Level 2** (clearing 5 guards, spotting the Big Life Jar in Room `20` while walking past the blue poison flask in Room `13`, and conquering the Room `9` exit switch). Click any room to see how the agent mapped its dungeon tiles:

<div id="pop-maps" style="border:1px solid #334155;border-radius:12px;padding:16px;background:#0f172a;color:#e2e8f0;font-family:system-ui,-apple-system,sans-serif;margin:1.25rem 0;">
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
    <strong style="font-size:14px;">Self-Discovered Dungeon Maps (Click any room)</strong>
    <div id="pop-lvls" style="display:flex;gap:6px;flex-wrap:wrap;"></div>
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
    <g><rect x="607" y="12" width="86" height="52" rx="8" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/><text x="650" y="35" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 1</text><text x="650" y="53" text-anchor="middle" fill="#3b82f6" font-size="12">Start</text></g>
    <g><rect x="607" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#6366f1" stroke-width="2"/><text x="650" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 2</text><text x="650" y="125" text-anchor="middle" fill="#6366f1" font-size="12">Hub</text></g>
    <g><rect x="507" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="2"/><text x="550" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 6</text><text x="550" y="125" text-anchor="middle" fill="#ef4444" font-size="12">Spikes</text></g>
    <g><rect x="407" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="450" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 8</text><text x="450" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Timed Gate</text></g>
    <g><rect x="307" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="350" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 7</text><text x="350" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Gate Hub</text></g>
    <g><rect x="307" y="156" width="86" height="52" rx="8" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><text x="350" y="179" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 14</text><text x="350" y="197" text-anchor="middle" fill="#94a3b8" font-size="12">Dead-End</text></g>
    <g><rect x="207" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="250" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 20</text><text x="250" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Switches</text></g>
    <g><rect x="107" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="150" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 12</text><text x="150" y="125" text-anchor="middle" fill="#f59e0b" font-size="12">Gate</text></g>
    <g><rect x="7" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="3"/><text x="50" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 15</text><text x="50" y="125" text-anchor="middle" fill="#10b981" font-size="12">Sword!</text></g>
    <g><rect x="707" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="2"/><text x="750" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 3</text><text x="750" y="125" text-anchor="middle" fill="#ec4899" font-size="12">Guard</text></g>
    <g><rect x="807" y="84" width="86" height="52" rx="8" fill="#0f172a" stroke="#a855f7" stroke-width="2"/><text x="850" y="107" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Rm 9</text><text x="850" y="125" text-anchor="middle" fill="#a855f7" font-size="12">Exit!</text></g>
  </svg>
  <div id="pop-insp" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;padding:12px;background:#020617;border-radius:8px;border:1px solid #1e293b;">
    <div style="flex:1 1 240px;">
      <div id="pop-title" style="font-weight:600;font-size:14px;">Level 1 · Room 15 — Sword! (10 visits)</div>
      <div id="pop-desc" style="font-size:12px;color:#94a3b8;margin-top:4px;">Found and picked up the Sword, then retraced east.</div>
      <div style="font-size:11px;color:#64748b;margin-top:6px;">Hover any tile in the room drawing to inspect it.</div>
    </div>
    <svg id="pop-room" viewBox="0 0 320 96" style="width:100%;max-width:350px;height:auto;display:block;background:#050816;border-radius:6px;border:1px solid #1e293b;"></svg>
  </div>
</div>
<script>
(function(){
  const L={
    1:{w:86,h:52,vb:"0 0 900 225",def:15,
      r:{1:{x:607,y:12,t:"Start",v:5,c:"#3b82f6",d:"Drop through the floor pit into Room 2.",g:["___.....WW","TT.P_WWWWW","WWWWDP_..W"]},2:{x:607,y:84,t:"Hub",v:6,c:"#6366f1",d:"Crossroads: west to the Sword, east to the Guard.",g:["__WWWW__WW","T.PT.PD.P.","WWWWWWWWWW"]},6:{x:507,y:84,t:"Spikes",v:8,c:"#ef4444",d:"Jump the 1-tile spike pit and hit the switch.",g:["T.B_P..T.P","WWW_WWWWWW","WWWssWWWWW"]},8:{x:407,y:84,t:"Timed Gate",v:18,c:"#f59e0b",d:"Drop down, hit the switch, cross the open border gate.",g:["______B..O","TT.__.PB.W","WWW__WWWWW"]},7:{x:307,y:84,t:"Gate Hub",v:24,c:"#f59e0b",d:"Junction with loose floor, switch, and drop to Room 14.",g:["__B.P_LPTO","T.P.P__WWW","WWW_PD.P.W"]},14:{x:307,y:156,t:"Dead-End",v:1,c:"#94a3b8",d:"Spiked dead-end visited once; climbed back to Room 7.",g:["WWWDP+T__W","WWWWWWP__W","WWWWWWWssP"]},20:{x:207,y:84,t:"Switches",v:33,c:"#f59e0b",d:"Floor switches open the gate west into Room 12.",g:["__________","T.T.bL.B..","WWWWW_WWWW"]},12:{x:107,y:84,t:"Gate",v:29,c:"#f59e0b",d:"Spike pit + switch into the Sword room.",g:[".__B__.P.O","PDDW__WWWW","WWWWs_WWWW"]},15:{x:7,y:84,t:"Sword!",v:10,c:"#10b981",d:"Found and picked up the Sword, then retraced east.",g:["P____P....","P____PTT.P","W..XDP_WWW"]},3:{x:707,y:84,t:"Guard",v:3,c:"#ec4899",d:"Armed sword duel: defeated the Guard with 0 deaths.",g:["WWWWWWWWWW","P..T.T...P","WWWWWWWWWW"]},9:{x:807,y:84,t:"Exit!",v:8,c:"#a855f7",d:"Top switch opened the Exit Door -> Level 2.",g:["B________W","P.TEET...W","WWWWWWWWWW"]}},
      e:[[1,2],[2,6],[6,8],[8,7],[7,20],[20,12],[12,15],[7,14,1],[2,3],[3,9]]},
    2:{w:68,h:48,vb:"0 0 980 225",def:13,
      r:{5:{x:904,y:162,t:"Start",v:1,c:"#3b82f6",d:"Level 2 start room — exits west into Room 4.",g:["p_____p__W","pTEET.p__W","WWWWWWWDDW"]},4:{x:830,y:162,t:"Guard",v:5,c:"#ec4899",d:"First Level 2 guard defeated on row 1.",g:["W_________","P..T.T.__.","W_.P..PDDW"]},6:{x:756,y:162,t:"Spikes",v:4,c:"#ef4444",d:"Dropped under spikes, grabbed red health potion, headed west.",g:[".P__WWWWWW",".P.sP_.T.P","WWWWWDP+.W"]},1:{x:682,y:162,t:"Chasm",v:4,c:"#6366f1",d:"Cleared 3-tile chasm and climbed up into Room 22.",g:["WP___P....","WW__.PT.T.","WWDDWWWWWW"]},22:{x:682,y:88,t:"Climb",v:2,c:"#6366f1",d:"Climbed side-ledge up to row 1 -> Room 11.",g:["WWWWWWWWWW",".P__WWWW..","WP__WWWWWW"]},11:{x:608,y:88,t:"Guard",v:5,c:"#ec4899",d:"Defeated Guard and hit switch for gate west.",g:["__WWWWWWWW",".BP.T.T..P","WWWWWWWWWW"]},18:{x:534,y:88,t:"Gate+Btn",v:4,c:"#f59e0b",d:"Pressed switch, cleared chasm, crossed open gate.",g:["P.bT_T.BPO","WWWP_WWWWW","P..P.P+.WW"]},7:{x:460,y:88,t:"Guard",v:4,c:"#ec4899",d:"Dropped past spikes and defeated the Room 7 Guard.",g:["W_____...O","P.T.T.P__W","WWWWWWWs.P"]},13:{x:386,y:88,t:"Potions",v:3,c:"#10b981",d:"Walked past the blue poison flask without drinking it; beat Guard.",g:[".P___tWWWW","WW.-bGPT+P","WWWWWWWWWW"]},15:{x:312,y:88,t:"Guard",v:4,c:"#ec4899",d:"Cleared pit & defeated Room 15 Guard heading west.",g:["_______P..",".TT..__WWW","WWWWW__WWW"]},16:{x:238,y:88,t:"Guard",v:8,c:"#ec4899",d:"Hub: climb up for Room 20 Big Life Jar or go west.",g:["WWW..P____","T.P..PT.T.","WWWWWWWWWW"]},20:{x:238,y:14,t:"Big Life",v:1,c:"#10b981",d:"Big red life refill jar (+1 max HP + full heal).",g:["WWWWWWWWWW","WTH...___W","WWW__PssDP"]},19:{x:164,y:88,t:"Spikes",v:5,c:"#ef4444",d:"Stepped cleanly past floor spikes into Room 21.",g:["WWWWWWWWWW","P..TsT...P","WWWWWWWWWW"]},21:{x:90,y:88,t:"Climb Up",v:10,c:"#6366f1",d:"Climbed through ceiling gap into Room 23 (Exit room).",g:[".P__WWWWWW","WP__PT.T.P","WW__WWWWWW"]},24:{x:164,y:14,t:"Guard",v:4,c:"#ec4899",d:"Upper-right guard room connecting Room 23 and Room 20.",g:["WWWWWW___W","P.TT.P___W","P....PDDDW"]},23:{x:90,y:14,t:"Exit!",v:12,c:"#a855f7",d:"Level 2 Exit Door — opened from Room 9 -> Level 3!",g:["WW_____WWW",".PTEET.P..","WP__P..P.."]},9:{x:16,y:14,t:"Switch!",v:5,c:"#f59e0b",d:"Hit exit switch, then pixel-lip edge-jump + Shift grab back!",g:["_____WWWWW","TB___PT..P","WW___PLWWW"]}},
      e:[[5,4],[4,6],[6,1],[1,22],[22,11],[11,18],[18,7],[7,13],[13,15],[15,16],[16,20,1],[16,19],[19,21],[21,23],[23,24,1],[24,20,1],[23,9]]}
  };
  const N={W:"Stone Wall","_":"Open Pit / Air",s:"Floor Spikes",B:"Open-Gate Switch",b:"Close-Gate Switch",L:"Loose Falling Tile",O:"Open Iron Gate",G:"Closed Iron Gate",E:"Exit Door",X:"Sword",S:"Sword",H:"Big Red Life Jar (+1 Max HP)","+":"Small Red Heal Potion (+1 HP)","-":"Blue Poison Potion (-1 HP — Avoid!)",T:"Torch on Floor",P:"Stone Pillar",p:"Stone Pillar",D:"Debris on Floor",".":"Stone Floor",t:"Tapestry Floor"};
  function tile(ch,x,y){
    const tip="<title>"+(N[ch]||"Floor")+"</title>";
    if(ch==="_")return "<g>"+tip+"<rect x='"+x+"' y='"+y+"' width='32' height='32' fill='#050816'/></g>";
    if(ch==="W")return "<g>"+tip+"<rect x='"+x+"' y='"+y+"' width='32' height='32' fill='#475569' stroke='#1e293b'/><line x1='"+x+"' y1='"+(y+11)+"' x2='"+(x+32)+"' y2='"+(y+11)+"' stroke='#1e293b'/><line x1='"+x+"' y1='"+(y+22)+"' x2='"+(x+32)+"' y2='"+(y+22)+"' stroke='#1e293b'/><line x1='"+(x+16)+"' y1='"+y+"' x2='"+(x+16)+"' y2='"+(y+11)+"' stroke='#1e293b'/><line x1='"+(x+8)+"' y1='"+(y+11)+"' x2='"+(x+8)+"' y2='"+(y+22)+"' stroke='#1e293b'/><line x1='"+(x+24)+"' y1='"+(y+11)+"' x2='"+(x+24)+"' y2='"+(y+22)+"' stroke='#1e293b'/><line x1='"+(x+16)+"' y1='"+(y+22)+"' x2='"+(x+16)+"' y2='"+(y+32)+"' stroke='#1e293b'/></g>";
    let s="<g>"+tip+"<rect x='"+x+"' y='"+(y+26)+"' width='32' height='6' fill='"+(ch==="L"?"#92400e":"#64748b")+"' stroke='#1e293b' stroke-width='0.7'/>";
    if(ch==="L")s+="<path d='M"+(x+10)+" "+(y+26)+" l3 6 M"+(x+21)+" "+(y+26)+" l-2 6' stroke='#fbbf24' stroke-width='1.2'/>";
    if(ch==="P"||ch==="p")s+="<rect x='"+(x+11)+"' y='"+(y+2)+"' width='10' height='24' fill='#334155' stroke='#1e293b' stroke-width='0.8'/>";
    if(ch==="T")s+="<rect x='"+(x+15)+"' y='"+(y+12)+"' width='2' height='9' fill='#94a3b8'/><path d='M"+(x+16)+" "+(y+4)+" Q"+(x+20)+" "+(y+9)+" "+(x+16)+" "+(y+13)+" Q"+(x+12)+" "+(y+9)+" "+(x+16)+" "+(y+4)+" Z' fill='#f97316'/><circle cx='"+(x+16)+"' cy='"+(y+10)+"' r='2' fill='#fde047'/>";
    if(ch==="s")s+="<polygon points='"+(x+4)+","+(y+26)+" "+(x+8)+","+(y+13)+" "+(x+12)+","+(y+26)+"' fill='#ef4444'/><polygon points='"+(x+12)+","+(y+26)+" "+(x+16)+","+(y+12)+" "+(x+20)+","+(y+26)+"' fill='#f87171'/><polygon points='"+(x+20)+","+(y+26)+" "+(x+24)+","+(y+13)+" "+(x+28)+","+(y+26)+"' fill='#ef4444'/>";
    if(ch==="B"||ch==="b")s+="<rect x='"+(x+5)+"' y='"+(y+22)+"' width='22' height='4' rx='1.5' fill='"+(ch==="B"?"#fbbf24":"#f97316")+"'/>";
    if(ch==="O")s+="<rect x='"+(x+2)+"' y='"+(y+1)+"' width='28' height='6' fill='#10b981' opacity='0.85'/><line x1='"+(x+8)+"' y1='"+(y+1)+"' x2='"+(x+8)+"' y2='"+(y+8)+"' stroke='#064e3b' stroke-width='2'/><line x1='"+(x+16)+"' y1='"+(y+1)+"' x2='"+(x+16)+"' y2='"+(y+8)+"' stroke='#064e3b' stroke-width='2'/><line x1='"+(x+24)+"' y1='"+(y+1)+"' x2='"+(x+24)+"' y2='"+(y+8)+"' stroke='#064e3b' stroke-width='2'/>";
    if(ch==="G")s+="<rect x='"+(x+12)+"' y='"+(y+1)+"' width='8' height='25' fill='#94a3b8' opacity='0.85'/><line x1='"+(x+12)+"' y1='"+(y+7)+"' x2='"+(x+20)+"' y2='"+(y+7)+"' stroke='#0f172a'/><line x1='"+(x+12)+"' y1='"+(y+14)+"' x2='"+(x+20)+"' y2='"+(y+14)+"' stroke='#0f172a'/><line x1='"+(x+12)+"' y1='"+(y+21)+"' x2='"+(x+20)+"' y2='"+(y+21)+"' stroke='#0f172a'/>";
    if(ch==="E")s+="<path d='M"+(x+4)+" "+(y+26)+" L"+(x+4)+" "+(y+10)+" A12 10 0 0 1 "+(x+28)+" "+(y+10)+" L"+(x+28)+" "+(y+26)+" Z' fill='#581c87' stroke='#c084fc' stroke-width='1.5'/>";
    if(ch==="H")s+="<rect x='"+(x+12)+"' y='"+(y+9)+"' width='8' height='4' rx='1' fill='#fca5a5'/><rect x='"+(x+9)+"' y='"+(y+13)+"' width='14' height='13' rx='4' fill='#ef4444' stroke='#fde047' stroke-width='1.4'/>";
    if(ch==="+")s+="<rect x='"+(x+13)+"' y='"+(y+15)+"' width='6' height='3' fill='#fca5a5'/><circle cx='"+(x+16)+"' cy='"+(y+21)+"' r='5' fill='#ef4444' stroke='#fca5a5'/>";
    if(ch==="-")s+="<rect x='"+(x+13)+"' y='"+(y+15)+"' width='6' height='3' fill='#93c5fd'/><circle cx='"+(x+16)+"' cy='"+(y+21)+"' r='5' fill='#2563eb' stroke='#60a5fa' stroke-width='1.2'/>";
    if(ch==="X"||ch==="S")s+="<line x1='"+(x+7)+"' y1='"+(y+23)+"' x2='"+(x+25)+"' y2='"+(y+10)+"' stroke='#e2e8f0' stroke-width='2.5' stroke-linecap='round'/><line x1='"+(x+10)+"' y1='"+(y+16)+"' x2='"+(x+16)+"' y2='"+(y+23)+"' stroke='#fbbf24' stroke-width='2.2'/>";
    if(ch==="D")s+="<polygon points='"+(x+6)+","+(y+26)+" "+(x+12)+","+(y+21)+" "+(x+18)+","+(y+26)+"' fill='#475569'/><polygon points='"+(x+16)+","+(y+26)+" "+(x+22)+","+(y+22)+" "+(x+27)+","+(y+26)+"' fill='#334155'/>";
    return s+"</g>";
  }
  let cur=1,sel=L[1].def;
  const svg=document.getElementById("pop-svg"),lvBox=document.getElementById("pop-lvls"),rsvg=document.getElementById("pop-room");
  function draw(){
    const lv=L[cur]; svg.setAttribute("viewBox",lv.vb); svg.innerHTML="";
    lv.e.forEach(([a,b,ds])=>{const ra=lv.r[a],rb=lv.r[b],ln=document.createElementNS("http://www.w3.org/2000/svg","line");ln.setAttribute("x1",ra.x+lv.w/2);ln.setAttribute("y1",ra.y+lv.h/2);ln.setAttribute("x2",rb.x+lv.w/2);ln.setAttribute("y2",rb.y+lv.h/2);ln.setAttribute("stroke","#38bdf8");ln.setAttribute("stroke-width",ds?2:3);if(ds)ln.setAttribute("stroke-dasharray","4 3");ln.setAttribute("opacity",ds?0.6:0.9);svg.appendChild(ln);});
    Object.entries(lv.r).forEach(([k,r])=>{const id=+k,g=document.createElementNS("http://www.w3.org/2000/svg","g");g.style.cursor="pointer";g.onclick=()=>{sel=id;draw();insp();};
      const bx=document.createElementNS("http://www.w3.org/2000/svg","rect");bx.setAttribute("x",r.x);bx.setAttribute("y",r.y);bx.setAttribute("width",lv.w);bx.setAttribute("height",lv.h);bx.setAttribute("rx",8);bx.setAttribute("fill","#0f172a");bx.setAttribute("stroke",r.c);bx.setAttribute("stroke-width",id===sel?3:1.8);g.appendChild(bx);
      const t1=document.createElementNS("http://www.w3.org/2000/svg","text");t1.setAttribute("x",r.x+lv.w/2);t1.setAttribute("y",r.y+20);t1.setAttribute("text-anchor","middle");t1.setAttribute("fill","#f8fafc");t1.setAttribute("font-size",12);t1.setAttribute("font-weight",600);t1.textContent="Rm "+id;g.appendChild(t1);
      const t2=document.createElementNS("http://www.w3.org/2000/svg","text");t2.setAttribute("x",r.x+lv.w/2);t2.setAttribute("y",r.y+38);t2.setAttribute("text-anchor","middle");t2.setAttribute("fill",r.c);t2.setAttribute("font-size",12);t2.textContent=r.t;g.appendChild(t2);svg.appendChild(g);});
  }
  function insp(){
    const r=L[cur].r[sel];document.getElementById("pop-title").textContent="Level "+cur+" · Room "+sel+" — "+r.t+" ("+r.v+" visit"+(r.v===1?"":"s")+")";document.getElementById("pop-desc").textContent=r.d;
    let out=""; r.g.forEach((row,ri)=>{for(let ci=0;ci<row.length;ci++)out+=tile(row[ci],ci*32,ri*32);}); rsvg.innerHTML=out;
  }
  [[1,"Level 1 (11 Rooms)"],[2,"Level 2 (17 Rooms)"]].forEach(([id,lb])=>{const b=document.createElement("button");b.textContent=lb;b.style.cssText="padding:5px 10px;border-radius:6px;border:1px solid #334155;font-size:12px;font-weight:600;cursor:pointer;background:"+(id===cur?"#38bdf8":"#1e293b")+";color:"+(id===cur?"#020617":"#e2e8f0");b.onclick=()=>{cur=id;sel=L[id].def;Array.from(lvBox.children).forEach((c,i)=>{const on=(i+1)===cur;c.style.background=on?"#38bdf8":"#1e293b";c.style.color=on?"#020617":"#e2e8f0";});draw();insp();};lvBox.appendChild(b);});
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
| **Level 2 (Run #1)** | Self-learned map | **Yes** | **`0`** | `77` | `7` | **`5`** |
| **Level 2 (Run #2 + HUD)** | Self-learned map | **Yes** | **`0`** | **`69`** | **`6`** | **`5`** |

Most failures that looked like model mistakes turned out to be `12` Hz physics or perception bugs: holding `UP` for `1.3` s so ledge pull-ups finish, switching to zero-skid steps near pits (while disabling `LEFTSHIFT` near blue poison potions so careful-stepping doesn't drink them), distinguishing open (`O`) from closed (`G`) border gates, and discovering that Level 2's infamous 2-tile-island return jump over a 3-tile chasm needs a pixel-lip standing edge-jump plus mid-air `LEFTSHIFT` ledge grab (`x=95 → c=5`) rather than a running jump. Once Antigravity separated strategic room goals (`gemini-decision-1`) from single-room physics and gave the agent persistent fog-of-war memory, both Level 1 and Level 2 cleared cleanly with zero deaths.

**Source code:** [github.com/MahadevanSrinivasan/pop-gemini-agent](https://github.com/MahadevanSrinivasan/pop-gemini-agent)
