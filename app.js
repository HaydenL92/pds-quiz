const brands = {
  heb: {
    name: "H-E-B",
    archetype: "The All-Around Ace",
    strength: "Adaptability",
    index: "01 / 05",
    accent: "#d71920",
    soft: "#f9dfe0",
    summary: "You're the person who can step into almost any situation and help the team find its footing. You notice what needs attention, pitch in, and keep the bigger picture in view.",
    teamValue: "Flexibility, broad awareness, and the willingness to help wherever the shift needs you most.",
    growth: "Being useful everywhere can make it easy to put your own development last.",
    challenge: "Ask one Partner outside your normal routine to show you something they know well.",
    receipt: "DEPENDABLE. FLEXIBLE. READY TO HELP. WHEN THE TEAM NEEDS SOMEONE WHO CAN ADAPT, YOU'RE ALREADY LOOKING FOR WHERE TO JUMP IN."
  },
  central: {
    name: "Central Market",
    archetype: "The Tastemaker",
    strength: "Curiosity + Craft",
    index: "02 / 05",
    accent: "#2f6b52",
    soft: "#e3f0e9",
    summary: "You like knowing the details and doing things with intention. You're curious about how things work, you notice quality, and you enjoy making a normal experience feel a little better.",
    teamValue: "Knowledge, attention to detail, and the curiosity to keep learning instead of just going through the motions.",
    growth: "Not every task needs the deluxe version. Sometimes done well and on time is the right answer.",
    challenge: "Choose one routine task and improve one detail that a Partner or customer would actually notice.",
    receipt: "CURIOUS. DETAIL-MINDED. CRAFT-DRIVEN. YOU'RE THE ONE ASKING WHY IT WORKS—AND WHETHER IT COULD BE EVEN BETTER."
  },
  joev: {
    name: "Joe V's",
    archetype: "The Smart Operator",
    strength: "Resourcefulness",
    index: "03 / 05",
    accent: "#e0a800",
    soft: "#fff4c7",
    summary: "You like practical solutions. When time, space, or resources are tight, you start looking for the simplest way to get a strong result without wasting effort.",
    teamValue: "Efficiency, organization, and a knack for finding the cleaner path from problem to finished.",
    growth: "The fastest process only helps if the rest of the team can follow it too.",
    challenge: "Find one repeated step that could be simplified without lowering the quality of the work.",
    receipt: "PRACTICAL. RESOURCEFUL. EFFICIENT. YOU LIKE SOLUTIONS THAT ACTUALLY WORK ON A BUSY SHIFT, NOT JUST ON PAPER."
  },
  mitienda: {
    name: "Mi Tienda",
    archetype: "The Team Spark",
    strength: "Connection",
    index: "04 / 05",
    accent: "#e56a22",
    soft: "#fde9dc",
    summary: "You pay attention to people as much as the task. You know when someone needs a laugh, when they need someone to listen, and when the team just needs a little better energy.",
    teamValue: "Warmth, communication, and the kind of presence that helps coworkers feel supported instead of on their own.",
    growth: "Being there for everybody can make it easy to stretch yourself too thin.",
    challenge: "Before your shift ends, give one Partner a specific piece of encouragement or recognition.",
    receipt: "WELCOMING. PEOPLE-FIRST. ENERGIZING. YOU KNOW A GOOD TEAM ISN'T JUST PEOPLE WORKING NEXT TO EACH OTHER."
  },
  favor: {
    name: "Favor",
    archetype: "The Go-Getter",
    strength: "Initiative",
    index: "05 / 05",
    accent: "#1c78b6",
    soft: "#dceef9",
    summary: "You like momentum. Once you know what needs to happen, you're comfortable taking ownership, moving quickly, and making sure the job actually gets across the finish line.",
    teamValue: "Initiative, urgency, and follow-through when something needs an owner instead of another conversation.",
    growth: "Moving fast works best when the people around you know what you're doing and why.",
    challenge: "Pick one small problem today, take ownership of it, and close the loop before you move on.",
    receipt: "PROACTIVE. FAST-MOVING. OWNERSHIP-MINDED. GIVE YOU A DESTINATION AND YOU'LL START FIGURING OUT HOW TO GET THERE."
  }
};

// Every answer has one primary style (+3) and one related secondary style (+1).
// The secondary mapping forms a complete cycle, which keeps all five outcomes
// mathematically balanced when answers are selected at random.
const scoreFor = {
  heb: { heb: 3, mitienda: 1 },
  mitienda: { mitienda: 3, favor: 1 },
  favor: { favor: 3, joev: 1 },
  joev: { joev: 3, central: 1 },
  central: { central: 3, heb: 1 }
};

const questions = [
  {
    text: "The shift gets busy all at once. What do you usually do first?",
    answers: [
      { text: "Jump in wherever someone is falling behind and help get the whole team caught up.", primary: "heb" },
      { text: "Figure out what's slowing everyone down and find a simpler way through it.", primary: "joev" },
      { text: "Keep people talking, stay positive, and make sure nobody feels like they're drowning alone.", primary: "mitienda" },
      { text: "Pick the most urgent problem, take ownership of it, and get it cleared.", primary: "favor" },
      { text: "Find out what caused the issue so it gets fixed correctly instead of just patched for the moment.", primary: "central" }
    ]
  },
  {
    text: "A coworker is clearly having a rough shift. What are you most likely to do?",
    answers: [
      { text: "Ask what they need and work beside them until they're back in a good spot.", primary: "mitienda" },
      { text: "Take one specific task off their plate and get it handled right away.", primary: "favor" },
      { text: "Jump into whatever part they're behind on, even if it isn't normally your job.", primary: "heb" },
      { text: "Look for the part that's making the job harder than it needs to be and help simplify it.", primary: "joev" },
      { text: "Help them fix the problem, then show them something that may make it easier next time.", primary: "central" }
    ]
  },
  {
    text: "A new Partner asks you to show them how something works. How do you help?",
    answers: [
      { text: "Show them the practical basics—where things are, who knows what, and what usually comes up.", primary: "heb" },
      { text: "Explain why we do it that way so they can make good calls when the situation changes.", primary: "central" },
      { text: "Give them the simplest repeatable way to do it so they can build confidence quickly.", primary: "joev" },
      { text: "Work beside them at first and make it easy for them to ask questions without feeling awkward.", primary: "mitienda" },
      { text: "Give them a clear first step, let them try it, then check back and keep them moving.", primary: "favor" }
    ]
  },
  {
    text: "Which of these would you most like a coworker to say about you?",
    answers: [
      { text: "“You can put them almost anywhere and they'll figure out how to help.”", primary: "heb" },
      { text: "“They really know their stuff, and they catch details the rest of us miss.”", primary: "central" },
      { text: "“They always find a way to make the job easier without cutting corners.”", primary: "joev" },
      { text: "“They can make a bad shift better just by being there.”", primary: "mitienda" },
      { text: "“If they say they're going to handle something, I know it'll get done.”", primary: "favor" }
    ]
  },
  {
    text: "What kind of shift keeps you the most engaged?",
    answers: [
      { text: "One with a little bit of everything—different people, different tasks, and plenty to keep up with.", primary: "heb" },
      { text: "One where I have time to learn something, improve my technique, or really do the job well.", primary: "central" },
      { text: "One where everything has a rhythm and the setup makes it easy for the team to move efficiently.", primary: "joev" },
      { text: "One where people are talking, joking, helping each other, and the team has good energy.", primary: "mitienda" },
      { text: "One where I can stay ahead, keep knocking things out, and always know what I'm doing next.", primary: "favor" }
    ]
  },
  {
    text: "If you could improve one thing at work, which kind of change would interest you most?",
    answers: [
      { text: "Make information, supplies, or equipment easier for anyone on the team to find and use.", primary: "heb" },
      { text: "Improve the quality of the finished product or the experience someone has with it.", primary: "central" },
      { text: "Remove wasted motion, repeated steps, or little inefficiencies that add up during a shift.", primary: "joev" },
      { text: "Make communication better so people feel more supported and know what everyone needs.", primary: "mitienda" },
      { text: "Make handoffs clearer so the next person can take over quickly and keep things moving.", primary: "favor" }
    ]
  }
];

const screens = [...document.querySelectorAll('.screen')];
const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');
const questionCounter = document.getElementById('questionCounter');
const questionTag = document.getElementById('questionTag');
const questionText = document.getElementById('questionText');
const progressFill = document.getElementById('progressFill');
const answersPane = document.getElementById('answersPane');

let currentQuestion = 0;
let scores = {};
let primaryCounts = {};
let primaryHistory = [];

const emptyScores = () => Object.keys(brands).reduce((acc, key) => ({ ...acc, [key]: 0 }), {});

function showScreen(name) {
  screens.forEach(screen => screen.classList.toggle('is-active', screen.dataset.screen === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetQuiz() {
  currentQuestion = 0;
  scores = emptyScores();
  primaryCounts = emptyScores();
  primaryHistory = [];
  document.documentElement.style.setProperty('--brand-accent', '#d71920');
  document.documentElement.style.setProperty('--brand-accent-soft', '#f9dfe0');
}

function startQuiz() {
  resetQuiz();
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const number = String(currentQuestion + 1).padStart(2, '0');
  questionCounter.textContent = number;
  questionTag.textContent = `QUESTION ${number}`;
  questionText.textContent = question.text;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  answersPane.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer-button';
    button.type = 'button';
    button.innerHTML = `
      <span class="answer-key">${String.fromCharCode(65 + index)}</span>
      <span class="answer-text">${answer.text}</span>
      <span class="answer-arrow">→</span>`;
    button.addEventListener('click', () => chooseAnswer(answer, button));
    answersPane.appendChild(button);
  });
}

function chooseAnswer(answer, button) {
  if (answersPane.dataset.locked === 'true') return;
  answersPane.dataset.locked = 'true';
  button.classList.add('is-picked');

  const weights = scoreFor[answer.primary];
  Object.entries(weights).forEach(([brand, value]) => {
    scores[brand] += value;
  });
  primaryCounts[answer.primary] += 1;
  primaryHistory.push(answer.primary);

  setTimeout(() => {
    currentQuestion += 1;
    answersPane.dataset.locked = 'false';
    if (currentQuestion >= questions.length) {
      showResult();
    } else {
      renderQuestion();
    }
  }, 300);
}

function getWinner() {
  const topScore = Math.max(...Object.values(scores));
  let tied = Object.keys(scores).filter(brand => scores[brand] === topScore);

  if (tied.length > 1) {
    const topPrimaryCount = Math.max(...tied.map(brand => primaryCounts[brand]));
    tied = tied.filter(brand => primaryCounts[brand] === topPrimaryCount);
  }

  if (tied.length > 1) {
    for (let i = primaryHistory.length - 1; i >= 0; i -= 1) {
      if (tied.includes(primaryHistory[i])) return primaryHistory[i];
    }
  }

  return tied[0];
}

function showResult() {
  const winnerKey = getWinner();
  const result = brands[winnerKey];

  document.documentElement.style.setProperty('--brand-accent', result.accent);
  document.documentElement.style.setProperty('--brand-accent-soft', result.soft);

  document.getElementById('resultName').textContent = result.name;
  document.getElementById('resultArchetype').textContent = result.archetype;
  document.getElementById('resultStrength').textContent = result.strength.toUpperCase();
  document.getElementById('resultIndex').textContent = result.index;
  document.getElementById('resultSummary').textContent = result.summary;
  document.getElementById('resultTeamValue').textContent = result.teamValue;
  document.getElementById('resultGrowth').textContent = result.growth;
  document.getElementById('resultChallenge').textContent = result.challenge;

  document.getElementById('receiptMatch').textContent = result.name.toUpperCase();
  document.getElementById('receiptArchetype').textContent = result.archetype.replace(/^The /, '').toUpperCase();
  document.getElementById('receiptStrength').textContent = result.strength.toUpperCase();
  document.getElementById('receiptCopy').textContent = result.receipt;
  document.getElementById('receiptCode').textContent = `PDS-${winnerKey.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  const receipt = document.getElementById('resultReceipt');
  receipt.style.animation = 'none';
  void receipt.offsetWidth;
  receipt.style.animation = '';

  showScreen('result');
}

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', startQuiz);
document.querySelector('.brand-mark').addEventListener('click', event => {
  event.preventDefault();
  resetQuiz();
  showScreen('hero');
});

resetQuiz();
