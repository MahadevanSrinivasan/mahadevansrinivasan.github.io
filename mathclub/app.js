// app.js - MathClub: Minimalist System 2 ("Think Slow") Mental Math

const SPOKEN_NUMBER_WORDS = {
    zero: 0, one: 1, won: 1, two: 2, to: 2, too: 2, three: 3, four: 4, for: 4,
    five: 5, six: 6, seven: 7, eight: 8, ate: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
    thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90
};

function parseSpokenNumber(transcript) {
    if (!transcript) return null;
    const cleaned = transcript.toLowerCase().trim();
    const digitMatch = cleaned.match(/-?\d+/);
    if (digitMatch) {
        return parseInt(digitMatch[0], 10);
    }
    const tokens = cleaned.replace(/[^a-z\s-]/g, "").split(/[\s-]+/).filter(Boolean);
    let total = 0;
    let matched = false;
    for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i];
        if (Object.prototype.hasOwnProperty.call(SPOKEN_NUMBER_WORDS, tok)) {
            total += SPOKEN_NUMBER_WORDS[tok];
            matched = true;
        }
    }
    return matched ? total : null;
}

function emptySystem2Stats() {
    return {
        stepsCompleted: 0,
        trapsCaught: 0,
        selfCorrections: 0,
        rushedMistakes: 0
    };
}

class MathClubApp {
    constructor() {
        this.activeView = "dashboard";
        this.activeAgeId = localStorage.getItem("mathclub_age_profile") || "age8_9";
        if (!window.AGE_PROFILES[this.activeAgeId]) {
            this.activeAgeId = "age8_9";
        }

        const savedMode = localStorage.getItem("mathclub_thinking_mode");
        this.sessionMode = (savedMode === "step" || savedMode === "slow" || savedMode === "fast")
            ? savedMode
            : "step";

        this.gameState = {
            activeDeck: null,
            currentProblem: null,
            typedAnswer: "",
            rightCount: 0,
            wrongCount: 0,
            questionIndex: 1,
            deckSize: 12,
            timer: null,
            secondsLeft: 0,
            isActive: false,
            isTransitioning: false,
            currentCardHadError: false,
            cardStartTime: 0,
            awaitingEstimate: false,
            stepsExpanded: false,
            stepIndex: 0,
            sessionSelfFixed: 0,
            sessionTrapsCaught: 0,
            sessionSeenKeys: new Set()
        };

        this.recognition = null;
        this.isListening = false;
        this.padDrawing = false;
        this.padInitialized = false;

        this.initDOM();
        this.loadStats();
        this.bindEvents();
        this.renderAgeProfile();
        this.updateDashboardStats();
        this.syncServerProgress();
        this.backupTimer = setInterval(() => this.syncServerProgress(), 60000);
    }

    initDOM() {
        this.views = {
            dashboard: document.getElementById("view-dashboard"),
            play: document.getElementById("view-play"),
            tips: document.getElementById("view-tips")
        };

        this.dom = {
            brandHome: document.getElementById("brand-home"),
            navTips: document.getElementById("nav-tips"),
            ageBtn4: document.getElementById("age-btn-age4"),
            ageBtn89: document.getElementById("age-btn-age8_9"),
            activeAgeSubtitle: document.getElementById("active-age-subtitle"),

            modeBtnStep: document.getElementById("mode-btn-step"),
            modeBtnSlow: document.getElementById("mode-btn-slow"),
            modeBtnFast: document.getElementById("mode-btn-fast"),

            primaryDecksList: document.getElementById("primary-decks-list"),
            moreDecksList: document.getElementById("more-decks-list"),
            btnToggleMoreCards: document.getElementById("btn-toggle-more-cards"),
            dashFooterStats: document.getElementById("dash-footer-stats"),

            btnBackToCards: document.getElementById("btn-back-to-cards"),
            tipsCardsGrid: document.getElementById("tips-cards-grid"),
            tipsViewTitle: document.getElementById("tips-view-title"),
            tipsViewSub: document.getElementById("tips-view-sub"),

            headerSoundIcon: document.getElementById("sound-icon"),

            flashcardPaper: document.getElementById("flashcard-paper"),
            gameTitle: document.getElementById("game-title"),
            gameTime: document.getElementById("game-time"),
            btnTogglePad: document.getElementById("btn-toggle-pad"),
            visualHelperBox: document.getElementById("visual-helper-box"),

            equationText: document.getElementById("equation-text"),
            stackTop: document.getElementById("stack-top"),
            stackOp: document.getElementById("stack-op"),
            stackBottom: document.getElementById("stack-bottom"),
            typingInput: document.getElementById("typing-input"),

            promptTextBox: document.getElementById("prompt-text-box"),
            promptQuestionText: document.getElementById("prompt-question-text"),
            promptTypingInput: document.getElementById("prompt-typing-input"),
            promptAnswerPill: document.getElementById("prompt-answer-pill"),

            hiddenInput: document.getElementById("hidden-mobile-input"),

            estimateBox: document.getElementById("estimate-box"),
            estimatePrompt: document.getElementById("estimate-prompt"),
            estimateOptions: document.getElementById("estimate-options"),
            estimateFeedback: document.getElementById("estimate-feedback"),
            btnSkipEstimate: document.getElementById("btn-skip-estimate"),

            stepsBox: document.getElementById("steps-box"),
            stepsList: document.getElementById("steps-list"),

            cardHintBanner: document.getElementById("card-hint-banner"),
            btnBreakDown: document.getElementById("btn-break-down"),
            btnVoiceListen: document.getElementById("btn-voice-listen"),
            voiceStatusText: document.getElementById("voice-status-text"),

            scratchpadOverlay: document.getElementById("scratchpad-overlay"),
            scratchpadCanvas: document.getElementById("scratchpad-canvas"),
            btnPadClear: document.getElementById("btn-pad-clear"),
            btnPadDone: document.getElementById("btn-pad-done"),

            resultsModal: document.getElementById("results-modal"),
            modalTitle: document.getElementById("modal-title"),
            modalSubnote: document.getElementById("modal-subnote"),
            modalSolved: document.getElementById("modal-solved"),
            modalSelfFixed: document.getElementById("modal-self-fixed"),
            modalTrapsCaught: document.getElementById("modal-traps-caught")
        };
    }

    bindEvents() {
        if (this.dom.brandHome) {
            this.dom.brandHome.addEventListener("click", () => {
                this.exitActiveGame();
                this.switchView("dashboard");
            });
        }
        if (this.dom.navTips) {
            this.dom.navTips.addEventListener("click", () => {
                this.exitActiveGame();
                this.switchView("tips");
            });
        }
        if (this.dom.btnBackToCards) {
            this.dom.btnBackToCards.addEventListener("click", () => this.switchView("dashboard"));
        }

        [this.dom.ageBtn4, this.dom.ageBtn89].forEach(btn => {
            if (!btn) return;
            btn.addEventListener("click", () => {
                this.setAgeProfile(btn.dataset.age);
            });
        });

        [this.dom.modeBtnStep, this.dom.modeBtnSlow, this.dom.modeBtnFast].forEach(btn => {
            if (!btn) return;
            btn.addEventListener("click", () => {
                this.sessionMode = btn.dataset.mode;
                localStorage.setItem("mathclub_thinking_mode", this.sessionMode);
                this.updateModeButtonsUI();
            });
        });

        if (this.dom.btnToggleMoreCards) {
            this.dom.btnToggleMoreCards.addEventListener("click", () => {
                const isHidden = this.dom.moreDecksList.hidden;
                this.dom.moreDecksList.hidden = !isHidden;
                this.dom.btnToggleMoreCards.textContent = isHidden ? "Hide extra decks ▴" : "More decks ▾";
            });
        }

        document.addEventListener("keydown", (e) => this.handleKeyboardInput(e));
        document.addEventListener("keyup", (e) => this.handleKeyboardRelease(e));

        if (this.dom.hiddenInput) {
            this.dom.hiddenInput.setAttribute("inputmode", "none");
            this.dom.hiddenInput.setAttribute("readonly", "readonly");
        }

        document.querySelectorAll(".key-cap").forEach(cap => {
            let lastTap = 0;
            const handleTap = (e) => {
                e.preventDefault();
                if (!this.gameState.isActive || this.gameState.isTransitioning) return;
                const now = Date.now();
                if (now - lastTap < 55) return;
                lastTap = now;

                const key = cap.dataset.key;
                if (key === "Clear") {
                    window.audioManager.playTick();
                    this.gameState.typedAnswer = "";
                    this.updateTypedDisplay();
                } else if (key === "Enter") {
                    this.submitAnswer();
                } else if (key >= "0" && key <= "9") {
                    if (this.gameState.awaitingEstimate) {
                        return;
                    }
                    if (this.gameState.typedAnswer.length < 8) {
                        window.audioManager.playTick();
                        this.gameState.typedAnswer += key;
                        this.updateTypedDisplay();
                    }
                }

                cap.classList.add("active");
                setTimeout(() => cap.classList.remove("active"), 100);
            };
            cap.addEventListener("touchstart", handleTap, { passive: false });
            cap.addEventListener("mousedown", handleTap);
        });

        const quitBtn = document.getElementById("btn-quit-game");
        if (quitBtn) {
            quitBtn.addEventListener("click", () => {
                this.exitActiveGame();
                this.switchView("dashboard");
            });
        }

        if (this.dom.gameTitle) {
            this.dom.gameTitle.title = "Tap to adjust difficulty level (Lv 1–5)";
            this.dom.gameTitle.addEventListener("click", () => {
                if (!this.gameState.isActive || !this.gameState.activeDeck) return;
                const deckId = this.gameState.activeDeck.id;
                const prog = this.getProfileProgress();
                const cur = this.getDeckTier(deckId);
                const next = (cur % 5) + 1;
                prog.deckTiers[deckId] = next;
                this.saveAdaptiveProgress();
                this.dom.gameTitle.textContent = `${this.gameState.activeDeck.title} · Lv ${next}`;
                this.renderAgeProfile();
                this.generateNextCard();
            });
        }

        if (this.dom.btnSkipEstimate) {
            this.dom.btnSkipEstimate.addEventListener("click", () => {
                this.gameState.awaitingEstimate = false;
                if (this.dom.estimateBox) {
                    this.dom.estimateBox.hidden = true;
                }
            });
        }

        if (this.dom.btnBreakDown) {
            this.dom.btnBreakDown.addEventListener("click", () => {
                if (!this.gameState.isActive || !this.gameState.currentProblem) return;
                this.gameState.stepsExpanded = true;
                this.gameState.stepIndex = 0;
                this.gameState.typedAnswer = "";
                this.renderCardScaffolding();
                this.updateTypedDisplay();
            });
        }

        this.bindScratchpadEvents();

        const btnCloseModal = document.getElementById("btn-close-modal");
        if (btnCloseModal) {
            btnCloseModal.addEventListener("click", () => {
                this.dom.resultsModal.classList.remove("active");
                this.switchView("dashboard");
            });
        }

        const btnRetryLevel = document.getElementById("btn-retry-level");
        if (btnRetryLevel) {
            btnRetryLevel.addEventListener("click", () => {
                this.dom.resultsModal.classList.remove("active");
                if (this.gameState.activeDeck) {
                    this.startDeck(this.gameState.activeDeck);
                }
            });
        }

        const btnSound = document.getElementById("btn-toggle-sound");
        if (btnSound) {
            btnSound.addEventListener("click", () => {
                const current = window.audioManager.isEnabled;
                window.audioManager.setSoundEnabled(!current);
                this.updateSoundToggleUI();
            });
        }
        this.updateSoundToggleUI();

        const hasSpeech = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
        if (this.dom.btnVoiceListen) {
            this.dom.btnVoiceListen.hidden = !hasSpeech;
            if (hasSpeech) {
                this.dom.btnVoiceListen.addEventListener("click", () => this.toggleVoiceListening());
            }
        }
    }

    bindScratchpadEvents() {
        if (this.dom.btnTogglePad) {
            this.dom.btnTogglePad.addEventListener("click", () => this.toggleScratchpad());
        }
        if (this.dom.btnPadDone) {
            this.dom.btnPadDone.addEventListener("click", () => this.closeScratchpad());
        }
        if (this.dom.btnPadClear) {
            this.dom.btnPadClear.addEventListener("click", () => this.clearScratchpad());
        }

        const canvas = this.dom.scratchpadCanvas;
        if (!canvas) return;

        const getPoint = (e) => {
            const rect = canvas.getBoundingClientRect();
            const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
            const clientX = touch ? touch.clientX : e.clientX;
            const clientY = touch ? touch.clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        };

        const startDraw = (e) => {
            e.preventDefault();
            this.ensureScratchpadSized();
            const ctx = canvas.getContext("2d");
            const pt = getPoint(e);
            this.padDrawing = true;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
        };

        const moveDraw = (e) => {
            if (!this.padDrawing) return;
            e.preventDefault();
            const ctx = canvas.getContext("2d");
            const pt = getPoint(e);
            ctx.lineTo(pt.x, pt.y);
            ctx.strokeStyle = "#93c5fd";
            ctx.lineWidth = 3;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();
        };

        const endDraw = (e) => {
            if (!this.padDrawing) return;
            e.preventDefault();
            this.padDrawing = false;
        };

        canvas.addEventListener("mousedown", startDraw);
        canvas.addEventListener("mousemove", moveDraw);
        canvas.addEventListener("mouseup", endDraw);
        canvas.addEventListener("mouseleave", endDraw);

        canvas.addEventListener("touchstart", startDraw, { passive: false });
        canvas.addEventListener("touchmove", moveDraw, { passive: false });
        canvas.addEventListener("touchend", endDraw, { passive: false });
        canvas.addEventListener("touchcancel", endDraw, { passive: false });
    }

    ensureScratchpadSized() {
        const canvas = this.dom.scratchpadCanvas;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const targetW = Math.round(rect.width);
        const targetH = Math.round(rect.height);
        if (!this.padInitialized || canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
            this.padInitialized = true;
        }
    }

    toggleScratchpad() {
        if (!this.dom.scratchpadOverlay) return;
        const isHidden = this.dom.scratchpadOverlay.hidden;
        if (isHidden) {
            this.dom.scratchpadOverlay.hidden = false;
            if (this.dom.btnTogglePad) this.dom.btnTogglePad.classList.add("active");
            this.ensureScratchpadSized();
        } else {
            this.closeScratchpad();
        }
    }

    closeScratchpad() {
        if (this.dom.scratchpadOverlay) {
            this.dom.scratchpadOverlay.hidden = true;
        }
        if (this.dom.btnTogglePad) {
            this.dom.btnTogglePad.classList.remove("active");
        }
    }

    clearScratchpad() {
        const canvas = this.dom.scratchpadCanvas;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    exitActiveGame() {
        this.stopGameTimers();
        this.stopVoiceListening();
        this.closeScratchpad();
        this.gameState.isActive = false;
    }

    getActiveProfile() {
        return window.AGE_PROFILES[this.activeAgeId] || window.AGE_PROFILES.age8_9;
    }

    setAgeProfile(ageId) {
        if (!window.AGE_PROFILES[ageId]) return;
        this.activeAgeId = ageId;
        localStorage.setItem("mathclub_age_profile", ageId);

        if (this.gameState.isActive) {
            this.exitActiveGame();
            this.switchView("dashboard");
        }
        this.renderAgeProfile();
        this.updateDashboardStats();
    }

    updateModeButtonsUI() {
        if (this.dom.modeBtnStep) {
            this.dom.modeBtnStep.classList.toggle("active", this.sessionMode === "step");
        }
        if (this.dom.modeBtnSlow) {
            this.dom.modeBtnSlow.classList.toggle("active", this.sessionMode === "slow");
        }
        if (this.dom.modeBtnFast) {
            this.dom.modeBtnFast.classList.toggle("active", this.sessionMode === "fast");
        }
    }

    renderAgeProfile() {
        const profile = this.getActiveProfile();

        if (this.dom.ageBtn4) {
            this.dom.ageBtn4.classList.toggle("active", this.activeAgeId === "age4");
        }
        if (this.dom.ageBtn89) {
            this.dom.ageBtn89.classList.toggle("active", this.activeAgeId === "age8_9");
        }

        if (this.dom.activeAgeSubtitle) {
            this.dom.activeAgeSubtitle.textContent = `${profile.label} · ${profile.subtitle}`;
        }
        this.updateModeButtonsUI();

        if (this.dom.primaryDecksList) {
            this.dom.primaryDecksList.innerHTML = "";
            (profile.primaryDecks || []).forEach(deck => {
                this.dom.primaryDecksList.appendChild(this.createDeckButton(deck));
            });
        }

        const moreDecks = profile.moreDecks || [];
        if (this.dom.moreDecksList && this.dom.btnToggleMoreCards) {
            this.dom.moreDecksList.innerHTML = "";
            this.dom.moreDecksList.hidden = true;
            if (moreDecks.length === 0) {
                this.dom.btnToggleMoreCards.hidden = true;
            } else {
                this.dom.btnToggleMoreCards.hidden = false;
                this.dom.btnToggleMoreCards.textContent = "More decks ▾";
                moreDecks.forEach(deck => {
                    this.dom.moreDecksList.appendChild(this.createDeckButton(deck));
                });
            }
        }

        this.renderAllTipsView();
    }

    createDeckButton(deck) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "deck-pill-btn";
        const tier = this.getDeckTier(deck.id);
        const wins = this.getDeckWins(deck.id);
        const badgeText = wins > 0 ? `Lv ${tier} · ${wins} done` : `Lv ${tier}`;
        btn.innerHTML = `
            <span>${deck.title}</span>
            <span class="deck-pill-badge">${badgeText}</span>
        `;
        btn.addEventListener("click", () => this.startDeck(deck));
        return btn;
    }

    renderAllTipsView() {
        const profile = this.getActiveProfile();
        if (this.dom.tipsViewTitle) {
            this.dom.tipsViewTitle.textContent = `${profile.label} · Thinking Strategies`;
        }
        if (this.dom.tipsViewSub) {
            this.dom.tipsViewSub.textContent = profile.subtitle;
        }
        if (!this.dom.tipsCardsGrid) return;
        this.dom.tipsCardsGrid.innerHTML = "";
        (profile.tips || []).forEach(tip => {
            const card = document.createElement("div");
            card.className = "tip-card-item";
            card.innerHTML = `
                <h3>${tip.title}</h3>
                <div class="tip-formula-box">${tip.formula}</div>
                <p>${tip.body}</p>
                <button type="button" class="btn-try-tip">Practice this strategy</button>
            `;
            card.querySelector("button").addEventListener("click", () => {
                if (tip.practiceDeckId) {
                    this.startDeckById(tip.practiceDeckId);
                } else if (profile.primaryDecks.length > 0) {
                    this.startDeck(profile.primaryDecks[0]);
                }
            });
            this.dom.tipsCardsGrid.appendChild(card);
        });
    }

    startDeckById(deckId) {
        const profile = this.getActiveProfile();
        const allDecks = (profile.primaryDecks || []).concat(profile.moreDecks || []);
        const found = allDecks.find(d => d.id === deckId) || allDecks[0];
        if (found) this.startDeck(found);
    }

    switchView(viewName) {
        this.activeView = viewName;
        Object.keys(this.views).forEach(k => {
            if (this.views[k]) {
                this.views[k].classList.toggle("active", k === viewName);
            }
        });
        if (this.dom.navTips) {
            this.dom.navTips.classList.toggle("active", viewName === "tips");
        }
        if (viewName === "dashboard") {
            this.updateDashboardStats();
        }
    }

    updateSoundToggleUI() {
        const enabled = window.audioManager.isEnabled;
        if (this.dom.headerSoundIcon) {
            this.dom.headerSoundIcon.textContent = enabled ? "🔊" : "🔇";
        }
    }

    // ================= CALM THINKING GAME LOOP =================

    startDeck(deckDef) {
        const profile = this.getActiveProfile();
        this.gameState.activeDeck = deckDef;
        this.gameState.rightCount = 0;
        this.gameState.wrongCount = 0;
        this.gameState.questionIndex = 1;
        this.gameState.deckSize = profile.deckSize || 12;
        this.gameState.typedAnswer = "";
        this.gameState.isActive = true;
        this.gameState.isTransitioning = false;
        this.gameState.currentCardHadError = false;
        this.gameState.awaitingEstimate = false;
        this.gameState.stepsExpanded = false;
        this.gameState.stepIndex = 0;
        this.gameState.sessionSelfFixed = 0;
        this.gameState.sessionTrapsCaught = 0;
        this.gameState.sessionSeenKeys = new Set();
        this.gameState.secondsLeft = this.sessionMode === "fast" ? (profile.timeLimit || 110) : 0;

        this.switchView("play");

        const curTier = this.getDeckTier(deckDef.id);
        this.dom.gameTitle.textContent = `${deckDef.title} · Lv ${curTier}`;
        this.dom.cardHintBanner.hidden = true;
        this.dom.flashcardPaper.classList.remove("card-correct", "card-nudge");
        this.closeScratchpad();

        this.stopGameTimers();
        if (this.sessionMode === "fast") {
            this.updateTimeOrDeckHud();
            this.gameState.timer = setInterval(() => {
                this.gameState.secondsLeft--;
                this.updateTimeOrDeckHud();
                if (this.gameState.secondsLeft <= 0) {
                    this.endSession();
                }
            }, 1000);
        } else {
            this.updateTimeOrDeckHud();
        }

        this.generateNextCard();
    }

    stopGameTimers() {
        if (this.gameState.timer) {
            clearInterval(this.gameState.timer);
            this.gameState.timer = null;
        }
    }

    updateTimeOrDeckHud() {
        if (this.sessionMode === "fast") {
            const sec = Math.max(0, this.gameState.secondsLeft);
            const m = Math.floor(sec / 60);
            const s = sec % 60;
            this.dom.gameTime.textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
        } else {
            this.dom.gameTime.textContent = `${this.gameState.questionIndex} / ${this.gameState.deckSize}`;
        }
    }

    generateNextCard() {
        this.gameState.typedAnswer = "";
        this.gameState.isTransitioning = false;
        this.gameState.currentCardHadError = false;
        this.gameState.cardStartTime = Date.now();
        this.gameState.awaitingEstimate = false;
        this.gameState.stepsExpanded = (this.sessionMode === "step");
        this.gameState.stepIndex = 0;

        this.dom.flashcardPaper.classList.remove("card-correct", "card-nudge");
        this.dom.cardHintBanner.hidden = true;
        this.clearScratchpad();
        this.closeScratchpad();

        const deckId = this.gameState.activeDeck ? this.gameState.activeDeck.id : "default";
        const curTier = this.getDeckTier(deckId);
        const profileProg = this.getProfileProgress();
        const avoidKeys = new Set(
            (profileProg.recentSolved || []).concat(Array.from(this.gameState.sessionSeenKeys || []))
        );
        const missedQueue = (profileProg.missedByDeck && profileProg.missedByDeck[deckId]) || [];

        const problem = window.MathGenerator.generate(this.gameState.activeDeck, {
            tier: curTier,
            ageId: this.activeAgeId,
            avoidKeys,
            missedQueue
        });
        this.gameState.currentProblem = problem;
        if (problem && problem.alwaysUseSteps === true && Array.isArray(problem.steps) && problem.steps.length > 0) {
            this.gameState.stepsExpanded = true;
        }
        const probKey = `${problem.left}${problem.operator}${problem.right}`;
        if (this.gameState.sessionSeenKeys) {
            this.gameState.sessionSeenKeys.add(probKey);
        }

        this.renderProblemEquation(problem);
        this.renderEstimateCheck(problem);
        this.renderCardScaffolding();
        this.updateTypedDisplay();
        this.updateTimeOrDeckHud();
    }

    isInlineEquationProblem(problem) {
        return Boolean(problem && (problem.operator === "sq_eq" || problem.operator === "^"));
    }

    renderInlinePromptEquation(problem, isCompleted) {
        if (!problem || !this.dom.promptQuestionText) return;
        const val = this.gameState.typedAnswer || "?";
        const steps = Array.isArray(problem.steps) ? problem.steps : [];
        const stepIdx = this.gameState.stepIndex;

        if (problem.operator === "sq_eq") {
            const x = problem.left;
            const prev = x - 1;
            if (isCompleted || stepIdx >= 3) {
                this.dom.promptQuestionText.innerHTML =
                    `<div class="inline-eq-line">${x}² = <span class="inline-slot filled">${prev}</span>² + <span class="inline-slot filled">${prev}</span> + <span class="inline-slot filled">${x}</span></div>`;
                return;
            }
            const activeStep = steps[stepIdx];
            const cue = (activeStep && activeStep.label)
                ? `<div class="inline-target-sub">${activeStep.label}</div>`
                : "";
            let eqHtml = "";
            if (stepIdx === 0) {
                eqHtml = `${x}² = <span class="inline-slot active">${val}</span>² + <span class="inline-slot empty">___</span> + <span class="inline-slot empty">___</span>`;
            } else if (stepIdx === 1) {
                eqHtml = `${x}² = <span class="inline-slot filled">${prev}</span>² + <span class="inline-slot active">${val}</span> + <span class="inline-slot empty">___</span>`;
            } else {
                eqHtml = `${x}² = <span class="inline-slot filled">${prev}</span>² + <span class="inline-slot filled">${prev}</span> + <span class="inline-slot active">${val}</span>`;
            }
            this.dom.promptQuestionText.innerHTML = `${cue}<div class="inline-eq-line">${eqHtml}</div>`;
            return;
        }

        if (problem.operator === "^") {
            if (isCompleted) {
                this.dom.promptQuestionText.innerHTML =
                    `<div class="inline-eq-line">${problem.promptText} = <span class="inline-slot filled">${problem.answer}</span></div>`;
                return;
            }
            if (this.gameState.stepsExpanded && steps.length > 0 && stepIdx < steps.length) {
                const step = steps[stepIdx];
                const slotHtml = `<span class="inline-slot active">${val}</span>`;
                const stepEq = step.equation.indexOf("[?]") !== -1
                    ? step.equation.replace("[?]", slotHtml)
                    : step.equation.replace("?", slotHtml);
                this.dom.promptQuestionText.innerHTML =
                    `<div class="inline-target-sub">${problem.promptText} · ${step.label}</div>` +
                    `<div class="inline-eq-line">${stepEq}</div>`;
                return;
            }
            this.dom.promptQuestionText.innerHTML =
                `<div class="inline-eq-line">${problem.promptText} = <span class="inline-slot active">${val}</span></div>`;
        }
    }

    renderProblemEquation(problem) {
        if (this.isInlineEquationProblem(problem)) {
            this.dom.equationText.hidden = true;
            this.dom.promptTextBox.hidden = false;
            this.dom.promptQuestionText.classList.add("is-short-eq", "is-inline-eq");
            this.renderInlinePromptEquation(problem, false);
        } else if (problem.promptText) {
            this.dom.equationText.hidden = true;
            this.dom.promptTextBox.hidden = false;
            this.dom.promptQuestionText.classList.remove("is-inline-eq");
            this.dom.promptQuestionText.textContent = problem.promptText;
            this.dom.promptQuestionText.classList.toggle("is-short-eq", problem.promptText.length <= 26);
        } else {
            this.dom.promptQuestionText.classList.remove("is-inline-eq");
            this.dom.promptTextBox.hidden = true;
            this.dom.equationText.hidden = false;
            if (problem.right === null) {
                this.dom.stackTop.textContent = problem.visualHelper ? problem.visualHelper.emoji : "⭐";
                this.dom.stackOp.textContent = "";
                this.dom.stackBottom.textContent = "Count";
            } else {
                this.dom.stackTop.textContent = String(problem.left);
                this.dom.stackOp.textContent = problem.operator;
                this.dom.stackBottom.textContent = String(problem.right);
            }
        }

        if (problem.visualHelper) {
            this.dom.visualHelperBox.hidden = false;
            const vh = problem.visualHelper;
            if (vh.type === "add") {
                this.dom.visualHelperBox.innerHTML = `<span>${vh.leftGroup}</span> <strong style="margin:0 6px;">+</strong> <span>${vh.rightGroup}</span>`;
            } else if (vh.type === "sub") {
                const kept = Array(vh.total - vh.taken).fill(vh.emoji).join(" ");
                const crossed = Array(vh.taken).fill(`<span class="crossed-emoji">${vh.emoji}</span>`).join(" ");
                this.dom.visualHelperBox.innerHTML = `${kept} ${crossed}`;
            } else if (vh.type === "count") {
                this.dom.visualHelperBox.innerHTML = `<span>${vh.leftGroup}</span>`;
            }
        } else {
            this.dom.visualHelperBox.hidden = true;
            this.dom.visualHelperBox.innerHTML = "";
        }
    }

    renderEstimateCheck(problem) {
        const shouldShowEstimate = (
            this.sessionMode === "slow" &&
            problem.estimate &&
            (this.gameState.questionIndex % 3 === 1)
        );
        if (!shouldShowEstimate) {
            this.gameState.awaitingEstimate = false;
            this.dom.estimateBox.hidden = true;
            return;
        }

        const est = problem.estimate;
        this.gameState.awaitingEstimate = true;
        this.dom.estimateBox.hidden = false;
        this.dom.estimatePrompt.textContent = est.prompt;
        this.dom.estimateFeedback.hidden = true;
        this.dom.estimateFeedback.textContent = "";
        this.dom.estimateOptions.innerHTML = "";

        est.options.forEach((optText, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "estimate-opt-btn";
            btn.textContent = optText;
            btn.addEventListener("click", () => {
                if (!this.gameState.isActive) return;
                this.gameState.awaitingEstimate = false;
                const allBtns = this.dom.estimateOptions.querySelectorAll(".estimate-opt-btn");
                allBtns.forEach(b => {
                    b.disabled = true;
                });
                if (idx === est.correctIndex) {
                    btn.classList.add("chosen-good");
                    this.dom.estimateFeedback.textContent = "Nice ballpark! Now solve carefully.";
                } else {
                    btn.classList.add("chosen-close");
                    this.dom.estimateFeedback.textContent = `Ballpark is ${est.options[est.correctIndex]} — check calmly below.`;
                }
                this.dom.estimateFeedback.hidden = false;
            });
            this.dom.estimateOptions.appendChild(btn);
        });
    }

    renderCardScaffolding() {
        const problem = this.gameState.currentProblem;
        const steps = (problem && Array.isArray(problem.steps)) ? problem.steps : [];
        const showSteps = this.gameState.stepsExpanded && steps.length > 0;
        const isInline = this.isInlineEquationProblem(problem);

        if (this.dom.btnBreakDown) {
            this.dom.btnBreakDown.hidden = showSteps || steps.length === 0;
        }

        if (isInline) {
            this.dom.stepsBox.hidden = true;
            this.dom.stepsList.innerHTML = "";
            if (this.dom.promptAnswerPill) {
                this.dom.promptAnswerPill.hidden = true;
            }
            return;
        }

        if (!showSteps) {
            this.dom.stepsBox.hidden = true;
            if (this.dom.promptAnswerPill) this.dom.promptAnswerPill.hidden = false;
            return;
        }

        this.dom.stepsBox.hidden = false;
        this.dom.stepsList.innerHTML = "";
        const activeIdx = this.gameState.stepIndex;

        // When showing steps, keep the main answer pill clean if multiple steps remain (or equation-only mode)
        if (this.dom.promptAnswerPill) {
            this.dom.promptAnswerPill.hidden = Boolean(problem && problem.alwaysUseSteps) || (steps.length > 1 && activeIdx < steps.length - 1);
        }

        steps.forEach((step, idx) => {
            const row = document.createElement("div");
            if (idx < activeIdx) {
                row.className = "step-row done";
                const resolvedEq = step.equation.indexOf("[?]") !== -1
                    ? step.equation.replace("[?]", String(step.answer))
                    : step.equation.replace("?", String(step.answer));
                row.innerHTML = `
                    <span>✓ ${step.label}</span>
                    <span class="step-row-eq">${resolvedEq}</span>
                `;
            } else if (idx === activeIdx) {
                row.className = "step-row active";
                const typed = this.gameState.typedAnswer || "?";
                const activeEq = step.equation.indexOf("[?]") !== -1
                    ? step.equation.replace("[?]", `[${typed}]`)
                    : step.equation.replace("?", `[${typed}]`);
                row.innerHTML = `
                    <span>Step ${idx + 1} of ${steps.length} · ${step.label}</span>
                    <span class="step-row-eq">${activeEq}</span>
                `;
            } else {
                row.className = "step-row pending";
                row.innerHTML = `
                    <span>Step ${idx + 1} · ${step.label}</span>
                    <span class="step-row-eq">${step.equation}</span>
                `;
            }
            this.dom.stepsList.appendChild(row);
        });
    }

    updateTypedDisplay() {
        const val = this.gameState.typedAnswer;
        const problem = this.gameState.currentProblem;
        if (this.isInlineEquationProblem(problem)) {
            this.renderInlinePromptEquation(problem, this.gameState.isTransitioning);
            return;
        }

        const steps = (problem && Array.isArray(problem.steps)) ? problem.steps : [];
        const inIntermediateStep = (
            this.gameState.stepsExpanded &&
            steps.length > 1 &&
            this.gameState.stepIndex < steps.length - 1
        );

        const mainText = (!val || inIntermediateStep) ? "?" : val;
        const isPlaceholder = (!val || inIntermediateStep);

        if (this.dom.typingInput) {
            this.dom.typingInput.textContent = mainText;
            this.dom.typingInput.classList.toggle("placeholder", isPlaceholder);
        }
        if (this.dom.promptTypingInput) {
            this.dom.promptTypingInput.textContent = mainText;
            this.dom.promptTypingInput.classList.toggle("placeholder", isPlaceholder);
        }

        if (this.gameState.stepsExpanded) {
            this.renderCardScaffolding();
        }
    }

    submitAnswer() {
        if (!this.gameState.isActive || this.gameState.isTransitioning) return;
        if (this.gameState.awaitingEstimate) {
            this.dom.cardHintBanner.textContent = "Tap a quick estimate first (or Skip).";
            this.dom.cardHintBanner.hidden = false;
            return;
        }
        if (this.gameState.typedAnswer === "") return;

        const userVal = parseInt(this.gameState.typedAnswer, 10);
        const problem = this.gameState.currentProblem;
        const steps = (problem && Array.isArray(problem.steps)) ? problem.steps : [];

        if (this.gameState.stepsExpanded && steps.length > 0) {
            const activeStep = steps[this.gameState.stepIndex];
            if (userVal === activeStep.answer) {
                this.incrementSystem2Counter("stepsCompleted", 1);
                if (this.gameState.stepIndex < steps.length - 1) {
                    window.audioManager.playTick();
                    this.gameState.stepIndex++;
                    this.gameState.typedAnswer = "";
                    this.dom.cardHintBanner.hidden = true;
                    this.dom.flashcardPaper.classList.remove("card-nudge");
                    this.renderCardScaffolding();
                    this.updateTypedDisplay();
                    return;
                }
                this.completeCurrentCard();
                return;
            }
            this.handleWrongAttempt(activeStep);
            return;
        }

        if (userVal === problem.answer) {
            this.completeCurrentCard();
        } else {
            this.handleWrongAttempt(null);
        }
    }

    completeCurrentCard() {
        this.gameState.isTransitioning = true;
        this.gameState.rightCount++;
        const problem = this.gameState.currentProblem;

        if (!this.gameState.currentCardHadError && this.gameState.activeDeck) {
            this.recordCardMastered(this.gameState.activeDeck.id, problem);
        }
        if (this.gameState.currentCardHadError) {
            this.gameState.sessionSelfFixed++;
            this.incrementSystem2Counter("selfCorrections", 1);
        }
        if (problem && problem.isTrap && !this.gameState.currentCardHadError) {
            this.gameState.sessionTrapsCaught++;
            this.incrementSystem2Counter("trapsCaught", 1);
        }

        if (problem && problem.alwaysUseSteps && problem.hintText) {
            if (Array.isArray(problem.steps)) {
                this.gameState.stepIndex = problem.steps.length;
                this.renderCardScaffolding();
            }
            this.dom.cardHintBanner.textContent = problem.hintText;
            this.dom.cardHintBanner.hidden = false;
        } else {
            this.dom.cardHintBanner.hidden = true;
        }
        if (this.isInlineEquationProblem(problem)) {
            this.renderInlinePromptEquation(problem, true);
        }
        this.dom.flashcardPaper.classList.remove("card-nudge");
        this.dom.flashcardPaper.classList.add("card-correct");
        window.audioManager.playCorrect();

        const delayMs = (problem && problem.alwaysUseSteps) ? 900 : 420;
        setTimeout(() => {
            if (!this.gameState.isActive) return;
            if (this.sessionMode !== "fast") {
                if (this.gameState.questionIndex >= this.gameState.deckSize) {
                    this.endSession();
                    return;
                }
                this.gameState.questionIndex++;
            }
            this.generateNextCard();
        }, delayMs);
    }

    handleWrongAttempt(activeStep) {
        const problem = this.gameState.currentProblem;
        const elapsedMs = Date.now() - this.gameState.cardStartTime;

        window.audioManager.playIncorrect();
        this.gameState.wrongCount++;
        this.gameState.currentCardHadError = true;
        if (this.gameState.activeDeck && problem) {
            this.recordCardMissed(this.gameState.activeDeck.id, problem);
        }

        this.dom.flashcardPaper.classList.add("card-nudge");

        if (this.sessionMode === "slow" && !this.gameState.stepsExpanded) {
            if (elapsedMs < 2000) {
                this.incrementSystem2Counter("rushedMistakes", 1);
                this.dom.cardHintBanner.textContent = "Take a breath — System 1 jumped fast! Let's break it into steps.";
            } else if (problem && problem.isTrap && problem.trapNote) {
                this.dom.cardHintBanner.textContent = problem.trapNote;
            } else {
                this.dom.cardHintBanner.textContent = "Let's break this into calm steps.";
            }
            this.dom.cardHintBanner.hidden = false;
            this.gameState.stepsExpanded = true;
            this.gameState.stepIndex = 0;
            this.gameState.typedAnswer = "";
            this.renderCardScaffolding();
            this.updateTypedDisplay();
            return;
        }

        if (problem && problem.isTrap && problem.trapNote) {
            this.dom.cardHintBanner.textContent = problem.trapNote;
        } else if (activeStep) {
            this.dom.cardHintBanner.textContent = `Check calmly: ${activeStep.label} (${activeStep.equation})`;
        } else if (problem && problem.hintText) {
            this.dom.cardHintBanner.textContent = problem.hintText;
        } else {
            this.dom.cardHintBanner.textContent = "Take a breath and check each piece.";
        }
        this.dom.cardHintBanner.hidden = false;
        this.gameState.typedAnswer = "";
        this.updateTypedDisplay();
    }

    endSession() {
        this.exitActiveGame();
        window.audioManager.playVictory();

        const totalAttempts = this.gameState.rightCount + this.gameState.wrongCount;
        const acc = totalAttempts > 0 ? Math.round((this.gameState.rightCount / totalAttempts) * 100) : 100;

        let levelUpMsg = "";
        if (this.gameState.activeDeck) {
            const deckId = this.gameState.activeDeck.id;
            const prog = this.getProfileProgress();
            prog.deckWins[deckId] = (prog.deckWins[deckId] || 0) + (this.gameState.rightCount > 0 ? 1 : 0);
            const curTier = this.getDeckTier(deckId);
            if (this.gameState.rightCount >= 6 && acc >= 85 && curTier < 6) {
                const nextTier = curTier + 1;
                prog.deckTiers[deckId] = nextTier;
                levelUpMsg = `Level ${nextTier} unlocked for ${this.gameState.activeDeck.title}.`;
            } else if (totalAttempts >= 6 && acc < 55 && curTier > 1) {
                prog.deckTiers[deckId] = curTier - 1;
            }
            this.saveAdaptiveProgress();
            this.renderAgeProfile();
        }

        this.saveSessionStats(this.gameState.rightCount, acc);

        this.dom.modalTitle.textContent = "Round Complete";
        if (levelUpMsg) {
            this.dom.modalSubnote.textContent = levelUpMsg;
            this.dom.modalSubnote.hidden = false;
        } else {
            this.dom.modalSubnote.hidden = true;
        }

        const totalCards = this.sessionMode === "fast" ? this.gameState.rightCount : this.gameState.deckSize;
        this.dom.modalSolved.textContent = `${this.gameState.rightCount} / ${totalCards}`;
        this.dom.modalSelfFixed.textContent = String(this.gameState.sessionSelfFixed);
        this.dom.modalTrapsCaught.textContent = String(this.gameState.sessionTrapsCaught);
        this.dom.resultsModal.classList.add("active");
    }

    // ================= KEYBOARD & VOICE INPUT =================

    handleKeyboardInput(e) {
        if (!this.gameState.isActive || this.gameState.isTransitioning) return;
        const key = e.key;

        if (key >= "0" && key <= "9") {
            if (this.gameState.awaitingEstimate) return;
            if (this.gameState.typedAnswer.length < 8) {
                window.audioManager.playTick();
                this.gameState.typedAnswer += key;
                this.updateTypedDisplay();
            }
            const cap = document.getElementById(`key-${key}`);
            if (cap) cap.classList.add("active");
        } else if (key === "Backspace" || key === "Delete" || key === "Escape") {
            e.preventDefault();
            window.audioManager.playTick();
            this.gameState.typedAnswer = this.gameState.typedAnswer.slice(0, -1);
            this.updateTypedDisplay();
            const cap = document.getElementById("key-backspace");
            if (cap) cap.classList.add("active");
        } else if (key === "Enter" || key === " ") {
            e.preventDefault();
            this.submitAnswer();
            const cap = document.getElementById("key-enter");
            if (cap) cap.classList.add("active");
        }
    }

    handleKeyboardRelease(e) {
        const key = e.key;
        if (key >= "0" && key <= "9") {
            const cap = document.getElementById(`key-${key}`);
            if (cap) cap.classList.remove("active");
        } else if (key === "Backspace" || key === "Delete" || key === "Escape") {
            const cap = document.getElementById("key-backspace");
            if (cap) cap.classList.remove("active");
        } else if (key === "Enter" || key === " ") {
            const cap = document.getElementById("key-enter");
            if (cap) cap.classList.remove("active");
        }
    }

    toggleVoiceListening() {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) return;

        if (this.isListening) {
            this.stopVoiceListening();
            return;
        }

        try {
            this.recognition = new SpeechRec();
            this.recognition.lang = "en-US";
            this.recognition.continuous = true;
            this.recognition.interimResults = false;

            this.recognition.onstart = () => {
                this.isListening = true;
                this.dom.btnVoiceListen.classList.add("listening");
                this.dom.voiceStatusText.textContent = "🎙 Listening...";
            };

            this.recognition.onresult = (event) => {
                if (!this.gameState.isActive || this.gameState.isTransitioning || this.gameState.awaitingEstimate) return;
                const last = event.results[event.results.length - 1];
                if (last && last[0]) {
                    const num = parseSpokenNumber(last[0].transcript);
                    if (num !== null && !Number.isNaN(num)) {
                        this.gameState.typedAnswer = String(num);
                        this.updateTypedDisplay();
                        this.submitAnswer();
                    }
                }
            };

            this.recognition.onend = () => {
                if (this.isListening && this.gameState.isActive) {
                    try { this.recognition.start(); } catch (e) {}
                } else {
                    this.stopVoiceListening();
                }
            };

            this.recognition.start();
        } catch (e) {
            this.stopVoiceListening();
        }
    }

    stopVoiceListening() {
        this.isListening = false;
        if (this.recognition) {
            try { this.recognition.stop(); } catch (e) {}
            this.recognition = null;
        }
        if (this.dom.btnVoiceListen) {
            this.dom.btnVoiceListen.classList.remove("listening");
        }
        if (this.dom.voiceStatusText) {
            this.dom.voiceStatusText.textContent = "🎤 Speak";
        }
    }

    // ================= PERSISTENCE & SYSTEM 2 METRICS =================

    loadStats() {
        try {
            this.stats = JSON.parse(localStorage.getItem("mathclub_cards_stats") || "null") || {
                totalSolved: 0,
                totalSessions: 0,
                avgAccuracy: 100,
                bestStreak: 0,
                totalPoints: 0,
                system2: emptySystem2Stats()
            };
        } catch (e) {
            this.stats = {
                totalSolved: 0,
                totalSessions: 0,
                avgAccuracy: 100,
                bestStreak: 0,
                totalPoints: 0,
                system2: emptySystem2Stats()
            };
        }
        if (!this.stats.system2 || typeof this.stats.system2 !== "object") {
            this.stats.system2 = emptySystem2Stats();
        }
        try {
            this.adaptiveProgress = JSON.parse(localStorage.getItem("mathclub_adaptive_progress_v1") || "null") || {};
        } catch (e) {
            this.adaptiveProgress = {};
        }
    }

    getProfileProgress(ageId = this.activeAgeId) {
        if (!this.adaptiveProgress) this.adaptiveProgress = {};
        if (!this.adaptiveProgress[ageId]) {
            this.adaptiveProgress[ageId] = {
                deckTiers: {},
                deckWins: {},
                recentSolved: [],
                missedByDeck: {},
                system2: emptySystem2Stats()
            };
        }
        if (!this.adaptiveProgress[ageId].system2 || typeof this.adaptiveProgress[ageId].system2 !== "object") {
            this.adaptiveProgress[ageId].system2 = emptySystem2Stats();
        }
        return this.adaptiveProgress[ageId];
    }

    incrementSystem2Counter(field, delta) {
        const prog = this.getProfileProgress();
        prog.system2[field] = (Number(prog.system2[field]) || 0) + delta;
        if (!this.stats.system2) this.stats.system2 = emptySystem2Stats();
        this.stats.system2[field] = (Number(this.stats.system2[field]) || 0) + delta;
        try {
            localStorage.setItem("mathclub_cards_stats", JSON.stringify(this.stats));
        } catch (e) {}
        this.saveAdaptiveProgress();
    }

    getDeckTier(deckId) {
        const prog = this.getProfileProgress();
        return Math.max(1, Number((prog.deckTiers && prog.deckTiers[deckId]) || 1));
    }

    getDeckWins(deckId) {
        const prog = this.getProfileProgress();
        return Math.max(0, Number((prog.deckWins && prog.deckWins[deckId]) || 0));
    }

    recordCardMastered(deckId, problem) {
        if (!problem) return;
        const prog = this.getProfileProgress();
        const key = `${problem.left}${problem.operator}${problem.right}`;
        if (!Array.isArray(prog.recentSolved)) prog.recentSolved = [];
        prog.recentSolved = prog.recentSolved.filter(k => k !== key);
        prog.recentSolved.push(key);
        if (prog.recentSolved.length > 45) {
            prog.recentSolved = prog.recentSolved.slice(-45);
        }
        if (prog.missedByDeck && Array.isArray(prog.missedByDeck[deckId])) {
            prog.missedByDeck[deckId] = prog.missedByDeck[deckId].filter(
                item => `${item.left}${item.operator}${item.right}` !== key
            );
        }
        this.saveAdaptiveProgress();
    }

    recordCardMissed(deckId, problem) {
        if (!problem) return;
        const prog = this.getProfileProgress();
        if (!prog.missedByDeck) prog.missedByDeck = {};
        if (!Array.isArray(prog.missedByDeck[deckId])) prog.missedByDeck[deckId] = [];
        const key = `${problem.left}${problem.operator}${problem.right}`;
        if (!prog.missedByDeck[deckId].some(item => `${item.left}${item.operator}${item.right}` === key)) {
            prog.missedByDeck[deckId].push({
                left: problem.left,
                right: problem.right,
                operator: problem.operator,
                answer: problem.answer,
                visualHelper: problem.visualHelper || null,
                hintText: problem.hintText || "",
                isTrap: Boolean(problem.isTrap),
                trapNote: problem.trapNote || "",
                promptText: problem.promptText || null,
                steps: Array.isArray(problem.steps) ? problem.steps : null,
                questionString: problem.questionString || "",
                alwaysUseSteps: Boolean(problem.alwaysUseSteps),
                skipEstimate: Boolean(problem.skipEstimate)
            });
            if (prog.missedByDeck[deckId].length > 8) {
                prog.missedByDeck[deckId].shift();
            }
        }
        this.saveAdaptiveProgress();
    }

    saveAdaptiveProgress() {
        try {
            localStorage.setItem("mathclub_adaptive_progress_v1", JSON.stringify(this.adaptiveProgress));
        } catch (e) {}
        this.scheduleServerBackup();
    }

    saveSessionStats(solvedCount, accuracy) {
        this.stats.totalSolved = (this.stats.totalSolved || 0) + solvedCount;
        this.stats.totalSessions = (this.stats.totalSessions || 0) + 1;
        this.stats.avgAccuracy = Math.round(
            (((this.stats.avgAccuracy || 100) * (this.stats.totalSessions - 1)) + accuracy) / this.stats.totalSessions
        );
        try {
            localStorage.setItem("mathclub_cards_stats", JSON.stringify(this.stats));
        } catch (e) {}
        this.updateDashboardStats();
        this.scheduleServerBackup();
    }

    scheduleServerBackup() {
        if (this.syncDebounceTimer) clearTimeout(this.syncDebounceTimer);
        this.syncDebounceTimer = setTimeout(() => {
            this.syncServerProgress();
        }, 1200);
    }

    mergeAdaptiveFromServer(srvAdaptive) {
        const ages = ["age4", "age8_9"];
        ages.forEach(ageKey => {
            const src = srvAdaptive[ageKey];
            if (!src || typeof src !== "object") return;
            const dst = this.getProfileProgress(ageKey);

            if (src.deckTiers && typeof src.deckTiers === "object") {
                Object.keys(src.deckTiers).forEach(k => {
                    dst.deckTiers[k] = Math.max(Number(dst.deckTiers[k] || 1), Number(src.deckTiers[k] || 1));
                });
            }
            if (src.deckWins && typeof src.deckWins === "object") {
                Object.keys(src.deckWins).forEach(k => {
                    dst.deckWins[k] = Math.max(Number(dst.deckWins[k] || 0), Number(src.deckWins[k] || 0));
                });
            }
            if (src.system2 && typeof src.system2 === "object") {
                ["stepsCompleted", "trapsCaught", "selfCorrections", "rushedMistakes"].forEach(f => {
                    dst.system2[f] = Math.max(Number(dst.system2[f] || 0), Number(src.system2[f] || 0));
                });
            }
            if (Array.isArray(src.recentSolved)) {
                const combined = (dst.recentSolved || []).slice();
                src.recentSolved.forEach(eq => {
                    if (combined.indexOf(eq) === -1) combined.push(eq);
                });
                dst.recentSolved = combined.slice(-60);
            }
        });
    }

    async syncServerProgress() {
        if (window.location.protocol === "file:") return;
        try {
            const payload = {
                mathclub: {
                    adaptive: this.adaptiveProgress || {},
                    stats: this.stats || {},
                    stars: (this.stats && this.stats.totalPoints) || 0,
                    streak: (this.stats && this.stats.bestStreak) || 0,
                    age: this.activeAgeId
                }
            };
            const res = await fetch("/api/kids/progress", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) return;
            const data = await res.json();
            const srvMath = data && data.progress && data.progress.mathclub;
            if (!srvMath) return;

            if (srvMath.adaptive && typeof srvMath.adaptive === "object") {
                this.mergeAdaptiveFromServer(srvMath.adaptive);
                try {
                    localStorage.setItem("mathclub_adaptive_progress_v1", JSON.stringify(this.adaptiveProgress));
                } catch (e) {}
            }
            if (srvMath.stats && typeof srvMath.stats === "object") {
                this.stats.totalSolved = Math.max(this.stats.totalSolved || 0, srvMath.stats.totalSolved || 0);
                this.stats.totalSessions = Math.max(this.stats.totalSessions || 0, srvMath.stats.totalSessions || 0);
                this.stats.bestStreak = Math.max(this.stats.bestStreak || 0, srvMath.stats.bestStreak || 0);
                this.stats.totalPoints = Math.max(this.stats.totalPoints || 0, srvMath.stats.totalPoints || 0);
                if (srvMath.stats.system2 && typeof srvMath.stats.system2 === "object") {
                    if (!this.stats.system2) this.stats.system2 = emptySystem2Stats();
                    ["stepsCompleted", "trapsCaught", "selfCorrections", "rushedMistakes"].forEach(f => {
                        this.stats.system2[f] = Math.max(
                            Number(this.stats.system2[f] || 0),
                            Number(srvMath.stats.system2[f] || 0)
                        );
                    });
                }
                try {
                    localStorage.setItem("mathclub_cards_stats", JSON.stringify(this.stats));
                } catch (e) {}
            }
            if (!this.gameState.isActive) {
                this.renderAgeProfile();
                this.updateDashboardStats();
            }
        } catch (e) {
            // Silently ignore when hosted on static GitHub Pages without local Chief of Staff backend
        }
    }

    updateDashboardStats() {
        if (!this.dom.dashFooterStats) return;
        const totalSolved = this.stats.totalSolved || 0;
        const p4 = this.getProfileProgress("age4").system2 || emptySystem2Stats();
        const p8 = this.getProfileProgress("age8_9").system2 || emptySystem2Stats();
        const sysStats = this.stats.system2 || emptySystem2Stats();

        const trapsCaught = Math.max(
            Number(sysStats.trapsCaught || 0),
            Number(p4.trapsCaught || 0) + Number(p8.trapsCaught || 0)
        );
        const selfFixed = Math.max(
            Number(sysStats.selfCorrections || 0),
            Number(p4.selfCorrections || 0) + Number(p8.selfCorrections || 0)
        );

        this.dom.dashFooterStats.textContent = `${totalSolved} calm solves · ${trapsCaught} traps caught · ${selfFixed} self-fixed`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.app = new MathClubApp();
});
