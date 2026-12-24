/**
 * Keyword landing pages for programs, grade levels, and "learning center"
 * searches. Rendered by src/app/[slug]/page.tsx at /<slug>/.
 */
export type ProgramPage = {
  slug: string;
  /** Short label for nav / link lists. */
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  image: "hero" | "math" | "english";
  imageAlt: string;
  serviceType: string;
  /** Main content sections. */
  sections: { heading: string; body?: string; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const PROGRAM_PAGES: ProgramPage[] = [
  {
    slug: "learning-center-hicksville",
    label: "Learning Center in Hicksville",
    title: "Tutoring & Learning Center Near Hicksville, NY | Pre-K–12",
    description:
      "Eye Level Learning Center of Hicksville: a neighborhood learning center for Math and English, Pre-K–12. Free level test at 760 S Broadway. (516) 597-5300.",
    eyebrow: "Learning center · Hicksville, NY",
    h1: "A neighborhood learning center in Hicksville, NY",
    intro: [
      "Eye Level Learning Center of Hicksville is a Math and English learning center at 760 S Broadway, Hicksville, NY 11801. Families from Hicksville and nearby Nassau County towns bring children from Pre-K through Grade 12 for steady, individualized learning after school and on Saturdays.",
      "Every student begins with a free diagnostic level test. From there your child works through small, step-by-step booklets with one-to-one coaching, so learning sticks and confidence grows week by week.",
    ],
    image: "hero",
    imageAlt: "Inside Eye Level Learning Center of Hicksville on S Broadway",
    serviceType: "Learning center",
    sections: [
      {
        heading: "What makes a good learning center?",
        body: "Parents searching for a learning center near Hicksville usually want three things: a clear starting point, a plan they can understand, and progress they can see. That is how our center is built.",
        bullets: [
          "A free diagnostic level test that shows what your child knows—not just their grade",
          "A step-by-step curriculum in Math and English that only moves forward when a skill is solid",
          "One-to-one coaching from instructors who know your child by name",
          "Consistent weekly visits during after-school hours and Saturdays",
          "Regular parent check-ins on accuracy, speed, and independence",
        ],
      },
      {
        heading: "Programs at our learning center",
        bullets: [
          "Eye Level Math — early number sense, arithmetic, fractions, and critical-thinking math",
          "Summit of Math — secondary math topics for middle and high school students",
          "Eye Level English — phonics, reading comprehension, vocabulary, and grammar",
          "Writing — narrative, informational, opinion, and research writing",
        ],
      },
      {
        heading: "Who comes to our Hicksville learning center",
        body: "Our students range from preschoolers learning their numbers to high schoolers working on secondary math. Some come to catch up, some to stay on track, and many to move ahead of their grade. Because placement is by level, every child works at the right step.",
      },
    ],
    faqs: [
      {
        question: "Where is Eye Level Learning Center of Hicksville?",
        answer:
          "We are at 760 S Broadway, Hicksville, NY 11801, on the south side of Hicksville along Route 107. Call (516) 597-5300.",
      },
      {
        question: "What ages does the learning center serve?",
        answer: "We serve students from Pre-K through Grade 12.",
      },
      {
        question: "What are the learning center’s hours?",
        answer:
          "Tuesday to Friday 3:00 PM to 7:00 PM and Saturday 10:00 AM to 2:00 PM. We are closed Sunday and Monday.",
      },
      {
        question: "Is the first visit free?",
        answer:
          "Yes. The diagnostic level test and parent consultation are free, with no obligation to enroll.",
      },
    ],
    related: [
      "long-island-learning-center",
      "after-school-tutoring-hicksville",
      "reading-tutoring-hicksville",
      "math-enrichment-hicksville",
    ],
  },
  {
    slug: "long-island-learning-center",
    label: "Long Island Learning Center",
    title: "Learning Center on Long Island | Nassau County Tutoring",
    description:
      "Looking for a learning center on Long Island? Eye Level Hicksville serves Nassau County families with Math & English tutoring, Pre-K–12. Free level test.",
    eyebrow: "Long Island · Nassau County",
    h1: "A Math & English learning center for Long Island families",
    intro: [
      "Eye Level Learning Center of Hicksville sits in the middle of Nassau County, which makes it easy to reach from across central Long Island. Families come from Plainview, Bethpage, Syosset, Jericho, Westbury, Levittown, Massapequa, Farmingdale, and more.",
      "Whether your child needs to catch up, keep pace, or get ahead, we start with a free level test and build a clear plan around what your child is ready for.",
    ],
    image: "hero",
    imageAlt: "Students learning at a Long Island Math and English learning center",
    serviceType: "Tutoring and learning center",
    sections: [
      {
        heading: "Why Long Island parents choose a level-based learning center",
        bullets: [
          "Placement by diagnostic level test, not grade alone",
          "Small, achievable steps that build lasting skills",
          "One-to-one coaching instead of large group lectures",
          "Both Math and English under one roof",
          "A central Nassau County location on Route 107",
        ],
      },
      {
        heading: "Nassau County towns we serve",
        body: "Our center is centrally located in Hicksville. See the town pages below for directions and local details.",
      },
    ],
    faqs: [
      {
        question: "Is there a Math and English learning center in central Nassau County?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville at 760 S Broadway serves families across central Nassau County, Long Island.",
      },
      {
        question: "Which Long Island towns do you serve?",
        answer:
          "Families come from Hicksville, Plainview, Bethpage, Syosset, Jericho, Westbury, Levittown, Old Bethpage, Woodbury, Carle Place, East Meadow, Farmingdale, Massapequa, Wantagh, Seaford, Garden City, and East Norwich.",
      },
      {
        question: "Do you offer online tutoring?",
        answer:
          "Our program is centered on in-person, one-to-one coaching at our Hicksville center. Call (516) 597-5300 to ask about current options.",
      },
    ],
    related: [
      "learning-center-hicksville",
      "after-school-tutoring-hicksville",
      "elementary-school-tutoring-hicksville",
      "middle-school-tutoring-hicksville",
    ],
  },
  {
    slug: "reading-tutoring-hicksville",
    label: "Reading Tutoring",
    title: "Reading Tutor Hicksville, NY | Phonics & Comprehension",
    description:
      "Reading tutoring in Hicksville, NY for Pre-K–12: phonics, fluency, vocabulary, and comprehension. One-to-one coaching. Book a free level test.",
    eyebrow: "Reading tutoring · Hicksville, NY",
    h1: "Reading tutoring in Hicksville that builds real comprehension",
    intro: [
      "Strong readers understand what they read, not just the words on the page. Eye Level English helps Hicksville children move from phonics and fluency to deep reading comprehension, one clear step at a time.",
      "Your child starts at their verified reading level after a free level test, then works through booklets with one-to-one coaching from our instructors.",
    ],
    image: "english",
    imageAlt: "Child reading with a tutor at Eye Level Hicksville",
    serviceType: "Reading tutoring",
    sections: [
      {
        heading: "Reading skills we build",
        bullets: [
          "Phonics and phonemic awareness for early readers",
          "Sight words and reading fluency",
          "Vocabulary in context",
          "Main idea, details, and summarizing",
          "Inference, cause and effect, and drawing conclusions",
          "Reading informational and literary texts",
        ],
      },
      {
        heading: "Signs your child may need a reading tutor",
        bullets: [
          "Reads aloud slowly or guesses at words",
          "Can read the words but cannot retell what happened",
          "Avoids reading for fun or homework",
          "Struggles with reading questions on school tests",
          "Teacher notes say they are below reading level",
        ],
      },
      {
        heading: "Real results from Hicksville parents",
        body: "One Hicksville parent shared on Google that her daughter “jumped 3 reading levels in a matter of 4 months.” Every child is different, but steady, level-based practice is what makes progress possible.",
      },
    ],
    faqs: [
      {
        question: "Do you offer reading tutoring in Hicksville, NY?",
        answer:
          "Yes. Eye Level English at our Hicksville center covers phonics, fluency, vocabulary, and reading comprehension for Pre-K through Grade 12.",
      },
      {
        question: "Can you help a child who is reading below grade level?",
        answer:
          "Yes. The free level test finds your child’s true reading level so they start where they can succeed and build up from there.",
      },
      {
        question: "Do you also teach writing?",
        answer:
          "Yes. Eye Level English pairs reading with four forms of writing: narrative, informational, opinion, and research.",
      },
    ],
    related: [
      "writing-tutoring-hicksville",
      "pre-k-kindergarten-tutoring-hicksville",
      "elementary-school-tutoring-hicksville",
      "learning-center-hicksville",
    ],
  },
  {
    slug: "writing-tutoring-hicksville",
    label: "Writing Tutoring",
    title: "Writing Tutor Hicksville, NY | Essay & Grammar Help",
    description:
      "Writing tutoring in Hicksville, NY: narrative, informational, opinion, and research writing plus grammar. Grades Pre-K–12. Free level test.",
    eyebrow: "Writing tutoring · Hicksville, NY",
    h1: "Writing tutoring in Hicksville: from sentences to research essays",
    intro: [
      "Good writing is a skill that can be taught step by step. Eye Level English helps Hicksville students organize ideas, write clear paragraphs, and grow into confident essay writers.",
      "We teach the four forms of writing children see in school—narrative, informational, opinion, and research—alongside grammar and vocabulary.",
    ],
    image: "english",
    imageAlt: "Student writing an essay at Eye Level Hicksville",
    serviceType: "Writing tutoring",
    sections: [
      {
        heading: "Four forms of writing",
        bullets: [
          "Narrative writing — telling a story with a clear beginning, middle, and end",
          "Informational writing — explaining a topic with facts and structure",
          "Opinion writing — stating a view and supporting it with reasons",
          "Research writing — gathering sources and organizing findings",
        ],
      },
      {
        heading: "Writing skills we coach",
        bullets: [
          "Sentence structure, grammar, and punctuation",
          "Paragraph organization and topic sentences",
          "Planning and outlining before writing",
          "Word choice and vocabulary",
          "Editing and revising their own work",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you offer essay writing help in Hicksville?",
        answer:
          "Yes. Eye Level English teaches writing step by step, including opinion and research essays, at our center at 760 S Broadway.",
      },
      {
        question: "What age can children start writing tutoring?",
        answer:
          "Young children start with letter formation and simple sentences. Older students work on paragraphs and full essays. We serve Pre-K through Grade 12.",
      },
      {
        question: "Does writing tutoring help with grammar?",
        answer: "Yes. Grammar, punctuation, and sentence structure are built into every level.",
      },
    ],
    related: [
      "reading-tutoring-hicksville",
      "middle-school-tutoring-hicksville",
      "homework-help-hicksville",
      "learning-center-hicksville",
    ],
  },
  {
    slug: "pre-k-kindergarten-tutoring-hicksville",
    label: "Pre-K & Kindergarten",
    title: "Pre-K & Kindergarten Tutoring Hicksville, NY | Eye Level",
    description:
      "Early learning in Hicksville for Pre-K and kindergarten: number sense, phonics, letter writing, and school readiness. Book a free level test.",
    eyebrow: "Early learning · Hicksville, NY",
    h1: "Pre-K & kindergarten learning in Hicksville",
    intro: [
      "The early years are the best time to build a love of learning. At Eye Level Learning Center of Hicksville, preschool and kindergarten children learn numbers, letters, and phonics through short, friendly booklets with one-to-one guidance.",
      "One Hicksville parent shared that her son, at two and a half, could write numbers 1–5 and his name and knew his phonics after less than a year with us.",
    ],
    image: "hero",
    imageAlt: "Young child learning numbers and letters at Eye Level Hicksville",
    serviceType: "Early childhood education",
    sections: [
      {
        heading: "Early math skills",
        bullets: [
          "Counting and number recognition",
          "Shapes, patterns, and sorting",
          "Writing numbers",
          "Early addition and subtraction",
        ],
      },
      {
        heading: "Early English skills",
        bullets: [
          "Letter recognition and letter sounds",
          "Phonics and blending",
          "Writing letters and their name",
          "Listening, speaking, and early reading",
        ],
      },
      {
        heading: "Kindergarten readiness",
        body: "Short sessions build focus, independence, and the habit of finishing a task—skills that help children settle into kindergarten with confidence.",
      },
    ],
    faqs: [
      {
        question: "What is the youngest age you work with?",
        answer:
          "We work with Pre-K children. During the free level test we check readiness and recommend the right starting step.",
      },
      {
        question: "How long are sessions for young children?",
        answer:
          "Sessions are paced for young learners, with short booklet pages and one-to-one coaching so children stay engaged.",
      },
      {
        question: "Do you help with kindergarten readiness?",
        answer:
          "Yes. We build number sense, phonics, letter writing, and focus so children start kindergarten ready to learn.",
      },
    ],
    related: [
      "reading-tutoring-hicksville",
      "elementary-school-tutoring-hicksville",
      "learning-center-hicksville",
      "after-school-tutoring-hicksville",
    ],
  },
  {
    slug: "elementary-school-tutoring-hicksville",
    label: "Elementary Tutoring",
    title: "Elementary School Tutoring Hicksville, NY | Math & Reading",
    description:
      "Tutoring for elementary students in Hicksville, NY: math facts, fractions, word problems, reading, and writing. Grades K–5. Free level test.",
    eyebrow: "Elementary tutoring · Grades K–5",
    h1: "Elementary school tutoring in Hicksville",
    intro: [
      "Elementary school is where math and reading foundations are built. If a gap appears in addition, multiplication, fractions, or reading comprehension, it tends to grow. Our level test finds those gaps early.",
      "Hicksville students in grades K–5 work through step-by-step Math and English booklets with one-to-one coaching, strengthening the skills their classroom builds on.",
    ],
    image: "math",
    imageAlt: "Elementary student practicing math at Eye Level Hicksville",
    serviceType: "Elementary tutoring",
    sections: [
      {
        heading: "Elementary math",
        bullets: [
          "Addition, subtraction, multiplication, and division fluency",
          "Place value",
          "Fractions and decimals",
          "Word problems and multi-step reasoning",
          "Measurement, time, and money",
        ],
      },
      {
        heading: "Elementary English",
        bullets: [
          "Phonics and fluency",
          "Reading comprehension",
          "Vocabulary and grammar",
          "Paragraph and story writing",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you tutor elementary students in Hicksville?",
        answer:
          "Yes. Elementary students are a core focus of our center, with Math and English programs for grades K–5.",
      },
      {
        question: "My child struggles with multiplication. Can you help?",
        answer:
          "Yes. We check the skills underneath multiplication first, then build fluency step by step with practice your child can manage.",
      },
      {
        question: "Can you help with school homework?",
        answer:
          "Our program strengthens the skills behind homework so it becomes easier over time. Many parents notice cleaner, more independent homework.",
      },
    ],
    related: [
      "middle-school-tutoring-hicksville",
      "math-enrichment-hicksville",
      "reading-tutoring-hicksville",
      "homework-help-hicksville",
    ],
  },
  {
    slug: "middle-school-tutoring-hicksville",
    label: "Middle School Tutoring",
    title: "Middle School Tutoring Hicksville, NY | Math & English",
    description:
      "Middle school tutoring in Hicksville, NY: pre-algebra, problem solving, reading, and essay writing for grades 6–8. Free level test.",
    eyebrow: "Middle school tutoring · Grades 6–8",
    h1: "Middle school tutoring in Hicksville",
    intro: [
      "Middle school brings bigger jumps: pre-algebra, longer reading, and real essays. Students who had small gaps in elementary school often feel them here first.",
      "At Eye Level Learning Center of Hicksville, middle schoolers fill those gaps and move ahead with step-by-step booklets, Summit of Math, and four-form writing instruction.",
    ],
    image: "math",
    imageAlt: "Middle school student working on math at Eye Level Hicksville",
    serviceType: "Middle school tutoring",
    sections: [
      {
        heading: "Middle school math",
        bullets: [
          "Fractions, decimals, ratios, and percents",
          "Integers and order of operations",
          "Pre-algebra and equations",
          "Critical-thinking and multi-step word problems",
          "Summit of Math for secondary topics",
        ],
      },
      {
        heading: "Middle school English",
        bullets: [
          "Reading comprehension with longer texts",
          "Opinion and research essays",
          "Grammar and vocabulary",
          "Organizing and revising writing",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you tutor middle school students in Hicksville?",
        answer:
          "Yes. We work with students in grades 6–8 in Math, Summit of Math, and English.",
      },
      {
        question: "Can you help with pre-algebra?",
        answer:
          "Yes. We check foundations like fractions and integers first, then move into pre-algebra and equations.",
      },
      {
        question: "Do you help with essays?",
        answer:
          "Yes. Eye Level English teaches opinion, informational, and research writing step by step.",
      },
    ],
    related: [
      "high-school-math-tutoring-hicksville",
      "writing-tutoring-hicksville",
      "math-enrichment-hicksville",
      "elementary-school-tutoring-hicksville",
    ],
  },
  {
    slug: "high-school-math-tutoring-hicksville",
    label: "High School Math (Summit of Math)",
    title: "High School Math Tutoring Hicksville, NY | Summit of Math",
    description:
      "High school math tutoring in Hicksville with Summit of Math: secondary topics with step-by-step booklets and one-to-one coaching. Free level test.",
    eyebrow: "Summit of Math · Secondary",
    h1: "High school math tutoring in Hicksville with Summit of Math",
    intro: [
      "Summit of Math is Eye Level’s program for secondary math. It continues the same step-by-step approach used in our younger grades, so students build a solid understanding of each topic before moving on.",
      "High school students in Hicksville and nearby towns use Summit of Math to strengthen weak spots, stay on pace with class, or work ahead.",
    ],
    image: "math",
    imageAlt: "High school student studying math at Eye Level Hicksville",
    serviceType: "High school math tutoring",
    sections: [
      {
        heading: "What Summit of Math covers",
        bullets: [
          "Algebraic expressions and equations",
          "Functions and graphs",
          "Geometry and measurement concepts",
          "Problem solving and reasoning",
        ],
      },
      {
        heading: "How high schoolers use it",
        bullets: [
          "Rebuild a weak foundation before it affects grades",
          "Practice consistently with coaching each week",
          "Work ahead of the class pace",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you offer high school math tutoring in Hicksville?",
        answer:
          "Yes. Summit of Math covers secondary math topics for high school students at our center at 760 S Broadway.",
      },
      {
        question: "What is Summit of Math?",
        answer:
          "Summit of Math is Eye Level’s secondary math program, built on the same step-by-step booklets and one-to-one coaching as our core math program.",
      },
      {
        question: "How do you decide where a high schooler starts?",
        answer:
          "A free diagnostic level test shows which topics are solid and which need work, so your teen starts at the right point.",
      },
    ],
    related: [
      "middle-school-tutoring-hicksville",
      "math-enrichment-hicksville",
      "learning-center-hicksville",
      "after-school-tutoring-hicksville",
    ],
  },
  {
    slug: "math-enrichment-hicksville",
    label: "Math Enrichment",
    title: "Math Enrichment Hicksville, NY | Advanced Math for Kids",
    description:
      "Math enrichment in Hicksville for advanced and gifted learners: critical-thinking math and Summit of Math, placed by level not grade. Free level test.",
    eyebrow: "Math enrichment · Hicksville, NY",
    h1: "Math enrichment for kids who are ready for more",
    intro: [
      "If your child finishes classwork early and wants a challenge, enrichment keeps them growing. At Eye Level Learning Center of Hicksville, children are placed by level—not grade—so advanced learners keep moving forward.",
      "Our critical-thinking math booklets build reasoning and problem-solving skills that go beyond speed drills.",
    ],
    image: "math",
    imageAlt: "Advanced student solving critical-thinking math problems",
    serviceType: "Math enrichment",
    sections: [
      {
        heading: "What enrichment looks like here",
        bullets: [
          "Critical-thinking math: patterns, logic, spatial reasoning, and multi-step problems",
          "Working above grade level when the level test supports it",
          "Summit of Math for secondary topics",
          "Coaching that asks “why,” not just “what”",
        ],
      },
      {
        heading: "Is enrichment right for my child?",
        bullets: [
          "They say school math is too easy or boring",
          "They enjoy puzzles and logic games",
          "They finish homework quickly with high accuracy",
          "You want them challenged without pressure",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you offer math enrichment for gifted kids in Hicksville?",
        answer:
          "Yes. Advanced learners work in critical-thinking math and can move above grade level based on their diagnostic level test.",
      },
      {
        question: "Will my child just do harder worksheets?",
        answer:
          "No. Critical-thinking math focuses on reasoning, logic, and problem solving—not just bigger numbers.",
      },
      {
        question: "Can a young child work above grade level?",
        answer:
          "Yes. Placement is by level, so a child moves forward whenever a step is truly solid.",
      },
    ],
    related: [
      "high-school-math-tutoring-hicksville",
      "elementary-school-tutoring-hicksville",
      "middle-school-tutoring-hicksville",
      "learning-center-hicksville",
    ],
  },
  {
    slug: "after-school-tutoring-hicksville",
    label: "After-School Tutoring",
    title: "After-School Tutoring Hicksville, NY | Math & English",
    description:
      "After-school tutoring in Hicksville, NY: Tue–Fri 3–7 PM and Sat 10 AM–2 PM. Math and English for Pre-K–12 with one-to-one coaching.",
    eyebrow: "After-school program · Hicksville, NY",
    h1: "After-school tutoring in Hicksville that fits your week",
    intro: [
      "Eye Level Learning Center of Hicksville is open after school Tuesday through Friday from 3:00 PM to 7:00 PM and on Saturday from 10:00 AM to 2:00 PM—so tutoring fits around sports, activities, and family time.",
      "Your child comes on a consistent weekly slot, works through focused Math and English booklets with one-to-one coaching, and takes home short practice for the days in between.",
    ],
    image: "hero",
    imageAlt: "Students in an after-school tutoring session in Hicksville",
    serviceType: "After-school tutoring",
    sections: [
      {
        heading: "Center hours",
        bullets: [
          "Tuesday–Friday: 3:00 PM – 7:00 PM",
          "Saturday: 10:00 AM – 2:00 PM",
          "Sunday–Monday: Closed",
        ],
      },
      {
        heading: "Why after-school tutoring works",
        bullets: [
          "A predictable weekly routine",
          "Short, focused sessions instead of long nights of homework",
          "Coaching while the school day is still fresh",
          "Home practice that takes minutes, not hours",
        ],
      },
    ],
    faqs: [
      {
        question: "What time is after-school tutoring in Hicksville?",
        answer:
          "We are open Tuesday to Friday from 3:00 PM to 7:00 PM and Saturday from 10:00 AM to 2:00 PM.",
      },
      {
        question: "Do you offer weekend tutoring?",
        answer: "Yes. We are open Saturdays from 10:00 AM to 2:00 PM.",
      },
      {
        question: "Can you work around my child’s activities?",
        answer:
          "We set a consistent weekly slot with you and work around after-school activities whenever we can.",
      },
    ],
    related: [
      "homework-help-hicksville",
      "learning-center-hicksville",
      "elementary-school-tutoring-hicksville",
      "middle-school-tutoring-hicksville",
    ],
  },
  {
    slug: "homework-help-hicksville",
    label: "Homework Help",
    title: "Homework Help Hicksville, NY | Build Skills, Not Stress",
    description:
      "Homework battles in Hicksville? Eye Level builds the Math and English skills behind homework so kids work more independently. Free level test.",
    eyebrow: "Homework help · Hicksville, NY",
    h1: "When homework is a struggle, fix the skills underneath",
    intro: [
      "Nightly homework battles usually mean a skill underneath is shaky—math facts, reading comprehension, or organizing writing. Doing the homework for your child gets tonight done, but the struggle comes back tomorrow.",
      "Eye Level Learning Center of Hicksville finds and rebuilds those underlying skills so homework becomes faster, calmer, and more independent.",
    ],
    image: "math",
    imageAlt: "Child completing homework confidently after tutoring",
    serviceType: "Homework support tutoring",
    sections: [
      {
        heading: "Common homework problems we solve",
        bullets: [
          "Slow math facts that make every assignment take forever",
          "Word problems your child doesn’t know how to start",
          "Reading assignments they can’t summarize",
          "Writing tasks that end in a blank page",
          "Careless mistakes from rushing",
        ],
      },
      {
        heading: "How we’re different from homework help",
        body: "School moves the whole class forward together. We start at your child’s verified level and move ahead only when each step is solid. That builds the independence that makes homework easier on its own.",
      },
    ],
    faqs: [
      {
        question: "Do you help with school homework in Hicksville?",
        answer:
          "We focus on the Math and English skills behind homework. As those skills grow, children complete homework faster and more independently.",
      },
      {
        question: "My child cries over math homework. Can you help?",
        answer:
          "Yes. We start at a level where your child can succeed, rebuild confidence, and move up in small steps.",
      },
      {
        question: "How soon will homework get easier?",
        answer:
          "Every child is different. Parents often notice fewer hints needed and cleaner work as booklets progress.",
      },
    ],
    related: [
      "after-school-tutoring-hicksville",
      "elementary-school-tutoring-hicksville",
      "reading-tutoring-hicksville",
      "learning-center-hicksville",
    ],
  },
];

export const PROGRAM_BY_SLUG: Record<string, ProgramPage> = Object.fromEntries(
  PROGRAM_PAGES.map((p) => [p.slug, p])
);
