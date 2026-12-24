/**
 * Nearby towns served by Eye Level Learning Center of Hicksville.
 * Each town page targets "tutoring in <Town>, NY" / "math tutor <Town>" /
 * "reading tutor <Town>" searches with locally specific copy.
 */
export type Town = {
  slug: string;
  name: string;
  /** Direction / relationship to the center at 760 S Broadway, Hicksville. */
  direction: string;
  /** School district(s) families usually attend. */
  districts: string;
  /** Unique local intro paragraph. */
  intro: string;
  /** How families usually get to the center. */
  gettingHere: string;
  /** Local angle: what parents in this town usually ask us about. */
  localFocus: string;
  /** Town-specific FAQs (also used in FAQPage JSON-LD). */
  faqs: { question: string; answer: string }[];
  /** Slugs of neighbouring towns for internal links. */
  nearby: string[];
};

export const TOWNS: Town[] = [
  {
    slug: "plainview-ny",
    name: "Plainview",
    direction: "just east of Hicksville",
    districts: "Plainview–Old Bethpage Central School District",
    intro:
      "Plainview families are some of our closest neighbors. Eye Level Learning Center of Hicksville sits just west of Plainview at 760 S Broadway, so after-school Math and English tutoring fits easily between pickup and dinner.",
    gettingHere:
      "Most Plainview parents head west on Old Country Road toward Broadway (Route 107). Our center is on the south side of Hicksville, so you avoid the busiest stretch near the train station.",
    localFocus:
      "Plainview–Old Bethpage students tend to move quickly through the curriculum, so many parents ask us for math enrichment and stronger essay writing rather than catch-up work. The level test tells us which one your child needs.",
    faqs: [
      {
        question: "Is there a Math and English tutoring center near Plainview, NY?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville at 760 S Broadway is a short drive west of Plainview and offers Math and English tutoring for Pre-K through Grade 12.",
      },
      {
        question: "Do you work with Plainview–Old Bethpage students who are ahead of grade level?",
        answer:
          "Yes. Because we place students by a diagnostic level test rather than by grade, children who are ahead can keep moving into critical-thinking math, Summit of Math, and advanced writing forms.",
      },
      {
        question: "What are your hours for Plainview families?",
        answer:
          "We are open Tuesday to Friday from 3:00 PM to 7:00 PM and Saturday from 10:00 AM to 2:00 PM, which works for most after-school schedules in Plainview.",
      },
    ],
    nearby: ["old-bethpage-ny", "bethpage-ny", "syosset-ny", "woodbury-ny"],
  },
  {
    slug: "bethpage-ny",
    name: "Bethpage",
    direction: "directly south of our center along Route 107",
    districts: "Bethpage Union Free School District",
    intro:
      "If you live in Bethpage, Eye Level Learning Center of Hicksville is one of the closest tutoring centers to you. We are at 760 S Broadway—the south end of Hicksville—right up Route 107 from Bethpage.",
    gettingHere:
      "Bethpage families usually drive north on Route 107 (Hicksville Road / Broadway). The center is on the southern stretch of S Broadway, so it is a straight shot with no highway needed.",
    localFocus:
      "Bethpage parents often come to us when a child’s math facts are slowing them down or when reading comprehension starts to slip in the upper elementary grades. We fix the foundation first, then build speed.",
    faqs: [
      {
        question: "Where is the closest tutoring center to Bethpage, NY?",
        answer:
          "Eye Level Learning Center of Hicksville is at 760 S Broadway, Hicksville, NY 11801—just north of Bethpage on Route 107. Call (516) 597-5300 to book a free level test.",
      },
      {
        question: "Can Bethpage students get help with both math and reading?",
        answer:
          "Yes. Your child can enroll in Eye Level Math, Eye Level English, or both. The free level test checks each subject separately so the plan matches what your child actually needs.",
      },
      {
        question: "Do you offer tutoring for young Bethpage children before kindergarten?",
        answer:
          "Yes. We work with children from Pre-K, building early number sense, phonics, and letter writing so they start school confident.",
      },
    ],
    nearby: ["plainview-ny", "old-bethpage-ny", "farmingdale-ny", "levittown-ny"],
  },
  {
    slug: "syosset-ny",
    name: "Syosset",
    direction: "northeast of Hicksville",
    districts: "Syosset Central School District",
    intro:
      "Syosset families looking for structured Math and English tutoring come to Eye Level Learning Center of Hicksville for a clear, step-by-step program that starts with a free diagnostic level test.",
    gettingHere:
      "From Syosset, most parents take Jericho Turnpike or the Seaford–Oyster Bay Expressway area south toward Hicksville, then Broadway (Route 107) to our center at 760 S Broadway.",
    localFocus:
      "Syosset parents frequently ask about keeping strong students challenged. Our critical-thinking math booklets and Summit of Math let children go beyond the grade-level pace, while our English program sharpens opinion and research writing.",
    faqs: [
      {
        question: "Do you offer math tutoring for Syosset students?",
        answer:
          "Yes. Syosset students attend Eye Level Learning Center of Hicksville for Math, from early arithmetic through critical-thinking math and Summit of Math for middle and high school.",
      },
      {
        question: "Can you challenge an advanced Syosset student?",
        answer:
          "Yes. Students are placed by level, not grade, so advanced learners keep moving forward with enrichment booklets instead of repeating what they already know.",
      },
      {
        question: "How do I start tutoring for my child in Syosset?",
        answer:
          "Book a free level test online or call (516) 597-5300. Your child takes a short diagnostic at our Hicksville center and we walk you through the results.",
      },
    ],
    nearby: ["woodbury-ny", "jericho-ny", "plainview-ny", "east-norwich-ny"],
  },
  {
    slug: "jericho-ny",
    name: "Jericho",
    direction: "just north of Hicksville",
    districts: "Jericho Union Free School District",
    intro:
      "Jericho borders Hicksville to the north, which makes Eye Level Learning Center of Hicksville a convenient choice for Jericho families who want one-to-one coached Math and English tutoring.",
    gettingHere:
      "Jericho parents typically come south on Broadway (Route 107) from Jericho Turnpike, straight down through Hicksville to 760 S Broadway.",
    localFocus:
      "Families in Jericho often want enrichment that builds real reasoning, not just faster worksheets. Our critical-thinking math and four-form writing program are built for exactly that.",
    faqs: [
      {
        question: "Is Eye Level Hicksville close to Jericho, NY?",
        answer:
          "Yes. Jericho is directly north of Hicksville. Our center at 760 S Broadway is reached by driving south on Route 107.",
      },
      {
        question: "Do you provide English and writing tutoring for Jericho students?",
        answer:
          "Yes. Eye Level English covers reading comprehension plus narrative, informational, opinion, and research writing for students from Pre-K through high school.",
      },
      {
        question: "Is the first assessment free for Jericho families?",
        answer:
          "Yes. The diagnostic level test and parent consultation are free, with no obligation to enroll.",
      },
    ],
    nearby: ["syosset-ny", "westbury-ny", "woodbury-ny", "carle-place-ny"],
  },
  {
    slug: "westbury-ny",
    name: "Westbury",
    direction: "west of Hicksville",
    districts: "Westbury Union Free School District and neighboring districts",
    intro:
      "Westbury families can reach Eye Level Learning Center of Hicksville in a short drive east for after-school Math and English tutoring for Pre-K through Grade 12.",
    gettingHere:
      "From Westbury, Old Country Road runs east into Hicksville. Turn south on Broadway (Route 107) and continue to 760 S Broadway.",
    localFocus:
      "Westbury parents often want a steady routine their child can count on every week. Our consistent weekly slots and small booklet steps help build homework habits and confidence together.",
    faqs: [
      {
        question: "Do you offer tutoring for Westbury, NY students?",
        answer:
          "Yes. Students from Westbury attend Eye Level Learning Center of Hicksville for Math and English tutoring from Pre-K through Grade 12.",
      },
      {
        question: "Can you help a Westbury student who is behind in math?",
        answer:
          "Yes. The level test finds the exact step where gaps begin, and your child rebuilds from there with one-to-one coaching until each skill is solid.",
      },
      {
        question: "Do you work with students learning English?",
        answer:
          "Our English program starts at your child’s verified reading and writing level, which helps students who need to strengthen vocabulary, grammar, and comprehension.",
      },
    ],
    nearby: ["carle-place-ny", "jericho-ny", "east-meadow-ny", "levittown-ny"],
  },
  {
    slug: "levittown-ny",
    name: "Levittown",
    direction: "just southwest of our center",
    districts: "Levittown Union Free School District and Island Trees Union Free School District",
    intro:
      "Levittown is right next door. Because our center is on the south side of Hicksville at 760 S Broadway, many Levittown families find us closer than tutoring options in their own town.",
    gettingHere:
      "Levittown parents usually drive a few minutes north and east to S Broadway in Hicksville—no highway required for most of the neighborhood.",
    localFocus:
      "Levittown parents frequently come to us for early reading and phonics, and for upper-elementary math where fractions and multi-step word problems start to feel hard.",
    faqs: [
      {
        question: "What is the closest Eye Level center to Levittown, NY?",
        answer:
          "Eye Level Learning Center of Hicksville at 760 S Broadway is a few minutes from Levittown. Call (516) 597-5300 to book a free level test.",
      },
      {
        question: "Do you serve both Levittown and Island Trees students?",
        answer:
          "Yes. We work with students from both the Levittown and Island Trees school districts, from Pre-K through Grade 12.",
      },
      {
        question: "Do you help with reading and phonics for young children?",
        answer:
          "Yes. Eye Level English starts with phonics and early reading and grows into comprehension and four forms of writing.",
      },
    ],
    nearby: ["east-meadow-ny", "wantagh-ny", "bethpage-ny", "seaford-ny"],
  },
  {
    slug: "old-bethpage-ny",
    name: "Old Bethpage",
    direction: "southeast of Hicksville, past Plainview",
    districts: "Plainview–Old Bethpage Central School District",
    intro:
      "Old Bethpage families choose Eye Level Learning Center of Hicksville for individualized Math and English tutoring with a free diagnostic level test to start.",
    gettingHere:
      "From Old Bethpage, Old Country Road heads west through Plainview to Hicksville. Turn onto Broadway (Route 107) to reach 760 S Broadway.",
    localFocus:
      "Old Bethpage parents often tell us their child is doing fine in class but wants more challenge. We place by level, so enrichment starts on day one.",
    faqs: [
      {
        question: "Do you offer tutoring near Old Bethpage, NY?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville serves Old Bethpage families with Math and English tutoring for Pre-K through Grade 12.",
      },
      {
        question: "Can Old Bethpage students take Summit of Math?",
        answer:
          "Yes. Summit of Math covers secondary math topics for middle and high school students who are ready to move beyond arithmetic.",
      },
      {
        question: "How long is the free level test?",
        answer:
          "Plan for about 45 to 75 minutes including the parent conversation, depending on whether your child is tested in Math, English, or both.",
      },
    ],
    nearby: ["plainview-ny", "bethpage-ny", "farmingdale-ny", "woodbury-ny"],
  },
  {
    slug: "woodbury-ny",
    name: "Woodbury",
    direction: "northeast of Hicksville",
    districts: "Syosset Central School District (for most Woodbury families)",
    intro:
      "Woodbury families looking for Math and English tutoring with a structured, measurable plan come to Eye Level Learning Center of Hicksville for a free level test and one-to-one coaching.",
    gettingHere:
      "From Woodbury, take Jericho Turnpike west toward Hicksville, then Broadway (Route 107) south to 760 S Broadway.",
    localFocus:
      "Woodbury parents often ask us for writing support—organizing ideas, building paragraphs, and research writing—alongside math enrichment.",
    faqs: [
      {
        question: "Is there a tutoring center close to Woodbury, NY?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville at 760 S Broadway is a short drive from Woodbury and offers Math and English tutoring.",
      },
      {
        question: "Do you help Woodbury students with essay writing?",
        answer:
          "Yes. Eye Level English teaches narrative, informational, opinion, and research writing step by step, which supports school essays and reports.",
      },
      {
        question: "What grades do you teach?",
        answer: "We work with students from Pre-K through Grade 12.",
      },
    ],
    nearby: ["syosset-ny", "plainview-ny", "jericho-ny", "old-bethpage-ny"],
  },
  {
    slug: "carle-place-ny",
    name: "Carle Place",
    direction: "west of Hicksville, beyond Westbury",
    districts: "Carle Place Union Free School District",
    intro:
      "Carle Place families can reach Eye Level Learning Center of Hicksville with a short drive east for individualized Math and English tutoring.",
    gettingHere:
      "From Carle Place, follow Old Country Road east through Westbury into Hicksville, then Broadway (Route 107) south to 760 S Broadway.",
    localFocus:
      "Carle Place parents tell us they like seeing exactly where their child stands. Our free level test gives a clear starting point you can see on paper.",
    faqs: [
      {
        question: "Do you offer tutoring for Carle Place students?",
        answer:
          "Yes. Students from Carle Place attend Eye Level Learning Center of Hicksville for Math and English tutoring from Pre-K through Grade 12.",
      },
      {
        question: "How do you track progress?",
        answer:
          "You see the booklet path we recommend after the level test and can ask for check-ins on accuracy, speed, and independence as weeks go by.",
      },
      {
        question: "How do I book?",
        answer:
          "Book a free level test online at myeyelevelhicksville.com or call (516) 597-5300.",
      },
    ],
    nearby: ["westbury-ny", "garden-city-ny", "east-meadow-ny", "jericho-ny"],
  },
  {
    slug: "east-meadow-ny",
    name: "East Meadow",
    direction: "southwest of Hicksville",
    districts: "East Meadow Union Free School District",
    intro:
      "East Meadow families come to Eye Level Learning Center of Hicksville for Math and English tutoring that starts at their child’s true level—not just their grade.",
    gettingHere:
      "From East Meadow, head east toward Hicksville; our center sits on the south side of town at 760 S Broadway (Route 107).",
    localFocus:
      "East Meadow parents often want after-school help that does not feel like more of the same homework. Our booklets are short, focused steps with one-to-one coaching.",
    faqs: [
      {
        question: "Is there math and reading tutoring near East Meadow, NY?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville at 760 S Broadway offers Math and English tutoring and is a short drive from East Meadow.",
      },
      {
        question: "Do you offer after-school tutoring?",
        answer:
          "Yes. We are open Tuesday to Friday from 3:00 PM to 7:00 PM and Saturday from 10:00 AM to 2:00 PM.",
      },
      {
        question: "Is there a cost for the level test?",
        answer: "No. The diagnostic level test and parent consultation are free.",
      },
    ],
    nearby: ["levittown-ny", "westbury-ny", "carle-place-ny", "wantagh-ny"],
  },
  {
    slug: "farmingdale-ny",
    name: "Farmingdale",
    direction: "southeast of Hicksville",
    districts: "Farmingdale Union Free School District",
    intro:
      "Farmingdale families looking for structured Math and English tutoring can reach Eye Level Learning Center of Hicksville with a short drive northwest.",
    gettingHere:
      "From Farmingdale, head northwest through Bethpage and up Route 107 to our center at 760 S Broadway in Hicksville.",
    localFocus:
      "Farmingdale parents frequently ask about building math confidence before middle school. We strengthen arithmetic and problem solving so the jump to pre-algebra feels manageable.",
    faqs: [
      {
        question: "Do you offer tutoring for Farmingdale, NY students?",
        answer:
          "Yes. Students from Farmingdale attend Eye Level Learning Center of Hicksville for Math and English tutoring from Pre-K through Grade 12.",
      },
      {
        question: "Can you prepare my child for middle school math?",
        answer:
          "Yes. We strengthen fractions, decimals, and multi-step problem solving, then continue into Summit of Math for secondary topics when your child is ready.",
      },
      {
        question: "Do you teach reading comprehension?",
        answer:
          "Yes. Eye Level English builds reading comprehension, vocabulary, and four forms of writing.",
      },
    ],
    nearby: ["bethpage-ny", "old-bethpage-ny", "massapequa-ny", "plainview-ny"],
  },
  {
    slug: "massapequa-ny",
    name: "Massapequa",
    direction: "south of Hicksville along Route 107",
    districts: "Massapequa Union Free School District",
    intro:
      "Route 107 runs from Massapequa straight up to our door, which makes Eye Level Learning Center of Hicksville an easy choice for Massapequa families who want Math and English tutoring.",
    gettingHere:
      "From Massapequa, drive north on Route 107 through Bethpage into Hicksville. The center is at 760 S Broadway, on the south end of town.",
    localFocus:
      "Massapequa parents often come to us for steady weekly support in math facts, reading fluency, and writing organization.",
    faqs: [
      {
        question: "Do you offer tutoring for Massapequa students?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville serves Massapequa families with Math and English tutoring for Pre-K through Grade 12.",
      },
      {
        question: "How do I get to Eye Level Hicksville from Massapequa?",
        answer:
          "Take Route 107 north through Bethpage into Hicksville; the center is at 760 S Broadway.",
      },
      {
        question: "Can my child do both Math and English?",
        answer:
          "Yes. Many families enroll in both. The free level test checks each subject separately.",
      },
    ],
    nearby: ["seaford-ny", "farmingdale-ny", "bethpage-ny", "wantagh-ny"],
  },
  {
    slug: "wantagh-ny",
    name: "Wantagh",
    direction: "south of Hicksville",
    districts: "Wantagh Union Free School District",
    intro:
      "Wantagh families come to Eye Level Learning Center of Hicksville for individualized Math and English tutoring that begins with a free diagnostic level test.",
    gettingHere:
      "From Wantagh, head north toward Levittown and Hicksville; our center is at 760 S Broadway (Route 107) on the south side of Hicksville.",
    localFocus:
      "Wantagh parents often ask about helping a child who rushes and makes careless mistakes. Our program builds accuracy first, then speed.",
    faqs: [
      {
        question: "Is there a tutoring center near Wantagh, NY?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville is a short drive north of Wantagh at 760 S Broadway.",
      },
      {
        question: "What ages do you work with?",
        answer: "We work with students from Pre-K through Grade 12.",
      },
      {
        question: "Do you offer Saturday tutoring?",
        answer: "Yes. We are open Saturday from 10:00 AM to 2:00 PM.",
      },
    ],
    nearby: ["seaford-ny", "levittown-ny", "massapequa-ny", "east-meadow-ny"],
  },
  {
    slug: "seaford-ny",
    name: "Seaford",
    direction: "south of Hicksville",
    districts: "Seaford Union Free School District",
    intro:
      "Seaford families choose Eye Level Learning Center of Hicksville for step-by-step Math and English tutoring with one-to-one coaching.",
    gettingHere:
      "From Seaford, head north toward Levittown and Hicksville to reach 760 S Broadway (Route 107).",
    localFocus:
      "Seaford parents often look for a calm setting where a child who feels behind can rebuild confidence. Our small booklet steps make progress visible every week.",
    faqs: [
      {
        question: "Do you offer tutoring for Seaford students?",
        answer:
          "Yes. Students from Seaford attend Eye Level Learning Center of Hicksville for Math and English tutoring from Pre-K through Grade 12.",
      },
      {
        question: "My child feels behind in math. Can you help?",
        answer:
          "Yes. The level test shows exactly where gaps begin. Your child restarts from a step that feels reachable and builds up with coaching.",
      },
      {
        question: "Is there an obligation after the level test?",
        answer: "No. The level test and consultation are free with no obligation to enroll.",
      },
    ],
    nearby: ["wantagh-ny", "massapequa-ny", "levittown-ny", "bethpage-ny"],
  },
  {
    slug: "garden-city-ny",
    name: "Garden City",
    direction: "west of Hicksville",
    districts: "Garden City Union Free School District",
    intro:
      "Garden City families looking for Math and English enrichment or catch-up support come to Eye Level Learning Center of Hicksville for a clear, level-based plan.",
    gettingHere:
      "From Garden City, head east on Old Country Road through Carle Place and Westbury into Hicksville, then south on Broadway (Route 107).",
    localFocus:
      "Garden City parents often ask for enrichment in critical-thinking math and stronger research writing. We place by level so strong students keep advancing.",
    faqs: [
      {
        question: "Do you offer tutoring for Garden City, NY students?",
        answer:
          "Yes. Students from Garden City attend Eye Level Learning Center of Hicksville for Math and English tutoring from Pre-K through Grade 12.",
      },
      {
        question: "Do you have math enrichment for advanced students?",
        answer:
          "Yes. Critical-thinking math and Summit of Math let advanced students work beyond their grade level.",
      },
      {
        question: "How do I start?",
        answer: "Book a free level test online or call (516) 597-5300.",
      },
    ],
    nearby: ["carle-place-ny", "westbury-ny", "east-meadow-ny", "levittown-ny"],
  },
  {
    slug: "east-norwich-ny",
    name: "East Norwich",
    direction: "north of Hicksville",
    districts: "Oyster Bay–East Norwich Central School District",
    intro:
      "East Norwich families come south to Eye Level Learning Center of Hicksville for individualized Math and English tutoring with a free level test to start.",
    gettingHere:
      "From East Norwich, Route 106 and Route 107 both lead south toward Hicksville. Follow Broadway (Route 107) to 760 S Broadway.",
    localFocus:
      "East Norwich parents often want a program that teaches independent work habits. Our booklets are designed so children learn to think through problems on their own.",
    faqs: [
      {
        question: "Do you offer tutoring for East Norwich students?",
        answer:
          "Yes. Eye Level Learning Center of Hicksville serves East Norwich families with Math and English tutoring for Pre-K through Grade 12.",
      },
      {
        question: "What makes your tutoring different?",
        answer:
          "We start at your child’s verified level, move in small booklet steps, and coach one-to-one so your child builds independent problem-solving skills.",
      },
      {
        question: "What are your hours?",
        answer:
          "Tuesday to Friday 3:00 PM to 7:00 PM and Saturday 10:00 AM to 2:00 PM; closed Sunday and Monday.",
      },
    ],
    nearby: ["syosset-ny", "jericho-ny", "woodbury-ny", "plainview-ny"],
  },
];

export const TOWN_BY_SLUG: Record<string, Town> = Object.fromEntries(
  TOWNS.map((t) => [t.slug, t])
);

export function townPath(slug: string): string {
  return `/areas-we-serve/tutoring-${slug}/`;
}
