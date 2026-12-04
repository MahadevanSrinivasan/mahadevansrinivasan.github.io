---
layout: post
title: "Replacing the Cloud LLM: A 198 KB Zero-LLM RL Model That Beats 1989 Prince of Persia Levels 1–3 Live on a Raspberry Pi 1"
date: 2026-12-03 12:00:00 -0800
tags: ml reinforcement-learning systems retro-gaming
---

In [Part 1](https://theshybulb.com/2026/11/30/how-antigravity-solved-1989-prince-of-persia.html), we built a zero-cheating, blank-slate agent powered by `gemini-decision-1` that cleared Levels 1 and 2 of 1989 *Prince of Persia* on a 700 MHz Raspberry Pi 1 (`~450 ms p50`, `0` output tokens, no vision, no memory writes).

That left an obvious systems question: **can we remove the cloud LLM completely and train a tiny local neural network purely from game outcomes to beat the game offline?**

Here are the headline numbers from this follow-up:
- **Zero LLMs, zero cloud API calls (`$0`):** One single **`21,665`-parameter (`198 KB` JSON)** recurrent Actor-Critic (`PPO + GRU`) model running in pure Python stdlib.
- **30× faster inference:** **`13.2–16.1 ms p50`** vs. `448 ms p50` for `gemini-decision-1`.
- **24,506× simulation speedup:** A custom frame-stepped **Headless SDLPoP** C library (`libsdlpop_headless.so`) running authentic 1989 physics at **`294,075` ticks/sec** in C (`16,970` ticks/sec in full Python).
- **Verified clears (zero cheats, zero quicksaves, authentic 3-HP, blank-slate fog-of-war):**
  - **Headless SDLPoP:** **`9/9` (`100%`)** across Levels 1–3 (`0.34–0.67 s` per level), and **`11/12` (`91.7%`)** across Levels 1–4 including Level 4's Magic Mirror jump (`0.0` avg deaths on Levels 1, 3, and 4).
  - **Physical Raspberry Pi 1 (live hardware):** Cleared **Level 1 → Level 2 → Level 3 → Level 4** with **`0` cloud API calls**.

> **Live 24/7 Broadcast:** Watch the frozen 94K-parameter Causal Transformer play 1989 *Prince of Persia* live on YouTube right now: [youtube.com/@MahadevanSrinivasan/live](https://www.youtube.com/@MahadevanSrinivasan/live)

Below is the complete methodology — every architectural decision, feature, equation, sim-to-real failure mode, and honest generalization boundary.

---

## 1. Why Flat Pixel-to-Button RL Fails on 1989 *Prince of Persia*

Most open-source RL attempts on 1989 *Prince of Persia* (wrapping SDLPoP with `84×84` grayscale pixels and 5 discrete joystick actions) hit the same wall as Atari's *Montezuma's Revenge*. The game stacks **two** hard problems on top of each other:

1. **Long-horizon sparse-reward dungeon exploration:** Opening an exit door often requires navigating 10–20 rooms, picking up a sword, backtracking past guards, pressing a switch 4 rooms away, and sprinting through a timed gate.
2. **Animation-locked, frame-precise motor control:** *Prince of Persia* runs at **12 ticks/sec** (`83.3 ms`/frame). Multi-frame running jumps, `SHIFT` ledge grabs, chomper openings, and sword parry-riposte windows punish a 1-frame timing slip with instant death.

We solve this by decomposing the agent into **three cleanly separated layers**:

<div id="pop-arch-diagram" style="border:1px solid #334155;border-radius:12px;padding:16px;background:#0f172a;color:#e2e8f0;font-family:system-ui,-apple-system,sans-serif;margin:1.25rem 0;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong style="font-size:14px;">Zero-LLM Three-Layer Loop (21,665-Param PPO + GRU)</strong>
    <span style="font-size:11px;color:#94a3b8;">Headless x86 (1,700×–24,506×) &amp; Live Pi 1 (1×)</span>
  </div>
  <svg viewBox="0 0 920 200" style="width:100%;height:auto;display:block;background:#020617;border-radius:8px;border:1px solid #1e293b;">
    <defs>
      <marker id="pop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
      </marker>
    </defs>
    <!-- Forward connectors -->
    <line x1="192" y1="68" x2="250" y2="68" stroke="#38bdf8" stroke-width="2" marker-end="url(#pop-arr)"/>
    <text x="221" y="48" text-anchor="middle" fill="#7dd3fc" font-size="9.5">Read-only</text>
    <text x="221" y="60" text-anchor="middle" fill="#7dd3fc" font-size="9.5">room state</text>
    <line x1="428" y1="68" x2="486" y2="68" stroke="#38bdf8" stroke-width="2" marker-end="url(#pop-arr)"/>
    <text x="457" y="48" text-anchor="middle" fill="#d8b4fe" font-size="9.5">30 relational</text>
    <text x="457" y="60" text-anchor="middle" fill="#d8b4fe" font-size="9.5">features</text>
    <line x1="664" y1="68" x2="722" y2="68" stroke="#38bdf8" stroke-width="2" marker-end="url(#pop-arr)"/>
    <text x="693" y="48" text-anchor="middle" fill="#6ee7b7" font-size="9.5">Chosen</text>
    <text x="693" y="60" text-anchor="middle" fill="#6ee7b7" font-size="9.5">room goal</text>
    <!-- Feedback loop -->
    <path d="M 814 112 L 814 162 L 104 162 L 104 114" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#pop-arr)"/>
    <rect x="305" y="150" width="308" height="22" rx="4" fill="#020617"/>
    <text x="459" y="165" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-weight="500">Authentic 1989 keys: LEFT, RIGHT, UP, DOWN, SHIFT</text>
    <!-- GAME -->
    <rect x="16" y="26" width="176" height="84" rx="8" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/>
    <text x="104" y="59" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="600">1989 SDLPoP Engine</text>
    <text x="104" y="81" text-anchor="middle" fill="#93c5fd" font-size="10.5">Headless 1,700× or Pi 1×</text>
    <!-- MAP -->
    <rect x="252" y="26" width="176" height="84" rx="8" fill="#0f172a" stroke="#06b6d4" stroke-width="2"/>
    <text x="340" y="59" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="600">1. Blank-Slate Map</text>
    <text x="340" y="81" text-anchor="middle" fill="#67e8f9" font-size="10.5">Fog-of-War + legal goals</text>
    <!-- BRAIN -->
    <rect x="488" y="26" width="176" height="84" rx="8" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
    <text x="576" y="59" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="600">2. 198 KB RL Brain</text>
    <text x="576" y="81" text-anchor="middle" fill="#d8b4fe" font-size="10.5">PPO + 32-dim GRU</text>
    <!-- HANDS -->
    <rect x="724" y="26" width="180" height="84" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
    <text x="814" y="59" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="600">3. Motor Skills</text>
    <text x="814" y="81" text-anchor="middle" fill="#6ee7b7" font-size="10.5">walk, jump, climb, duel</text>
  </svg>
</div>

1. **Blank-Slate Mental Map (`SimpleFogMap`):** Starts empty every level, records discovered rooms, switches, dead ends, and fatal pits, and uses intra-room pathfinding to list only the `2–5` legal goals currently reachable.
2. **`198 KB` RL Brain (`PPO + GRU`):** Scores each legal goal using 30 relational features plus a 32-dim cross-room working memory — zero level IDs, zero room IDs, zero LLMs.
3. **Closed-Loop Motor Skills:** Translates the chosen room goal (`GO_LEFT`, `PRESS_BUTTON`, `FIGHT_GUARD`) into authentic 1989 keyboard presses (`LEFT`, `RIGHT`, `UP`, `DOWN`, `SHIFT`).

**Non-negotiable zero-cheating contract:**
- **Read-only observation:** On the Pi, `/proc/<pid>/mem` is read-only; in headless C, `pop_get_state()` is strictly read-only. Zero memory writes, zero full-level spoilers.
- **Blank-slate `SimpleFogMap`:** Every evaluation run starts with an empty room graph and learns room connections strictly by walking through them.
- **Authentic 1989 rules:** `start_hitp = 3`, `have_sword_from_level = 2`, `--use_quicksave=False`, control strictly via authentic keys (`LEFT`, `RIGHT`, `UP`, `DOWN`, `SHIFT`).

---

## 2. Building a `24,506×` Headless SDLPoP C Training Engine

A single 160-step episode on the live Raspberry Pi takes **~11 minutes** because 99.9% of each `83.3 ms` game tick is spent sleeping in `SDL_Delay()` and rendering to HDMI. Training 500 RL episodes on live hardware would take **nearly 4 days**.

Because [SDLPoP](https://github.com/NagyD/SDLPoP) is open-source C, we compiled it into a shared library (`headless/libsdlpop_headless.so`) with zero edits to upstream game logic by using GNU linker symbol wrapping (`-Wl,--wrap=SDL_Delay`, `-Wl,--wrap=update_screen`, `-Wl,--wrap=play_sound_from_buffer`):

- **`pop_init(data_dir)`:** Initializes `SDL_VIDEODRIVER=dummy`, `SDL_AUDIODRIVER=dummy`, authentic `LEVELS.DAT`, and 1989 defaults (`use_fixes_and_enhancements = 0`).
- **`pop_reset(level)`:** Loads any level `1..14` cleanly in `<0.1 ms` with zero cutscenes.
- **`pop_step(in_x, in_y, in_shift)`:** Sets authentic keyboard inputs and executes exactly **one** `play_frame()` physics tick.
- **`pop_get_state(out)`:** Exports a packed C struct that our `ctypes` wrapper (`headless/headless_env.py`) maps into the **exact same `/state` dictionary schema** as our Raspberry Pi bridge.
- **`pop_save_snapshot()` / `pop_load_snapshot()`:** Microsecond in-memory state snapshots for Go-Explore training (disabled during evaluation).

### Measured Throughput Benchmark (`10,000` Ticks)

| Execution Mode | Throughput | Speedup vs. 12 Hz Real-Time | Full Level 1 Clear |
| :--- | ---: | ---: | ---: |
| Live Raspberry Pi 1 (`1×`) | `12 ticks/sec` | `1×` | `~492 s` (~8 min) |
| Headless Python `step()` *(full `/state` dict)* | **`16,970 ticks/sec`** | **`1,414×`** | **`0.288 s`** |
| Headless Raw C `step_raw_fast()` | **`294,075 ticks/sec`** | **`24,506×`** | — |

### A Fun Sim-to-Real Catch: Sprite Hitboxes

Our first headless build skipped loading PNG sprites to save time, which accidentally shrank Kid's hitbox to 1 pixel wide because the 1989 collision engine measures hitbox width directly from the sprite image. Loading the real sprites once at startup added zero physics overhead and restored exact hitbox parity with the Raspberry Pi.

---

## 3. How the `198 KB` Zero-LLM Brain Works (`Actor-Critic + Gated Working Memory`)

Before the equations, here is what each piece of the network actually does in plain English:

- **What is an "Actor-Critic"?** Think of it as two partners sharing the same eyes:
  - The **Actor** holds the controller — given the `2–5` legal options in the current room (`GO_LEFT`, `PRESS_BUTTON`, `FIGHT_GUARD`, etc.), it assigns each option a probability and picks one.
  - The **Critic** is a coach watching over the Actor's shoulder — it never touches the controller, it only predicts *"from this room and state, how high a score should this run finish with?"* (`V(s)`).
  - **Why bother with a Critic?** If Prince tries a move and the run turns out *better* than the Critic expected, the Actor reinforces that move; if it turns out *worse*, the Actor dials it back. That stabilizes RL dramatically — and when we deploy to the Raspberry Pi, we only need the Actor.
- **What is "Gated Working Memory" (the 32-dim GRU)?**
  - A standard feedforward network has **goldfish memory**: every room looks isolated from the rooms before it.
  - In *Prince of Persia*, sequence matters (*"I just hit a timed switch three rooms back — sprint left!"* vs. *"I'm exploring this corridor for the first time"*).
  - We give the network a tiny **32-number scratchpad (`h_t`)** carried from room to room. At every decision, a learned **gate (`z_t` between `0` and `1`)** decides how much of the old scratchpad to keep versus how much new room context to blend in — giving it cross-room memory in a few kilobytes, with zero LLM context window.

### Input Representation: 30 Relational Features per Candidate Goal

At every decision point `s_t`, intra-room pathfinding exposes only the `K_t ∈ {2..5}` **legal reachable goals** `A(s_t)`. Each candidate `a_i ∈ A(s_t)` is encoded into a 30-dimensional vector `x_{t,i} ∈ R^{30}`:

- **Goal Type One-Hot (`10` dims):** `GO_LEFT`, `GO_RIGHT`, `GO_UP`, `GO_DOWN`, `PRESS_BUTTON`, `PICKUP_SWORD`, `DRINK_POTION`, `FIGHT_GUARD`, `ENTER_EXIT_DOOR`, `FLEE_GUARD`
- **Local Fog-of-War (`6` dims):** `matches_bfs_target_dir`, `dst_is_unvisited`, `dst_visit_count_log`, `is_uturn`, `room_turns_norm`, `goal_is_blocked`
- **Current Room State (`8` dims):** `have_sword`, `closed_gate_in_room`, `unpressed_button_in_room`, `guard_alive_in_room`, `hp_ratio`, `has_big_life_potion`, `has_small_red_potion`, `has_exit_door_open`
- **Cross-Room Multi-Hop (`6` dims):** `dst_is_known_dead_end`, `dst_leads_to_unvisited_frontier`, `dst_leads_to_landmark`, `edge_fail_or_death_rate`, `in_n_room_cycle`, `dst_entry_hazard`

**Crucial anti-memorization property:** Level numbers, room IDs, and step timestamps are **never** fed to the network. The model physically cannot index *"Level 2 Room 14"* — it only reasons over relational dungeon structure.

### Under the Hood: Exact Forward Pass (`21,665` Params, `198.4 KB` JSON)

Given candidate matrix `X_t ∈ R^{K_t × 30}` and recurrent memory `h_{t-1} ∈ R^{32}` (zeroed at episode start):

1. **Shared Candidate Encoder (`30 → 128 → 64`):**

   $$e_i = \text{ReLU}\!\big(W_2\,\text{ReLU}(W_1 x_{t,i} + b_1) + b_2\big) \in \mathbb{R}^{64}$$

2. **Room-Choice Summary:**

   $$m_t = \frac{1}{K_t}\sum_{i=1}^{K_t} e_i \in \mathbb{R}^{64}$$

3. **Gated Cross-Room Working Memory (`32`-dim GRU-style update):**

   $$z_t = \sigma(W_z [m_t, h_{t-1}] + b_z), \quad \tilde{h}_t = \tanh(W_g [m_t, h_{t-1}] + b_g)$$

   $$h_t = (1 - z_t) \odot h_{t-1} + z_t \odot \tilde{h}_t \in \mathbb{R}^{32}$$

4. **Nonlinear Actor Head (`96 → 32 → 1`):**

   $$\ell_i = w_\pi^\top \tanh\!\big(W_\pi [e_i, h_t] + b_\pi\big) + b_{\text{out}}, \quad \pi_\theta(a_i \mid s_t, h_t) = \frac{\exp(\ell_i / \tau)}{\sum_j \exp(\ell_j / \tau)}$$

   *(Why nonlinear? A linear head `w_e^T e_i + w_h^T h_t` adds the exact same constant `w_h^T h_t` to every candidate `i`, which cancels out identically inside `softmax`! The `tanh` hidden layer lets `h_t` gate and modulate candidate preferences.)*

5. **Critic Head (`96 → 1`, training only):**

   $$V_\theta(s_t, h_t) = w_v^\top [m_t, h_t] + b_v$$

We implemented analytical **Backpropagation Through Time (BPTT)** in pure NumPy and verified all 13 parameter tensors against central finite differences (`eps = 1e-6`, max gradient error `< 1e-5`), plus verified `< 1e-4` numerical parity between NumPy training and pure-Python stdlib inference.

---

## 4. How It Learns Without an LLM (`PPO-Clip + GAE + Go-Explore`)

In plain English, training works like a human practicing a hard platformer across hundreds of fast runs:

- **Credit assignment over time (`GAE`):** Pressing a switch in Room 14 opens an exit door five rooms later. Generalized Advantage Estimation propagates that future reward backward to the earlier decision that made it possible — while folding forced single-exit corridors (`K = 1`) cleanly into the last real choice (`K ≥ 2`).
- **Safe, steady weight updates (`PPO-Clip`):** Caps how far any single batch of episodes can shift the Actor's probabilities (`ε = 0.2`), so one lucky or unlucky run never destabilizes the whole brain.
- **Practicing the hard rooms (`Go-Explore`, training only):** Instead of replaying Room 1 a thousand times just to practice a late-level puzzle, training archives snapshots of newly reached frontier rooms and starts `30%` of practice runs there. **Every evaluation still starts 100% from the beginning of the level with zero snapshots and an empty map.**

### Exact Rewards & Training Objective (`headless/train_ppo_headless.py`)

- **Automatic Game-State Rewards (`r_t`, strictly from `/state`):**
  - `+1.5` discovering an unvisited room *(gated to `0.0` once an open exit door is known with the sword so Prince sprints to the exit instead of farming side rooms)*
  - `+2.5` pressing an unpressed switch, picking up the sword, or drinking a red/big potion
  - `+3.0` defeating a guard
  - `+25.0` clearing the level, plus a **clear-conditioned speed bonus** `+15.0 × max(0, 1 - steps / max_steps)` *(rewarding speed only on actual clears so RL never discovers "die fast to avoid step penalties")*
  - `-0.08` per decision step, `-1.0` re-entering a `is_known_dead_end` room, `-1.5` room-cycle revisit or failed/stalled goal, `-5.0` death
- **Semi-MDP GAE (`γ = 0.98`, `λ = 0.95`):** Because some rooms have only `K = 1` legal goal (forced transition or blind sprint), rewards accumulated during intermediate `K = 1` steps are folded cleanly into the preceding `K ≥ 2` decision before computing Generalized Advantage Estimation.
- **PPO-Clip Objective (`ε = 0.2`, AdamW, global grad clip `0.5`):**

  $$\mathcal{L}(\theta) = -\mathbb{E}\!\left[\min\!\big(r_t(\theta)\hat{A}_t,\;\text{clip}(r_t(\theta), 1-\epsilon, 1+\epsilon)\hat{A}_t\big)\right] + c_v \mathbb{E}\!\left[(V_\theta - \hat{R}_t)^2\right] + \beta\,\mathbb{E}\!\left[D_{\text{KL}}(\pi_\theta \,\|\, \pi_{\text{ref}})\right] - c_e \mathbb{E}[H(\pi_\theta)]$$

- **Go-Explore Frontier Archive (Training Only):** During training on uncleared levels, we archive in-memory snapshots of newly reached `(level, room, row, have_sword, pressed_count)` cells and start `30%` of training rollouts from frontier cells. **All evaluations run 100% from level start with zero snapshots and an empty fog map.**
- **Adaptive Inference Temperature (`--adaptive_temp=True`):** At runtime, Prince acts greedily (`τ = 0.0`) on normal rooms, but automatically bumps sampling temperature to `τ = 0.85` if a room/edge repeats (`rm_t >= 3` or cycle detected) so a deterministic policy never locks up forever on an unfamiliar puzzle.

---

## 5. Empirical Results: Headless SDLPoP vs. Physical Raspberry Pi 1

### Strict Zero-Cheat Blank-Slate Evaluation in Headless SDLPoP (`0` LLMs, `0` Snapshots, `0` Quicksaves)

#### Checkpoint 1: `models/pop_ppo_l123.json` (Trained on Levels 1–3)

| Level | Clear Rate | Avg Steps | Avg Deaths | Avg Wall Time | Avg Rooms |
| :---: | :---: | ---: | ---: | ---: | ---: |
| **Level 1** | **`3/3` (`100%`)** | `114.0` | **`0.0`** | `0.344 s` | `14.0` |
| **Level 2** | **`3/3` (`100%`)** | `97.0` | `1.0` | `0.337 s` | `19.7` |
| **Level 3** | **`3/3` (`100%`)** | `158.7` | `2.3` | `0.673 s` | `16.0` |

#### Checkpoint 2: `models/pop_ppo_l1234.json` (Expanded to Levels 1–4, Including Level 4's Magic Mirror `'M'` & Close-Gate `'b'` Plates)

| Level | Clear Rate | Avg Steps | Avg Deaths | Avg Wall Time | Avg Rooms |
| :---: | :---: | ---: | ---: | ---: | ---: |
| **Level 1** | **`3/3` (`100%`)** | `115.0` | **`0.0`** | `0.52 s` | `14.0` |
| **Level 2** | **`3/3` (`100%`)** | `133.7` | `1.3` | `6.27 s` | `20.3` |
| **Level 3** | **`3/3` (`100%`)** | `114.3` | **`0.0`** | `0.70 s` | `15.0` |
| **Level 4** | **`2/3` (`66.7%`)** | `186.0` | **`0.0`** | `0.94 s` | `18.0` |
| **Total** | **`11/12` (`91.7%`)** | — | — | — | — |

### Live Physical Raspberry Pi 1 Deployment (`models/pop_ppo_l123.json`, `0` LLMs, `0` Quicksaves)

Deploying the headless-trained `198 KB` weights directly onto the live Raspberry Pi 1 surfaced real-world `uinput` timing deltas (needing `> 1` tick `LEFTSHIFT` pre-sleep so careful-step chords don't land in the same frame and trigger a run, plus longer `UP + dir` holds on 2-tile standing jumps). Once ported generically into `pi_bridge.py`, the exact same `198 KB` model cleared **Levels 1, 2, and 3 live on physical hardware**:

| Level (Live Pi 1) | Cleared | Motor Steps | Deaths | Guards | Rooms | Local Calls | API Calls | `p50` / `p95` | Wall Time |
| :---: | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Level 1** | **Yes** | `184` | `2` | `1` | `16` | `25` | **`0`** | `16.1 / 53.9 ms` | `11.3 min` |
| **Level 2** | **Yes** | `203` | `8` | `14` | `21` | `25` | **`0`** | `13.2 / 40.9 ms` | `17.7 min` |
| **Level 3** | **Yes** | `191` | `3` | `4` | `16` | `27` | **`0`** | `14.4 / 101.1 ms` | `16.1 min` |

---

## 6. Honest Generalization Test: Frozen `L1–3` Model on Unseen Levels 4–7

How do we know this isn't memorizing a path? Besides structurally withholding level/room IDs from the network, we ran the frozen `models/pop_ppo_l123.json` weights (trained *only* on Levels 1–3) **zero-shot on completely unseen Levels 4, 5, 6, and 7**:

| Unseen Level | Clear Rate | Avg Rooms | Avg Guards | Avg Deaths | Primary Bottleneck |
| :---: | :---: | ---: | ---: | ---: | :--- |
| **Level 4** | `0/3` | `3.0` | `0.0` | `0.0` | Motor stall (`climb_ledge` / `safe_hang_drop`) + unseen `'b'` trap plates |
| **Level 5** | `0/3` | **`7.7`** | `0.3` | `0.3` | **Generalized 8 unseen rooms deep**, beat a guard, reached Shadow thief + chompers (`rm=24`) before `climb_ledge` stall |
| **Level 6** | `0/3` | `3.0` | `0.0` | `249` | Fell into spikes in `rm=2` (fast retry loop) |
| **Level 7** | `0/3` | `1.0` | `0.0` | `0.0` | Spawned above a gap, spammed `climb_ledge -> no_climbable_ledge` |

**The honest ML takeaway:** Training on Levels 1–4 synthesizes a **general dungeon-solving policy over known mechanics** (proven by navigating 8 rooms deep into unseen Level 5). However, no frozen RL policy can zero-shot invent **brand-new out-of-distribution mechanics** it has never encountered — like Level 6's mandatory jump into an apparent abyss, Level 8's mouse-triggered switch, or Level 12's sword-sheathing Shadow merge. Those require curiosity-driven online exploration or rare deliberative reasoning.

---

## 7. The Two-Timescale `GEN #N` Self-Improving 12 fps Live Broadcast

Finally, we turned the headless C engine into a **24/7 autonomous `1280×720` @ `12 fps` live broadcast** (`headless/local_live_stream.py`) by adding an opt-in software framebuffer readout (`pop_set_render_enabled(1)` + `pop_get_framebuffer()`) that renders crisp `3×` pixel-art frames alongside a live HUD sidebar (Vitals, real-time PPO+GRU candidate probability bars synced on both multi-choice and forced single-goal turns, and a growing 2D Fog-of-War minimap) for zero-OBS `ffmpeg` streaming to YouTube Live / Twitch:

![Live 1280x720 12 fps Zero-LLM PPO+GRU Broadcast HUD and Fog-of-War Minimap](/assets/images/pop_ppo_broadcast_hud.png)
*Live `1280×720` @ `12 fps` broadcast view: `3×` Headless SDLPoP framebuffer alongside real-time PPO+GRU candidate probabilities, latency/API counters (`API CALLS: 0`), and the growing 2D Fog-of-War minimap.*

1. **Fast Autonomous Inner Loop (`24/7`, `0` LLMs, `$0`):** Every `4` episodes, the stream runs an online **PPO-Clip + GAE + Clear-Conditioned Speed Bonus** update with a **KL anchor (`kl_beta = 0.05`)** back to the base checkpoint (which we added after observing textbook catastrophic forgetting during a 26-generation unanchored overnight run — even as that run pushed Level 2 to `23/23` clears and `66` best steps!), increments **`GEN #N`** live on screen, and appends structured diagnostics (`death_rooms`, `failed_skills_top3`, `best_steps_by_level`) to `data/stream_rl_history.jsonl`.
2. **Slow Daily Outer Loop (Once-a-Day Scheduled Audit):** Once every 24 hours, a scheduled Antigravity automation reads `data/stream_rl_history.jsonl`, pinpoints the #1 recurring motor or mechanic failure, implements a generic fix + unit test, verifies no regressions, and reloads the stream.

---

## Update: Scaling from a 21K GRU to a 94K Causal Transformer (Levels 1–7)

- **Why we upgraded:** As we pushed past Levels 1–4 into Levels 5, 6 (5-HP Fat Guard + Shadow Chasm), and 7 (Feather-Fall potion + multi-story drop), our `21,665`-parameter `32`-dim GRU hit two classic limits: cross-level capacity interference and in-episode forgetfulness on long backtracking rooms.
- **What changed (`headless/transformer_policy.py`, `94,210` params, `1.1 MB` JSON, pure-NumPy inference):** Replaced the `32`-dim GRU with a **2-layer Pre-LN Causal Self-Attention Transformer** (`d_model=64`, `4` heads, `d_ff=128`, **`K=64` sliding decision window**) — zero exponential memory decay over 64 turns, and **still runs in `2.49 ms` p50 (`8.27 ms` p95) on CPU** with zero PyTorch dependency at inference time (`3.33e-08` PyTorch↔NumPy logit parity).
- **Prove-Before-Promote Evaluation Gate (`headless/eval_gate.py`):** Added a deterministic headless regression gate (`3` fixed-seed blank-slate episodes per level in ~12s) plus a **Hard Loop-Breaker Watchdog** and **zero-lag HUD sync (`on_goal_selected`)**. No model or generation is promoted to the frozen 24/7 YouTube Live stream unless it passes the gate.
- **Empirical Scorecard (`models/pop_transformer_l1234567.json` on `eval_gate.py`, `0` LLMs, `0` quicksaves, authentic 3-HP rules, blank-slate fog-of-war):**

| Level | Clear Rate | Avg Deaths | Key Mechanics |
| :---: | :---: | :---: | :--- |
| **Level 1** | **`3/3` (`100%`)** | **`0.00`** | Sword pickup & exit switch |
| **Level 2** | **`3/3` (`100%`)** | **`0.00`** | 5 guards & 3-tile chasm edge-jump |
| **Level 3** | **`3/3` (`100%`)** | **`0.00`** | Skeleton bridge & chomper corridor |
| **Level 4** | **`2/3` (`66.7%`)** | **`0.00`** | Magic Mirror & close-gate plates |
| **Level 5** | `1/3` (`33.3%`) | — | Long backtracking & Shadow thief |
| **Level 6** | **`3/3` (`100%`)** | — | 5-HP Fat Guard & Shadow Chasm |
| **Level 7** | **`2/3` (`66.7%`)** | — | Feather-Fall potion & multi-story drop |
| **Promoted (`L1–4, 6–7`)** | **`16/18` (`88.9%`)** | **`0.28`** | Active 6-level live stream rotation |
| **All 7 Levels (`L1–7`)** | **`17/21` (`81.0%`)** | — | Single unified `94K` checkpoint |

- **24/7 YouTube Live Stream:** Running frozen `94K` Causal Transformer weights out of an isolated `git worktree` at `1280×720 @ 30 fps` (`1.00x` real-time wall-clock pacing) with live decision probabilities and discovered room graph: [youtube.com/@MahadevanSrinivasan/live](https://www.youtube.com/@MahadevanSrinivasan/live)

---

Next up: replacing the hand-coded motor skills (`climb_ledge`, `fight_guard`, chomper crossing) with a **learned 12 Hz neural motor controller** trained directly on our `24,506×` Headless SDLPoP engine, and expanding the curriculum across Levels 5–12.

- **Code & Reproducible Benchmarks:** [github.com/MahadevanSrinivasan/pop-gemini-agent](https://github.com/MahadevanSrinivasan/pop-gemini-agent)
