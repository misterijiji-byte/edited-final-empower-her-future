const base = "/images/news/empower-her-3-0";

const images = Array.from(
  { length: 20 },
  (_, i) => `${base}/empower-her-3-0-${String(i + 1).padStart(2, "0")}.jpeg`,
);

const educationBase = "/images/news/education-awareness-campaign";
const educationImages = Array.from(
  { length: 21 },
  (_, i) => `${educationBase}/education-awareness-${String(i + 1).padStart(2, "0")}.jpeg`,
);

const awardsBase = "/images/news/girl-child-day-awards";
const awardsImages = Array.from(
  { length: 20 },
  (_, i) => `${awardsBase}/girl-child-day-awards-${String(i + 1).padStart(2, "0")}.jpeg`,
);

export type NewsBlock =
  | { type: "dateline"; text: string }
  | { type: "lead"; text: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "list"; items: string[] }
  | { type: "winners"; items: { category: string; name: string }[] }
  | { type: "quote"; text: string };

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  image: string;
  images: string[];
  blocks: NewsBlock[];
};

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "fargef-reaches-19-schools-education-awareness-campaign",
    title:
      "FARGEF Reaches 19 Secondary Schools, Records 916 Students in Education Awareness Campaign",
    date: "Nov 2026",
    tag: "Education",
    excerpt:
      "The second edition of “Education Is Light: Go Back to School Project” reached 19 schools and 916 students across Afo communities.",
    image: educationImages[0],
    images: educationImages,
    blocks: [
      {
        type: "dateline",
        text: "Afo Communities, Nasarawa State, Nigeria | 2 to 10 November 2026",
      },
      {
        type: "lead",
        text: "The Fathur Rahman Girl Child Empowerment Foundation (FARGEF), through The Afo Girl Child Initiative Platform (TAGIP), has renewed its commitment to improving access to education through the second edition of its “Education Is Light: Go Back to School Project”, an education sensitisation and awareness campaign across Afo communities in Nasarawa State, Nigeria.",
      },
      {
        type: "stats",
        items: [
          { value: "19", label: "Secondary schools visited" },
          { value: "916", label: "Students present during visits" },
          { value: "1,900", label: "Exercise books distributed" },
        ],
      },
      {
        type: "paragraph",
        text: "Conducted from 2 to 10 November 2026, the campaign covered 19 secondary schools, recording a combined headcount of 916 students present during the visits. The team also distributed 1,900 exercise books and other learning materials to encourage school participation and support students’ learning.",
      },
      {
        type: "heading",
        text: "Engaging the school community",
      },
      {
        type: "paragraph",
        text: "The outreach brought FARGEF/TAGIP into direct engagement with students, school administrators, teachers, Parent-Teacher Association (PTA) representatives, traditional rulers and community leaders. Discussions focused on the importance of education, barriers to school attendance and the shared responsibility of families, schools and communities in supporting children’s education.",
      },
      {
        type: "heading",
        text: "Key challenges identified",
      },
      {
        type: "paragraph",
        text: "School and community stakeholders reported several challenges affecting educational participation, including:",
      },
      {
        type: "list",
        items: [
          "Household economic hardship",
          "Farming and harvest-season demands",
          "Mining activities",
          "Insecurity",
          "Teacher shortages",
          "Inadequate classrooms",
          "Limited science-teaching resources",
          "Unreliable water supplies",
        ],
      },
      {
        type: "paragraph",
        text: "Concerns about teenage pregnancy and early marriage were also raised in relation to girls’ education and school retention.",
      },
      {
        type: "paragraph",
        text: "Some schools recorded particularly low headcounts during the visits, including zero students at Government Secondary School Onda and three at Government Junior Secondary School Ebbe. These observations highlight the need for further investigation and targeted support. The figures represent student presence at the time of the visits, not total enrolment or proof of persistent absenteeism.",
      },
      {
        type: "heading",
        text: "From awareness to action",
      },
      {
        type: "paragraph",
        text: "The findings point to the need for coordinated action involving education authorities, school management, parents, traditional institutions and community organisations. Priorities include:",
      },
      {
        type: "list",
        items: [
          "Verifying school attendance records",
          "Reviewing teacher deployment and attendance",
          "Assessing infrastructure and learning resources",
          "Addressing safety concerns",
          "Strengthening support for girls and other vulnerable learners",
        ],
      },
      {
        type: "paragraph",
        text: "FARGEF/TAGIP believes that sustained progress requires more than awareness alone. It requires practical interventions, community participation and continued monitoring to help children access and remain in school.",
      },
      {
        type: "heading",
        text: "Partner with FARGEF",
      },
      {
        type: "paragraph",
        text: "FARGEF welcomes collaboration with government agencies, international development partners, philanthropic foundations, corporate organisations and other stakeholders committed to advancing education.",
      },
      {
        type: "paragraph",
        text: "Potential areas for collaboration include:",
      },
      {
        type: "list",
        items: [
          "Learning materials",
          "Improved school facilities",
          "Teacher support",
          "Safe access to education",
          "Girl-child retention",
          "Community-based awareness initiatives",
        ],
      },
      {
        type: "paragraph",
        text: "Together, we can help build stronger learning environments and expand educational opportunities for children and young people in Afo communities.",
      },
    ],
  },
  {
    slug: "fargef-marks-international-day-of-the-girl-child-2026",
    title:
      "FARGEF Marks International Day of the Girl Child, Awards Seven Beneficiaries Over ₦2.9 Million",
    date: "Oct 2026",
    tag: "Girl Child",
    excerpt:
      "FARGEF’s Empower Her 3.0 event recognised eighteen beneficiaries with over ₦2.9 million in cash awards and raised ₦8 million toward its ₦20 million campaign.",
    image: awardsImages[0],
    images: awardsImages,
    blocks: [
      {
        type: "dateline",
        text: "Udege Mbeki, Nasarawa State, Nigeria. 11 October 2026",
      },
      {
        type: "lead",
        text: "The Fathur Rahman Girl Child Empowerment Foundation (FARGEF), through The Afo Girl Child Initiative Platform (TAGIP), marked the 2026 International Day of the Girl Child with its third Empower Her 3.0 cash award and fundraising event in Udege Mbeki, Nasarawa State, Nigeria.",
      },
      {
        type: "stats",
        items: [
          { value: "18", label: "Beneficiaries recognised" },
          { value: "₦2.9M+", label: "Value of cash awards" },
          { value: "₦8M", label: "Donations received" },
        ],
      },
      {
        type: "paragraph",
        text: "The event recognised eighteen beneficiaries with cash awards valued at over ₦2.9 million, highlighting the importance of investing in girls’ education, practical skills development and economic empowerment.",
      },
      {
        type: "paragraph",
        text: "As part of its ₦20 million fundraising campaign, FARGEF received ₦8 million in donations from individuals. The funds are intended to support education awareness, campus enterprise empowerment, community outreach and other initiatives aligned with the Foundation’s mission.",
      },
      {
        type: "heading",
        text: "A gathering of leaders and supporters",
      },
      {
        type: "paragraph",
        text: "The celebration attracted traditional rulers, government representatives and other distinguished guests, including the Osu Ajiri, His Royal Highness Alhaji Suleiman Ahmad Eko; the Governor’s representative, Engineer Abdullahi A. Sule; Commissioners Muhammad Baba Shehu and Muhammad Sani Ottos; and the Governor’s aide, Muhammad Abubakar Eyah.",
      },
      {
        type: "paragraph",
        text: "FARGEF’s founder, Haj. Ramatu Abubakar, reaffirmed the Foundation’s commitment to expanding opportunities for girls and women through education, skills acquisition and empowerment programmes.",
      },
      {
        type: "paragraph",
        text: "Across its programmes, FARGEF has reached more than 10,000 beneficiaries, reflecting its broader commitment to education, awareness and  community development.",
      },
      {
        type: "heading",
        text: "Gratitude and partnership",
      },
      {
        type: "paragraph",
        text: "The Foundation appreciates its individual donors, partners, government representatives, traditional institutions and supporters for contributing to its work.",
      },
      {
        type: "paragraph",
        text: "FARGEF welcomes partnerships with international donors, development agencies, philanthropic foundations and corporate organisations committed to advancing girls’ education, strengthening practical skills and supporting community empowerment.",
      },
    ],
  },
  {
    slug: "empower-her-3-0-tagip-grassroot-talent-hunt",
    title:
      "Empower Her 3.0: TAGIP Grassroot Talent Hunt Celebrates Seven Champions Across Seven Categories",
    date: "Sep 2026",
    tag: "Talent",
    excerpt:
      "Seven girls emerged as champions across seven categories at the 2026 Grassroot Talent Hunt finale in Nasarawa.",
    image: images[0],
    images,
    blocks: [
      {
        type: "lead",
        text: "The Fathur Rahman GirlChild Empowerment Foundation (FARGEF), through The Afo/Ajiri Girl Child Initiative Platform (TAGIP), has once again fulfilled its core mission: creating a platform where girls from Afo communities can discover themselves, develop their abilities, and have their talents seen beyond their immediate communities. This year’s 2026 Grassroot Talent Hunt, tagged “Empower Her 3.0,” culminated in a thrilling final on Saturday, September 12, 2026, producing seven young champions across seven categories.",
      },
      {
        type: "heading",
        text: "Weeks of discovery, one unforgettable finale",
      },
      {
        type: "paragraph",
        text: "After weeks of excitement that began with the first stage held on Saturday, September 5 at ECWA Peace College, Shagari Road, Nasarawa, the final round showcased the depth of talent among the young participants. From the thought-provoking Spoken Word theme, “Bread or Books,” to the spirited Debate on responsibility for keeping girls in school, the girls delivered performances marked by confidence, creativity, and readiness to shine.",
      },
      {
        type: "paragraph",
        text: "On the final day, the competition kicked off with Catering and Fashion Design/Tailoring running simultaneously, before the stage shifted to the Spelling Bee and other equally engaging contests: Spoken Word, Debate, Dancing, and Make-up Artistry. The atmosphere reflected the aim of TAGIP; spotlighting hidden gifts and turning potential into visible accomplishments.",
      },
      {
        type: "heading",
        text: "A panel of experienced judges",
      },
      {
        type: "paragraph",
        text: "Judges on the day included Hon. Kaka Kwoide Omale, former Principal and current Women Leader of the Wadada Project (Kokona); Barr. Rabiat Ahmed of the Federal Medical Centre, Keffi; Mrs. Lubabatu Idris Ashi, M.Sc., Lecturer of English and Communications at the Federal Polytechnic, Nasarawa; Barr. D. Y. Kana; and Mr. Adio Sabo Odah, Head of Department, Computer Science, Federal Polytechnic, Nasarawa.",
      },
      {
        type: "heading",
        text: "Seven champions, seven categories",
      },
      {
        type: "paragraph",
        text: "At the end of the contest, the following girls emerged as champions:",
      },
      {
        type: "winners",
        items: [
          { category: "Spelling Bee", name: "Muhammad Hafsat Owuna" },
          { category: "Spoken Word", name: "Halima Hassan" },
          { category: "Debate", name: "Saidu Nusaiba Yahaya" },
          { category: "Fashion Design/Tailoring", name: "Azamu Aisha Ombe" },
          { category: "Dancing", name: "Nafisat Aliyu" },
          { category: "Catering", name: "Joseph Mary Ombe" },
          { category: "Make-up Artistry", name: "Muhammad Rashida Ogalebe" },
        ],
      },
      {
        type: "heading",
        text: "A pleasant revelation",
      },
      {
        type: "paragraph",
        text: "For Haj. Ramatu Abubakar BNSc, RN, RM, Founder and Convener of the Fathur Rahman GirlChild Empowerment Foundation, the outcome was a gratifying confirmation of the talent waiting to be unlocked among Afo girls. She described the performances as a “pleasant revelation,” noting that the competition helped her realise the extent of ability among the girls and proving that they can achieve more when given the right platform.",
      },
      {
        type: "paragraph",
        text: "In their remarks, the judges commended the organisers and the participants for creating something remarkable. Hon. Kaka Kwoide Omale described the event as an encounter with success and pledged continued support for the initiative. Barr. Rabiat Ahmed said TAGIP brought her closer to Afo culture and described the experience as wholesome. Mr. Adio Sabo Odah highlighted the power of the girl child and the discoveries still unfolding across Afo land, while Barr. D. Y. Kana called on Afo stakeholders to actively support and participate in FARGEF’s activities, describing the initiative as a source of hope and a new dawn for the Afo Nation.",
      },
      {
        type: "heading",
        text: "The celebration continues",
      },
      {
        type: "paragraph",
        text: "Though the competition has ended, the celebration continues. The cash prizes will be presented to the winners on October 11, 2026, during the International Day of the Girl Child celebration at the Osu Ajiri Palace, Udege Mbeki, a fitting opportunity for the girls to celebrate their achievements and showcase their talents on a bigger stage.",
      },
      {
        type: "quote",
        text: "Seven girls have won their crowns, but perhaps the greatest victory belongs to every girl watching that stage, thinking: “I can do this too.”",
      },
    ],
  },
];

export const getNewsPost = (slug: string) => NEWS_POSTS.find((post) => post.slug === slug);
