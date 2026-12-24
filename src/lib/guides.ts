/**
 * Parent guides — informational articles that answer common parent questions
 * and link back to program pages. Rendered at /parent-guides/<slug>/.
 */
export type Guide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  datePublished: string;
  readMinutes: number;
  summary: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  related: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "signs-your-child-needs-a-tutor",
    title: "10 Signs Your Child Needs a Tutor | Hicksville Parent Guide",
    description:
      "Not sure if your child needs tutoring? Here are 10 signs parents in Hicksville and Long Island watch for in Math and English—and what to do next.",
    h1: "10 signs your child may need a tutor",
    datePublished: "2026-12-24",
    readMinutes: 5,
    summary:
      "Falling grades are only one sign. Homework stress, avoiding reading, slow math facts, and losing confidence often show up first. A diagnostic level test is the quickest way to know for sure.",
    sections: [
      {
        heading: "Signs in math",
        bullets: [
          "Math homework takes much longer than it should",
          "Counting on fingers for basic facts past second grade",
          "Freezing on word problems",
          "Lots of careless mistakes from rushing",
          "Saying “I’m just bad at math”",
        ],
      },
      {
        heading: "Signs in reading and writing",
        bullets: [
          "Reads the words but can’t explain what happened",
          "Avoids reading for fun",
          "Struggles to start writing assignments",
          "Writing is one long paragraph with no structure",
          "Teacher notes mention reading level concerns",
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "The fastest way to know is a diagnostic assessment that shows what your child has mastered and where gaps begin. At Eye Level Learning Center of Hicksville, the level test is free and comes with a parent conversation about the results.",
          "If your child is ahead instead of behind, the same test shows that too—and enrichment can keep them engaged.",
        ],
      },
    ],
    related: ["homework-help-hicksville", "reading-tutoring-hicksville"],
  },
  {
    slug: "how-to-choose-a-learning-center-long-island",
    title: "How to Choose a Learning Center on Long Island | Parent Guide",
    description:
      "Comparing tutoring and learning centers on Long Island? Use this checklist: assessment, curriculum, coaching, schedule, progress tracking, and location.",
    h1: "How to choose a learning center on Long Island",
    datePublished: "2026-12-24",
    readMinutes: 6,
    summary:
      "The best learning center starts with a real assessment, follows a clear curriculum, coaches each child individually, and shows parents progress. Location and schedule matter too—consistency is what drives results.",
    sections: [
      {
        heading: "1. Does it start with an assessment?",
        paragraphs: [
          "A good learning center finds your child’s actual level before teaching. Placement by grade alone can leave gaps hidden or bore an advanced child.",
        ],
      },
      {
        heading: "2. Is there a clear curriculum?",
        paragraphs: [
          "Ask to see sample materials. You want small, logical steps that build on each other—not random worksheets.",
        ],
      },
      {
        heading: "3. How is coaching delivered?",
        paragraphs: [
          "One-to-one coaching lets instructors notice exactly where a child gets stuck. Ask how many students each instructor supports at a time.",
        ],
      },
      {
        heading: "4. Does the schedule fit your family?",
        paragraphs: [
          "Weekly consistency matters more than long sessions. Choose a center whose hours fit after school and weekends so you can keep the routine.",
        ],
      },
      {
        heading: "5. How will you see progress?",
        paragraphs: [
          "Ask how the center reports progress: accuracy, speed, independence, and level advancement are good signs of a structured program.",
        ],
      },
      {
        heading: "6. Is it close enough to keep going?",
        paragraphs: [
          "A center 10 minutes away is one you will actually attend every week. Eye Level Learning Center of Hicksville sits on Route 107 in central Nassau County, close to Plainview, Bethpage, Levittown, Jericho, Syosset, and Westbury.",
        ],
      },
    ],
    related: ["learning-center-hicksville", "long-island-learning-center"],
  },
  {
    slug: "help-child-with-math-at-home",
    title: "How to Help Your Child With Math at Home | 8 Simple Tips",
    description:
      "Practical ways to help your child with math at home: daily facts practice, real-life math, word problem strategies, and building confidence.",
    h1: "How to help your child with math at home",
    datePublished: "2026-12-24",
    readMinutes: 5,
    summary:
      "Short daily practice beats long weekend sessions. Use real-life math, ask your child to explain their thinking, and focus on accuracy before speed.",
    sections: [
      {
        heading: "8 simple tips",
        bullets: [
          "Practice math facts for 5–10 minutes a day, not an hour once a week",
          "Use real life: cooking measurements, shopping totals, and telling time",
          "Ask “How did you get that?” instead of only checking the answer",
          "Focus on accuracy first; speed comes with practice",
          "Break word problems into what is known, what is asked, and the steps",
          "Praise effort and strategy, not just right answers",
          "Avoid saying “I was bad at math too”",
          "Keep practice short enough to end on a success",
        ],
      },
      {
        heading: "When to get outside help",
        paragraphs: [
          "If math homework regularly ends in tears, or your child is getting further behind, a structured program can rebuild the foundation. Eye Level Math starts at your child’s verified level and moves forward in small steps.",
        ],
      },
    ],
    related: ["math-tutoring-hicksville", "elementary-school-tutoring-hicksville"],
  },
  {
    slug: "improve-reading-comprehension-at-home",
    title: "How to Improve Reading Comprehension at Home | Parent Tips",
    description:
      "Simple strategies to improve your child’s reading comprehension at home: predicting, retelling, asking questions, and building vocabulary.",
    h1: "How to improve your child’s reading comprehension at home",
    datePublished: "2026-12-24",
    readMinutes: 5,
    summary:
      "Comprehension grows when children talk about what they read. Predict before reading, pause to ask questions, retell afterward, and build vocabulary in context.",
    sections: [
      {
        heading: "Before reading",
        bullets: [
          "Look at the title and pictures and ask “What do you think will happen?”",
          "Talk about any words your child may not know",
        ],
      },
      {
        heading: "During reading",
        bullets: [
          "Pause and ask “Why do you think the character did that?”",
          "Encourage your child to picture the scene",
          "Re-read confusing sentences together",
        ],
      },
      {
        heading: "After reading",
        bullets: [
          "Ask your child to retell the story in order",
          "Talk about the main idea in one sentence",
          "Connect the story to your child’s own life",
        ],
      },
      {
        heading: "When reading is a bigger struggle",
        paragraphs: [
          "If your child can read the words but cannot explain them, or avoids reading altogether, a level-based program can help. Eye Level English builds phonics, fluency, vocabulary, and comprehension step by step.",
        ],
      },
    ],
    related: ["reading-tutoring-hicksville", "english-tutoring-hicksville"],
  },
  {
    slug: "what-is-a-diagnostic-level-test",
    title: "What Is a Diagnostic Level Test? | Eye Level Hicksville",
    description:
      "What happens at a free diagnostic level test for Math and English, how long it takes, what to bring, and how results shape your child’s learning plan.",
    h1: "What is a diagnostic level test?",
    datePublished: "2026-12-24",
    readMinutes: 4,
    summary:
      "A diagnostic level test shows what your child has truly mastered and where gaps begin, so learning starts at the right step. At Eye Level Hicksville it is free and takes about 45–75 minutes with the parent conversation.",
    sections: [
      {
        heading: "Why not just place by grade?",
        paragraphs: [
          "Two children in the same grade can be years apart in specific skills. A diagnostic test finds the exact step where a child is comfortable and where they need practice.",
        ],
      },
      {
        heading: "What happens during the test",
        bullets: [
          "Your child works through a short set of Math and/or English questions at a calm pace",
          "An instructor observes how they approach problems, not only the answers",
          "Afterward, we walk you through results in plain language",
          "We show sample booklets and outline a recommended plan",
        ],
      },
      {
        heading: "What to bring",
        bullets: [
          "Your child and a parent or guardian",
          "Glasses if your child wears them",
          "Optional: a recent quiz, writing sample, or teacher note",
        ],
      },
    ],
    related: ["free-level-test", "learning-center-hicksville"],
  },
  {
    slug: "learning-center-vs-private-tutor",
    title: "Learning Center vs. Private Tutor: Which Is Better for Your Child?",
    description:
      "Learning center or private tutor? Compare structure, curriculum, cost predictability, consistency, and progress tracking to decide what fits your child.",
    h1: "Learning center vs. private tutor: which is right for your child?",
    datePublished: "2026-12-24",
    readMinutes: 5,
    summary:
      "Private tutors are great for one urgent assignment. A learning center is usually better for building lasting skills, because it follows a structured curriculum, keeps a weekly routine, and tracks progress over time.",
    sections: [
      {
        heading: "When a private tutor makes sense",
        bullets: [
          "Help with one specific class or assignment",
          "Short-term support before a single exam",
          "Scheduling that needs to be fully flexible",
        ],
      },
      {
        heading: "When a learning center makes sense",
        bullets: [
          "Rebuilding foundations in math or reading",
          "Long-term growth with a structured curriculum",
          "A consistent weekly routine",
          "Clear progress tracking for parents",
          "Enrichment for children who are ahead",
        ],
      },
      {
        heading: "The Eye Level approach",
        paragraphs: [
          "Eye Level Learning Center of Hicksville combines the structure of a learning center with one-to-one coaching. Every child starts with a free diagnostic level test and moves through a step-by-step curriculum at their own pace.",
        ],
      },
    ],
    related: ["learning-center-hicksville", "after-school-tutoring-hicksville"],
  },
];

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g])
);

export function guidePath(slug: string): string {
  return `/parent-guides/${slug}/`;
}
