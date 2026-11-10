export const instructions = [
  "Узнайте свой примерный уровень английского за 15–20 минут.",
  "Здесь не нужно вспоминать названия времён или грамматических правил. Просто выбирайте вариант, который кажется вам правильным.",
  "Не пользуйтесь переводчиком или ChatGPT — иначе результат будет бесполезен прежде всего для вас.",
  "Если не знаете ответ, лучше выбрать наиболее вероятный вариант и двигаться дальше.",
  "Тест оценивает понимание английского, лексику, грамматику, чтение и аудирование."
];

export const materials = {
  "7": {
    "kind": "audio",
    "src": "assets/test/listening-7.mp3"
  },
  "15": {
    "kind": "audio",
    "src": "assets/test/listening-15.mp3"
  },
  "23": {
    "kind": "audio",
    "src": "assets/test/listening-23.mp3"
  },
  "29": {
    "kind": "reading",
    "text": "I'd expected the four-day working week trial to make everyone more productive simply because they had less time to waste. What happened was subtler. Meetings became shorter, but people also became more protective of uninterrupted working time. Productivity rose, though not in every team, and some employees admitted that they were simply squeezing five days' work into four. Calling the experiment an unqualified success would therefore be premature."
  },
  "31": {
    "kind": "audio",
    "src": "assets/test/listening-31.mp3"
  }
};

export const questions = [
  {
    "id": 1,
    "text": "My name ___ Anna.",
    "options": [
      "am",
      "is",
      "are",
      "be"
    ],
    "correct": 1
  },
  {
    "id": 2,
    "text": "Where ___ you from?",
    "options": [
      "is",
      "do",
      "are",
      "be"
    ],
    "correct": 2
  },
  {
    "id": 3,
    "text": "Tom ___ in a bank.",
    "options": [
      "work",
      "works",
      "working",
      "is work"
    ],
    "correct": 1
  },
  {
    "id": 4,
    "text": "I don't have ___ brothers or sisters.",
    "options": [
      "some",
      "a",
      "any",
      "much"
    ],
    "correct": 2
  },
  {
    "id": 5,
    "text": "What time ___ the shop close?",
    "options": [
      "does",
      "is",
      "do",
      "has"
    ],
    "correct": 0
  },
  {
    "id": 6,
    "text": "Which is true?",
    "options": [
      "The library is open on Monday morning.",
      "The library closes at 6 p.m. on Friday.",
      "The library opens at 9 a.m. on Sunday.",
      "The library is closed on Saturday."
    ],
    "correct": 1,
    "context": "LIBRARY\nMonday: CLOSED\nTuesday–Saturday: 9:00–18:00\nSunday: 10:00–14:00"
  },
  {
    "id": 7,
    "text": "Where will Maya meet Ben?",
    "options": [
      "On the train",
      "At the station entrance",
      "At the Blue Café",
      "At Ben's house"
    ],
    "correct": 2,
    "material": "7"
  },
  {
    "id": 8,
    "text": "What time will they meet?",
    "options": [
      "5:15",
      "5:30",
      "5:45",
      "6:00"
    ],
    "correct": 2,
    "material": "7"
  },
  {
    "id": 9,
    "text": "We ___ to Prague last weekend.",
    "options": [
      "go",
      "have gone",
      "went",
      "were go"
    ],
    "correct": 2
  },
  {
    "id": 10,
    "text": "I've lived here ___ 2022.",
    "options": [
      "for",
      "since",
      "from",
      "during"
    ],
    "correct": 1
  },
  {
    "id": 11,
    "text": "This bag is ___ than mine.",
    "options": [
      "more cheap",
      "cheapest",
      "cheaper",
      "more cheaper"
    ],
    "correct": 2
  },
  {
    "id": 12,
    "text": "I was so tired that I ___ asleep on the sofa.",
    "options": [
      "did",
      "fell",
      "made",
      "became"
    ],
    "correct": 1
  },
  {
    "id": 13,
    "text": "What is the most natural reply?",
    "options": [
      "I'm not afraid.",
      "Never mind. Maybe another time.",
      "Yes, I can.",
      "I don't come either."
    ],
    "correct": 1,
    "context": "Someone says:\n“I'm afraid I can't come tonight.”"
  },
  {
    "id": 14,
    "text": "What does Lara suggest?",
    "options": [
      "Having lunch before her appointment",
      "Meeting at the dentist's",
      "Having coffee near Sam's office",
      "Meeting the following day"
    ],
    "correct": 2,
    "context": "Hi Sam,\nI can't meet for lunch tomorrow because my dentist appointment has been moved to 1 p.m. Could we have coffee at 4 instead? I'll be near your office by then.\nLara"
  },
  {
    "id": 15,
    "text": "What time should visitors arrive?",
    "options": [
      "11:00",
      "11:15",
      "11:30",
      "11:45"
    ],
    "correct": 1,
    "material": "15"
  },
  {
    "id": 16,
    "text": "How can visitors get the cheapest ticket?",
    "options": [
      "Buy it online",
      "Buy it at the door",
      "Arrive early",
      "Buy it in the café"
    ],
    "correct": 0,
    "material": "15"
  },
  {
    "id": 17,
    "text": "If I ___ more free time, I'd take a photography course.",
    "options": [
      "have",
      "had",
      "would have",
      "will have"
    ],
    "correct": 1
  },
  {
    "id": 18,
    "text": "By the time we arrived, the film ___.",
    "options": [
      "started",
      "has started",
      "had started",
      "was start"
    ],
    "correct": 2
  },
  {
    "id": 19,
    "text": "I still haven't made ___ my mind about the job offer.",
    "options": [
      "out",
      "over",
      "up",
      "on"
    ],
    "correct": 2
  },
  {
    "id": 20,
    "text": "The job is well paid. ___, the hours are very long.",
    "options": [
      "Although",
      "However",
      "Despite",
      "Because"
    ],
    "correct": 1
  },
  {
    "id": 21,
    "text": "What does this mean?",
    "options": [
      "You must not bring anything.",
      "It isn't necessary to bring anything.",
      "You should bring something.",
      "You aren't allowed to bring anything."
    ],
    "correct": 1,
    "context": "“You needn't bring anything.”"
  },
  {
    "id": 22,
    "text": "What surprised the writer?",
    "options": [
      "Working from home was easier than expected.",
      "The journey to work can be enjoyable.",
      "The office is quieter than home.",
      "Quiet rooms are difficult to book."
    ],
    "correct": 1,
    "context": "After six months working from home, I asked to return to the office two days a week. I had expected the commute to be the worst part, but I actually enjoy using the journey to switch off. What I hadn't missed was the constant background noise. So I now book a quiet room whenever I need to concentrate."
  },
  {
    "id": 23,
    "text": "Why did the man change classes?",
    "options": [
      "He didn't like the teacher.",
      "Wednesday was too expensive.",
      "He was too tired after work.",
      "He wanted a more difficult class."
    ],
    "correct": 2,
    "material": "23"
  },
  {
    "id": 24,
    "text": "What disadvantage does he mention about the new class?",
    "options": [
      "The teacher is different.",
      "It starts early.",
      "It lasts longer.",
      "It is further from home."
    ],
    "correct": 1,
    "material": "23"
  },
  {
    "id": 25,
    "text": "I'd rather you ___ me before making a decision like that.",
    "options": [
      "tell",
      "told",
      "will tell",
      "have told"
    ],
    "correct": 1
  },
  {
    "id": 26,
    "text": "The company is expected ___ the results tomorrow.",
    "options": [
      "announce",
      "to announce",
      "announcing",
      "to announcing"
    ],
    "correct": 1
  },
  {
    "id": 27,
    "text": "The new policy has come under heavy ___ from employees.",
    "options": [
      "criticism",
      "complaint",
      "argument",
      "disagreement"
    ],
    "correct": 0
  },
  {
    "id": 28,
    "text": "The findings of the two studies are broadly ___ with each other.",
    "options": [
      "steady",
      "suitable",
      "consistent",
      "reliable"
    ],
    "correct": 2
  },
  {
    "id": 29,
    "text": "What is the writer's overall view of the experiment?",
    "options": [
      "It clearly failed.",
      "It was successful in every respect.",
      "It showed promise, but the results were mixed.",
      "It had no effect on productivity."
    ],
    "correct": 2,
    "material": "29"
  },
  {
    "id": 30,
    "text": "What concern does the writer mention?",
    "options": [
      "Employees were attending more meetings.",
      "Some employees may simply be compressing the same workload into fewer days.",
      "Most teams became less productive.",
      "Employees wanted to return to a five-day week."
    ],
    "correct": 1,
    "material": "29"
  },
  {
    "id": 31,
    "text": "What is the speaker's attitude towards using AI?",
    "options": [
      "It should never be used for customer communication.",
      "It is useful for routine work but still requires human judgement.",
      "It produces better sensitive emails than humans.",
      "Its main problem is poor grammar."
    ],
    "correct": 1,
    "material": "31"
  },
  {
    "id": 32,
    "text": "What does the speaker see as the main risk?",
    "options": [
      "AI-generated English sounds unnatural.",
      "Customers dislike automated messages.",
      "Fluent language can make bad judgement appear more credible.",
      "Employees may stop writing emails completely."
    ],
    "correct": 2,
    "material": "31"
  }
];

export function scoreTest(answers) {
  const scores = ['A1', 'A2', 'B1', 'B2'].map((_, block) =>
    questions.slice(block * 8, block * 8 + 8)
      .filter(question => answers[question.id - 1] === question.correct).length
  );
  const firstBelow = scores.findIndex(score => score < 5);
  return { scores, levelIndex: firstBelow === -1 ? scores.length : firstBelow };
}
