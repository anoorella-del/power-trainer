// The Art of War — Sun Tzu, adapted into practical modern strategy (13 chapters).
export const LESSONS = [
  {
    n: 1,
    title: "Laying Plans — Win Before You Begin",
    essence: "Battles are decided in the calculations made before anyone acts. Assess yourself and the other side honestly across the factors that matter, and the outcome is often knowable in advance.",
    keyMove: "Before committing, run the numbers: your strengths, their strengths, the terrain, the timing, the leadership. Only engage where the tally favors you.",
    reversal: "Over-planning can become procrastination in disguise. At some point the assessment is done and delay itself becomes the mistake.",
    practice: "Take one decision you're facing today and write a quick two-column tally: your advantages vs. the other side's. Let the honest count, not your mood, decide whether to proceed.",
    reflect: "Where are you about to commit to something you haven't actually assessed, only hoped about?",
    scenarios: [
      { text: "You're offered a high-profile project with a tight deadline and vague requirements.", options: ["Accept immediately to show ambition, then figure out the details later.", "Map the real scope, resources, and risks first, then accept only with the conditions that make it winnable.", "Decline because tight deadlines are always traps."], correct: 1, why: "Assessment before commitment is the whole principle. You still say yes, but on terms the honest tally shows you can actually win." },
      { text: "Two competitors are entering your market. You're deciding whether to fight for the same segment.", options: ["Study where each is strong and weak, then target the niche neither can defend well.", "Attack the biggest one head-on to make a statement.", "Match both of them feature-for-feature everywhere at once."], correct: 0, why: "Sun Tzu wins by calculation, not bravado. You engage where the comparison of forces favors you, not where the fight is loudest." },
      { text: "You want to start a side business but haven't looked at costs, time, or demand.", options: ["Launch this weekend; momentum matters more than math.", "Wait until you feel fully confident, which may be never.", "Spend one evening estimating real costs, time, and demand before spending a dollar."], correct: 2, why: "The plan is made before the first move. A single honest estimate can reveal whether the venture is winnable or a slow bleed to avoid." }
    ]
  },
  {
    n: 2,
    title: "Waging War — Win Fast or Not at All",
    essence: "Prolonged conflict drains resources, morale, and momentum until victory itself becomes worthless. Speed and efficiency beat grinding perfection.",
    keyMove: "Set a clear finish line and a budget of time and energy. Aim for a decisive, quick resolution rather than an open-ended campaign that bleeds you dry.",
    reversal: "Speed that skips essential preparation becomes recklessness. Fast is a weapon only when the groundwork is already laid.",
    practice: "Find one dragging project or unresolved conflict. Set a hard deadline to close it this week, even imperfectly, rather than letting it drain you further.",
    reflect: "What ongoing struggle is costing you more the longer it lasts, and how could you end it decisively?",
    scenarios: [
      { text: "A negotiation has dragged on for six weeks with small back-and-forth revisions.", options: ["Keep refining until every clause is perfect, however long it takes.", "Make one strong, near-final offer with a deadline and force resolution.", "Walk away entirely to punish them for the delay."], correct: 1, why: "Prolonged campaigns exhaust both sides and erode the deal's value. A decisive move ends the drain while you still hold leverage." },
      { text: "You're rebuilding a feature and keep adding polish nobody asked for.", options: ["Ship the version that solves the core problem now, then iterate if needed.", "Perfect every edge case before anyone sees it.", "Restart with a cleaner architecture for the third time."], correct: 0, why: "Endless refinement is the prolonged war that consumes resources for diminishing returns. Win the objective quickly, then adjust." },
      { text: "A personal feud with a colleague has simmered for months, poisoning your focus.", options: ["Keep your distance indefinitely and hope it fades.", "Escalate it to leadership to win once and for all.", "Have one direct conversation this week to resolve or close it cleanly."], correct: 2, why: "The lingering conflict costs you daily. A swift, direct resolution stops the ongoing drain rather than letting it consume your energy." }
    ]
  },
  {
    n: 3,
    title: "Attack by Stratagem — Win Without Fighting",
    essence: "The highest skill is to achieve your aim without a costly clash at all. Taking the prize intact, through position and persuasion, beats winning through destruction.",
    keyMove: "Look for the outcome you want and find the path that avoids direct combat: outflank, align incentives, or make resistance pointless before a shot is fired.",
    reversal: "Avoiding conflict at all costs can let real threats grow. Sometimes a firm, visible stand prevents a far worse fight later.",
    practice: "Identify one conflict you're bracing for. Design a move that gets what you need without the confrontation, by aligning their interest with yours.",
    reflect: "Where are you preparing to fight a battle you could win more cheaply by never fighting it?",
    scenarios: [
      { text: "A rival team is competing with you for the same budget in the next review.", options: ["Prepare a takedown of their proposal's weaknesses.", "Propose a joint plan where both goals are met, making the rivalry pointless.", "Lobby executives privately to kill their initiative."], correct: 1, why: "Winning intact means securing your aim without destroying the other side. A joint framing wins the resource and an ally instead of an enemy." },
      { text: "A difficult client keeps threatening to leave over price.", options: ["Restructure the offer so their real underlying need is met, removing the reason to fight.", "Call their bluff and dare them to walk.", "Cave immediately and slash the price."], correct: 0, why: "Subduing without fighting means dissolving the conflict at its source. Address the underlying interest and the standoff simply disappears." },
      { text: "You want a promotion someone else is also gunning for.", options: ["Undermine their standing subtly with decision-makers.", "Openly campaign against them in meetings.", "Make yourself so clearly essential to the goals leadership cares about that the choice makes itself."], correct: 2, why: "The supreme win needs no battle. Becoming the obvious answer wins the position without the reputational cost of open combat." }
    ]
  },
  {
    n: 4,
    title: "Tactical Dispositions — Become Unbeatable First",
    essence: "Securing yourself against defeat is within your control; defeating the enemy depends on them. Make yourself impossible to beat, then wait for the opening to win.",
    keyMove: "Shore up your own position first: skills, savings, reputation, systems. Build the fortress before you go hunting for opportunities.",
    reversal: "Endless defense with no offense means you never actually win anything. Invulnerability is the foundation, not the goal.",
    practice: "Identify one vulnerability in your position (a skill gap, thin savings, a single point of failure) and take one concrete step today to close it.",
    reflect: "What weakness in your own foundation could an opponent or a bad day exploit right now?",
    scenarios: [
      { text: "You want to leave your job for something better but have no financial cushion.", options: ["Quit now and use the pressure as motivation.", "Build three to six months of runway and sharpen your skills first, then move.", "Stay indefinitely because leaving is always risky."], correct: 1, why: "You first make yourself invulnerable, then seize the chance. Runway and skill make you impossible to defeat while you wait for the right move." },
      { text: "Your team's product depends entirely on one supplier who could raise prices anytime.", options: ["Trust the relationship and hope prices hold.", "Publicly complain to pressure them into a better deal.", "Secure a backup supplier so no single party can hold you hostage."], correct: 2, why: "Being unbeatable means removing the leverage others hold over you. A backup dissolves the single point of failure before it can be exploited." },
      { text: "You're entering a competitive field where you're clearly less experienced.", options: ["Master a specific, defensible niche deeply before challenging the generalists.", "Compete broadly right away to build a reputation fast.", "Wait until you're the best at everything before starting."], correct: 0, why: "Secure your ground first. A defensible niche makes you unbeatable in your corner, giving you a base from which winning becomes possible." }
    ]
  },
  {
    n: 5,
    title: "Energy and Momentum — Engineer the Avalanche",
    essence: "Force comes from momentum, not just effort. By combining the expected and the unexpected, you create a pressure that carries you far beyond raw strength.",
    keyMove: "Set up the ordinary, direct move to fix attention, then win with an indirect one they didn't see. Build position so that when you release, momentum does the work.",
    reversal: "Momentum without control is a runaway boulder. Cleverness for its own sake, with no solid direct force behind it, collapses on contact.",
    practice: "On one task today, pair a straightforward visible effort with an unexpected angle, and notice how the surprise multiplies the result.",
    reflect: "Where are you pushing with brute effort when you could instead build momentum that pushes for you?",
    scenarios: [
      { text: "You're launching a product into a crowded market with a modest budget.", options: ["Spend everything on conventional ads like everyone else.", "Run standard outreach to establish presence, then break through with one surprising, shareable move.", "Wait for a bigger budget before doing anything."], correct: 1, why: "The direct fixes attention; the indirect wins. Combining the expected with a surprise creates momentum far beyond what the budget alone could buy." },
      { text: "You want to build a daily writing habit but keep relying on willpower.", options: ["Redesign your environment so writing is the path of least resistance, letting momentum carry you.", "Try harder each morning to force yourself.", "Wait until you feel inspired."], correct: 0, why: "Force comes from momentum, not strain. Engineer the setup so energy is released naturally instead of grinding it out by will each day." },
      { text: "Your pitch keeps getting polite nods but no action.", options: ["Repeat the same pitch louder and more often.", "Add more data to overwhelm objections.", "Open with the conventional case, then land an unexpected, vivid demonstration that tips them into action."], correct: 2, why: "Pair the direct with the indirect. The surprise creates the decisive pressure that steady repetition never generates." }
    ]
  },
  {
    n: 6,
    title: "Weak Points and Strong — Strike Where They Aren't",
    essence: "Attack where the enemy is unprepared and avoid where they are strong. Be formless, so they must defend everywhere while you concentrate on one soft point.",
    keyMove: "Scout for the undefended gap and aim your full force there, while staying unpredictable enough that opponents can't concentrate against you.",
    reversal: "Constantly seeking the soft spot can make you avoid every hard problem worth solving. Some strengths must eventually be met head-on.",
    practice: "In one competitive situation, stop matching your rival's strength and instead find the underserved gap they're ignoring. Aim there.",
    reflect: "Where are you throwing yourself against someone's strength instead of finding the door they left open?",
    scenarios: [
      { text: "A dominant competitor owns the premium segment of your market.", options: ["Compete head-on for premium customers to prove you belong.", "Serve the underserved segment they neglect, where you face no real defense.", "Copy their premium strategy exactly but cheaper."], correct: 1, why: "You attack where they are unprepared. Targeting the gap they ignore concentrates your force against no resistance instead of their strength." },
      { text: "You're job hunting against candidates with stronger credentials.", options: ["Emphasize the exact credentials they beat you on.", "Apply everywhere and hope volume works.", "Target roles and companies whose specific unmet need matches your unusual strength."], correct: 2, why: "Strike where the opponent isn't. Matching a rival's strength loses; aiming your distinct value at an unaddressed need wins uncontested." },
      { text: "Your argument in a debate keeps hitting your opponent's best-prepared points.", options: ["Redirect to the assumption they haven't defended or examined.", "Keep hammering their strongest point until it cracks.", "Concede the topic entirely."], correct: 0, why: "Avoid strength, attack the undefended. The unexamined assumption is the weak point where a small push has the most effect." }
    ]
  },
  {
    n: 7,
    title: "Maneuvering — Make the Long Road the Short One",
    essence: "The art of movement is turning the circuitous into the direct, and misfortune into gain. Whoever masters the roundabout path arrives first and fresh.",
    keyMove: "When the direct route is contested, take the indirect one deliberately, timing your arrival so you're ready when the moment opens.",
    reversal: "The circuitous path can become a scenic detour to nowhere. Cleverness in routing must still serve arrival, not delay it.",
    practice: "Identify a goal where the obvious route is blocked or crowded. Map one indirect path that reaches the same end with less resistance, and take the first step.",
    reflect: "Where has the straight, obvious road become so crowded that a detour would actually get you there faster?",
    scenarios: [
      { text: "You want to reach a decision-maker who ignores cold outreach.", options: ["Send more cold messages until one lands.", "Build genuine value with someone in their circle first, arriving warm through the side door.", "Give up on reaching them."], correct: 1, why: "The circuitous route becomes the direct one. Approaching through a trusted connection reaches the goal that the blocked frontal path never could." },
      { text: "A promotion path in your company is completely logjammed above you.", options: ["Wait patiently in line for years.", "Complain about the blockage to your manager repeatedly.", "Take a lateral move into a growing area where advancement is wide open."], correct: 2, why: "Turn the roundabout into the direct. A deliberate detour through open ground reaches the goal faster than waiting on a jammed straight road." },
      { text: "You're trying to change a policy but the direct proposal keeps getting rejected.", options: ["Run a small pilot that proves the case, so approval becomes the obvious next step.", "Resubmit the same proposal more forcefully.", "Escalate over your boss's head immediately."], correct: 0, why: "Master the indirect approach. A pilot converts a blocked direct ask into an easy, evidence-backed one, arriving where force could not." }
    ]
  },
  {
    n: 8,
    title: "Variation in Tactics — Never Be Predictable",
    essence: "Rigid rules lose to changing conditions. The skilled adapt their methods to the situation and stay unreadable, keeping every option alive.",
    keyMove: "Hold your principles but flex your tactics. Refuse to become the person whose next move everyone can already predict.",
    reversal: "Infinite flexibility with no core becomes drift. Adaptability serves your aim; it doesn't replace having one.",
    practice: "Notice one habitual response you always give (a default yes, a reflex argument). Today, deliberately choose a different tactic that fits the actual situation.",
    reflect: "Which of your responses has become so predictable that others can plan around you?",
    scenarios: [
      { text: "Your negotiation counterpart clearly expects you to counter every offer by splitting the difference.", options: ["Split the difference again because it's fair and familiar.", "Break the pattern with an unexpected structure that changes what's on the table.", "Refuse to move at all on principle."], correct: 1, why: "Predictability is a weakness others exploit. Varying your tactic denies them the pattern they've built their strategy around." },
      { text: "Your usual high-energy sales approach isn't landing with a reserved, analytical buyer.", options: ["Push the same energetic pitch harder.", "Assume the buyer just isn't interested.", "Shift to a calm, data-driven approach that matches how this person actually decides."], correct: 2, why: "Adapt tactics to conditions. What works with one audience fails with another; the skilled change method to fit the ground they're on." },
      { text: "A strategy that won you the last three projects is stalling on this new one.", options: ["Reassess what's different here and adjust the approach to the new reality.", "Trust the proven playbook and run it exactly again.", "Abandon your goals since the method failed."], correct: 0, why: "Do not be rigid. Past success is not a formula; adapting the method to new conditions is the whole discipline of variation." }
    ]
  },
  {
    n: 9,
    title: "The Army on the March — Read the Signals",
    essence: "Every situation broadcasts information if you know how to read it. Others' words, timing, and small behaviors reveal their true position before they announce it.",
    keyMove: "Watch what people do, not just what they say. Treat sudden changes in tone, pace, or generosity as signals of what's really happening beneath the surface.",
    reversal: "Reading signals can tip into paranoid over-interpretation. Not every gesture is a coded message; separate signal from noise.",
    practice: "In one meeting or exchange today, watch for the tells: who hedges, who rushes, who suddenly softens. Note what the behavior reveals that the words don't.",
    reflect: "Whose recent change in behavior have you dismissed that might actually be telling you something important?",
    scenarios: [
      { text: "A partner who was slow to respond suddenly becomes urgent and flattering about closing a deal.", options: ["Take the enthusiasm at face value and rush to sign.", "Read the sudden urgency as a signal something changed on their end, and probe before committing.", "Match their urgency to keep pace."], correct: 1, why: "Sudden shifts in behavior are signals. A jump to urgency and flattery often means a hidden deadline or weakness worth understanding first." },
      { text: "A normally talkative colleague goes quiet and stops sharing updates before a reorg.", options: ["Assume they're just busy and ignore it.", "Confront them about hiding information.", "Read the silence as a signal and gather your own intelligence on what may be coming."], correct: 2, why: "Positioning reveals itself through small changes. Unusual silence before a big event is a tell worth acting on, not dismissing." },
      { text: "In a negotiation, the other side keeps emphasizing how little they care about a specific term.", options: ["Recognize the over-emphasis as a signal that term matters to them a lot.", "Believe them and give the term away freely.", "Ignore the comment as small talk."], correct: 0, why: "Read what behavior reveals. Loud indifference about a point usually marks it as exactly what they want most, guiding where to hold firm." }
    ]
  },
  {
    n: 10,
    title: "Terrain — Know the Ground You're On",
    essence: "Different situations demand different conduct; the same move that wins on one kind of ground loses on another. Diagnose the terrain before choosing tactics.",
    keyMove: "Classify the situation you're in, whether it's open, narrow, or a trap, and match your approach to its nature rather than your habit.",
    reversal: "Over-classifying every situation can freeze you in analysis. Terrain reading guides action; it doesn't replace it.",
    practice: "For one challenge today, name the kind of ground you're on (easy to enter but hard to exit, contested, wide open) and choose your move to fit it.",
    reflect: "Are you using a strategy suited to the ground you're actually standing on, or the ground you wish you were on?",
    scenarios: [
      { text: "You're considering a contract that's easy to enter but has punishing exit clauses.", options: ["Sign it; the entry terms are attractive.", "Recognize it as ground easy to enter and hard to leave, and negotiate the exit before entering.", "Avoid all contracts with any commitment."], correct: 1, why: "Match conduct to terrain. Entangling ground demands you secure your exit first, because once in, retreat is costly." },
      { text: "You're in a wide-open market with no dominant player yet.", options: ["Move cautiously and defensively as if surrounded.", "Wait for someone else to define the space.", "Move fast and boldly to claim position while the ground is still open."], correct: 2, why: "Open terrain rewards decisive positioning. The tactics that fit contested ground would waste the rare advantage of an uncontested field." },
      { text: "You're in a narrow niche where one big competitor controls the only channel.", options: ["Recognize the constricted ground and either hold your defensible position or find a new channel entirely.", "Charge directly at the competitor's controlled channel.", "Pretend the channel constraint doesn't exist."], correct: 0, why: "Constricted ground calls for holding what you can defend or leaving. Diagnosing the terrain prevents a doomed charge at a controlled chokepoint." }
    ]
  },
  {
    n: 11,
    title: "The Nine Situations — Commit Fully When It Counts",
    essence: "The intensity you bring should match the situation. On desperate ground, half-measures kill you; when there's no retreat, total commitment becomes your greatest strength.",
    keyMove: "Read how critical the moment is. On decisive ground, cut off your own escape routes and commit fully; on light ground, stay flexible and don't overinvest.",
    reversal: "Treating every situation as do-or-die burns you out and destroys your judgment. Full commitment is for decisive ground, not daily ground.",
    practice: "Identify the one goal this quarter that truly matters. Remove a safety net that lets you stay half-in, and commit to it as if there's no retreat.",
    reflect: "Where are you keeping one foot out the door on something that actually demands your whole self?",
    scenarios: [
      { text: "You've decided your startup is your real path, but you're still keeping a comfortable side job as a hedge.", options: ["Keep both indefinitely to stay safe.", "Assess honestly, and if this is your decisive ground, cut the hedge and commit fully.", "Quit everything impulsively without any assessment."], correct: 1, why: "On decisive ground you burn the boats. When a goal truly is the one that matters, the hedge that keeps you half-in is what guarantees you lose." },
      { text: "You're spreading effort thinly across five different opportunities, none advancing.", options: ["Keep all five alive in case one hits.", "Add a sixth to increase your odds.", "Concentrate on the one or two that matter and fully commit your resources there."], correct: 2, why: "Match commitment to the situation. Scattering force across light ground achieves nothing; concentration on decisive ground is what breaks through." },
      { text: "A routine, low-stakes task is consuming the intensity you'd give a make-or-break moment.", options: ["Right-size your effort to the low stakes and save your full commitment for decisive ground.", "Pour everything into it to be thorough.", "Treat everything as equally critical to be safe."], correct: 0, why: "Not every ground is desperate ground. Reserving total commitment for what truly counts prevents burning out before the decisive moment arrives." }
    ]
  },
  {
    n: 12,
    title: "The Attack by Fire — Strike Hard, Never From Anger",
    essence: "Decisive, high-impact moves can end a contest fast, but they're irreversible and dangerous. Use them deliberately, never as an outlet for emotion.",
    keyMove: "Reserve your big, hard-to-undo moves for when conditions are right and the payoff is clear. Before any drastic action, confirm you're acting from strategy, not from being provoked.",
    reversal: "Excessive caution means you never make the bold move that would have won. The warning is against rash fire, not against decisive action itself.",
    practice: "If you feel the urge to send a scorching message or make a drastic move today, wait one full hour. Then decide whether it's strategy or just anger.",
    reflect: "When did a powerful move you made from anger cost you more than the slight that provoked it?",
    scenarios: [
      { text: "A colleague publicly took credit for your work and you're furious.", options: ["Fire off a blistering email to them and the whole team now.", "Cool down, then address it deliberately with a documented, calm correction to the right people.", "Say nothing ever to keep the peace."], correct: 1, why: "Never move from anger. The decisive correction still happens, but timed and aimed by strategy, not detonated by the heat of the moment." },
      { text: "You have one dramatic, burn-the-bridge option that could win a dispute instantly.", options: ["Use it immediately because it's powerful.", "Never consider drastic options at all.", "Confirm the conditions are right and the gain is real before deploying something you can't take back."], correct: 2, why: "High-impact moves are irreversible and must be used deliberately. You verify the payoff and timing before committing to what can't be undone." },
      { text: "A negotiation insults you and you want to blow up the entire deal in response.", options: ["Pause and separate the insult from the deal's actual value before deciding.", "Detonate the deal to make your point.", "Accept the insult and any terms to avoid conflict."], correct: 0, why: "Do not act from provocation. The drastic move is only wise if it serves your interest, not if it merely vents the anger they triggered." }
    ]
  },
  {
    n: 13,
    title: "The Use of Spies — Foreknowledge Wins Everything",
    essence: "Foreknowledge cannot be gotten from spirits or guesswork; it comes only from people who know. Superior information is the cheapest and most decisive advantage there is.",
    keyMove: "Invest in real intelligence before you act: talk to insiders, do the homework, build a network that tells you what's actually happening. Decide from knowledge, not assumption.",
    reversal: "Endless information-gathering becomes an excuse to never act. At some point you know enough, and hoarding intel is just another form of hesitation.",
    practice: "Before your next important decision, spend twenty minutes getting real information from someone who actually knows, instead of guessing or googling.",
    reflect: "What decision are you about to make on assumption that one honest conversation with an insider could de-risk entirely?",
    scenarios: [
      { text: "You're about to accept a job offer at a company you know little about internally.", options: ["Accept based on the polished interview impression.", "Talk to current and former employees to learn what it's really like before deciding.", "Decline because you can't be sure of anything."], correct: 1, why: "Foreknowledge comes from people who know. A few honest insider conversations reveal the reality no job posting or interview will show you." },
      { text: "You're pricing a big proposal and guessing at what the client will accept.", options: ["Submit your best guess and hope.", "Pad the number heavily to be safe.", "Find out through your network what similar deals actually closed at before you quote."], correct: 2, why: "Decision rests on real intelligence, not spirits or guesswork. Knowing the true market clearing price turns a gamble into a calculated move." },
      { text: "A competitor is rumored to be launching something, and you're planning blind.", options: ["Invest in learning what's actually coming before committing your roadmap.", "Ignore the rumor and proceed on assumption.", "Panic and copy what you imagine they're doing."], correct: 0, why: "Information is the foundation of strategy. Spending to know the real situation prevents committing resources against an enemy you've only imagined." }
    ]
  },
];
