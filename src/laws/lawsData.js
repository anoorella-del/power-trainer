// ============================================================
// THE 48 LAWS OF POWER — DAILY TRAINER DATA
// Summaries and scenarios are original paraphrases for practice.
// Each law: essence, keyMove, reversal, practice (daily micro-mission),
// reflect (journal prompt), scenarios (day-to-day drills).
// ============================================================

export const LAWS = [
  {
    n: 1,
    title: "Never Outshine the Master",
    essence: "Make the people above you feel comfortably superior. If your talent triggers their insecurity, they will quietly work against you — even while praising you in public.",
    keyMove: "Let your boss or senior look brilliant. Credit them, ask their advice, and let your wins appear to flow from their leadership.",
    reversal: "If your superior is a falling star or genuinely secure and generous, shining openly can be safe — but read them carefully first.",
    practice: "In one interaction today, deliberately give credit upward or ask a senior person for advice on something you already know — watch how it changes their warmth toward you.",
    reflect: "Where did you feel the urge to show off today? Who might have felt diminished by it?",
    scenarios: [
      {
        text: "In a leadership meeting, you spot a flaw in your manager's plan that you could correct brilliantly in front of everyone.",
        options: [
          "Correct it publicly with your better idea — competence should be visible.",
          "Stay silent forever; it's not your problem.",
          "Raise it privately afterward, framed as a question that lets your manager 'discover' the fix.",
        ],
        correct: 2,
        why: "You still fix the flaw, but the manager saves face and owns the solution. Public correction wins the moment and loses the sponsor.",
      },
      {
        text: "Your director presents your analysis to executives and gets praised for it. A VP asks who did the work.",
        options: [
          "Say 'That was actually my work' and walk through it.",
          "Say 'It was a team effort under [director]'s direction' — and let your director elaborate.",
          "Send the VP an email later with the original file showing your name.",
        ],
        correct: 1,
        why: "Deference in the room makes your director your advocate. Ambitious credit-grabbing in front of executives makes a rival of the person who controls your next promotion.",
      },
    ],
  },
  {
    n: 2,
    title: "Never Put Too Much Trust in Friends, Learn How to Use Enemies",
    essence: "Friends grow entitled and envious, and betray faster because you never watch them. A former opponent you win over has more to prove and is often more loyal.",
    keyMove: "Hire and ally on merit and incentive, not affection. Convert a rival with a well-placed favor — gratitude from an ex-enemy is durable.",
    reversal: "Don't become paranoid about everyone close to you; some friendships are genuinely solid. The point is to judge by behavior, not by the label 'friend.'",
    practice: "Identify one person who opposed or criticized you recently. Today, do them one small, genuine favor or acknowledge their point publicly.",
    reflect: "Is there a friend you're over-trusting simply because they're a friend? Is there a critic whose respect you could win?",
    scenarios: [
      {
        text: "You're staffing a critical project. Your close friend wants the lead role; a skeptical colleague who once challenged you is objectively better qualified.",
        options: [
          "Give it to the friend — loyalty matters most.",
          "Give it to the qualified skeptic and give them full ownership.",
          "Split the role between them to keep everyone happy.",
        ],
        correct: 1,
        why: "The skeptic will work hard to prove themselves and becomes an ally. The friend would feel entitled to the role — and resentful of any oversight.",
      },
      {
        text: "A colleague who blocked your proposal last quarter is now struggling with a deadline you could easily help with.",
        options: [
          "Let them sink — they earned it.",
          "Help quietly and effectively, without demanding anything in return.",
          "Offer help but remind them how they treated your proposal.",
        ],
        correct: 1,
        why: "A favor to an opponent, given cleanly, converts them. Rubbing in the past cancels the effect; letting them sink keeps an enemy in place.",
      },
    ],
  },
  {
    n: 3,
    title: "Conceal Your Intentions",
    essence: "If people never know what you're really after, they can't prepare a defense. Talk openly about false destinations, and keep your true goal quiet until it's done.",
    keyMove: "Share plans on a need-to-know basis. Use decoy interests and bland explanations to cover your real moves.",
    reversal: "With people whose deep trust you need long-term, chronic opacity backfires. Conceal tactics, not your character.",
    practice: "Today, resist announcing one plan or ambition you'd normally share. Note how it feels to move quietly.",
    reflect: "What intention did you broadcast recently that gave someone time to resist you?",
    scenarios: [
      {
        text: "You're planning to apply for an internal promotion in three months. Chatty colleagues ask about your career plans at lunch.",
        options: [
          "Tell them your exact plan — transparency builds trust.",
          "Say you're focused on doing your current role well, and steer to their plans.",
          "Lie elaborately about wanting to leave the company.",
        ],
        correct: 1,
        why: "A bland truthful surface hides the move without a risky lie. Broadcasting the plan invites rivals to position against you early.",
      },
      {
        text: "You're negotiating to buy a car and you've fallen in love with one specific model on the lot.",
        options: [
          "Tell the dealer it's exactly what you've been searching for.",
          "Show mild interest in it among several cars, and mention a competing dealership.",
          "Refuse to look at it at all.",
        ],
        correct: 1,
        why: "Revealed desire is priced. Spread attention and a credible alternative keep your true intention — and leverage — hidden.",
      },
    ],
  },
  {
    n: 4,
    title: "Always Say Less Than Necessary",
    essence: "The more you talk, the more common you appear and the more likely you say something foolish. Powerful people impress and intimidate by saying less.",
    keyMove: "Answer with less than asked. Let silence do work — people rush to fill it and reveal themselves.",
    reversal: "With superiors, calculated silence can read as evasive or sullen; sometimes you must speak fully. Match the room.",
    practice: "In today's meetings, cut every answer to half the length you'd normally give, and let one silence sit for three full seconds before responding.",
    reflect: "What did you say today that added nothing — or gave something away?",
    scenarios: [
      {
        text: "In a salary negotiation, the manager states a number and then goes quiet, watching you.",
        options: [
          "Fill the silence by explaining your finances and why you need more.",
          "Say 'That's below what I had in mind,' then stop talking.",
          "Accept quickly to end the awkwardness.",
        ],
        correct: 1,
        why: "A short statement plus silence puts pressure back on them. Over-explaining hands them your constraints and weakens your position.",
      },
      {
        text: "A colleague asks probing questions about why the leadership team met privately yesterday. You were there.",
        options: [
          "Share what you know — it'll make you look plugged-in.",
          "Say 'Routine planning stuff,' smile, and change the subject.",
          "Make up dramatic details to seem important.",
        ],
        correct: 1,
        why: "Discretion compounds into trust from above. Leaking to look important buys ten minutes of status and a permanent reputation risk.",
      },
    ],
  },
  {
    n: 5,
    title: "So Much Depends on Reputation — Guard It with Your Life",
    essence: "Reputation is the cornerstone of power; through it alone you can intimidate and win. One visible crack invites attack from all sides.",
    keyMove: "Build one unassailable quality people associate with you (reliability, honesty, expertise). Defend it before threats grow — and never let an insult to it pass unanswered.",
    reversal: "Never look desperate defending yourself — overreacting to petty slights damages the reputation more than the slight.",
    practice: "Ask yourself: what one word do colleagues attach to your name? Do one deliberate thing today that reinforces the word you want.",
    reflect: "Did anything today chip at how you want to be seen? How will you repair it?",
    scenarios: [
      {
        text: "You hear a colleague has been telling others that your reports are 'always full of errors' — which is false.",
        options: [
          "Ignore it; the truth will surface on its own.",
          "Confront them angrily in the open office.",
          "Calmly present flawless, well-documented work in the next shared meeting, and privately ask them to point to a specific error.",
        ],
        correct: 2,
        why: "You counter with visible evidence and force the accuser to substantiate or retreat. Ignoring lets the label harden; rage looks like guilt.",
      },
      {
        text: "You promised a client a deliverable by Friday, but a vendor delay means you'll miss it by two days.",
        options: [
          "Deliver late and hope they don't notice.",
          "Tell them Thursday, own it, and give a firm new date with a small extra thrown in.",
          "Blame the vendor extensively in a long email.",
        ],
        correct: 1,
        why: "Proactive honesty with a concrete recovery protects the 'reliable' reputation. Silence or blame-shifting destroys it.",
      },
    ],
  },
  {
    n: 6,
    title: "Court Attention at All Costs",
    essence: "Everything is judged by appearance; the unseen counts for nothing. Better to be attacked and talked about than to blend into the background.",
    keyMove: "Make yourself and your work visible and memorable — larger, more colorful, more mysterious than the bland masses. Attach yourself to the striking.",
    reversal: "Attention has stages — early in your rise, notoriety helps; at the top, cheap stunts diminish you. Never look desperate for it.",
    practice: "Share one piece of your work today somewhere visible (a channel, a meeting, a post) instead of letting it sit quietly finished.",
    reflect: "What good work of yours went unseen this week — and whose fault is that, really?",
    scenarios: [
      {
        text: "You quietly fixed a major recurring problem at work. Nobody noticed; things simply stopped breaking.",
        options: [
          "Say nothing — good work speaks for itself.",
          "Write a short, interesting before/after summary and present it at the team review.",
          "Complain to your manager that nobody appreciates you.",
        ],
        correct: 1,
        why: "Invisible work is unrewarded work. A crisp narrative makes the value seen without whining for credit.",
      },
      {
        text: "You're launching a side project into a crowded market where everyone's marketing looks the same.",
        options: [
          "Copy the standard look so you seem professional.",
          "Launch with a bold, polarizing angle that some people will hate but nobody will ignore.",
          "Launch quietly and rely on word of mouth alone.",
        ],
        correct: 1,
        why: "Blending in is the only true failure of attention. Controversy and distinctiveness generate the gravity that quiet quality can't.",
      },
    ],
  },
  {
    n: 7,
    title: "Get Others to Do the Work for You, but Always Take the Credit",
    essence: "Use the wisdom, knowledge, and legwork of others to advance your cause. Your efficiency and vision get remembered; the helpers get forgotten.",
    keyMove: "Delegate, build on others' foundations, and position yourself at the point where results become visible.",
    reversal: "Take credit from those below you at your peril if they can become rivals — and always credit those above you. Sometimes visibly sharing credit builds a stronger machine.",
    practice: "Find one task today you're doing out of habit that someone else could do 80% as well — hand it off cleanly, and keep ownership of the result.",
    reflect: "Are you doing work that makes someone else look good with no return? Or hoarding work you should leverage?",
    scenarios: [
      {
        text: "You're overloaded but keep writing the weekly report yourself because 'it's faster than explaining it.'",
        options: [
          "Keep grinding — it's your responsibility.",
          "Train a junior to draft it, review and polish the final version, and present it as your team's output under your direction.",
          "Just stop producing the report.",
        ],
        correct: 1,
        why: "Leveraging others multiplies your output while you retain the visible ownership. Grinding alone caps your power at your own hours.",
      },
      {
        text: "You need a competitive analysis. A colleague did a similar one last year, unpublicized and gathering dust.",
        options: [
          "Start from scratch to make it fully yours.",
          "Build on their work, update it, and deliver a sharper version — acknowledging the base while owning the new conclusions.",
          "Forward their old document as-is.",
        ],
        correct: 1,
        why: "Standing on existing foundations is speed. A brief nod to the source protects you, while the improved, delivered result is what leadership remembers as yours.",
      },
    ],
  },
  {
    n: 8,
    title: "Make Other People Come to You — Use Bait if Necessary",
    essence: "When you force others to act, you control the situation. Lure your opponent to move first, on your terrain, and they arrive off-balance.",
    keyMove: "Dangle an attractive gain and wait. The one who chases sacrifices control; the one who waits chooses the ground.",
    reversal: "Sometimes striking suddenly first creates fear and initiative. Waiting only works when you have time and composure.",
    practice: "Today, in one negotiation or conversation thread, resist chasing. Make your offer attractive, state it once, and let them come back to you.",
    reflect: "Where are you chasing someone — a client, an approval, a person — and what bait could reverse who pursues whom?",
    scenarios: [
      {
        text: "A potential client went quiet after your proposal. It's been a week.",
        options: [
          "Send a third follow-up asking if they've decided.",
          "Send one message sharing a new result you achieved for a similar client, with no ask attached.",
          "Lower your price preemptively to re-engage them.",
        ],
        correct: 1,
        why: "Value-bait pulls them back on your terms. Chasing and preemptive discounts signal weakness and transfer all control to them.",
      },
      {
        text: "Two teams want you on their project. Both are waiting to hear your interest level.",
        options: [
          "Eagerly pitch yourself to your preferred team.",
          "Let both know you're weighing options, mention what excites you generally, and let them make their cases to you.",
          "Wait silently forever without engaging either.",
        ],
        correct: 1,
        why: "Held interest makes them compete for you and reveal their best terms. Eager pitching converts you from prize to applicant.",
      },
    ],
  },
  {
    n: 9,
    title: "Win Through Your Actions, Never Through Argument",
    essence: "Any momentary triumph you gain through argument breeds resentment that outlasts the point you scored. Demonstration convinces; debate entrenches.",
    keyMove: "Stop debating. Engineer a demonstration — a prototype, a pilot, a result — that makes your point without saying it.",
    reversal: "Beware demonstrating a superior wrong too vividly in public — pair this law with Law 1.",
    practice: "Pick one running disagreement. Today, instead of another round of debate, produce one piece of evidence or a small demo that speaks for itself.",
    reflect: "What argument did you 'win' recently where the other person left unconvinced and annoyed?",
    scenarios: [
      {
        text: "Your team argues every sprint about whether a new tool would save time. You're sure it would.",
        options: [
          "Prepare a stronger slide deck of arguments for the next meeting.",
          "Quietly use the tool on one real task and show the finished result alongside the old way's timeline.",
          "Escalate to your manager to force adoption.",
        ],
        correct: 1,
        why: "A working demonstration ends the debate without creating losers. More arguing hardens positions; escalation breeds resentment.",
      },
      {
        text: "At dinner, a relative confidently states something factually wrong about your area of expertise.",
        options: [
          "Correct them with sources until they concede.",
          "Let it pass or ask a gentle question, and let reality make the point over time.",
          "Mock the error so everyone laughs.",
        ],
        correct: 1,
        why: "Winning this argument costs family goodwill and changes no minds. Save demonstrations for stakes that matter.",
      },
    ],
  },
  {
    n: 10,
    title: "Infection: Avoid the Unhappy and Unlucky",
    essence: "Emotional states are as contagious as disease. The chronically miserable drown you with them, while associating with the happy and prosperous lifts you.",
    keyMove: "Judge people by the effect they have on your state and fortunes, not by their excuses. Give generous limits to the struggling, but flee the perpetual victim.",
    reversal: "Don't confuse someone in a rough patch with a chronic infector — loyalty in real crises is an investment. The pattern over years is the tell.",
    practice: "Audit today's interactions: after each significant one, note whether your energy rose or fell. Spend 15 extra minutes with your biggest riser.",
    reflect: "Who reliably drains you, and what would reducing their access to you look like?",
    scenarios: [
      {
        text: "A colleague spends every lunch cataloging grievances about the company and mocking anyone who's optimistic. You're starting to dread work.",
        options: [
          "Keep attending — abandoning them would be rude.",
          "Try to fix their attitude with pep talks.",
          "Quietly shift your lunches toward energizing colleagues, staying cordial but distant.",
        ],
        correct: 2,
        why: "Chronic negativity is contagious and rarely fixable by you. Restructure exposure without drama — no confrontation needed.",
      },
      {
        text: "You can join one of two informal groups: skilled complainers who are fun but stuck, or busy builders who barely have time for you.",
        options: [
          "The complainers — they accept you instantly.",
          "The builders — even on the edge of the circle.",
          "Neither; stay solo.",
        ],
        correct: 1,
        why: "You absorb the defaults of your circle. The edge of an ascending group beats the center of a stagnant one.",
      },
    ],
  },
  {
    n: 11,
    title: "Learn to Keep People Dependent on You",
    essence: "To maintain independence you must be needed. The more people rely on you, the more freedom you have — never teach them enough to do without you.",
    keyMove: "Own a skill, relationship, or system nobody else fully controls. Be the one whose absence would be felt immediately.",
    reversal: "Dependence built on hoarding can rot into resentment and make you unpromotable ('we can't move them'). Better: be needed for judgment, not just access.",
    practice: "Identify the one thing your team would struggle without if you vanished for a month. If the answer is 'nothing,' start building it today.",
    reflect: "What makes you hard to replace — and is it growing or shrinking?",
    scenarios: [
      {
        text: "You've built the only working relationship with your company's most difficult, most valuable client.",
        options: [
          "Hand the relationship to a colleague to reduce your load.",
          "Keep primary ownership visible while letting juniors handle logistics under you.",
          "Threaten to leave unless you get a raise, citing the client.",
        ],
        correct: 1,
        why: "You stay the indispensable node while shedding grunt work. Handing it off dissolves your leverage; explicit threats spend it all at once and mark you as dangerous.",
      },
      {
        text: "Your manager asks you to document everything you know so 'anyone can do your job if you're on vacation.'",
        options: [
          "Refuse outright.",
          "Document the routine 80% thoroughly, while your real value stays in the judgment and relationships no document captures.",
          "Write vague, useless documentation on purpose.",
        ],
        correct: 1,
        why: "Cooperate visibly — refusal and sabotage get you flagged. True indispensability lives in judgment, trust, and pattern recognition, which don't transfer by wiki.",
      },
    ],
  },
  {
    n: 12,
    title: "Use Selective Honesty and Generosity to Disarm Your Victim",
    essence: "One sincere, honest gesture covers dozens of calculated ones. Open acts of generosity or candor lower defenses like nothing else.",
    keyMove: "Lead with an unexpected gift, admission, or truth — especially with people who expect you to posture. Trust opens the door influence walks through.",
    reversal: "If you're known as deceptive, one honest act won't cover you — consistency of reputation matters more the more people watch you.",
    practice: "Open one difficult conversation today with a candid admission of your own limitation or mistake before asking for anything.",
    reflect: "Where would a disarming admission serve you better than the polished front you've been holding?",
    scenarios: [
      {
        text: "You're pitching to a skeptical stakeholder who's been burned by overpromising vendors.",
        options: [
          "Present the strongest possible version with no weaknesses mentioned.",
          "Open by naming the two things your solution does NOT do well, then show where it's genuinely strong.",
          "Match competitors' inflated claims so you don't look weak.",
        ],
        correct: 1,
        why: "Volunteered honesty about weaknesses buys disproportionate trust for your claims of strength. To a burned skeptic, perfection reads as another lie.",
      },
      {
        text: "You need a favor from a colleague you've had friction with.",
        options: [
          "Ask directly and formally, all business.",
          "First genuinely acknowledge your part in the past friction, then ask.",
          "Have your manager order them to help.",
        ],
        correct: 1,
        why: "The disarming admission resets the frame before the ask. A cold ask keeps their guard up; force creates compliance and sabotage.",
      },
    ],
  },
  {
    n: 13,
    title: "When Asking for Help, Appeal to People's Self-Interest, Never to Their Mercy or Gratitude",
    essence: "Don't remind allies of past help or good deeds — appeal instead to what THEY will gain. Self-interest is the lever that always moves people.",
    keyMove: "Before any ask, answer their silent question: 'what's in this for me?' Frame every request as their opportunity.",
    reversal: "With people who pride themselves on generosity, appealing to naked self-interest can insult them — dress the benefit in their self-image.",
    practice: "Rewrite one pending request (email, message, ask) so the first sentence states what the other person gains, not what you need.",
    reflect: "Think of your last rejected ask — was it framed around your need or their gain?",
    scenarios: [
      {
        text: "You need engineering to prioritize your feature. Options for the ask:",
        options: [
          "'I really need this — I've helped your team so many times.'",
          "'This feature would kill the top support ticket that pages your on-call team every weekend.'",
          "'Leadership will be upset if this slips.'",
        ],
        correct: 1,
        why: "Their pain, solved, is the strongest currency. Invoking gratitude creates obligation-resentment; threats create minimum compliance.",
      },
      {
        text: "You want a well-connected acquaintance to introduce you to someone in their network.",
        options: [
          "Remind them you introduced them to someone two years ago.",
          "Explain how the introduction makes them look good — you'll bring their contact something concretely valuable.",
          "Beg — say the connection would mean everything to you.",
        ],
        correct: 1,
        why: "An introducer's real stake is their own credibility. Show the intro reflects well on them and it becomes their idea; debts and mercy make it a chore.",
      },
    ],
  },
  {
    n: 14,
    title: "Pose as a Friend, Work as a Spy",
    essence: "Knowing your rival's plans and weaknesses is priceless. Friendly conversation extracts more intelligence than any interrogation — people love to talk about themselves.",
    keyMove: "Ask indirect questions and listen far more than you speak. At every gathering, learn something concrete about the people who matter to your goals.",
    reversal: "Guard against the same being done to you — share warmth freely, information selectively. And genuine betrayal of confidences will destroy you when exposed.",
    practice: "In one conversation today, ask three questions for every statement you make. Note the single most useful thing you learn.",
    reflect: "What do you actually know about the goals and pressures of the three people who most affect your career?",
    scenarios: [
      {
        text: "At a conference mixer, you meet an employee of your main competitor.",
        options: [
          "Avoid them — talking feels disloyal.",
          "Chat warmly about the industry, ask open questions about their challenges, and share only public information about your side.",
          "Pump them aggressively with direct questions about their roadmap.",
        ],
        correct: 1,
        why: "Relaxed, generous conversation yields real intelligence; people volunteer what interrogation never gets. Aggressive probing raises shields and marks you.",
      },
      {
        text: "You want to know whether your manager plans reorg changes that affect you.",
        options: [
          "Ask them point-blank if your role is safe.",
          "In a casual 1:1, ask how they're thinking about the team's direction next year and listen for what they emphasize and avoid.",
          "Search their desk when they're out.",
        ],
        correct: 1,
        why: "Open-ended, low-stakes questions surface intentions without triggering defensiveness. Point-blank fear questions get reassuring non-answers; snooping is a firing offense.",
      },
    ],
  },
  {
    n: 15,
    title: "Crush Your Enemy Totally",
    essence: "A half-defeated rival recovers and seeks revenge with sharpened resolve. If a conflict is truly existential, end it completely — in body or in spirit.",
    keyMove: "When you must act against a real threat, leave them no leverage, no foothold, no path back to harming you. Half measures are the most dangerous course.",
    reversal: "Most modern 'enemies' aren't existential — often it's smarter to convert them (Law 2) or let them self-destruct. Total tactics on petty rivals makes you the villain.",
    practice: "Audit one lingering conflict you've handled with half-measures. Decide today: either resolve it fully and finally, or genuinely let it go — no simmering middle.",
    reflect: "Is there a problem you keep wounding but never finishing — a bad habit, a toxic tie, a recurring dispute?",
    scenarios: [
      {
        text: "A team member has been quietly undermining you for a year — spreading distortions, sabotaging handoffs. You now have documented proof and management's ear.",
        options: [
          "Warn them privately one more time.",
          "Present the complete documented case to management once, formally, and request a definitive resolution — full separation of your work from theirs.",
          "Start undermining them back in kind.",
        ],
        correct: 1,
        why: "After a year of pattern, warnings just teach them to hide better. One complete, documented, formal strike ends it; tit-for-tat makes you indistinguishable from them.",
      },
      {
        text: "You've decided to quit a vice that's damaging you. You're planning your approach.",
        options: [
          "Cut down gradually, keeping a little as a reward.",
          "Remove it totally — delete the apps, clear the house, tell the people, close every path back.",
          "Quit only on weekdays.",
        ],
        correct: 1,
        why: "The law applies inward: a half-defeated habit regroups and returns stronger. Annihilate the foothold and the war ends.",
      },
    ],
  },
  {
    n: 16,
    title: "Use Absence to Increase Respect and Honor",
    essence: "Too much circulation makes the price go down. The more you are seen and heard from, the more common you appear — scarcity of presence creates value.",
    keyMove: "Once you've established your value, withdraw temporarily. Make appearances count; let people miss you.",
    reversal: "Absence only works after presence is established. Disappear as an unknown and you're simply forgotten.",
    practice: "Skip one optional recurring appearance today (a call, a chat thread, a hangout) where you've become wallpaper — and make your next appearance deliberate.",
    reflect: "Where has your constant availability made people value your time at zero?",
    scenarios: [
      {
        text: "You answer every message within minutes at all hours, and colleagues now expect it — and respect your time less.",
        options: [
          "Keep responding instantly; responsiveness is your brand.",
          "Batch responses to a few set times, with genuinely urgent things flagged through one channel.",
          "Stop responding entirely for a week without warning.",
        ],
        correct: 1,
        why: "Structured scarcity restores the value of your attention without breaking trust. Instant availability trains people to treat your time as free.",
      },
      {
        text: "You're the star of every team social event. Lately your presence feels taken for granted.",
        options: [
          "Attend everything anyway — absence would disappoint people.",
          "Skip the next two, then return with genuine energy.",
          "Announce loudly that you're taking a break so everyone notices.",
        ],
        correct: 1,
        why: "Quiet absence lets demand rebuild naturally; the announced version begs for attention and reads as manipulation.",
      },
    ],
  },
  {
    n: 17,
    title: "Keep Others in Suspended Terror: Cultivate an Air of Unpredictability",
    essence: "Humans crave patterns and read yours to control you. Occasional deliberate unpredictability keeps others off-balance and deferential.",
    keyMove: "Break your own patterns strategically — an unexpected concession, a surprising position, an unannounced change of pace.",
    reversal: "From a subordinate position, constant unpredictability just reads as unreliable. And some patterns (reliability to allies) are assets — be unpredictable to rivals, not partners.",
    practice: "Do one thing today that breaks a pattern people have mapped onto you — take a different position, change a routine, surprise someone positively.",
    reflect: "Which of your patterns have people learned to exploit — your predictable yes, your known buttons, your fixed routine?",
    scenarios: [
      {
        text: "A pushy counterpart always lowballs you because you always counter the same predictable way and eventually cave.",
        options: [
          "Follow your usual script; at least it's comfortable.",
          "This time, respond off-script — cheerfully decline to counter at all and change the subject to walking away.",
          "Get visibly angry to show them you're serious.",
        ],
        correct: 1,
        why: "Their strategy depends on your mapped behavior. Breaking the pattern calmly destroys their playbook; anger is itself a predictable, exploitable response.",
      },
      {
        text: "A colleague keeps needling you in meetings because your irritation is reliable entertainment.",
        options: [
          "Suppress it with visible effort each time.",
          "React with relaxed, unexpected amusement — even agree playfully — until the needling stops paying.",
          "File a complaint the next time it happens.",
        ],
        correct: 1,
        why: "The behavior continues because the reward (your reaction) is predictable. Remove the pattern and the game dies on its own.",
      },
    ],
  },
  {
    n: 18,
    title: "Do Not Build Fortresses to Protect Yourself — Isolation Is Dangerous",
    essence: "A fortress cuts you off from information, allies, and warning signs, and makes you a conspicuous target. Power comes from circulation among people.",
    keyMove: "When threatened or overwhelmed, resist the urge to withdraw. Move toward people — mingle, ask, listen. Safety is in the network, not the walls.",
    reversal: "Brief, chosen solitude for thinking and creating is powerful — the danger is isolation as a defensive lifestyle.",
    practice: "Reach out today to one person outside your usual daily circle — a different department, an old contact — with no agenda beyond reconnecting.",
    reflect: "Has a recent stress made you withdraw exactly when you most need eyes and allies?",
    scenarios: [
      {
        text: "After a public mistake at work, you feel like keeping your head down, camera off, and avoiding everyone until it blows over.",
        options: [
          "Go quiet for a few weeks until people forget.",
          "Stay visible: show up, engage normally, quietly demonstrate the lesson learned.",
          "Preemptively defend yourself to everyone at length.",
        ],
        correct: 1,
        why: "Withdrawal leaves the narrative to others and reads as guilt. Circulating keeps you in the information flow and shows the mistake didn't define you.",
      },
      {
        text: "Working remotely, you realize you haven't spoken to anyone outside your immediate team in three months. A reorg is rumored.",
        options: [
          "Focus harder on your own work — results will protect you.",
          "Deliberately schedule casual chats across teams to rebuild your map of the org.",
          "Wait for official announcements.",
        ],
        correct: 1,
        why: "In upheaval, the isolated are cut first and surprised always. Information and allies flow through weak ties you must actively maintain.",
      },
    ],
  },
  {
    n: 19,
    title: "Know Who You're Dealing With — Do Not Offend the Wrong Person",
    essence: "People differ wildly in how they respond to being crossed. The quiet ones you dismiss may spend years repaying an insult you forgot in a day.",
    keyMove: "Before any bold move against someone, study them. Never judge capacity for revenge by appearance or rank — and never assume the insult went unnoticed.",
    reversal: "None — there is never an advantage in offending the wrong person carelessly. Know first, act second.",
    practice: "Before any friction-prone interaction today, take 60 seconds to consider: who is this person connected to, and how do they handle being crossed?",
    reflect: "Who have you underestimated or brushed off lately based only on their title or demeanor?",
    scenarios: [
      {
        text: "A quiet, junior-seeming person pushes back on your plan in a meeting. You could easily steamroll them with seniority.",
        options: [
          "Steamroll — hierarchy exists for a reason.",
          "Engage their point seriously and find out afterward who they are and who they work with.",
          "Ignore them completely.",
        ],
        correct: 1,
        why: "Quiet juniors are sometimes a founder's mentee, a future director, or a long-memoried enemy. Respect costs nothing; a casual steamroll can cost you years later.",
      },
      {
        text: "A service worker makes an error with your order on a stressful day, in front of your colleagues.",
        options: [
          "Vent your stress at them — it's their job to get it right.",
          "Handle it politely and briefly.",
          "Demand a manager and compensation.",
        ],
        correct: 1,
        why: "How you treat the powerless is watched by the powerful — your colleagues are the real audience. And today's server is tomorrow's anyone.",
      },
    ],
  },
  {
    n: 20,
    title: "Do Not Commit to Anyone",
    essence: "The fool rushes to take sides. Staying above the fray, courted by all camps, you keep leverage — commit to a side and you commit to its fate.",
    keyMove: "Maintain warm relations with all factions. Let others need your allegiance more than you need to give it. Stay master of your options.",
    reversal: "Perpetual fence-sitting eventually reads as untrustworthy; when a side is clearly right or clearly winning, calculated commitment can pay. Commit late and decisively.",
    practice: "Notice one polarized dispute around you today (office, family, group chat). Practice engaging both sides warmly without enlisting in either.",
    reflect: "Whose conflict are you carrying that isn't yours? What has taking sides cost you before?",
    scenarios: [
      {
        text: "Two directors are in a power struggle, and both are subtly recruiting you.",
        options: [
          "Commit fully to the one who seems ahead right now.",
          "Stay professionally excellent and warm with both, useful to each, enlisted by neither.",
          "Tell each of them privately that you're on their side.",
        ],
        correct: 1,
        why: "Uncommitted, you're courted by both and survive either outcome. Double-agents get exposed; early loyalists share their patron's fate.",
      },
      {
        text: "Two close friends had a falling out and each wants you to cut off the other.",
        options: [
          "Pick the friend you like more and drop the other.",
          "Tell both you value each of them and won't be a weapon in their fight.",
          "Relay messages between them to help your favorite win.",
        ],
        correct: 1,
        why: "Taking sides in others' wars buys you an enemy and a needy ally. A declared neutral keeps both friendships and often ends up mediating the peace.",
      },
    ],
  },
  {
    n: 21,
    title: "Play a Sucker to Catch a Sucker — Seem Dumber Than Your Mark",
    essence: "Making people feel smarter than you disarms their suspicion completely. Nobody guards against someone they consider harmless.",
    keyMove: "Underplay your knowledge and let others explain, boast, and reveal. Vanity is your cover; their condescension is your opening.",
    reversal: "With superiors deciding your advancement, don't seem so dim that you're passed over. Seem slightly less sharp than them, not incapable.",
    practice: "In one conversation today, hide something you know well. Ask naive-sounding questions and observe what people reveal when they think they're teaching you.",
    reflect: "When did your need to look smart last cost you information, goodwill, or leverage?",
    scenarios: [
      {
        text: "You're negotiating a purchase and you're an expert on the product. The seller starts explaining it to you condescendingly, including its flaws he doesn't realize you'd spot anyway.",
        options: [
          "Interrupt to establish your expertise and respect.",
          "Play along attentively — let him talk, absorb everything, then use it all at price time.",
          "Walk out at the condescension.",
        ],
        correct: 1,
        why: "His underestimate makes him careless — the flaws he explains away become your discount. Correcting him buys pride and raises his guard.",
      },
      {
        text: "In a cross-team meeting, someone explains a concept you know deeply, getting parts wrong in ways that don't matter today.",
        options: [
          "Correct each error to establish yourself as the expert.",
          "Ask a couple of innocent questions that let key points surface, saving your expertise for when it wins something real.",
          "Sigh visibly so everyone knows you know better.",
        ],
        correct: 1,
        why: "Spending expertise on trivial corrections buys enemies and no ground. Deployed rarely and decisively, it lands with far more force.",
      },
    ],
  },
  {
    n: 22,
    title: "Use the Surrender Tactic: Transform Weakness into Power",
    essence: "When you're weaker, fighting for honor's sake destroys you. Surrender outwardly, keep your core intact, and let the winner overextend while you recover.",
    keyMove: "When outmatched, yield fast and gracefully. Time becomes your weapon — irritate quietly by complying while you rebuild strength.",
    reversal: "Surrender must be a tool, not an identity. If it becomes a habit, you've simply lost. It buys time — use the time.",
    practice: "Find one losing battle you're still fighting today — an argument, a policy, a decision above your pay grade. Concede it cleanly and redirect that energy to a fight you can win.",
    reflect: "What fight are you continuing out of pride alone, and what is it costing you?",
    scenarios: [
      {
        text: "Leadership imposes a decision you fought hard against. It's final. Colleagues expect you to keep resisting.",
        options: [
          "Keep resisting to stay consistent with your stated position.",
          "Comply visibly and gracefully, execute well, and let reality test the decision while you stay credible.",
          "Comply but sabotage the rollout quietly.",
        ],
        correct: 1,
        why: "Graceful surrender preserves your credibility — if the decision fails, you're the clean-handed one they turn to. Resistance gets you managed out; sabotage gets you found out.",
      },
      {
        text: "An aggressive rival publicly demands credit for a shared success and wants a fight about it.",
        options: [
          "Fight for your share of credit in the same public channel.",
          "Yield the spotlight graciously — congratulate them warmly — and let their grabbing pattern expose itself over time.",
          "Escalate to leadership immediately over the slight.",
        ],
        correct: 1,
        why: "The gracious yielder wins the audience; the grabber's pattern always repeats until everyone sees it. A public credit-brawl diminishes both fighters.",
      },
    ],
  },
  {
    n: 23,
    title: "Concentrate Your Forces",
    essence: "Intensity beats extensity every time. A river dammed to one channel cuts canyons; spread across a plain, it evaporates.",
    keyMove: "Find the single richest target — one skill, one patron, one market, one goal — and pour disproportionate force into it.",
    reversal: "Total concentration on one source of power (one client, one patron) is fragile if it falls. Concentrate effort; keep an escape route.",
    practice: "List everything competing for your energy this week. Pick the ONE with the highest payoff and give it your best two hours today, untouched by the rest.",
    reflect: "Where are you an inch deep in ten places instead of a mile deep in one?",
    scenarios: [
      {
        text: "You have five side projects, each 20% done, and a demanding job.",
        options: [
          "Rotate between all five to keep them all alive.",
          "Pick the one with the most promise, finish it completely, and freeze the rest.",
          "Add a sixth idea you just had.",
        ],
        correct: 1,
        why: "Five 20%-done projects equal zero delivered value. One finished thing generates results, reputation, and momentum the scattered portfolio never will.",
      },
      {
        text: "Your business could advertise thinly across six channels or dominate one where your customers concentrate.",
        options: [
          "Spread across all six — more reach is more reach.",
          "Dominate the one concentrated channel until it's maximized, then expand from strength.",
          "Cut all marketing to save money.",
        ],
        correct: 1,
        why: "Thin presence everywhere is invisibility everywhere. Overwhelming force at the point of concentration wins the position that funds later expansion.",
      },
    ],
  },
  {
    n: 24,
    title: "Play the Perfect Courtier",
    essence: "Power thrives in social worlds with unwritten rules. The courtier masters indirection — flattering without fawning, standing out without threatening, making superiors comfortable.",
    keyMove: "Practice graceful indirection: deliver bad news gently, ask rather than demand, adapt your style to each room, and never appear to grasp.",
    reversal: "Courtiership without substance eventually gets exposed. The skill amplifies real competence; it doesn't replace it.",
    practice: "Before each significant interaction today, ask: what does this specific person value and fear? Adjust one thing about your delivery accordingly.",
    reflect: "Which unwritten rule of your workplace or family have you been violating obliviously?",
    scenarios: [
      {
        text: "You must tell an executive their pet initiative is failing.",
        options: [
          "State it bluntly with the raw data — they need the truth.",
          "Present the data as an evolving picture, credit the initiative's original logic, and offer paths that let them steer the correction.",
          "Say nothing and let them find out on their own.",
        ],
        correct: 1,
        why: "The message lands only if the messenger survives. Framing that preserves their dignity gets the truth acted on; blunt delivery gets the messenger blamed.",
      },
      {
        text: "You've just joined a new team where meetings, banter, and decisions clearly run on unfamiliar unwritten rules.",
        options: [
          "Behave exactly as you did at your old company — authenticity first.",
          "Observe quietly for two weeks: who defers to whom, how disagreement is voiced, what gets rewarded — then calibrate.",
          "Ask in a team meeting for the unwritten rules to be written down.",
        ],
        correct: 1,
        why: "Every court has its customs, and violating them marks you as an outsider before your work is ever judged. Watch first, then move.",
      },
    ],
  },
  {
    n: 25,
    title: "Re-Create Yourself",
    essence: "Don't accept the role society or your past assigned you. Forge a new identity that commands attention — be the sculptor of your own image.",
    keyMove: "Decide deliberately who you intend to be, and act the part with theatrical self-awareness until reality catches up.",
    reversal: "Reinvention that outruns substance collapses on contact. Rebuild skills alongside image.",
    practice: "Name one label from your past ('the quiet one,' 'the junior,' 'the techie') that no longer serves you. Take one visible action today that contradicts it.",
    reflect: "Whose definition of you are you still living inside?",
    scenarios: [
      {
        text: "You joined your company as a junior assistant. Years later, you're skilled — but everyone still treats you as 'the assistant.'",
        options: [
          "Wait for people to notice you've grown.",
          "Engineer visible role-breaking moments: lead a meeting, publish an analysis, present to leadership — a deliberate new character.",
          "Complain that you're not taken seriously.",
        ],
        correct: 1,
        why: "Old images persist until actively overwritten by new scenes. People update on what they see, not on what you privately became.",
      },
      {
        text: "You're switching careers into a field where you have real skills but no formal history.",
        options: [
          "Introduce yourself apologetically: 'I'm really just a beginner from another field.'",
          "Present yourself as what you now are — lead with your relevant work and let the portfolio speak — without apology or fabrication.",
          "Invent fake credentials to close the gap.",
        ],
        correct: 1,
        why: "The world largely accepts the identity you project confidently — apologetic framing begs for rejection, and fabrication is a time bomb.",
      },
    ],
  },
  {
    n: 26,
    title: "Keep Your Hands Clean",
    essence: "You must seem a paragon of civility. Mistakes and unpleasant actions should never stick to you — let others carry out or absorb what would stain.",
    keyMove: "Distance yourself from messes. Let intermediaries deliver the harsh news; when scapegoats are needed, don't let it be you.",
    reversal: "Visibly owning your OWN honest mistakes can build more power than dodging them — this law is about not doing the dirty work, not about dodging accountability for your errors.",
    practice: "Identify one 'dirty task' you're about to do personally (a harsh message, an unpopular enforcement). Ask: is there a process, policy, or proper channel that should carry this instead of your name?",
    reflect: "What unpleasant thing are you the visible face of that a system should be handling?",
    scenarios: [
      {
        text: "A group order needs someone to tell a popular teammate their contribution isn't good enough to include.",
        options: [
          "Deliver the brutal verdict yourself, publicly, since someone has to.",
          "Let the established review criteria make the call — 'the rubric requires X' — with you as its neutral administrator.",
          "Include the weak contribution to avoid conflict.",
        ],
        correct: 1,
        why: "The standard plays the villain so you don't have to. Personal verdicts create personal enemies; unfiltered inclusion sinks the work.",
      },
      {
        text: "Your manager hints you should quietly push a struggling teammate to quit, keeping it off the record.",
        options: [
          "Do it — loyalty to your manager comes first.",
          "Decline to be the unofficial instrument; insist any performance issue go through the formal, documented process.",
          "Do it but keep evidence to protect yourself.",
        ],
        correct: 1,
        why: "Whoever does the off-record dirty work becomes the disposable cat's-paw when it surfaces. Formal process protects you and, ironically, the teammate.",
      },
    ],
  },
  {
    n: 27,
    title: "Play on People's Need to Believe to Create a Cultlike Following",
    essence: "People desperately want to believe in something. Offer a cause, a vision, a promise — keep it vague and emotional — and they will follow.",
    keyMove: "Lead with vision and belonging, not features and specs. Rituals, shared language, and a mission bind people more than incentives.",
    reversal: "This law is a double warning: recognize when it's being used ON you. Charisma plus vagueness plus urgency is the signature of manipulation.",
    practice: "Take something you lead (a project, a team, a family plan) and articulate its 'why' in one inspiring sentence. Also: spot one appeal aimed at you today that's pure belief-bait.",
    reflect: "What do you believe mostly because believing feels good? What do your people need to believe in?",
    scenarios: [
      {
        text: "Your product update announcement could be a feature list or something more.",
        options: [
          "List the seventeen improvements precisely.",
          "Frame it as a chapter in a mission your users belong to, with the features as proof the vision is real.",
          "Exaggerate features that don't exist yet to maximize excitement.",
        ],
        correct: 1,
        why: "People rally to meaning, not changelogs. Vision grounded in real substance builds a following; vision built on vapor builds a lawsuit.",
      },
      {
        text: "An investment pitch surrounds you with enthusiastic believers, an inspiring guru-founder, and urgency to commit before you can analyze the details.",
        options: [
          "Commit — this many excited people can't be wrong.",
          "Recognize every cult mechanic in play, step outside the bubble, and evaluate the raw numbers cold.",
          "Commit a small amount just to belong.",
        ],
        correct: 1,
        why: "Engineered belief bypasses analysis — that's its purpose. The stronger the pull to believe, the more coldly the substance must be checked.",
      },
    ],
  },
  {
    n: 28,
    title: "Enter Action with Boldness",
    essence: "Timidity is infectious and invites doubt; boldness is infectious and inspires deference. Everyone admires the audacious — no one honors the hesitant.",
    keyMove: "If you act, act fully. Ask for the big number, make the strong claim, enter the room like you belong. Errors of audacity are forgiven; hesitation is not.",
    reversal: "Boldness is a tool to deploy, not a lifestyle — reckless permanent boldness burns you. Plan cautiously in private, execute boldly in public.",
    practice: "Make today's boldest reasonable ask — the rate, the meeting, the request you've been shrinking. State it plainly, without pre-apology or hedging.",
    reflect: "What did you almost do today before talking yourself down to something smaller?",
    scenarios: [
      {
        text: "A client asks your rate. Your instinct says the fair number, but your mouth is about to discount it before they even react.",
        options: [
          "Quote low to make sure you don't lose them.",
          "State the full rate plainly and stop talking.",
          "Give a range so they can pick the bottom.",
        ],
        correct: 1,
        why: "The confident number becomes its own justification — hesitation and ranges invite the discount you feared. They can negotiate; you shouldn't pre-negotiate against yourself.",
      },
      {
        text: "There's a Q&A with your CEO. You have a sharp, relevant question but you'd be the first to raise your hand.",
        options: [
          "Wait to see whether others ask first.",
          "Go first, state your name clearly, and ask the sharp question.",
          "Submit it anonymously afterward.",
        ],
        correct: 1,
        why: "Going first, well, is disproportionate visibility at trivial risk. Timidity here isn't safety — it's invisibility with extra steps.",
      },
    ],
  },
  {
    n: 29,
    title: "Plan All the Way to the End",
    essence: "The ending is everything. Plan every step to the final outcome — including how others will react — and you'll never be overwhelmed by circumstance.",
    keyMove: "Before starting anything significant, define what 'done' looks like, list what could go wrong at each step, and decide your exit conditions in advance.",
    reversal: "Plans must bend to circumstance — planning to the end means knowing your destination, not scripting every step rigidly.",
    practice: "Take your current biggest task and write its ending: the finished state, the top two risks on the way, and your response to each.",
    reflect: "What are you in the middle of right now with no defined endpoint?",
    scenarios: [
      {
        text: "You're about to accept an exciting job offer with a big title bump at a struggling company.",
        options: [
          "Accept — momentum matters, figure the rest out later.",
          "Play it forward: what happens if the company fails in 18 months? Negotiate terms and keep your network warm accordingly, then decide.",
          "Reject anything with any risk.",
        ],
        correct: 1,
        why: "The offer is the opening move, not the ending. Gaming out the endgame lets you take the bold move with structured protection.",
      },
      {
        text: "Your team wants to publicly commit to an aggressive deadline to impress a client.",
        options: [
          "Commit — you'll figure it out under pressure like always.",
          "Walk the plan backward from delivery day, find where it actually breaks, and commit to the date the reversed plan supports.",
          "Refuse to give any date.",
        ],
        correct: 1,
        why: "Working backward from the ending exposes the fantasy in forward-looking optimism. A kept realistic date builds more power than a missed heroic one.",
      },
    ],
  },
  {
    n: 30,
    title: "Make Your Accomplishments Seem Effortless",
    essence: "Your actions should seem natural and easy. Conceal the sweat and the tricks — visible strain shrinks the achievement, effortlessness makes it seem you could do far more.",
    keyMove: "Work ferociously in private; present with grace in public. Never volunteer how hard it was.",
    reversal: "With mentors or bosses managing your workload, strategic visibility of effort matters — invisible labor gets loaded with more labor.",
    practice: "Deliver something today without narrating the struggle behind it. No 'sorry this took forever,' no war stories — just the polished result.",
    reflect: "Do you narrate your effort to fish for appreciation? What does it signal?",
    scenarios: [
      {
        text: "You pulled two late nights to make a client presentation flawless. As you begin, you're tempted to mention it.",
        options: [
          "Open with how much work this took — they should know.",
          "Present it with relaxed polish, as if this is simply your standard.",
          "Downplay the work so much you seem careless about it.",
        ],
        correct: 1,
        why: "Effortless mastery raises your ceiling in their eyes. Announced strain says you're at your limit — the opposite of what a client wants to buy.",
      },
      {
        text: "A colleague asks how you got so good at your craft, in front of your manager.",
        options: [
          "Detail every grinding hour and setback at length.",
          "Smile — 'a lot of curiosity and reps' — and shift to what the craft makes possible.",
          "Claim it's pure natural talent.",
        ],
        correct: 1,
        why: "A light touch preserves the aura while staying honest. The full grind-ledger invites others to measure and manage your effort.",
      },
    ],
  },
  {
    n: 31,
    title: "Control the Options: Get Others to Play with the Cards You Deal",
    essence: "The best deceptions let people feel they're choosing freely — among options you designed. Whatever they pick, you win.",
    keyMove: "Never present open-ended questions when you can present a curated menu. Frame choices so every branch serves your goal.",
    reversal: "When others hand YOU a menu, ask what's been left off it. The unlisted option is often the best one.",
    practice: "Turn one open request today ('any feedback?', 'when should we meet?') into a curated choice ('A or B?'). Notice how much smoother agreement comes.",
    reflect: "Who framed the options you chose among today — and what wasn't on the menu?",
    scenarios: [
      {
        text: "You need your boss to approve budget for a project you want.",
        options: [
          "Ask open-endedly: 'Should we fund this?'",
          "Present three options — minimal, recommended, and premium — with your preferred one as the reasonable middle.",
          "Demand the full amount as the only option.",
        ],
        correct: 1,
        why: "The curated menu converts 'whether' into 'which.' The middle option feels like the boss's prudent choice — which is exactly what you built it to be.",
      },
      {
        text: "A vendor offers you exactly two packages, priced so the expensive one seems obviously smarter.",
        options: [
          "Pick the expensive one — clearly the better deal.",
          "Recognize the framing, and ask for the option not on the menu: the custom scope you actually need.",
          "Pick the cheap one out of spite.",
        ],
        correct: 1,
        why: "Both cards were dealt to steer you. The counter to controlled options is stepping off the menu entirely.",
      },
    ],
  },
  {
    n: 32,
    title: "Play to People's Fantasies",
    essence: "The truth is often avoided because it's ugly and slow. People punish those who traffic in dour reality and reward those who conjure romance and possibility.",
    keyMove: "Sell the transformation, the dream, the after-picture — never lead with the tedious mechanics. Hope is the product.",
    reversal: "Fantasies you can't eventually cash into some reality curdle into betrayal. Paint the dream; deliver at least a real installment of it.",
    practice: "Reframe one thing you're offering today (a plan, product, idea) in terms of the outcome the other person dreams of, not the process it requires.",
    reflect: "What fantasy are you buying from someone right now? What fantasy do your customers or colleagues wish someone would honor?",
    scenarios: [
      {
        text: "You're proposing a process overhaul to leadership. Your draft is full of workflow diagrams and migration steps.",
        options: [
          "Lead with the diagrams — rigor wins arguments.",
          "Open with the after-picture: the metrics, the freed-up hours, what the team ships next year — then support with mechanics.",
          "Skip the mechanics entirely and promise magic.",
        ],
        correct: 1,
        why: "Decisions are made in the imagined future and justified with the mechanics. Lead with the dream, then prove it — vapor alone eventually explodes.",
      },
      {
        text: "Marketing a fitness offering, you can be brutally honest or fantasy-driven.",
        options: [
          "'Results require 12 hard months of discipline. Most people quit.'",
          "Show the vivid transformation people crave, delivered through a program honest about its steps once they're in.",
          "Promise a beach body in ten days.",
        ],
        correct: 1,
        why: "Dour realism loses to hope every time — but pure lies destroy you on contact. The craft is a true dream: aspiration on the outside, honesty in the mechanics.",
      },
    ],
  },
  {
    n: 33,
    title: "Discover Each Man's Thumbscrew",
    essence: "Everyone has a weakness — an insecurity, an uncontrollable need, a secret pleasure. Found, it's leverage you can turn to your advantage.",
    keyMove: "Observe details: what people boast about (insecurity), what they avoid (fear), how they respond to stress. The gap between image and reality is the thumbscrew.",
    reversal: "Know your OWN thumbscrew first — it's being found and used whether you notice or not. Playing on weaknesses can also unleash reactions you can't control.",
    practice: "Pick one person important to your goals. Today, just observe: what do they need emotionally — validation, control, security, excitement? Serve that need legitimately once.",
    reflect: "What's your thumbscrew — and who might already be pressing it?",
    scenarios: [
      {
        text: "A decision-maker keeps blocking your proposal. You notice they constantly mention being left out of a past major decision.",
        options: [
          "Push harder with more data.",
          "Involve them early and visibly in shaping the proposal — make them a co-author of it.",
          "Go around them to their boss.",
        ],
        correct: 1,
        why: "The blocking was never about your data — it's their fear of being sidelined. Serve the emotional need and the rational objections dissolve.",
      },
      {
        text: "A salesperson keeps complimenting your sophistication and hinting that 'most clients can't appreciate the premium option.'",
        options: [
          "Buy premium — you're not like most clients.",
          "Notice your vanity being pressed, thank them, and evaluate the options on cold numbers.",
          "Storm out, offended.",
        ],
        correct: 1,
        why: "Flattery aimed at your self-image is a thumbscrew turning. Recognition is your armor; the decision should survive being stripped of the compliment.",
      },
    ],
  },
  {
    n: 34,
    title: "Be Royal in Your Own Fashion: Act like a King to Be Treated like One",
    essence: "How you carry yourself sets your price. Act common and doubtful, and the world discounts you; act with calm dignity and high expectation, and the world upgrades you.",
    keyMove: "Set your own value confidently — ask as one who expects yes, decline what's beneath your standard, and never grovel or over-thank.",
    reversal: "Royal bearing without warmth becomes arrogance, which invites sabotage. Dignity, not haughtiness.",
    practice: "Today, catch one moment where you'd normally shrink — over-apologize, over-thank, accept scraps — and instead respond with calm, pleasant expectation.",
    reflect: "Where do you signal a low price for yourself — in words, posture, or what you accept?",
    scenarios: [
      {
        text: "A client who pays late and demands endless revisions offers to renew the contract on the same terms.",
        options: [
          "Renew gratefully — income is income.",
          "Renew only on upgraded terms you state matter-of-factly, prepared to walk away.",
          "Renew but complain about the terms afterward to friends.",
        ],
        correct: 1,
        why: "Accepting bad treatment publishes your price. The calm upgrade-or-walk stance re-prices you — and such clients respect the boundary or free your capacity for better ones.",
      },
      {
        text: "You're invited to a high-level meeting clearly 'above your pay grade.' Imposter feelings surge.",
        options: [
          "Sit at the edge, stay silent, thank everyone for letting you attend.",
          "Take a seat at the table, contribute once with substance, and speak as a peer.",
          "Dominate the meeting to prove you belong.",
        ],
        correct: 1,
        why: "People take you at your own valuation. Edge-sitting confirms you don't belong; one peer-level contribution quietly establishes that you do.",
      },
    ],
  },
  {
    n: 35,
    title: "Master the Art of Timing",
    essence: "Never seem in a hurry — hurry betrays a lack of control. Detect the spirit of the times, and strike only when the moment is ripe.",
    keyMove: "Distinguish waiting from stalling: waiting is active preparation. Force nothing prematurely; when conditions turn, move with total speed.",
    reversal: "Waiting can curdle into perpetual hesitation. The skill is reading ripeness, not loving delay.",
    practice: "Identify one thing you're forcing that isn't ripe, and one ripe thing you're stalling on. Pause the first; move on the second today.",
    reflect: "Are you rushing what needs patience, or patiently avoiding what needs action?",
    scenarios: [
      {
        text: "You want a raise. The company just missed quarterly targets and your boss is under fire — but you also just delivered a visible win.",
        options: [
          "Ask now while your win is fresh, regardless of the storm.",
          "Bank the win formally in writing, and time the ask for when budgets reopen and the pressure lifts.",
          "Give up on the raise idea.",
        ],
        correct: 1,
        why: "The same ask lands opposite ways in different weather. Documented wins keep; make the request when the answerer is able to say yes.",
      },
      {
        text: "A market opening you predicted is now clearly materializing, and you've prepared for months. Colleagues counsel more study.",
        options: [
          "Study another quarter to be extra sure.",
          "Strike now with full commitment — preparation was for this moment.",
          "Move halfway in to hedge.",
        ],
        correct: 1,
        why: "When the moment ripens, speed is everything and further 'diligence' is fear in costume. Half-commitment at the right time wastes the timing.",
      },
    ],
  },
  {
    n: 36,
    title: "Disdain Things You Cannot Have: Ignoring Them Is the Best Revenge",
    essence: "Acknowledging a petty problem gives it existence and you a smaller stature. What you don't react to cannot hold you; turn away with unfeigned indifference.",
    keyMove: "Starve small attacks, snubs, and losses of attention. The less interest you show, the more superior you appear — and the faster the thing dies.",
    reversal: "Real threats ignored grow into disasters. Disdain is for the petty; vigilance is for the dangerous. Know the difference.",
    practice: "Choose one nagging slight or trivial annoyance you've been feeding with attention. Today, drop it — no mention, no checking, no last word.",
    reflect: "What small thing did you enlarge this week by gripping it?",
    scenarios: [
      {
        text: "A minor account posts a snarky, wrong criticism of your work online. It has 12 likes.",
        options: [
          "Respond with a detailed public rebuttal.",
          "Ignore it entirely and keep publishing good work.",
          "Rally friends to dogpile the critic.",
        ],
        correct: 1,
        why: "Your response would be the amplifier the snark lacks. Indifference keeps you above it, and in a week it never existed.",
      },
      {
        text: "You weren't invited to a meeting you'd normally attend. It turns out to be genuinely minor, but the snub stings.",
        options: [
          "Email the organizer demanding an explanation.",
          "Let it pass without comment, staying warm and unbothered — while quietly noting if a pattern forms.",
          "Complain about it to several colleagues.",
        ],
        correct: 1,
        why: "Chasing petty inclusion broadcasts insecurity. Unbothered presence is higher status than any meeting invite — but a pattern of exclusion is data worth watching silently.",
      },
    ],
  },
  {
    n: 37,
    title: "Create Compelling Spectacles",
    essence: "Striking imagery and grand symbolic gestures create an aura of power — people respond to what they see far more than to what they read or reason about.",
    keyMove: "Don't just tell — stage. Use visuals, symbols, demos, and memorable moments. One vivid image outweighs pages of argument.",
    reversal: "Spectacle with no substance behind it eventually reads as manipulation. The show should dramatize something real.",
    practice: "Take one idea you've been explaining in words and give it a visual today — a chart, a demo, a before/after, a physical prop.",
    reflect: "What are you describing in paragraphs that should be a picture, a demo, or a moment?",
    scenarios: [
      {
        text: "You want leadership to grasp how broken the customer onboarding is. You have a 5-page memo ready.",
        options: [
          "Send the memo.",
          "Open the meeting by screen-recording yourself failing to onboard as a real customer, live — then hand out the memo.",
          "Describe the problems verbally in the meeting.",
        ],
        correct: 1,
        why: "Ninety seconds of watched struggle creates visceral conviction no memo can. The spectacle carries the argument; the memo becomes supporting detail.",
      },
      {
        text: "Your team hit a huge milestone. You could mention it in the weekly status email.",
        options: [
          "Add it as a bullet in the email.",
          "Stage a small memorable moment — a themed demo, a wall chart unveiling, a symbolic ribbon-cut — that makes the win visible and felt.",
          "Skip any recognition; the work continues.",
        ],
        correct: 1,
        why: "Buried wins compound into nothing. Ritualized, visible wins build the team's aura and everyone's memory of your leadership.",
      },
    ],
  },
  {
    n: 38,
    title: "Think as You Like but Behave like Others",
    essence: "Flaunting unconventional ideas and ways makes people feel judged and inferior — they will punish you for it. Blend outwardly; share your true thoughts only with those who welcome them.",
    keyMove: "Practice outward conformity on things that don't matter, preserving your inner independence for the few battles and audiences that do.",
    reversal: "In cultures that genuinely reward challenge — or when hired precisely to be different — measured nonconformity is the asset.",
    practice: "In one group setting today, hold back a contrarian opinion that would win you nothing, and note what you learn by observing instead.",
    reflect: "Which unconventional views are you spending status on in rooms that can't receive them?",
    scenarios: [
      {
        text: "At a new job, the team has rituals and tools you privately find inefficient and a bit silly.",
        options: [
          "Announce better ways in your first week.",
          "Adopt the rituals fully, build trust and understanding, and introduce improvements gradually once you're an insider.",
          "Follow your own methods quietly and skip their rituals.",
        ],
        correct: 1,
        why: "Early nonconformity reads as contempt and gets your ideas rejected regardless of merit. Insiders get to change things; outsiders get managed out.",
      },
      {
        text: "At a family gathering, a topic comes up where your view differs sharply from everyone present. They're enjoying agreeing with each other.",
        options: [
          "Correct the whole table — silence is complicity.",
          "Let the moment pass, keep your view, and share it later with the one relative who genuinely likes real discussion.",
          "Pretend enthusiastically to agree at length.",
        ],
        correct: 1,
        why: "The table isn't a forum; contradiction buys conflict, not converts. Choosing your audience isn't cowardice — it's aim. Over-performing agreement is its own trap.",
      },
    ],
  },
  {
    n: 39,
    title: "Stir Up Waters to Catch Fish",
    essence: "Anger and emotion are strategically counterproductive — stay calm while getting under your opponent's skin. The one who loses composure loses control.",
    keyMove: "When provoked, become calmer. When facing a rattled opponent, let their agitation work for you — never match it.",
    reversal: "Deliberately enraging people can blow back unpredictably; the reliable half of this law is your own unshakable calm.",
    practice: "Next time you feel provoked today, slow everything: lower your voice, lengthen your pauses. Respond one beat later and one notch calmer than you feel.",
    reflect: "Who can reliably make you react — and what does it cost you each time?",
    scenarios: [
      {
        text: "In a tense negotiation, the other side suddenly gets theatrical — raising voices, threatening to walk.",
        options: [
          "Match their energy so they know you can't be bullied.",
          "Get quieter and slower, restate the facts, and let their storm exhaust itself against your calm.",
          "Concede quickly to defuse the tension.",
        ],
        correct: 1,
        why: "Theatrics are bait — matched anger hands them control, quick concessions reward the tantrum. Composure makes their display look like weakness.",
      },
      {
        text: "A colleague baits you in a group chat with a snide comment engineered to make you snap in public.",
        options: [
          "Fire back with the devastating reply you can already taste.",
          "Reply briefly, factually, almost bored — or not at all — and handle anything real one-on-one.",
          "Screenshot it and mass-forward with commentary.",
        ],
        correct: 1,
        why: "The public snap IS their win condition. A flat, unbothered response denies the spectacle and marks you as the adult in the room.",
      },
    ],
  },
  {
    n: 40,
    title: "Despise the Free Lunch",
    essence: "What's offered free carries hidden obligations, guilt, or tricks. Paying full and paying first keeps you unobligated — and strategic generosity is a tool of power.",
    keyMove: "Pay your own way in anything that matters. Use money as a signal: generous where it builds alliances, never cheap where it stains your image.",
    reversal: "Refusing all gifts insults genuine givers. Accept graciously from equals in real friendship; be wary when the giver holds power over you or wants something.",
    practice: "Spot one 'free' thing today — an offer, a favor, a discount, a freebie — and name its hidden price. Where a small generosity would build a bond, pay happily and first.",
    reflect: "What free thing are you entangled in that has quietly cost more than paying would have?",
    scenarios: [
      {
        text: "A vendor you're evaluating offers you personal free 'premium access' while the deal is pending.",
        options: [
          "Accept — it's standard courtesy.",
          "Decline politely until the evaluation concludes, keeping your judgment visibly clean.",
          "Accept but tell yourself it won't influence you.",
        ],
        correct: 1,
        why: "The gift is an obligation printer. Declining costs a trinket and preserves the thing being purchased: your uncompromised judgment.",
      },
      {
        text: "Splitting costs after a group dinner where you invited a contact you want a relationship with.",
        options: [
          "Calculate everyone's exact share to the cent.",
          "Cover it smoothly and generously without ceremony.",
          "Let the contact pay since they earn more.",
        ],
        correct: 1,
        why: "Money spent openly at bond-building moments is power well used. Penny-precision at the wrong moment prices your relationships at pennies.",
      },
    ],
  },
  {
    n: 41,
    title: "Avoid Stepping into a Great Man's Shoes",
    essence: "What happens first always appears greater; following a great predecessor, you drown in their shadow. Gain power by shining in your own direction, not by matching theirs.",
    keyMove: "Entering after a legend, don't imitate — change the game. Establish your own name, style, and scoreboard.",
    reversal: "Sometimes the predecessor's structure genuinely works — the move is visible evolution, not demolition for its own sake.",
    practice: "Identify one area where you're competing on someone else's terms — a predecessor, a sibling, a rival's format. Define today the different axis where you'll be first.",
    reflect: "Whose shadow are you performing in — and what would your own game look like?",
    scenarios: [
      {
        text: "You're replacing a beloved, legendary team lead. Everyone quotes how they did things.",
        options: [
          "Imitate their style closely to ease the transition.",
          "Honor their legacy openly, then deliberately establish your own distinct strengths and new wins the old regime never attempted.",
          "Trash their methods to establish dominance.",
        ],
        correct: 1,
        why: "Imitation makes you forever the lesser copy. Respect plus a new direction gives people a reason to follow YOU; demolition just insults their memory of someone they loved.",
      },
      {
        text: "Your older sibling dominated academics, and the family measures you on that scale where you're second-best.",
        options: [
          "Grind to finally beat them at their game.",
          "Build excellence on your own axis — the craft or field that's natively yours — until comparison becomes irrelevant.",
          "Resent the comparisons silently forever.",
        ],
        correct: 1,
        why: "On their field, even winning makes you a version of them. First-in-your-category beats second-in-theirs, always.",
      },
    ],
  },
  {
    n: 42,
    title: "Strike the Shepherd and the Sheep Will Scatter",
    essence: "Trouble usually traces to a single strong individual — the agitator, the ringleader. Neutralize the source and the disturbance dissolves; strike at the effect and it regrows.",
    keyMove: "When facing group resistance or recurring drama, find the gravity center — one person, one cause — and address THAT directly instead of fighting symptoms.",
    reversal: "Striking shepherds crudely creates martyrs. Often the smartest neutralization is conversion — win the ringleader and inherit the flock.",
    practice: "Take one recurring problem in your life and trace it honestly to its single strongest source — a person, a habit, a channel. Deal with the source today, not the latest symptom.",
    reflect: "What symptom do you keep fighting whose shepherd you've been avoiding?",
    scenarios: [
      {
        text: "Team morale keeps souring. You realize one influential member privately reframes every leadership decision as an insult, and others absorb it.",
        options: [
          "Run more team-wide morale events.",
          "Engage that member directly — hear their real grievance, convert them if possible, formally separate them if not.",
          "Publicly shame them at the next meeting.",
        ],
        correct: 1,
        why: "The whole team is downstream of one influencer. Group-level fixes fail while the source broadcasts; public shaming makes a martyr with a loyal audience.",
      },
      {
        text: "Your evenings keep dissolving into distraction. Honestly tracing it, one app is the gateway every single time.",
        options: [
          "Set gentler intentions each evening.",
          "Delete that one app — strike the shepherd of the whole cascade.",
          "Install a fourth productivity tracker.",
        ],
        correct: 1,
        why: "The cascade has a ringleader. Remove it and the sheep scatter; manage around it and it re-herds them nightly.",
      },
    ],
  },
  {
    n: 43,
    title: "Work on the Hearts and Minds of Others",
    essence: "Coercion creates a reaction that eventually works against you. Seduce people into wanting to move your way by speaking to their emotions, values, and self-interest.",
    keyMove: "Before pushing anyone, ask: what do they love, fear, and value? Enter their world first; a softened heart makes a persuadable mind.",
    reversal: "Hearts-and-minds takes time — in a true emergency, clear commands beat seduction. Rebuild the hearts afterward.",
    practice: "Before your next request today, spend two minutes on the other person's world: their pressures, their wins, their language. Open with that, not your need.",
    reflect: "Who complies with you without being convinced — and what will that cost you eventually?",
    scenarios: [
      {
        text: "You need your team to adopt a painful new process mandated from above.",
        options: [
          "Announce it as mandatory and enforce compliance.",
          "Connect it to what the team already cares about — less rework, fewer escalations — involve them in shaping the rollout, and absorb some pain first yourself.",
          "Apologize for it constantly while enforcing it anyway.",
        ],
        correct: 1,
        why: "Forced compliance produces malicious obedience — the letter of the process and none of its spirit. Wanted change executes itself.",
      },
      {
        text: "Your teenager keeps making a choice you think is a mistake. Direct orders have made it worse.",
        options: [
          "Escalate the punishments until they comply.",
          "Understand what the choice does FOR them — belonging, identity, autonomy — and address that need while sharing your concern honestly.",
          "Give up and say nothing.",
        ],
        correct: 1,
        why: "The behavior serves an emotional need force can't erase — pressure just welds identity to it. Speak to the need and the behavior loosens.",
      },
    ],
  },
  {
    n: 44,
    title: "Disarm and Infuriate with the Mirror Effect",
    essence: "Mirroring people's actions and manner disarms them — they see themselves in you and warm to you. Reflected back precisely, an aggressor's own tactics also unsettle them like nothing else.",
    keyMove: "Subtly match the other person's pace, vocabulary, and values in conversation. With aggressors, calmly return their exact behavior so they face themselves.",
    reversal: "Obvious mimicry reads as mockery or manipulation and destroys trust. The mirror must be felt, not seen.",
    practice: "In one conversation today, consciously match the other person's energy, pace, and key words. Watch rapport shift.",
    reflect: "Do you talk to people in THEIR language, or do you make everyone translate into yours?",
    scenarios: [
      {
        text: "You're pitching a data-driven skeptic who speaks in numbers and hates enthusiasm. Your natural style is energetic storytelling.",
        options: [
          "Storytell harder — your energy is your gift.",
          "Mirror their mode: lead with the numbers, flat tone, conservative claims — let the data do the storytelling.",
          "Ask them to be more open-minded first.",
        ],
        correct: 1,
        why: "People trust what resembles them. Speaking their dialect removes the friction between them and your idea; demanding they adapt to you loses winnable ground.",
      },
      {
        text: "A counterpart keeps using delay tactics on you — slow replies, rescheduled calls — while expecting your instant availability.",
        options: [
          "Keep responding instantly to model good behavior.",
          "Calmly mirror their exact tempo — reply on their timeline, reschedule once — until they feel their own game.",
          "Send an angry message about respect.",
        ],
        correct: 1,
        why: "Experiencing their own tactic is the one critique they can't argue with. Continued instant service just subsidizes the behavior; anger gives them the high ground.",
      },
    ],
  },
  {
    n: 45,
    title: "Preach the Need for Change, but Never Reform Too Much at Once",
    essence: "People need the comfort of the familiar; too much upheaval breeds revolt. Talk change loudly — but make actual changes feel like an improved version of the past.",
    keyMove: "Reform in digestible steps, dressed in familiar forms and honored traditions. Let the old vocabulary carry the new content.",
    reversal: "In a true crisis, dramatic visible change is exactly what restores confidence — gradualism then reads as denial.",
    practice: "Take one change you're trying to drive (in others or yourself) and shrink today's step until it feels almost trivially easy — then frame it as continuity, not revolution.",
    reflect: "Where has your appetite for sweeping change triggered resistance a smaller step would have avoided?",
    scenarios: [
      {
        text: "You've taken over a team with outdated but comfortable workflows, and you can see ten needed changes.",
        options: [
          "Announce all ten in week one to set the tone.",
          "Change the single highest-impact thing first, framed as 'building on what already works,' and sequence the rest over months.",
          "Change nothing to keep everyone comfortable.",
        ],
        correct: 1,
        why: "Ten changes at once unites everyone against you. Sequenced wins wrapped in continuity build the trust that funds the harder reforms later.",
      },
      {
        text: "You want to overhaul your entire lifestyle: diet, gym, sleep, reading, meditation — starting Monday.",
        options: [
          "Launch all five at once with a detailed schedule.",
          "Install one habit until it's automatic, then stack the next.",
          "Wait for a more motivated Monday.",
        ],
        correct: 1,
        why: "Your own psyche also revolts against total revolution — the five-front war collapses by Thursday. One anchored habit at a time compounds into the full overhaul.",
      },
    ],
  },
  {
    n: 46,
    title: "Never Appear Too Perfect",
    essence: "Appearing better than others is dangerous; appearing flawless is lethal. Envy creates silent enemies — admit small harmless flaws to seem human and deflect it.",
    keyMove: "Occasionally reveal a minor vice, a struggle, a self-deprecating truth. Share credit widely. Let others feel superior to you in small ways.",
    reversal: "Displayed flaws must be minor and charming, not competence-destroying. Never fake incompetence in your core craft.",
    practice: "In one conversation today, volunteer a small genuine imperfection or ask for help with something minor — especially with someone who might envy you.",
    reflect: "Who might quietly envy you right now, and what silent tax could that envy someday charge?",
    scenarios: [
      {
        text: "Everything is going publicly right for you at once — promotion, recognition, wins. Colleagues have gone noticeably quieter around you.",
        options: [
          "Share the wins even more widely — humility is false modesty.",
          "Deflect envy actively: credit specific colleagues publicly, mention a real current struggle, ask people for their advice.",
          "Hide all future wins completely.",
        ],
        correct: 1,
        why: "Unmanaged envy becomes quiet sabotage from people who smile at you. Shared credit and visible humanity give others a stake in your rise instead of a wound from it.",
      },
      {
        text: "In a job interview, they ask about weaknesses. You genuinely can't think of any relevant to the role.",
        options: [
          "Say you honestly don't have significant weaknesses.",
          "Name a real, non-fatal one and the concrete way you manage it.",
          "Give the classic 'I work too hard.'",
        ],
        correct: 1,
        why: "Claimed flawlessness reads as blindness or deceit — both disqualifying. A true managed flaw signals the self-awareness perfection can't fake.",
      },
    ],
  },
  {
    n: 47,
    title: "Do Not Go Past the Mark You Aimed For; In Victory, Learn When to Stop",
    essence: "The moment of victory is the moment of greatest danger — success intoxicates, and pushing past your goal creates new enemies and squanders the win. Stop when you've won.",
    keyMove: "Define the target before you start; when you hit it, consolidate and halt. Never let momentum, greed, or ego pick the next move.",
    reversal: "Stopping doesn't mean coasting forever — it means banking this win fully before choosing the next campaign deliberately.",
    practice: "Take one current pursuit and write its 'enough' line — the point where you'll bank the win and stop. Ask also: is there a win you're currently over-pushing?",
    reflect: "Where has 'just a little more' cost you something you'd already won?",
    scenarios: [
      {
        text: "The negotiation went your way: they've agreed to nearly everything you wanted. You sense you could squeeze two more concessions.",
        options: [
          "Squeeze — leverage unspent is leverage wasted.",
          "Close warmly on the current terms and leave them feeling good about the deal.",
          "Reopen the settled points to optimize further.",
        ],
        correct: 1,
        why: "The last two squeezes convert a satisfied partner into a resentful one who will recoup elsewhere — in execution, renewals, and reputation. The relationship is part of the winnings.",
      },
      {
        text: "You publicly won a dispute with a colleague — the room agreed with you. You have material for a devastating final point.",
        options: [
          "Deliver the finisher so the lesson sticks.",
          "Stop, soften, and hand them a graceful exit — 'their earlier point about X was fair.'",
          "Recap your victory to key people afterward.",
        ],
        correct: 1,
        why: "You already have the decision; the finisher only buys humiliation, and humiliated people wait years to repay. Mercy at the mark converts victory into safety.",
      },
    ],
  },
  {
    n: 48,
    title: "Assume Formlessness",
    essence: "Anything with a fixed shape can be gripped, predicted, and crushed. Stay fluid and adaptable — when you refuse a rigid form, opponents strike at water.",
    keyMove: "Hold plans, identities, and methods loosely. When circumstances shift, shift faster. Never defend a structure just because it's yours.",
    reversal: "Formlessness in tactics, not in values — a core of principle with fluid methods. All-fluid everything is just chaos.",
    practice: "Find one method, plan, or self-definition you're defending mostly because it's 'how you do things.' Experiment against it once today.",
    reflect: "Where are you rigid — and who or what is exploiting exactly that rigidity?",
    scenarios: [
      {
        text: "A market shift makes your team's celebrated old strategy — the one you built your reputation on — visibly obsolete.",
        options: [
          "Defend the strategy; it's proven and it's yours.",
          "Publicly evolve it first, before anyone forces you — cannibalize your own approach on your own terms.",
          "Tweak it cosmetically and hope conditions revert.",
        ],
        correct: 1,
        why: "Attachment to your own past form is the easiest weakness to exploit. The one who reinvents first owns the new shape; the one who defends the old one is defined — and finished — by it.",
      },
      {
        text: "A rival has studied your predictable playbook and counters your every standard move.",
        options: [
          "Execute the playbook harder and cleaner.",
          "Abandon the pattern — vary channels, timing, and style until there's no fixed shape to counter.",
          "Copy the rival's playbook instead.",
        ],
        correct: 1,
        why: "They've built a counter to your form; more of that form feeds the counter. Formlessness makes their preparation worthless.",
      },
    ],
  },
];

// ============================================================
// ADDITIONAL DAY-TO-DAY SCENARIOS (merged into each law below)
// Correct-answer position is varied so drills can't be gamed by pattern.
// ============================================================
const EXTRA_SCENARIOS = {
  1: [{
    text: "You're new and notice your team lead fumbling a tool you've mastered, live on a group call.",
    options: [
      "Jump in and take over the screen-share to show the right way.",
      "Point out on the call that they're doing it wrong.",
      "Message them privately — 'want me to take that piece off your plate?' — and let them present the result.",
    ],
    correct: 2,
    why: "Helping privately solves the problem while the lead stays the capable one. Taking over on camera makes them look small in front of the team.",
  }],
  2: [{
    text: "You're choosing a co-founder: your best friend is eager, and a sharp acquaintance who once out-argued you is also interested.",
    options: [
      "Weigh them on complementary skills, friendship aside, and lock in clear roles and equity either way.",
      "Default to your friend — trust matters most in a startup.",
      "Rule out the acquaintance because they challenged you.",
    ],
    correct: 0,
    why: "Co-founder blowups trace to unspoken entitlement and blurred roles, not skill. Judge on fit and set clear terms regardless of who it is.",
  }],
  3: [{
    text: "You're job-hunting while employed. A talkative coworker asks why you took a day off.",
    options: [
      "Admit you had an interview.",
      "'Personal errands' — then change the subject.",
      "Invent an elaborate cover story.",
    ],
    correct: 1,
    why: "A bland, true-enough answer protects you without a lie that can unravel. Announcing the hunt can reach your manager before you're ready.",
  }],
  4: [{
    text: "A recruiter asks for your current salary and your expected salary.",
    options: [
      "Share both exact numbers to seem cooperative.",
      "Explain your whole financial situation.",
      "Give your target range for the role and skip your current number.",
    ],
    correct: 2,
    why: "Anchoring on the role's value, not your history, protects your leverage. Volunteering your current pay just caps the offer.",
  }],
  5: [{
    text: "A teammate takes public credit for your idea in a big meeting.",
    options: [
      "Interrupt and correct the record forcefully on the spot.",
      "Afterward, send the group a calm note — 'building on the idea I raised last week…' — with specifics, and keep delivering visibly.",
      "Let it go entirely.",
    ],
    correct: 1,
    why: "A composed, documented follow-up reclaims credit without a scene, and consistent visible output cements it. A public scene reads as insecurity; silence lets the misattribution stand.",
  }],
  6: [{
    text: "You did excellent work on a project that shipped quietly — nobody noticed.",
    options: [
      "Wait to be noticed; good work speaks for itself.",
      "Write a short, engaging recap of the impact and share it where leadership sees it.",
      "Complain that you're overlooked.",
    ],
    correct: 1,
    why: "Unseen work is unrewarded work. A crisp, interesting recap creates the visibility quality alone won't.",
  }],
  7: [{
    text: "A peer offers to 'help' by taking over the fun, visible part of your project, leaving you the grunt work.",
    options: [
      "Accept — help is help.",
      "Refuse all help and burn out proving it's yours.",
      "Redirect: keep visible ownership yourself and hand them a defined support piece.",
    ],
    correct: 2,
    why: "Whoever holds the visible result gets remembered. Don't let a 'helper' absorb the memorable part while you do the invisible labor.",
  }],
  8: [{
    text: "You want time from a busy mentor, but your cold asks go unanswered.",
    options: [
      "Send more follow-ups.",
      "Share a small result their advice could sharpen, with one specific question attached.",
      "Give up.",
    ],
    correct: 1,
    why: "A concrete hook makes responding easy and rewarding, drawing them to you. Repeated cold asks just read as pestering.",
  }],
  9: [{
    text: "A teammate insists your approach 'won't scale,' and every meeting re-litigates it.",
    options: [
      "Build a bigger rebuttal deck.",
      "Escalate to the manager to overrule them.",
      "Ship a small load-tested proof and show the numbers.",
    ],
    correct: 2,
    why: "A demonstration ends the debate without creating a loser. More arguing entrenches; escalation breeds resentment.",
  }],
  10: [{
    text: "A new friend is fun, but every plan collapses into their drama and you leave drained each time.",
    options: [
      "Keep investing — they need you.",
      "Scale back to lighter, bounded contact and invest more where you're energized.",
      "Ghost them coldly.",
    ],
    correct: 1,
    why: "States are contagious; chronic chaos drags you down. Reduce exposure calmly — no cruel cutoff required.",
  }],
  11: [{
    text: "You're the only one who fully understands a critical process, and a reorg is looming.",
    options: [
      "Hoard it and hint that you're irreplaceable.",
      "Stay the go-to for judgment while documenting routine steps and mentoring — needed for insight, not obstruction.",
      "Hand it all off at once to look generous.",
    ],
    correct: 1,
    why: "Value built on judgment and relationships survives a reorg; value built on hoarding gets you flagged as a risk. A full dump dissolves your leverage.",
  }],
  12: [{
    text: "You need a wary neighbor's cooperation on a shared problem.",
    options: [
      "Open with rules and demands.",
      "Go straight to the HOA.",
      "Start with a genuine small favor or candid admission, then raise the issue.",
    ],
    correct: 2,
    why: "An unexpected honest or generous gesture lowers defenses so the real ask lands. Cold demands harden them.",
  }],
  13: [{
    text: "You need a busy colleague to review your work before it ships.",
    options: [
      "'Please — I'm desperate, and I've helped you plenty before.'",
      "'Your name's on this too; a clean review protects you when it reaches the client.'",
      "Guilt-trip them about owing you.",
    ],
    correct: 1,
    why: "Their own stake, made visible, moves them. Debts and pleas buy resentful, minimum effort.",
  }],
  14: [{
    text: "You want to know a rival team's priorities before a planning meeting.",
    options: [
      "Ask them point-blank what they're planning.",
      "Chat casually about their challenges and listen for what they emphasize.",
      "Snoop their shared docs you don't have access to.",
    ],
    correct: 1,
    why: "Relaxed conversation surfaces intent; direct probing raises the shields; snooping is a fireable line.",
  }],
  15: [{
    text: "You keep half-quitting a draining commitment and getting pulled back in.",
    options: [
      "Cut back but keep a foot in, just in case.",
      "Slowly ghost it.",
      "End it cleanly and completely — return the keys, leave the lists, tell the people.",
    ],
    correct: 2,
    why: "A half-ended commitment regrows and drains you again. A clean, total exit is the only thing that actually ends it.",
  }],
  16: [{
    text: "You answer every group-chat ping instantly, and now feel taken for granted.",
    options: [
      "Keep responding instantly — it's your brand.",
      "Batch replies to set times; respond fully, just not instantly.",
      "Go dark for a month with no warning.",
    ],
    correct: 1,
    why: "Structured scarcity restores the value of your attention without breaking trust. Instant availability trains people to treat it as free.",
  }],
  17: [{
    text: "A vendor always waits for your predictable month-end crunch to raise prices.",
    options: [
      "Panic-buy again on their terms.",
      "Break the pattern — line up an alternate supplier early and let them see you have options.",
      "Rage at them.",
    ],
    correct: 1,
    why: "Their leverage relies on your predictable behavior. Changing the pattern kills it; anger is itself a predictable, exploitable response.",
  }],
  18: [{
    text: "A stressful project makes you want to go heads-down alone until it's fixed.",
    options: [
      "Withdraw until it's done.",
      "Deliberately keep looping in a few allies for eyes and help.",
      "Broadcast every worry to everyone.",
    ],
    correct: 1,
    why: "Isolation cuts off the information and support that solve problems — but so does dumping on everyone. Circulate with a chosen few.",
  }],
  19: [{
    text: "A calm, unassuming client pushes back once on scope. You could easily brush it off.",
    options: [
      "Brush it off — they seem harmless.",
      "Take it seriously and learn who they are and who they know before responding.",
      "Ignore them entirely.",
    ],
    correct: 1,
    why: "The quiet ones can carry the longest memories and the widest networks. Cheap respect beats an expensive, hidden enemy.",
  }],
  20: [{
    text: "Two cliques at a new job each pressure you to 'pick a side.'",
    options: [
      "Join the more powerful one now.",
      "Secretly promise loyalty to each.",
      "Stay warm and useful to both, enlisted by neither.",
    ],
    correct: 2,
    why: "Uncommitted, you're courted by both and survive either outcome. Early loyalty shares a patron's fate; double-dealing gets exposed.",
  }],
  21: [{
    text: "A slick salesperson assumes you know nothing and starts overselling — including flaws you'd spot anyway.",
    options: [
      "Show off your expertise to command respect.",
      "Play along, let them reveal everything, then use it at price time.",
      "Walk out, offended.",
    ],
    correct: 1,
    why: "Their underestimate makes them careless, handing you ammunition. Correcting them just raises their guard.",
  }],
  22: [{
    text: "A senior stakeholder flatly overrules your recommendation.",
    options: [
      "Keep fighting to stay consistent.",
      "Comply but quietly sabotage the rollout.",
      "Yield gracefully, execute well, and stay the credible one if it fails.",
    ],
    correct: 2,
    why: "Graceful surrender preserves your credibility and buys time; open resistance gets you sidelined; sabotage gets you caught.",
  }],
  23: [{
    text: "You're spreading job applications thin across 40 postings with a generic resume.",
    options: [
      "Apply to even more to play the numbers.",
      "Target the five best-fit roles with tailored, high-effort applications.",
      "Stop applying.",
    ],
    correct: 1,
    why: "Concentrated force at the richest targets beats scattered spray. Ten tailored shots outperform a hundred generic ones.",
  }],
  24: [{
    text: "You must give a powerful client genuinely hard feedback.",
    options: [
      "State it bluntly — they need the raw truth.",
      "Frame it around their goals, credit their intent, and offer options they can choose among.",
      "Say nothing and hope it resolves itself.",
    ],
    correct: 1,
    why: "The message survives only if the messenger does. Dignified framing gets the truth acted on instead of blamed.",
  }],
  25: [{
    text: "Colleagues still treat you as the shy intern you were three years ago.",
    options: [
      "Wait for them to notice you've grown.",
      "Engineer visible role-breaking moments — lead a meeting, publish a piece of work.",
      "Complain that you're underrated.",
    ],
    correct: 1,
    why: "Old images persist until you overwrite them with new, visible actions. People update on what they see.",
  }],
  26: [{
    text: "Your boss wants you to informally pressure a struggling teammate to quit, off the record.",
    options: [
      "Do it — loyalty to your boss comes first.",
      "Do it, but keep receipts to protect yourself.",
      "Decline to be the instrument; insist it go through a documented process.",
    ],
    correct: 2,
    why: "The off-record dirty-worker becomes the disposable scapegoat when it surfaces. Formal process protects you — and the teammate.",
  }],
  27: [{
    text: "You're rallying a tired team around a new push.",
    options: [
      "Read out the feature list and deadlines.",
      "Frame it as a mission they belong to, with the work as proof it's real.",
      "Promise outcomes you can't actually deliver.",
    ],
    correct: 1,
    why: "People rally to meaning, not changelogs — but the vision must be backed by real substance, or it curdles into betrayal.",
  }],
  28: [{
    text: "You want to propose leading a new initiative, but you're about to soften it to 'maybe I could help out somehow.'",
    options: [
      "Hedge, to seem humble.",
      "Propose clearly: 'I'll lead this — here's my plan.'",
      "Wait to be asked.",
    ],
    correct: 1,
    why: "A bold, specific offer earns the role; timid hedging invites a no. Errors of audacity are forgiven; hesitation isn't.",
  }],
  29: [{
    text: "You're about to accept a big freelance gig with a vague scope and an eager client.",
    options: [
      "Start now and sort the details out later.",
      "Define the finished deliverable, milestones, and exit terms first.",
      "Reject anything with any uncertainty.",
    ],
    correct: 1,
    why: "The ending is everything; naming it up front prevents the scope-creep chaos that eager-client vagueness always produces.",
  }],
  30: [{
    text: "You cracked a hard problem after a brutal week, and you're tempted to detail the pain when presenting it.",
    options: [
      "Recount every struggle so they value it.",
      "Present the result with relaxed polish.",
      "Claim it was effortless natural talent.",
    ],
    correct: 1,
    why: "Effortless mastery raises your ceiling in their eyes; narrated strain says you're at your limit.",
  }],
  31: [{
    text: "You want your team to converge on a plan, but open brainstorms keep spiraling.",
    options: [
      "Ask 'any ideas?' and let it run.",
      "Present two or three well-shaped options and ask them to choose.",
      "Dictate one plan and move on.",
    ],
    correct: 1,
    why: "Curated choices turn 'whether' into 'which,' moving decisions fast while people still feel ownership.",
  }],
  32: [{
    text: "You're writing the pitch for a course; the draft opens with a syllabus of hard modules.",
    options: [
      "Lead with the full syllabus — rigor first.",
      "Lead with the transformation they want, then show the honest path to it.",
      "Promise instant mastery with no effort.",
    ],
    correct: 1,
    why: "People buy the imagined outcome; lead with the dream and prove it with mechanics. Pure syllabus loses to hope; pure hype explodes.",
  }],
  33: [{
    text: "A gatekeeper keeps stalling your request and often mentions being 'left out of the loop.'",
    options: [
      "Push harder with more data.",
      "Loop them in early and visibly — make them a co-owner of it.",
      "Route around them to their boss.",
    ],
    correct: 1,
    why: "The block is emotional (fear of exclusion), not rational. Serve the need and the objections dissolve.",
  }],
  34: [{
    text: "A client who pays late and nitpicks endlessly offers to renew on the same terms.",
    options: [
      "Accept gratefully — income is income.",
      "Renew only on upgraded terms, calmly stated, ready to walk away.",
      "Renew, then vent about them to peers.",
    ],
    correct: 1,
    why: "Accepting bad treatment publishes your price as low. A calm boundary either re-prices you or frees capacity for better clients.",
  }],
  35: [{
    text: "You want to pitch a bold idea, but the team just got bad news and morale is low.",
    options: [
      "Pitch now anyway — momentum matters.",
      "Wait for the right moment and prepare so you can strike fast when receptivity returns.",
      "Abandon the idea.",
    ],
    correct: 1,
    why: "The same pitch lands opposite ways in different weather. Waiting here is active preparation, not hesitation.",
  }],
  36: [{
    text: "A minor troll leaves a snide, factually wrong comment on your post.",
    options: [
      "Write a detailed public rebuttal.",
      "Ignore it and keep publishing good work.",
      "Rally friends to pile on them.",
    ],
    correct: 1,
    why: "Your reaction is the amplifier the snark otherwise lacks. Indifference starves it and keeps you above it.",
  }],
  37: [{
    text: "You need leadership to feel how broken a workflow is. You have a five-page memo.",
    options: [
      "Send the memo.",
      "Show a 90-second live recording of the failure, then hand over the memo.",
      "Describe the problems out loud in the meeting.",
    ],
    correct: 1,
    why: "A vivid demonstration creates conviction no memo can. The spectacle carries the argument; the memo becomes supporting detail.",
  }],
  38: [{
    text: "At a new job you privately find a team ritual inefficient and a little silly.",
    options: [
      "Announce a better way in your first week.",
      "Adopt it, earn trust, then improve it gradually once you're an insider.",
      "Quietly skip it and do your own thing.",
    ],
    correct: 1,
    why: "Early nonconformity reads as contempt and gets your ideas rejected regardless of merit. Insiders get to change things.",
  }],
  39: [{
    text: "A counterpart turns theatrical in a negotiation — raised voice, threatening to walk.",
    options: [
      "Match their energy so they can't bully you.",
      "Get calmer and slower, and let their storm spend itself against your composure.",
      "Concede quickly to defuse it.",
    ],
    correct: 1,
    why: "Theatrics are bait. Matched anger hands them control; quick concession rewards the tantrum; composure makes their display look weak.",
  }],
  40: [{
    text: "A vendor you're still evaluating offers you personal free perks while the deal is pending.",
    options: [
      "Accept — it's just courtesy.",
      "Decline until the decision is made, keeping your judgment visibly clean.",
      "Accept but tell yourself you'll stay objective.",
    ],
    correct: 1,
    why: "The gift is an obligation printer. Declining costs a trinket and preserves the very thing being bought — your judgment.",
  }],
  41: [{
    text: "You're replacing a beloved predecessor everyone still quotes.",
    options: [
      "Imitate their style closely to smooth the transition.",
      "Honor their legacy, then establish your own distinct strengths and new wins.",
      "Trash their methods to assert dominance.",
    ],
    correct: 1,
    why: "Imitation makes you the lesser copy forever. A new direction gives people a reason to follow you; demolition insults their memory.",
  }],
  42: [{
    text: "Recurring team friction; you realize one person quietly stirs most of it.",
    options: [
      "Run more team-building events.",
      "Address that person directly — hear them out and convert them, or formally separate them.",
      "Publicly shame them in a meeting.",
    ],
    correct: 1,
    why: "The whole group is downstream of one influencer. Broad fixes fail while the source broadcasts; public shaming just makes a martyr.",
  }],
  43: [{
    text: "You need real buy-in for a painful change, not just compliance.",
    options: [
      "Mandate it and enforce compliance.",
      "Tie it to what people already care about, involve them in the rollout, and absorb some of the pain first yourself.",
      "Apologize for it constantly while enforcing it anyway.",
    ],
    correct: 1,
    why: "Forced change breeds malicious, letter-only compliance. Change people actually want executes itself.",
  }],
  44: [{
    text: "You're pitching a data-driven, low-energy stakeholder; your natural style is high-energy storytelling.",
    options: [
      "Storytell harder — your energy is your edge.",
      "Mirror their mode: lead with numbers, measured tone, conservative claims.",
      "Ask them to be more open-minded first.",
    ],
    correct: 1,
    why: "People trust what resembles them. Speaking their dialect removes the friction between them and your idea.",
  }],
  45: [{
    text: "You inherit a team with ten things that clearly need fixing.",
    options: [
      "Announce all ten changes in week one to set the tone.",
      "Fix the highest-impact one first, framed as building on what works, then sequence the rest.",
      "Change nothing to keep everyone comfortable.",
    ],
    correct: 1,
    why: "Ten changes at once unites everyone against you. Sequenced wins wrapped in continuity build the trust that funds bigger reforms.",
  }],
  46: [{
    text: "Everything's going publicly right for you at once, and your peers have noticeably gone quiet.",
    options: [
      "Broadcast the wins even louder.",
      "Credit specific colleagues, mention a real current struggle, and ask people for advice.",
      "Hide all future wins completely.",
    ],
    correct: 1,
    why: "Unmanaged envy becomes quiet sabotage. Shared credit and visible humanity give others a stake in your rise instead of a wound from it.",
  }],
  47: [{
    text: "A negotiation has gone your way; you sense two more concessions you could squeeze out.",
    options: [
      "Squeeze them — unused leverage is wasted.",
      "Close warmly on the current terms, leaving them satisfied.",
      "Reopen the settled points to optimize further.",
    ],
    correct: 1,
    why: "The last squeezes turn a satisfied partner resentful, and they recoup it later in execution and reputation. The relationship is part of the winnings.",
  }],
  48: [{
    text: "A rival has memorized your predictable playbook and counters every standard move you make.",
    options: [
      "Run the playbook harder and cleaner.",
      "Vary your channels, timing, and style until there's no fixed shape to counter.",
      "Copy the rival's playbook instead.",
    ],
    correct: 1,
    why: "More of the same form just feeds their counter. Formlessness makes their preparation worthless.",
  }],
};

// Merge the extra scenarios into each law's scenario bank.
LAWS.forEach((l) => {
  const extra = EXTRA_SCENARIOS[l.n];
  if (extra) l.scenarios = [...l.scenarios, ...extra];
});

// Convenience lookups
export const LAW_BY_N = Object.fromEntries(LAWS.map((l) => [l.n, l]));
