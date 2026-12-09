/* Game 12 • 2026 FIDE WCC • D. Gukesh vs. Javokhir Sindarov — 33...Qe2+!! */
window.CHESS_DATA = {
  initialFen: "1k2r3/1p1brpR1/p2p4/2p4p/2P2b1P/1PPB1P2/P1K1qBQ1/7R",

  rootStep: {
    id: "root", from: "e6", to: "e2", san: "33...Qe2+!!",
    evalText: "-M4", evalPct: 4, checkSq: "c2", brilliantSq: "e2",
    commentary: "33...Qe2+!! Sindarov crashes into the 2nd rank. White's Qg2 cannot take e2 because Bf2 blocks the rank, Kc1 is sliced by Bf4, and only 34. Kb1 or 34. Bxe2 are legal — both lose by force.",
    legalMoves: [
      { from: "c2", to: "b1", san: "34. Kb1", nextId: "optA" },
      { from: "d3", to: "e2", san: "34. Bxe2", nextId: "optB" }
    ]
  },

  branches: {
    optA: {
      id: "optA", title: "Option A: 34. Kb1",
      steps: [
        { from: "c2", to: "b1", san: "34. Kb1", evalText: "-M4", evalPct: 4,
          commentary: "Gukesh sidesteps the check to b1 rather than walking into 34...Rxe2+ — but Black's Queen storms in with tempo." },
        { from: "e2", to: "d3", san: "34...Qxd3+", checkSq: "b1", evalText: "-M3", evalPct: 3,
          commentary: "34...Qxd3+! Eliminates the defender with check. Kc1 is cut off by Bf4 and a2 is blocked by White's own pawn — only 35. Ka1 or 35. Kb2 remain.",
          legalMoves: [
            { from: "b1", to: "a1", san: "35. Ka1", nextId: "path1" },
            { from: "b1", to: "b2", san: "35. Kb2", nextId: "path2" }
          ] }
      ]
    },
    optB: {
      id: "optB", title: "Option B: 34. Bxe2",
      steps: [
        { from: "d3", to: "e2", san: "34. Bxe2", evalText: "-14.2", evalPct: 8,
          commentary: "White captures the invading Queen, hoping to trade down — but Black's e7-Rook immediately replaces it with check." },
        { from: "e7", to: "e2", san: "34...Rxe2+", checkSq: "c2", evalText: "-M3", evalPct: 4,
          commentary: "34...Rxe2+! The Rook seizes the 2nd rank with check. White has just three King escapes (Kd3, Kd1, Kb1) and every single one collapses.",
          legalMoves: [
            { from: "c2", to: "d3", san: "35. Kd3", nextId: "path3" },
            { from: "c2", to: "d1", san: "35. Kd1", nextId: "path4" },
            { from: "c2", to: "b1", san: "35. Kb1", nextId: "path5" }
          ] }
      ]
    }
  },

  paths: {
    path1: {
      id: "path1", num: 1, parent: "optA", title: "35. Ka1", badge: "MATE IN 3", outcome: "36...Bf5#",
      steps: [
        { from: "b1", to: "a1", san: "35. Ka1", evalText: "-M2", evalPct: 2,
          commentary: "White retreats to a1, walking straight into a Queen raid along the long dark diagonal." },
        { from: "d3", to: "c3", san: "35...Qxc3+", checkSq: "a1", evalText: "-M2", evalPct: 2,
          commentary: "35...Qxc3+! Snatches the c3-pawn with check, driving the King right back to b1." },
        { from: "a1", to: "b1", san: "36. Kb1", evalText: "-M1", evalPct: 1,
          commentary: "36. Kb1 is forced — directly into the line of fire of Black's light-squared Bishop." },
        { from: "d7", to: "f5", san: "36...Bf5#", checkSq: "b1", evalText: "0–1", evalPct: 0, isTerminal: true,
          overlays: [{ type: "beam", color: "crimson", from: "f5", to: "b1" }, { type: "badge", sq: "f3", text: "BLOCKED" }],
          commentary: "36...Bf5# Checkmate! White's own pawn on f3 blocks Qg2 from reaching e4, sealing the f5–b1 mate diagonal." }
      ]
    },
    path2: {
      id: "path2", num: 2, parent: "optA", title: "35. Kb2", badge: "MATE IN 4", outcome: "37...Bxc1#",
      steps: [
        { from: "b1", to: "b2", san: "35. Kb2", evalText: "-M3", evalPct: 3,
          commentary: "Stepping up to b2 keeps the King on the 2nd rank, letting the Queen herd it to the rim." },
        { from: "d3", to: "d2", san: "35...Qd2+", checkSq: "b2", evalText: "-M3", evalPct: 2,
          commentary: "35...Qd2+! Forces the King out to a3 where Black's minor pieces weave a mating net." },
        { from: "b2", to: "a3", san: "36. Ka3", evalText: "-M2", evalPct: 2,
          commentary: "36. Ka3 is the only escape — and sets up a dazzling tactical finale." },
        { from: "d2", to: "c1", san: "36...Qc1+!", checkSq: "a3", evalText: "-M1", evalPct: 1,
          commentary: "36...Qc1+!! Double Queen sacrifice! White's h1-Rook is forced to take on c1." },
        { from: "h1", to: "c1", san: "37. Rxc1", evalText: "-M1", evalPct: 1,
          commentary: "37. Rxc1 is forced, leaving the c1–a3 diagonal wide open for Black's dark-squared Bishop." },
        { from: "f4", to: "c1", san: "37...Bxc1#", checkSq: "a3", evalText: "0–1", evalPct: 0, isTerminal: true,
          overlays: [{ type: "beam", color: "crimson", from: "c1", to: "a3" }, { type: "ghostQueen", sq: "c1" }],
          commentary: "37...Bxc1# Checkmate! The Bishop replaces the sacrificed Queen: Bd7 guards a4, c5 guards b4, and White's pawns block a2/b3." }
      ]
    },
    path3: {
      id: "path3", num: 3, parent: "optB", title: "35. Kd3", badge: "MATE IN 1", outcome: "35...Rd2#",
      steps: [
        { from: "c2", to: "d3", san: "35. Kd3", evalText: "-M1", evalPct: 1,
          commentary: "35. Kd3 walks right into the center of Black's crossfire — instant mate in one." },
        { from: "e2", to: "d2", san: "35...Rd2#", checkSq: "d3", evalText: "0–1", evalPct: 0, isTerminal: true,
          overlays: [{ type: "beam", color: "crimson", from: "d2", to: "d3" }, { type: "beam", color: "gold", from: "f4", to: "d2" }],
          commentary: "35...Rd2# Checkmate! Backed up by Bf4 on d2, the Rook shuts every square around d3 (35...Bf5# is also mate in 1)." }
      ]
    },
    path4: {
      id: "path4", num: 4, parent: "optB", title: "35. Kd1", badge: "QUEEN LOST", outcome: "36...Rxf2+!",
      steps: [
        { from: "c2", to: "d1", san: "35. Kd1", evalText: "-14.2", evalPct: 7,
          commentary: "35. Kd1 drops back to the first rank, but the Rook stays glued to the King." },
        { from: "e2", to: "d2", san: "35...Rd2+", checkSq: "d1", evalText: "-15.8", evalPct: 6,
          commentary: "35...Rd2+! Forces the King onto c1 — straight into the X-ray line of Black's f4-Bishop." },
        { from: "d1", to: "c1", san: "36. Kc1", evalText: "-16.4", evalPct: 5,
          commentary: "36. Kc1 is forced, aligning King and Bishop for a lethal discovered check." },
        { from: "d2", to: "f2", san: "36...Rxf2+!", checkSq: "c1", evalText: "-19.5", evalPct: 3, isTerminal: true,
          overlays: [{ type: "beam", color: "crimson", from: "f4", to: "c1", dashed: true }, { type: "arrow", color: "gold", from: "f2", to: "g2" }],
          commentary: "36...Rxf2+! Discovered check from Bf4 along the f4–c1 diagonal while the Rook takes Bf2 and attacks Qg2 — White loses the Queen." }
      ]
    },
    path5: {
      id: "path5", num: 5, parent: "optB", title: "35. Kb1", badge: "UNSTOPPABLE MATE NET", outcome: "36...Be5!",
      steps: [
        { from: "c2", to: "b1", san: "35. Kb1", evalText: "-M4", evalPct: 4,
          commentary: "35. Kb1 flees to the queenside, hoping the missing Queens buy breathing room." },
        { from: "d7", to: "f5", san: "35...Bf5+", checkSq: "b1", evalText: "-M3", evalPct: 3,
          commentary: "35...Bf5+! The d7-Bishop joins with devastating check, forcing the King to a1." },
        { from: "b1", to: "a1", san: "36. Ka1", evalText: "-M2", evalPct: 2,
          commentary: "36. Ka1 is the only legal move, exposing the entire a1–h8 diagonal." },
        { from: "f4", to: "e5", san: "36...Be5!", evalText: "-M2", evalPct: 1, isTerminal: true,
          overlays: [
            { type: "beam", color: "crimson", from: "f5", to: "b1" },
            { type: "beam", color: "crimson", from: "e5", to: "c3" },
            { type: "reticle", sq: "c3" },
            { type: "arrow", color: "gold", from: "e5", to: "g7" }
          ],
          commentary: "36...Be5! Twin Bishops lock the cage: ...Bxc3# and ...Re1# are unstoppable while Be5 also strikes Rg7." }
      ]
    }
  },

  slides: [
    { src: "assets/hero_tree.jpg", title: "The 33...Qe2+!! Refutation Tree",
      caption: "Overview of all five forced winning lines after D. Gukesh resigned in Game 12." },
    { src: "assets/option_a.jpg", title: "Option A: 34. Kb1 — Queen Raid & Double Sac",
      caption: "34...Qxd3+ leads to 36...Bf5# (f3 pawn blocks Qg2) or 36...Qc1+!! 37...Bxc1#." },
    { src: "assets/option_b.jpg", title: "Option B: 34. Bxe2 — Rook & Twin-Bishop Net",
      caption: "34...Rxe2+ crushes via 35...Rd2#, 36...Rxf2+! (winning Qg2), or 36...Be5!." }
  ]
};
