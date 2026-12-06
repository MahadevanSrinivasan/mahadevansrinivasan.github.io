// levels.js - Age-Based Mental Math Cards & Tips Configuration

const SUPERSCRIPT_DIGITS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

function toSuperscript(n) {
    return String(n).split("").map(ch => {
        const d = ch.charCodeAt(0) - 48;
        return (d >= 0 && d <= 9) ? SUPERSCRIPT_DIGITS[d] : ch;
    }).join("");
}

const AGE_PROFILES = {
    age4: {
        id: "age4",
        label: "👧 Age 4–5",
        subtitle: "Kindergarten Mental Math (Up to 20)",
        defaultMode: "step", // step | slow | fast
        deckSize: 10,
        timeLimit: 110,
        showVisualHelpers: false,
        primaryDecks: [
            {
                id: "add_12",
                title: "Addition (+) up to 15",
                badge: "Count On & Make 10",
                operation: "add_4_5",
                min: 2,
                max: 9,
                maxSum: 15,
                description: "Mental addition up to 15 (like 6 + 4, 7 + 5, 8 + 4) without picture giveaways!"
            },
            {
                id: "sub_10",
                title: "Subtraction (−) from 12",
                badge: "Take Away & Count Up",
                operation: "sub_4_5",
                min: 5,
                max: 12,
                description: "Subtract numbers up to 12 (like 10 − 4, 9 − 3, 12 − 5)."
            },
            {
                id: "doubles_10",
                title: "Doubles & Near-Doubles",
                badge: "Up to 10 + 10",
                operation: "doubles_4_5",
                min: 3,
                max: 10,
                description: "Twin doubles up to 10 + 10 plus neighbor facts like 5 + 6 and 6 + 7!"
            },
            {
                id: "teens_20",
                title: "Teen Numbers (10 + N & Teens)",
                badge: "Up to 20",
                operation: "teens_4_5",
                description: "Master 10 + 6 = 16, 12 + 4 = 16, and 15 − 3 = 12!"
            },
            {
                id: "traps_4_5",
                title: "🧠 Trap Catcher",
                badge: "Pause & Check",
                operation: "traps_4_5",
                description: "Watch the sign, zero tricks, and missing-number puzzles."
            }
        ],
        moreDecks: [
            {
                id: "mixed_4_5",
                title: "⚡ Mixed (+) and (−) Challenge",
                badge: "Watch the Sign!",
                operation: "mixed_4_5",
                description: "Addition and subtraction up to 15 shuffled together!"
            },
            {
                id: "add_2d_easy",
                title: "Big Kid 2-Digit (+) No Carry",
                badge: "20 + 14",
                operation: "add_2d_intro",
                description: "Friendly 2-digit numbers like 10 + 20, 12 + 13, and 21 + 14!"
            },
            {
                id: "skip_2_5_10",
                title: "Intro Multiply (×2 and ×10)",
                badge: "Doubles & Tens",
                operation: "mul_2_10_intro",
                description: "Early multiplication using doubles (×2) and tens (×10)!"
            }
        ],
        tips: [
            {
                title: "1. Count On from the Bigger Number",
                formula: "3 + 8  →  Start at 8... then 9, 10, 11!",
                body: "Always grab the BIGGER number first (even if it's on the bottom!) and count up by the smaller number.",
                practiceDeckId: "add_12"
            },
            {
                title: "2. Friends of 10 & Bridge 10",
                formula: "8 + 5  →  8 + 2 = 10  →  10 + 3 = 13",
                body: "Know your 10-partners by heart (9+1, 8+2, 7+3, 6+4, 5+5) to jump straight over 10!",
                practiceDeckId: "add_12"
            },
            {
                title: "3. Doubles + 1 (Near-Doubles)",
                formula: "5 + 6  →  (5 + 5 = 10) + 1  =  11",
                body: "When two numbers are neighbors on the number line, double the smaller one and add 1 more!",
                practiceDeckId: "doubles_10"
            },
            {
                title: "4. Teen Number Magic (10 + 7 = 17)",
                formula: "10 + 7 = 17  •  13 + 4  →  3 + 4 = 7  →  17",
                body: "Adding a single digit to 10 just replaces the 0! For 13 + 4, add the ones (3 + 4 = 7) and keep the 10 → 17.",
                practiceDeckId: "teens_20"
            }
        ]
    },

    age8_9: {
        id: "age8_9",
        label: "👦 Age 8–9",
        subtitle: "Mental Math Cards & Tricks",
        defaultMode: "step", // step | slow | fast
        deckSize: 12,
        timeLimit: 110, // 1:50 just like Mental Math Cards!
        showVisualHelpers: false,
        primaryDecks: [
            {
                id: "add",
                title: "Addition (+)",
                badge: "2-Digit Mental",
                operation: "add_mental",
                min: 12,
                max: 79,
                description: "Mental 2-digit addition cards like 31 + 27 and 48 + 35."
            },
            {
                id: "sub",
                title: "Subtraction (−)",
                badge: "2-Digit Mental",
                operation: "sub_mental",
                min: 14,
                max: 95,
                description: "Mental 2-digit subtraction cards like 91 − 27 and 64 − 28."
            },
            {
                id: "mul",
                title: "Multiplication (×)",
                badge: "Tables & 2×1",
                operation: "mul_mental",
                description: "Times tables (2×–12×) plus mental 2-digit × 1-digit cards like 82 × 3."
            },
            {
                id: "div",
                title: "Division (÷)",
                badge: "Exact Facts",
                operation: "div_mental",
                description: "Clean whole-number division facts & quotients."
            },
            {
                id: "traps_8_9",
                title: "🧠 Trap Catcher",
                badge: "Slow Down",
                operation: "traps_8_9",
                description: "Order of operations, reverse equations, and Kahneman-style brain puzzles."
            },
            {
                id: "squares_2d",
                title: "2-Digit Squares (Equation)",
                badge: "x² = (x−1)² + (x−1) + x",
                operation: "squares_2d",
                description: "Build the equation x² = (x − 1)² + (x − 1) + x (no arithmetic!)."
            },
            {
                id: "powers_of_2",
                title: "Powers of 2 (2¹–2²⁰)",
                badge: "Up to 1,048,576",
                operation: "powers_of_2",
                description: "Master powers of 2 from 2¹ (2) all the way to 2²⁰ (1,048,576)."
            }
        ],
        moreDecks: [
            {
                id: "mul_2x1",
                title: "2-Digit × 1-Digit (82 × 3)",
                badge: "Split Trick",
                operation: "mul_2x1",
                description: "Multiply tens first, then ones: 82 × 3 = 240 + 6 = 246!"
            },
            {
                id: "mul_tricks",
                title: "×11, ×5 & ×9 Shortcuts",
                badge: "Speed Tricks",
                operation: "mul_tricks",
                description: "Master rapid mental shortcuts for ×11, ×5, and ×9."
            },
            {
                id: "squares_5",
                title: "Squares & Ending in 5",
                badge: "25 × 25",
                operation: "squares_5",
                description: "Square numbers like 6×6, 12×12, 15×15, 25×25, and 35×35."
            },
            {
                id: "mixed_all",
                title: "⚡ All 4 Operations Mixed",
                badge: "Challenge",
                operation: "mixed_8_9",
                description: "Addition, Subtraction, Multiplication & Division shuffled together!"
            }
        ],
        tips: [
            {
                title: "1. Left-to-Right Split (82 × 3)",
                formula: "82 × 3  →  (80 × 3) + (2 × 3)  =  240 + 6  =  246",
                body: "In your head, always multiply from LEFT to RIGHT! Do the tens first (80 × 3 = 240), then add the ones (2 × 3 = 6).",
                practiceDeckId: "mul_2x1"
            },
            {
                title: "2. Add Left-to-Right (31 + 27)",
                formula: "31 + 27  →  31 + 20 = 51  →  51 + 7 = 58",
                body: "Add the tens column first (31 + 20 = 51), then hop up by the ones (+ 7 = 58). No carrying needed!",
                practiceDeckId: "add"
            },
            {
                title: "3. Multiply by 11 Trick (34 × 11)",
                formula: "34 × 11  →  3 _ 4  →  3 (3+4) 4  =  374",
                body: "Split the two digits apart and put their sum right in the middle! (If the sum is 10 or more, carry 1 to the left digit.)",
                practiceDeckId: "mul_tricks"
            },
            {
                title: "4. Multiply by 5 (Cut in Half × 10)",
                formula: "46 × 5  →  Half of 46 is 23  →  230",
                body: "Since 5 is half of 10, just take half of the number and tack on a 0! (For odd numbers like 14 × 5 → 70.)",
                practiceDeckId: "mul_tricks"
            },
            {
                title: "5. Subtract by Adding Up (72 − 48)",
                formula: "48 → 50 (+2)  and  50 → 72 (+22)  →  2 + 22 = 24",
                body: "Instead of borrowing, count UP from the bottom number to the next friendly 10, then jump to the top number!",
                practiceDeckId: "sub"
            },
            {
                title: "6. Square Numbers Ending in 5 (25 × 25)",
                formula: "25 × 25  →  (2 × 3) | 25  =  625",
                body: "Take the tens digit (2), multiply it by the next higher number (2 × 3 = 6), and stick 25 on the end → 625!",
                practiceDeckId: "squares_5"
            },
            {
                title: "7. Two-Digit Squares Trick",
                formula: "x² = (x − 1)² + (x − 1) + x  →  37² = 36² + 36 + 37",
                body: "Use x² = (x − 1)² + (x − 1) + x: take the easier square right below it, then add (x − 1) and x!",
                practiceDeckId: "squares_2d"
            },
            {
                title: "8. Powers of 2 Anchor Trick",
                formula: "2¹⁰ = 1024  •  2¹³ = 2¹⁰ × 2³ = 1024 × 8 = 8192  •  2²⁰ = 1024 × 1024 = 1,048,576",
                body: "Use 2¹⁰ = 1024 as your anchor! For higher powers, split off 2¹⁰ (1024) and multiply by the remaining power.",
                practiceDeckId: "powers_of_2"
            }
        ]
    },

    age6_7: {
        id: "age6_7",
        label: "Age 6–7",
        subtitle: "1st–2nd Grade Facts",
        defaultMode: "deck",
        deckSize: 12,
        timeLimit: 110,
        showVisualHelpers: false,
        primaryDecks: [
            {
                id: "add_20",
                title: "Addition (+) to 20",
                badge: "Make 10",
                operation: "add_range",
                min: 2,
                max: 12,
                description: "Single-digit and teen addition facts up to 20."
            },
            {
                id: "sub_20",
                title: "Subtraction (−) from 20",
                badge: "Facts",
                operation: "sub_range",
                min: 2,
                max: 18,
                description: "Clean subtraction facts within 20."
            },
            {
                id: "add_simple_2d",
                title: "2-Digit Addition (No Carry)",
                badge: "Tens & Ones",
                operation: "add_simple_double",
                description: "Friendly 2-digit cards like 21 + 14 and 32 + 25."
            },
            {
                id: "mul_intro",
                title: "Intro Multiplication (×2, ×5, ×10)",
                badge: "Skip Count",
                operation: "mul_2_5_10",
                description: "Learn multiplication through 2s, 5s, and 10s skip-counting!"
            }
        ],
        moreDecks: [],
        tips: [
            {
                title: "1. Make a Friendly 10 First (8 + 5)",
                formula: "8 + 5  →  8 + 2 = 10  →  10 + 3 = 13",
                body: "Borrow 2 from the 5 to turn 8 into 10, then add what's left!",
                practiceDeckId: "add_20"
            },
            {
                title: "2. Skip Counting for ×2, ×5, ×10",
                formula: "5 × 4  =  5, 10, 15, 20!",
                body: "Multiplying by 2 is just doubling, and multiplying by 10 just puts a 0 at the end!",
                practiceDeckId: "mul_intro"
            }
        ]
    },

    age10_plus: {
        id: "age10_plus",
        label: "Age 10+",
        subtitle: "Advanced Speed Mental Math",
        defaultMode: "timed",
        deckSize: 15,
        timeLimit: 110,
        showVisualHelpers: false,
        primaryDecks: [
            {
                id: "add_hard",
                title: "Addition (+) 2 & 3-Digit",
                badge: "Advanced",
                operation: "add_range",
                min: 25,
                max: 250,
                description: "Rapid mental addition with 2-digit and 3-digit numbers."
            },
            {
                id: "sub_hard",
                title: "Subtraction (−) 2 & 3-Digit",
                badge: "Advanced",
                operation: "sub_range",
                min: 25,
                max: 250,
                description: "Mental subtraction by complements and adding up."
            },
            {
                id: "mul_hard",
                title: "Multiplication (×) 2-Digit",
                badge: "82 × 6 / 14 × 12",
                operation: "mul_advanced",
                description: "2-digit × 1-digit and teen multiplication up to 19 × 19."
            },
            {
                id: "div_hard",
                title: "Division (÷) Extended",
                badge: "Quotients to 25",
                operation: "div_advanced",
                description: "Fast mental division with larger dividends."
            },
            {
                id: "squares_2d",
                title: "2-Digit Squares (Equation)",
                badge: "x² = (x−1)² + (x−1) + x",
                operation: "squares_2d",
                description: "Build the equation x² = (x − 1)² + (x − 1) + x (no arithmetic!)."
            },
            {
                id: "powers_of_2",
                title: "Powers of 2 (2¹–2²⁰)",
                badge: "Up to 1,048,576",
                operation: "powers_of_2",
                description: "Master powers of 2 from 2¹ (2) all the way to 2²⁰ (1,048,576)."
            }
        ],
        moreDecks: [],
        tips: [
            {
                title: "1. Teen Multiplication (14 × 16)",
                formula: "(14 + 6) × 10 + (4 × 6) = 200 + 24 = 224",
                body: "Add the second number's ones digit to the first number (14+6=20), multiply by 10 (200), then add the product of the ones digits (4×6=24)!",
                practiceDeckId: "mul_hard"
            }
        ]
    }
};

// Backwards-compatible flat list for any legacy callers
const LEVEL_DEFINITIONS = AGE_PROFILES.age8_9.primaryDecks;

const VISUAL_EMOJIS = ["🍎", "⭐", "🎈", "🍓", "🍊", "🐶", "🦋"];

const KID_CRT_PUZZLES = [
    {
        promptText: "A pencil and an eraser cost 10¢ together. The pencil costs 8¢ more than the eraser. How many cents does the eraser cost?",
        answer: 1,
        trapNote: "Slow down! If the eraser were 2¢, the pencil would be 10¢ (total 12¢). Take away the 8¢ difference first!",
        steps: [
            { label: "Take away the 8¢ extra cost", equation: "10 − 8 = ?", answer: 2 },
            { label: "Split equally between 2 items", equation: "2 ÷ 2 = ?", answer: 1 }
        ]
    },
    {
        promptText: "A notebook and a sticker cost 12¢ together. The notebook costs 10¢ more than the sticker. How many cents does the sticker cost?",
        answer: 1,
        trapNote: "Don't guess 2¢! Take away the 10¢ difference first, then split the rest in half.",
        steps: [
            { label: "Take away the 10¢ extra cost", equation: "12 − 10 = ?", answer: 2 },
            { label: "Split equally between 2 items", equation: "2 ÷ 2 = ?", answer: 1 }
        ]
    },
    {
        promptText: "5 fence posts stand in a line, 2 meters apart from post to post. How many meters from the 1st post to the 5th post?",
        answer: 8,
        trapNote: "Count the GAPS, not the posts! 5 posts have only 4 spaces between them.",
        steps: [
            { label: "Count the gaps between 5 posts", equation: "5 − 1 = ?", answer: 4 },
            { label: "Multiply gaps by 2 meters", equation: "4 × 2 = ?", answer: 8 }
        ]
    },
    {
        promptText: "6 trees are planted in a row, 3 meters apart. How many meters from the 1st tree to the 6th tree?",
        answer: 15,
        trapNote: "Watch out! 6 trees have 5 spaces between them, not 6.",
        steps: [
            { label: "Count the spaces between 6 trees", equation: "6 − 1 = ?", answer: 5 },
            { label: "Multiply spaces by 3 meters", equation: "5 × 3 = ?", answer: 15 }
        ]
    },
    {
        promptText: "3 hens lay 3 eggs in 3 days. How many eggs does 1 hen lay in 3 days?",
        answer: 1,
        trapNote: "Split the 3 eggs among the 3 hens over those same 3 days!",
        steps: [
            { label: "Divide 3 eggs among 3 hens", equation: "3 ÷ 3 = ?", answer: 1 }
        ]
    },
    {
        promptText: "5 toy robots make 5 toys in 5 minutes. How many minutes would 10 robots take to make 10 toys?",
        answer: 5,
        trapNote: "Each robot works side-by-side! 1 robot takes 5 minutes to make 1 toy.",
        steps: [
            { label: "Minutes per robot for 1 toy", equation: "5 × 1 = ?", answer: 5 }
        ]
    },
    {
        promptText: "A lily pad doubles in size every day. It covers the whole pond on Day 10. On which day was the pond HALF covered?",
        answer: 9,
        trapNote: "Don't divide Day 10 by 2! If it doubles each day, yesterday it was half as big.",
        steps: [
            { label: "Go back 1 day before Day 10", equation: "10 − 1 = ?", answer: 9 }
        ]
    },
    {
        promptText: "Magic cookies in a jar double every minute. The jar is full at Minute 12. At which minute was it HALF full?",
        answer: 11,
        trapNote: "Since it doubles every minute, 1 minute before full is half full!",
        steps: [
            { label: "Go back 1 minute before Minute 12", equation: "12 − 1 = ?", answer: 11 }
        ]
    },
    {
        promptText: "A snail climbs 3m up a 9m wall each day, then slides 2m down each night. On which day does it reach the top (9m)?",
        answer: 7,
        trapNote: "Once it hits 9m during the day, it's at the top! After 6 days it's at 6m, then Day 7 climbs +3m to 9m.",
        steps: [
            { label: "Height needed before final 3m climb", equation: "9 − 3 = ?", answer: 6 },
            { label: "6 days at 1m/day + 1 final day", equation: "6 + 1 = ?", answer: 7 }
        ]
    },
    {
        promptText: "You are running in a race and you pass the person in 2nd place. What place are you in now?",
        answer: 2,
        trapNote: "If you pass the person in 2nd place, you take THEIR spot — not 1st place!",
        steps: [
            { label: "You take 2nd place's spot", equation: "1 + 1 = ?", answer: 2 }
        ]
    },
    {
        promptText: "If you cut a 12-meter rope into 4 equal pieces, how many cuts do you make?",
        answer: 3,
        trapNote: "Each cut adds 1 more piece! Think: 1 cut makes 2 pieces.",
        steps: [
            { label: "Cuts = pieces minus 1", equation: "4 − 1 = ?", answer: 3 }
        ]
    },
    {
        promptText: "Maya has 3 brothers. Each brother has 2 sisters (including Maya). How many kids are in the family?",
        answer: 5,
        trapNote: "Careful! Don't multiply 3 × 2 — all the brothers share the SAME 2 sisters.",
        steps: [
            { label: "Add the 3 boys and 2 girls", equation: "3 + 2 = ?", answer: 5 }
        ]
    }
];

class MathGenerator {
    static randomRange(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static pickEmoji() {
        return VISUAL_EMOJIS[Math.floor(Math.random() * VISUAL_EMOJIS.length)];
    }

    static describeTier(deckDef, tier = 1) {
        const t = Math.max(1, Number(tier) || 1);
        const stars = t === 1 ? "⭐" : (t === 2 ? "⭐⭐" : (t === 3 ? "⭐⭐⭐" : "🏆"));
        return `${stars} Lv ${t}`;
    }

    static inferAgeId(deckDef, explicitAgeId) {
        if (explicitAgeId) return explicitAgeId;
        const op = (deckDef && deckDef.operation) ? deckDef.operation : "";
        if (
            op.indexOf("_4_5") !== -1 ||
            op === "add_2d_intro" ||
            op === "mul_2_10_intro" ||
            op === "add_visual" ||
            op === "sub_visual" ||
            op === "doubles_early" ||
            op === "plus_one" ||
            op === "count_objects"
        ) {
            return "age4";
        }
        return "age8_9";
    }

    static generateProblem(deckDef, options = {}) {
        return this.generate(deckDef, options);
    }

    static generate(deckDef, options = {}) {
        const tier = Math.max(1, Number(options.tier) || 1);
        const ageId = this.inferAgeId(deckDef, options.ageId);
        const avoidKeys = options.avoidKeys instanceof Set
            ? options.avoidKeys
            : new Set(Array.isArray(options.avoidKeys) ? options.avoidKeys : []);
        const missedQueue = Array.isArray(options.missedQueue) ? options.missedQueue : [];

        // If there is a previously missed problem for this deck/operation, weave it back in ~35% of the time
        if (missedQueue.length > 0 && Math.random() < 0.35) {
            const reviewItem = missedQueue[0];
            const isStaleSquares = (deckDef && deckDef.operation === "squares_2d" && reviewItem && reviewItem.operator !== "sq_eq");
            if (!isStaleSquares && reviewItem && typeof reviewItem.answer === "number") {
                const cloned = Object.assign({}, reviewItem, { isReview: true });
                if (!Array.isArray(cloned.steps) || cloned.steps.length === 0) {
                    cloned.steps = this.buildSteps(cloned);
                }
                if (cloned.estimate === undefined) {
                    cloned.estimate = this.buildEstimate(cloned, ageId);
                }
                return cloned;
            }
        }

        let chosen = null;
        for (let attempt = 0; attempt < 28; attempt++) {
            const candidate = this._generateSingle(deckDef, tier, ageId);
            const key = `${candidate.left}${candidate.operator}${candidate.right}`;
            chosen = candidate;
            if (!avoidKeys.has(key)) {
                break;
            }
        }
        return chosen;
    }

    static buildSteps(problem) {
        if (
            problem &&
            Array.isArray(problem.steps) &&
            problem.steps.length > 0 &&
            problem.steps[problem.steps.length - 1].answer === problem.answer
        ) {
            return problem.steps;
        }
        const a = problem.left;
        const b = problem.right;
        const op = problem.operator;
        const ans = problem.answer;

        if (b === null || b === undefined) {
            return [{
                label: "Count carefully",
                equation: (problem.promptText || (problem.questionString + "?")),
                answer: ans
            }];
        }

        if (op === "+") {
            // Near-Doubles (|a - b| === 1, min >= 3)
            if (Math.abs(a - b) === 1 && Math.min(a, b) >= 3) {
                const s = Math.min(a, b);
                return [
                    { label: "Double the smaller", equation: `${s} + ${s} = ?`, answer: s * 2 },
                    { label: "Add 1 more", equation: `${s * 2} + 1 = ?`, answer: ans }
                ];
            }
            // Bridge over 10 (single-digit a, b with a + b > 10)
            if (a >= 1 && a <= 9 && b >= 1 && b <= 9 && a + b > 10) {
                const big = Math.max(a, b);
                const small = Math.min(a, b);
                const need = 10 - big;
                const rem = small - need;
                return [
                    { label: "Make 10", equation: `${big} + ? = 10`, answer: need },
                    { label: "Left over", equation: `${small} − ${need} = ?`, answer: rem },
                    { label: "Add to 10", equation: `10 + ${rem} = ?`, answer: ans }
                ];
            }
            // 2-Digit Addition (left >= 10, right >= 10, right % 10 !== 0)
            if (a >= 10 && b >= 10 && b % 10 !== 0) {
                const rTens = Math.floor(b / 10) * 10;
                const rOnes = b % 10;
                return [
                    { label: "Add the tens", equation: `${a} + ${rTens} = ?`, answer: a + rTens },
                    { label: "Add the ones", equation: `${a + rTens} + ${rOnes} = ?`, answer: ans }
                ];
            }
        }

        if (op === "−") {
            // 2-Digit Subtraction (Bridge to 10)
            if (b >= 10 && b % 10 !== 0 && a > b) {
                const nextTen = Math.ceil(b / 10) * 10;
                if (nextTen < a) {
                    const j1 = nextTen - b;
                    const j2 = a - nextTen;
                    return [
                        { label: "Jump to next 10", equation: `${b} + ? = ${nextTen}`, answer: j1 },
                        { label: "Jump to target", equation: `${nextTen} + ? = ${a}`, answer: j2 },
                        { label: "Add the two jumps", equation: `${j1} + ${j2} = ?`, answer: ans }
                    ];
                }
                const bTens = Math.floor(b / 10) * 10;
                const bOnes = b % 10;
                return [
                    { label: "Subtract the tens", equation: `${a} − ${bTens} = ?`, answer: a - bTens },
                    { label: "Subtract the ones", equation: `${a - bTens} − ${bOnes} = ?`, answer: ans }
                ];
            }
        }

        if (op === "×") {
            // ×11 trick
            if (b === 11 && a >= 10) {
                return [
                    { label: "Multiply by 10", equation: `${a} × 10 = ?`, answer: a * 10 },
                    { label: `Add ${a} once more`, equation: `${a * 10} + ${a} = ?`, answer: ans }
                ];
            }
            // ×5 trick (even numbers)
            if (b === 5 && a >= 6 && a % 2 === 0) {
                return [
                    { label: `Take half of ${a}`, equation: `${a} ÷ 2 = ?`, answer: a / 2 },
                    { label: "Multiply by 10", equation: `${a / 2} × 10 = ?`, answer: ans }
                ];
            }
            // ×9 trick
            if (b === 9 && a >= 4) {
                return [
                    { label: "Multiply by 10", equation: `${a} × 10 = ?`, answer: a * 10 },
                    { label: `Subtract ${a}`, equation: `${a * 10} − ${a} = ?`, answer: ans }
                ];
            }
            // Squares ending in 5 (e.g. 15×15, 25×25, 35×35)
            if (a === b && a >= 15 && a % 10 === 5) {
                const t = Math.floor(a / 10);
                const head = t * (t + 1);
                return [
                    { label: "Tens × next number", equation: `${t} × ${t + 1} = ?`, answer: head },
                    { label: "Attach 25 at the end", equation: `${head} × 100 + 25 = ?`, answer: ans }
                ];
            }
            // 2-Digit × 1-Digit Split
            if (a >= 12 && b >= 2 && b <= 9 && a % 10 !== 0) {
                const lTens = Math.floor(a / 10) * 10;
                const lOnes = a % 10;
                const p1 = lTens * b;
                const p2 = lOnes * b;
                return [
                    { label: "Multiply tens", equation: `${lTens} × ${b} = ?`, answer: p1 },
                    { label: "Multiply ones", equation: `${lOnes} × ${b} = ?`, answer: p2 },
                    { label: "Add parts", equation: `${p1} + ${p2} = ?`, answer: ans }
                ];
            }
        }

        if (op === "÷") {
            return [
                { label: "Think multiply", equation: `${b} × ? = ${a}`, answer: ans }
            ];
        }

        return [
            { label: "Solve calmly", equation: `${problem.questionString}?`, answer: ans }
        ];
    }

    static buildEstimate(problem, ageId) {
        if (!problem || problem.skipEstimate || problem.isTrap || problem.right === null || problem.right === undefined) {
            return null;
        }
        const op = problem.operator;
        if (ageId === "age4") {
            if (op !== "+" && op !== "−") return null;
            return {
                prompt: `Is ${problem.left} ${op} ${problem.right} compared to 10?`,
                options: ["Less than 10", "Equal to 10", "More than 10"],
                correctIndex: problem.answer < 10 ? 0 : (problem.answer === 10 ? 1 : 2)
            };
        }

        // Powers of 2 estimate (2⁶ through 2²⁰)
        if (op === "^" && problem.left === 2 && problem.right >= 6) {
            const ans = problem.answer;
            let mid;
            if (ans < 100) {
                mid = Math.round(ans / 10) * 10;
            } else if (ans < 1000) {
                mid = Math.round(ans / 50) * 50;
            } else if (ans < 10000) {
                mid = Math.round(ans / 500) * 500;
            } else if (ans < 100000) {
                mid = Math.round(ans / 1000) * 1000;
            } else if (ans < 500000) {
                mid = Math.round(ans / 10000) * 10000;
            } else {
                mid = Math.round(ans / 250000) * 250000;
            }
            const low = Math.floor(mid / 2);
            const high = mid * 2;
            const vals = [low, mid, high];
            for (let i = vals.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = vals[i];
                vals[i] = vals[j];
                vals[j] = tmp;
            }
            const correctIndex = vals.indexOf(mid);
            const displayLabel = problem.promptText || ("2" + toSuperscript(problem.right));
            return {
                prompt: `About how big is ${displayLabel}?`,
                options: vals.map(v => `~${v.toLocaleString("en-US")}`),
                correctIndex
            };
        }

        // Age 8-9 multi-digit +, −, ×
        if ((op === "+" || op === "−" || op === "×") && (problem.left >= 10 || problem.right >= 10) && problem.answer >= 20) {
            const ans = problem.answer;
            const unit = ans >= 1000 ? 100 : 10;
            const rounded = Math.max(10, Math.round(ans / unit) * unit);
            const gap = ans < 100 ? 20 : (ans < 300 ? 50 : (ans < 1000 ? 100 : (ans < 3000 ? 300 : 500)));
            let vals;
            if (rounded - gap >= 10) {
                vals = [rounded - gap, rounded, rounded + gap];
            } else {
                vals = [rounded, rounded + gap, rounded + gap * 2];
            }
            // Deterministic-free light shuffle
            for (let i = vals.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = vals[i];
                vals[i] = vals[j];
                vals[j] = tmp;
            }
            const correctIndex = vals.indexOf(rounded);
            const displayLabel = problem.promptText || `${problem.left} ${op} ${problem.right}`;
            return {
                prompt: `About how big is ${displayLabel}?`,
                options: vals.map(v => `~${v.toLocaleString("en-US")}`),
                correctIndex
            };
        }
        return null;
    }

    static _generateSingle(deckDef, tier = 1, ageId = "age8_9") {
        let left = 0;
        let right = 0;
        let opSymbol = "+";
        let answer = 0;
        let visualHelper = null;
        let hintText = "";
        let isTrap = false;
        let trapNote = "";
        let promptText = null;
        let customSteps = null;
        let alwaysUseSteps = false;
        let skipEstimate = false;
        let customQuestionString = null;

        let op = (deckDef && deckDef.operation) ? deckDef.operation : "add_mental";
        if (op === "mixed_8_9") {
            const ops = ["add_mental", "sub_mental", "mul_mental", "div_mental"];
            op = ops[Math.floor(Math.random() * ops.length)];
        } else if (op === "mixed_4_5") {
            const ops45 = ["add_4_5", "sub_4_5", "doubles_4_5", "teens_4_5"];
            op = ops45[Math.floor(Math.random() * ops45.length)];
        }

        const emoji = this.pickEmoji();

        switch (op) {
            case "add_4_5": {
                // Adaptive addition for Age 4–5: scales from sums up to 14 (Lv 1) -> 18 (Lv 2) -> 24 (Lv 3) -> 35+ (Lv 4+)
                if (tier === 1) {
                    left = this.randomRange(3, 9);
                    const maxRight = Math.min(8, 14 - left);
                    right = this.randomRange(3, Math.max(3, maxRight));
                } else if (tier === 2) {
                    left = this.randomRange(5, 11);
                    right = this.randomRange(4, 9);
                } else if (tier === 3) {
                    left = this.randomRange(8, 16);
                    right = this.randomRange(4, 9);
                } else {
                    const maxL = Math.min(45, 15 + tier * 6);
                    left = this.randomRange(11, maxL);
                    right = this.randomRange(5, Math.min(24, 6 + tier * 3));
                }
                if (Math.random() < 0.35) {
                    const tmp = left;
                    left = right;
                    right = tmp;
                }
                opSymbol = "+";
                answer = left + right;
                const big = Math.max(left, right);
                const small = Math.min(left, right);
                if (big < 10 && answer > 10 && big >= 6) {
                    const toTen = 10 - big;
                    const rem = small - toTen;
                    hintText = `Make 10: ${big} + ${toTen} = 10, then + ${rem} more = ${answer}!`;
                } else if (small <= 5) {
                    const steps = Array.from({ length: small }, (_, i) => big + i + 1).join(", ");
                    hintText = `Start at ${big} and count up ${small}: ${steps}!`;
                } else {
                    hintText = `Break it up: ${big} + ${small} = ${answer}!`;
                }
                break;
            }

            case "sub_4_5": {
                // Adaptive subtraction for Age 4–5: Lv 1 (7..12) -> Lv 2 (10..16) -> Lv 3 (13..20) -> Lv 4+ (16..35)
                const minTop = tier === 1 ? 7 : (tier === 2 ? 10 : (tier === 3 ? 13 : 16));
                const maxTop = tier === 1 ? 12 : (tier === 2 ? 16 : (tier === 3 ? 20 : Math.min(40, 16 + tier * 5)));
                left = this.randomRange(minTop, maxTop);
                const maxSub = Math.min(left - 2, tier === 1 ? 6 : (tier === 2 ? 8 : 12));
                right = this.randomRange(2, Math.max(2, maxSub));
                opSymbol = "−";
                answer = left - right;
                if (right <= 4) {
                    const steps = Array.from({ length: right }, (_, i) => left - i - 1).join(", ");
                    hintText = `Start at ${left} and count back ${right}: ${steps}!`;
                } else {
                    hintText = `Count UP from ${right} to ${left} → ${answer}!`;
                }
                break;
            }

            case "doubles_4_5": {
                // Scales from 3..10 (Lv 1) -> 5..13 (Lv 2) -> 7..16 + tens (Lv 3) -> 11..25 (Lv 4+)
                const minD = tier === 1 ? 3 : (tier === 2 ? 5 : (tier === 3 ? 7 : 9));
                const maxD = tier === 1 ? 10 : (tier === 2 ? 13 : (tier === 3 ? 16 : 22));
                if (Math.random() < 0.58) {
                    const d = this.randomRange(minD, maxD);
                    left = d;
                    right = d;
                    opSymbol = "+";
                    answer = d + d;
                    hintText = `Twin Double: ${d} + ${d} = ${answer}!`;
                } else {
                    const b = this.randomRange(minD, maxD - 1);
                    if (Math.random() < 0.5) {
                        left = b;
                        right = b + 1;
                    } else {
                        left = b + 1;
                        right = b;
                    }
                    opSymbol = "+";
                    answer = left + right;
                    hintText = `Near-Double: ${b} + ${b} is ${b * 2}, plus 1 more = ${answer}!`;
                }
                break;
            }

            case "teens_4_5": {
                // Scales from 10+N & teen+ones (Lv 1) -> bridging 20 (Lv 2) -> 20s & 30s (Lv 3+)
                const roll = Math.random();
                if (tier === 1 && roll < 0.4) {
                    left = 10;
                    right = this.randomRange(3, 9);
                    if (Math.random() < 0.3) {
                        left = right;
                        right = 10;
                    }
                    opSymbol = "+";
                    answer = left + right;
                    hintText = `10 and ${Math.min(left, right)} more makes ${answer}!`;
                } else if (roll < 0.75) {
                    const minBase = tier === 1 ? 11 : (tier === 2 ? 13 : 16);
                    const maxBase = tier === 1 ? 16 : (tier === 2 ? 22 : 29);
                    left = this.randomRange(minBase, maxBase);
                    right = this.randomRange(2, tier === 1 ? (19 - left) : 9);
                    opSymbol = "+";
                    answer = left + right;
                    const ones = left % 10;
                    hintText = `Start at ${left} and add ${right} → ${answer}!`;
                } else {
                    const minBase = tier === 1 ? 13 : (tier === 2 ? 15 : 19);
                    const maxBase = tier === 1 ? 19 : (tier === 2 ? 24 : 32);
                    left = this.randomRange(minBase, maxBase);
                    const ones = Math.max(2, left % 10);
                    right = this.randomRange(2, tier === 1 ? ones : 8);
                    opSymbol = "−";
                    answer = left - right;
                    hintText = `${left} take away ${right} = ${answer}!`;
                }
                break;
            }

            case "add_2d_intro": {
                const maxLTens = Math.min(6, 2 + tier);
                const maxRTens = Math.min(5, 1 + tier);
                const lTens = this.randomRange(1, maxLTens);
                const lOnes = this.randomRange(0, 5);
                const rTens = this.randomRange(1, maxRTens);
                const rOnes = this.randomRange(0, tier >= 3 ? 6 : (9 - lOnes));
                left = lTens * 10 + lOnes;
                right = rTens * 10 + rOnes;
                opSymbol = "+";
                answer = left + right;
                hintText = `Tens (${lTens * 10}+${rTens * 10}=${(lTens + rTens) * 10}) + Ones (${lOnes}+${rOnes}=${lOnes + rOnes}) = ${answer}!`;
                break;
            }

            case "mul_2_10_intro": {
                const mults = tier >= 2 ? [2, 5, 10] : [2, 10];
                right = mults[Math.floor(Math.random() * mults.length)];
                left = this.randomRange(2, 8 + tier * 2);
                opSymbol = "×";
                answer = left * right;
                hintText = right === 2
                    ? `×2 means double ${left}: ${left} + ${left} = ${answer}!`
                    : (right === 10
                        ? `×10 means ${left} tens → put a 0 after ${left} = ${answer}!`
                        : `Skip count by 5s ${left} times = ${answer}!`);
                break;
            }
            case "add_visual": {
                const maxSum = deckDef.maxSum || 5;
                left = this.randomRange(1, maxSum - 1);
                right = this.randomRange(1, maxSum - left);
                opSymbol = "+";
                answer = left + right;
                visualHelper = {
                    type: "add",
                    emoji,
                    leftGroup: Array(left).fill(emoji).join(" "),
                    rightGroup: Array(right).fill(emoji).join(" ")
                };
                hintText = `Count all the ${emoji}: ${left} and ${right} more make ${answer}!`;
                break;
            }

            case "sub_visual": {
                const maxVal = deckDef.max || 5;
                left = this.randomRange(2, maxVal);
                right = this.randomRange(1, left - 1);
                opSymbol = "−";
                answer = left - right;
                visualHelper = {
                    type: "sub",
                    emoji,
                    total: left,
                    taken: right
                };
                hintText = `Start with ${left} ${emoji}, take away ${right}, and ${answer} are left!`;
                break;
            }

            case "doubles_early": {
                left = this.randomRange(deckDef.min || 1, deckDef.max || 5);
                right = left;
                opSymbol = "+";
                answer = left + right;
                visualHelper = {
                    type: "add",
                    emoji,
                    leftGroup: Array(left).fill(emoji).join(" "),
                    rightGroup: Array(right).fill(emoji).join(" ")
                };
                hintText = `Double ${left} is ${answer}!`;
                break;
            }

            case "plus_one": {
                left = this.randomRange(deckDef.min || 1, deckDef.max || 8);
                right = 1;
                opSymbol = "+";
                answer = left + 1;
                visualHelper = {
                    type: "add",
                    emoji,
                    leftGroup: Array(left).fill(emoji).join(" "),
                    rightGroup: emoji
                };
                hintText = `One more than ${left} is ${answer}!`;
                break;
            }

            case "count_objects": {
                left = this.randomRange(deckDef.min || 1, deckDef.max || 9);
                right = null;
                opSymbol = "";
                answer = left;
                visualHelper = {
                    type: "count",
                    emoji,
                    leftGroup: Array(left).fill(emoji).join(" ")
                };
                hintText = `There are ${answer} ${emoji}!`;
                break;
            }

            case "add_mental": {
                const minL = tier === 1 ? 12 : (tier === 2 ? 24 : (tier === 3 ? 45 : 85));
                const maxL = tier === 1 ? 58 : (tier === 2 ? 84 : (tier === 3 ? 145 : 280));
                const minR = tier === 1 ? 11 : (tier === 2 ? 18 : (tier === 3 ? 28 : 45));
                const maxR = tier === 1 ? 45 : (tier === 2 ? 68 : (tier === 3 ? 98 : 190));
                left = this.randomRange(minL, maxL);
                right = this.randomRange(minR, maxR);
                opSymbol = "+";
                answer = left + right;
                const rTens = Math.floor(right / 10) * 10;
                const rOnes = right % 10;
                hintText = `Tip: ${left} + ${rTens} = ${left + rTens}, then + ${rOnes} = ${answer}`;
                break;
            }

            case "sub_mental": {
                const minL = tier === 1 ? 26 : (tier === 2 ? 42 : (tier === 3 ? 68 : 110));
                const maxL = tier === 1 ? 68 : (tier === 2 ? 96 : (tier === 3 ? 145 : 260));
                left = this.randomRange(minL, maxL);
                const maxSub = Math.min(left - 7, tier === 1 ? 38 : (tier === 2 ? 65 : 98));
                right = this.randomRange(11, Math.max(12, maxSub));
                opSymbol = "−";
                answer = left - right;
                hintText = `Tip: Count up from ${right} to ${left} → ${answer}`;
                break;
            }

            case "mul_mental": {
                const tableChance = tier === 1 ? 0.7 : (tier === 2 ? 0.55 : 0.35);
                if (Math.random() < tableChance) {
                    const minF = tier === 1 ? 2 : (tier === 2 ? 4 : 6);
                    const maxF = tier === 1 ? 10 : (tier === 2 ? 12 : 15);
                    left = this.randomRange(minF, maxF);
                    right = this.randomRange(minF, maxF);
                    opSymbol = "×";
                    answer = left * right;
                    hintText = `${left} groups of ${right} = ${answer}`;
                } else {
                    const max2D = tier === 1 ? 48 : (tier === 2 ? 79 : 96);
                    const max1D = tier === 1 ? 4 : (tier === 2 ? 6 : 9);
                    left = this.randomRange(12, max2D);
                    right = this.randomRange(2, max1D);
                    opSymbol = "×";
                    answer = left * right;
                    const lTens = Math.floor(left / 10) * 10;
                    const lOnes = left % 10;
                    hintText = `Split: (${lTens} × ${right} = ${lTens * right}) + (${lOnes} × ${right} = ${lOnes * right}) = ${answer}`;
                }
                break;
            }

            case "mul_2x1": {
                const max2D = tier === 1 ? 54 : (tier === 2 ? 84 : 98);
                const max1D = tier === 1 ? 5 : (tier === 2 ? 7 : 9);
                left = this.randomRange(12, max2D);
                right = this.randomRange(2, max1D);
                opSymbol = "×";
                answer = left * right;
                const lTens = Math.floor(left / 10) * 10;
                const lOnes = left % 10;
                hintText = `Split: (${lTens} × ${right} = ${lTens * right}) + (${lOnes} × ${right} = ${lOnes * right}) = ${answer}`;
                break;
            }

            case "mul_tricks": {
                const trickType = Math.floor(Math.random() * 3);
                opSymbol = "×";
                if (trickType === 0) {
                    // × 11 trick
                    left = this.randomRange(12, tier >= 2 ? 85 : 54);
                    right = 11;
                    answer = left * 11;
                    hintText = `×11 Trick: ${left} × 10 + ${left} = ${answer}`;
                } else if (trickType === 1) {
                    // × 5 trick (even numbers make clean halves)
                    left = this.randomRange(6, tier >= 2 ? 64 : 36) * 2;
                    right = 5;
                    answer = left * 5;
                    hintText = `×5 Trick: Half of ${left} is ${left / 2}, times 10 = ${answer}`;
                } else {
                    // × 9 trick
                    left = this.randomRange(4, tier >= 2 ? 32 : 18);
                    right = 9;
                    answer = left * 9;
                    hintText = `×9 Trick: (${left} × 10 = ${left * 10}) − ${left} = ${answer}`;
                }
                break;
            }

            case "squares_5": {
                const pool = tier === 1
                    ? [4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 25]
                    : [6, 7, 8, 9, 11, 12, 13, 14, 15, 20, 25, 35, 45];
                left = pool[Math.floor(Math.random() * pool.length)];
                right = left;
                opSymbol = "×";
                answer = left * right;
                if (left % 10 === 5 && left >= 15) {
                    const t = Math.floor(left / 10);
                    hintText = `Ends in 5 Trick: (${t} × ${t + 1} = ${t * (t + 1)}) with 25 on the end = ${answer}`;
                } else {
                    hintText = `Square fact: ${left} × ${right} = ${answer}`;
                }
                break;
            }

            case "squares_2d": {
                let x;
                if (tier === 1) {
                    x = this.randomRange(11, 29);
                } else if (tier === 2) {
                    x = this.randomRange(11, 59);
                } else {
                    x = this.randomRange(11, 99);
                }
                const prev = x - 1;
                left = x;
                right = x;
                opSymbol = "sq_eq";
                answer = x;
                promptText = x + "² = ___² + ___ + ___";
                alwaysUseSteps = true;
                skipEstimate = true;
                customQuestionString = x + "² = ";
                hintText = x + "² = " + prev + "² + " + prev + " + " + x;
                customSteps = [
                    { label: "Step 1: Fill in (x − 1)²", equation: x + "² = [?]² + ___ + ___", answer: prev },
                    { label: "Step 2: Fill in + (x − 1)", equation: x + "² = " + prev + "² + [?] + ___", answer: prev },
                    { label: "Step 3: Fill in + x", equation: x + "² = " + prev + "² + " + prev + " + [?]", answer: x }
                ];
                break;
            }

            case "powers_of_2": {
                let n;
                if (tier === 1) {
                    n = this.randomRange(1, 10);
                } else if (tier === 2) {
                    n = this.randomRange(4, 15);
                } else {
                    n = this.randomRange(8, 20);
                }
                const sup = toSuperscript(n);
                left = 2;
                right = n;
                opSymbol = "^";
                answer = Math.pow(2, n);
                promptText = "2" + sup;
                if (n === 1) {
                    hintText = "2¹ = 2";
                    customSteps = [
                        { label: "2 to the power of 1", equation: "2¹ = ?", answer: 2 }
                    ];
                } else if (n <= 10) {
                    const prevVal = Math.pow(2, n - 1);
                    hintText = "2" + sup + " = 2" + toSuperscript(n - 1) + " × 2 = " + prevVal + " × 2 = " + answer;
                    customSteps = [
                        { label: "Recall previous power", equation: "2" + toSuperscript(n - 1) + " = ?", answer: prevVal },
                        { label: "Double it", equation: prevVal + " × 2 = ?", answer: answer }
                    ];
                } else if (n <= 19) {
                    const remExp = n - 10;
                    const remVal = Math.pow(2, remExp);
                    hintText = "2" + sup + " = 2¹⁰ × 2" + toSuperscript(remExp) + " = 1024 × " + remVal + " = " + answer;
                    customSteps = [
                        { label: "Split off 2¹⁰ (1024)", equation: "2" + toSuperscript(remExp) + " = ?", answer: remVal },
                        { label: "Multiply by 1024", equation: "1024 × " + remVal + " = ?", answer: answer }
                    ];
                } else {
                    hintText = "2²⁰ = 2¹⁰ × 2¹⁰ = 1024 × 1024 = 1048576";
                    customSteps = [
                        { label: "Anchor power 2¹⁰", equation: "2¹⁰ = ?", answer: 1024 },
                        { label: "Square 1024 (2¹⁰ × 2¹⁰)", equation: "1024 × 1024 = ?", answer: 1048576 }
                    ];
                }
                break;
            }

            case "div_mental": {
                const maxDiv = tier === 1 ? 9 : (tier === 2 ? 12 : 15);
                const maxQuot = tier === 1 ? 10 : (tier === 2 ? 13 : 19);
                right = this.randomRange(2, maxDiv);
                const quotient = this.randomRange(3, maxQuot);
                left = right * quotient;
                opSymbol = "÷";
                answer = quotient;
                hintText = `Think: ${right} × ? = ${left}  →  ${right} × ${answer} = ${left}`;
                break;
            }

            case "add_simple_double": {
                const lTens = this.randomRange(1, 4);
                const lOnes = this.randomRange(0, 4);
                const rTens = this.randomRange(1, 4);
                const rOnes = this.randomRange(0, 5 - lOnes);
                left = lTens * 10 + lOnes;
                right = rTens * 10 + rOnes;
                opSymbol = "+";
                answer = left + right;
                hintText = `Add tens (${lTens * 10}+${rTens * 10}=${(lTens + rTens) * 10}) and ones (${lOnes}+${rOnes}=${lOnes + rOnes}) = ${answer}`;
                break;
            }

            case "mul_2_5_10": {
                const multipliers = [2, 5, 10];
                right = multipliers[Math.floor(Math.random() * multipliers.length)];
                left = this.randomRange(1, 10);
                opSymbol = "×";
                answer = left * right;
                hintText = `Skip count by ${right}s ${left} times → ${answer}`;
                break;
            }

            case "mul_advanced": {
                if (Math.random() < 0.6) {
                    left = this.randomRange(12, 98);
                    right = this.randomRange(3, 9);
                } else {
                    left = this.randomRange(11, 19);
                    right = this.randomRange(11, 19);
                }
                opSymbol = "×";
                answer = left * right;
                hintText = `${left} × ${right} = ${answer}`;
                break;
            }

            case "div_advanced": {
                right = this.randomRange(3, 15);
                const q = this.randomRange(4, 24);
                left = right * q;
                opSymbol = "÷";
                answer = q;
                hintText = `${right} × ${answer} = ${left}`;
                break;
            }

            case "traps_4_5": {
                isTrap = true;
                const trapType = Math.floor(Math.random() * 4);
                if (trapType === 0) {
                    // Missing-part balance (4 + ? = 10)
                    const targets = tier === 1 ? [8, 9, 10, 12] : [10, 12, 14, 15, 16, 18];
                    const target = targets[Math.floor(Math.random() * targets.length)];
                    const a = this.randomRange(2, target - 2);
                    answer = target - a;
                    left = a;
                    right = target;
                    opSymbol = "bal";
                    promptText = Math.random() < 0.7 ? `${a} + ? = ${target}` : `? + ${a} = ${target}`;
                    trapNote = `Watch out! It asks what goes WITH ${a} to make ${target}, not ${a} + ${target}.`;
                    hintText = trapNote;
                    customSteps = [
                        { label: `Count up from ${a} to ${target}`, equation: `${target} − ${a} = ?`, answer }
                    ];
                } else if (trapType === 1) {
                    // Zero / self-subtraction traps (8 + 0, 9 − 0, 7 − 7)
                    const subType = Math.floor(Math.random() * 3);
                    const n = this.randomRange(3, tier === 1 ? 12 : 18);
                    left = n;
                    if (subType === 0) {
                        right = 0;
                        opSymbol = "+";
                        answer = n;
                    } else if (subType === 1) {
                        right = 0;
                        opSymbol = "−";
                        answer = n;
                    } else {
                        right = n;
                        opSymbol = "−";
                        answer = 0;
                    }
                    trapNote = "Adding or taking away 0 leaves the number unchanged; taking all of it leaves 0.";
                    hintText = trapNote;
                    customSteps = [
                        { label: "Check zero carefully", equation: `${left} ${opSymbol} ${right} = ?`, answer }
                    ];
                } else if (trapType === 2) {
                    // Sign-switch pairs (clearly check minus vs plus)
                    left = this.randomRange(tier === 1 ? 7 : 9, tier === 1 ? 12 : 18);
                    right = this.randomRange(2, Math.min(8, left - 2));
                    opSymbol = "−";
                    answer = left - right;
                    trapNote = "Check the sign carefully: minus (−) makes the number smaller!";
                    hintText = trapNote;
                    customSteps = [
                        { label: "Check the minus (−) sign", equation: `${left} − ${right} = ?`, answer }
                    ];
                } else {
                    // Place-value / comparison traps
                    if (Math.random() < 0.5) {
                        const tens = tier >= 2 ? this.randomRange(1, 2) : 1;
                        const ones = this.randomRange(1, 9);
                        left = tens;
                        right = ones;
                        opSymbol = "pv";
                        answer = tens * 10 + ones;
                        promptText = `${tens} ${tens === 1 ? "ten" : "tens"} and ${ones} ${ones === 1 ? "one" : "ones"} = ?`;
                        trapNote = `Careful! ${tens} ${tens === 1 ? "ten is" : "tens is"} ${tens * 10}, not ${tens}. Put tens first, then ones.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Convert tens to ones", equation: `${tens * 10} + ${ones} = ?`, answer }
                        ];
                    } else {
                        const ones = this.randomRange(2, 9);
                        const total = 10 + ones;
                        left = 10;
                        right = total;
                        opSymbol = "pv10";
                        answer = ones;
                        promptText = `10 + ? = ${total}`;
                        trapNote = `Watch the ? spot! It asks what goes with 10 to make ${total}, not 10 + ${total}.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Take away 10", equation: `${total} − 10 = ?`, answer }
                        ];
                    }
                }
                break;
            }

            case "traps_8_9": {
                isTrap = true;
                const trapType = Math.floor(Math.random() * 4);
                if (trapType === 0) {
                    // Order of operations (PEMDAS)
                    const b = this.randomRange(2, tier >= 2 ? 8 : 6);
                    const c = this.randomRange(2, tier >= 2 ? 8 : 6);
                    const prod = b * c;
                    if (Math.random() < 0.65) {
                        const a = this.randomRange(2, 14);
                        left = a;
                        right = prod;
                        opSymbol = "pemdas+";
                        answer = a + prod;
                        promptText = `${a} + ${b} × ${c} = ?`;
                        trapNote = `Order of operations! Multiply (${b} × ${c} = ${prod}) BEFORE adding ${a}.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Multiply first (PEMDAS)", equation: `${b} × ${c} = ?`, answer: prod },
                            { label: "Now add the first number", equation: `${a} + ${prod} = ?`, answer }
                        ];
                    } else {
                        const d = prod + this.randomRange(2, 15);
                        left = d;
                        right = prod;
                        opSymbol = "pemdas-";
                        answer = d - prod;
                        promptText = `${d} − ${b} × ${c} = ?`;
                        trapNote = `Order of operations! Multiply (${b} × ${c} = ${prod}) BEFORE subtracting from ${d}.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Multiply first (PEMDAS)", equation: `${b} × ${c} = ?`, answer: prod },
                            { label: "Now subtract", equation: `${d} − ${prod} = ?`, answer }
                        ];
                    }
                } else if (trapType === 1) {
                    // Zero & One traps
                    const subRoll = Math.random();
                    const a = this.randomRange(12, 49);
                    const b = this.randomRange(3, 19);
                    if (subRoll < 0.4) {
                        left = a;
                        right = b;
                        opSymbol = "z0a";
                        answer = b;
                        promptText = `${a} × 0 + ${b} = ?`;
                        trapNote = `Anything × 0 is 0! Multiply ${a} × 0 = 0 first, then add ${b}.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Anything × 0 is 0", equation: `${a} × 0 = ?`, answer: 0 },
                            { label: "Now add", equation: `0 + ${b} = ?`, answer: b }
                        ];
                    } else if (subRoll < 0.75) {
                        left = b;
                        right = a;
                        opSymbol = "z0b";
                        answer = b;
                        promptText = `${b} + ${a} × 0 = ?`;
                        trapNote = `Watch out! Multiply ${a} × 0 = 0 first — only ${b} remains.`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Multiply by 0 first", equation: `${a} × 0 = ?`, answer: 0 },
                            { label: `Add to ${b}`, equation: `${b} + 0 = ?`, answer: b }
                        ];
                    } else {
                        const p1 = this.randomRange(5, 19);
                        const p2 = this.randomRange(4, 15);
                        left = p1 + p2;
                        right = b;
                        opSymbol = "z0p";
                        answer = b;
                        promptText = `(${p1} + ${p2}) × 0 + ${b} = ?`;
                        trapNote = `Anything inside ( ) multiplied by 0 turns into 0!`;
                        hintText = trapNote;
                        customSteps = [
                            { label: "Parentheses × 0 is 0", equation: `(${p1} + ${p2}) × 0 = ?`, answer: 0 },
                            { label: `Add ${b}`, equation: `0 + ${b} = ?`, answer: b }
                        ];
                    }
                } else if (trapType === 2) {
                    // Reverse equations (? − 17 = 25 or ? + 18 = 45)
                    if (Math.random() < 0.6) {
                        const sub = this.randomRange(12, tier >= 2 ? 38 : 26);
                        const res = this.randomRange(15, 48);
                        left = sub;
                        right = res;
                        opSymbol = "rev-";
                        answer = res + sub;
                        promptText = `? − ${sub} = ${res}`;
                        trapNote = `Reverse equation! To undo subtracting ${sub}, ADD ${sub} to ${res}.`;
                        hintText = trapNote;
                        const rTens = Math.floor(sub / 10) * 10;
                        const rOnes = sub % 10;
                        if (rOnes > 0) {
                            customSteps = [
                                { label: "Add the tens", equation: `${res} + ${rTens} = ?`, answer: res + rTens },
                                { label: "Add the ones", equation: `${res + rTens} + ${rOnes} = ?`, answer }
                            ];
                        } else {
                            customSteps = [
                                { label: "Undo minus by adding", equation: `${res} + ${sub} = ?`, answer }
                            ];
                        }
                    } else {
                        const add = this.randomRange(12, 28);
                        const ans = this.randomRange(14, 39);
                        const total = ans + add;
                        left = add;
                        right = total;
                        opSymbol = "rev+";
                        answer = ans;
                        promptText = `? + ${add} = ${total}`;
                        trapNote = `Reverse equation! Don't add ${total} + ${add} — subtract ${add} from ${total}.`;
                        hintText = trapNote;
                        customSteps = this.buildSteps({
                            left: total,
                            right: add,
                            operator: "−",
                            answer: ans,
                            questionString: `${total} − ${add} = `
                        });
                    }
                } else {
                    // Curated Kid Cognitive Reflection Puzzles
                    const idx = Math.floor(Math.random() * KID_CRT_PUZZLES.length);
                    const puzzle = KID_CRT_PUZZLES[idx];
                    left = idx;
                    right = 0;
                    opSymbol = "crt";
                    answer = puzzle.answer;
                    promptText = puzzle.promptText;
                    trapNote = puzzle.trapNote;
                    hintText = puzzle.trapNote;
                    customSteps = puzzle.steps;
                }
                break;
            }

            case "sub_range": {
                const min = deckDef.min || 2;
                const max = deckDef.max || 20;
                left = this.randomRange(min + 2, max);
                right = this.randomRange(min, left - 1);
                opSymbol = "−";
                answer = left - right;
                hintText = `${left} − ${right} = ${answer}`;
                break;
            }

            case "add_range":
            default: {
                const min = (deckDef && deckDef.min) || 2;
                const max = (deckDef && deckDef.max) || 20;
                left = this.randomRange(min, max);
                right = this.randomRange(min, max);
                opSymbol = "+";
                answer = left + right;
                hintText = `${left} + ${right} = ${answer}`;
                break;
            }
        }

        const questionString = customQuestionString
            ? customQuestionString
            : (promptText
                ? promptText
                : (right !== null ? `${left} ${opSymbol} ${right} = ` : `Count = `));

        const problem = {
            left,
            right,
            operator: opSymbol,
            answer,
            visualHelper,
            hintText,
            isTrap,
            trapNote,
            promptText,
            questionString,
            alwaysUseSteps,
            skipEstimate
        };
        if (customSteps) {
            problem.steps = customSteps;
        }
        problem.steps = this.buildSteps(problem);
        problem.estimate = this.buildEstimate(problem, ageId);
        return problem;
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { AGE_PROFILES, LEVEL_DEFINITIONS, MathGenerator };
} else {
    window.AGE_PROFILES = AGE_PROFILES;
    window.LEVEL_DEFINITIONS = LEVEL_DEFINITIONS;
    window.MathGenerator = MathGenerator;
}
