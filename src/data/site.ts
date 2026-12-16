// All copy below is taken from the client's existing site (dacks-on.com).
// Price is held in one place so the hero, shop, product and cart never disagree.

export const PRODUCT = {
  id: 'dacks-on',
  name: 'Dacks On Dacks Off',
  price: 65,
  afterpay: 16.25,
  delivery: 'Free delivery Australia wide',
}

export const CONTACT = {
  phone: '0415239234',
  phoneHref: 'tel:0415239234',
  email: 'info@dacks-on.com',
  abn: '43687081250',
  address: 'Hamlyn Heights, Victoria Australia 3215',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61561113184905' },
    { label: 'Instagram', href: 'https://www.instagram.com/dacksongame/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@dacks.on' },
  ],
}

export const TOPBAR = ['Free shipping Australia-wide', 'Afterpay available', 'Australian owned']

export const NAV = [
  { label: 'How to Play', to: '/#how-to-play' },
  { label: "What's Inside", to: '/#whats-inside' },
  { label: 'Koalas', to: '/#koalas' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Blog', to: '/blog' },
]

export const HERO = {
  badge: ['Australian owned', 'Ages 12+'],
  tagline: 'The hilarious Aussie slang game that gets everyone talking.',
  body: 'Decode iconic Aussie slang, stir up chaos with mates and family, and battle your way around the board. Built for BBQs, family game nights, teen birthdays, pub crawls and tourists having a red hot crack.',
  trust: ['Free Shipping', 'Afterpay', 'Stripe Secure', 'Aussie Made'],
}

export const STRIP = ['Secure Checkout', 'Powered by Stripe', 'Free Aus Shipping', 'Afterpay Available', 'Australian Owned']

export const SLANG_TEASER = [
  { term: "Bachelor's Handbag", meaning: 'a hot roast chook' },
  { term: "Shearer's Friend", meaning: 'a sturdy beer' },
  { term: 'Billy Lid', meaning: 'a kid (rhyming slang)' },
  { term: 'Spit The Dummy', meaning: 'throw a tantrum' },
]

export const VOICE_QUOTE =
  'Get this ripper game now — bring the missus, the billy lids and the relos around the table to have a red hot crack at being the slang champion of Australia.'

export const EXPECT = [
  {
    title: 'Belly Laughs',
    body: 'Someone will spit their drink. Someone will cry. Possibly the same person.',
  },
  {
    title: 'Heated Debates',
    body: '"That is NOT what a thong is, Margaret."',
    note: 'Yes Margaret, it is.',
  },
  {
    title: 'Aussie Pride',
    body: 'Tourists leave fluent. Locals remember slang they forgot existed.',
  },
]

export type CardKey =
  | 'banana' | 'shark' | 'pie' | 'surfer' | 'dunny' | 'lifesaver' | 'roo' | 'lace' | 'beach'

export const INSIDE: { key: CardKey; title: string; body: string; tone: string }[] = [
  { key: 'banana', title: 'Yeh-na Banana', tone: 'wattle', body: 'Learn colourful Aussie nicknames like Spud, Lantern or Macca. This is an Aussie cultural standard.' },
  { key: 'shark', title: 'Bite the Great White', tone: 'bondi', body: 'Challenge each other with typical expressions like: "He couldn\'t pull the skin off a cold custard" or "Pull your head in".' },
  { key: 'pie', title: 'Small Fry Pie', tone: 'galah', body: 'What words do you know for food or drink? Learn about: Snot-blocks, Bum nuts, Plonk.' },
  { key: 'surfer', title: 'Spider the Wave Rider', tone: 'bondi', body: 'A real bonus. Land on this to get a bonza bonus (advantage).' },
  { key: 'dunny', title: 'Funny Dunny', tone: 'gum', body: 'You don\'t want to land on this or you\'ll be "up the creek without a paddle" (disadvantage).' },
  { key: 'lifesaver', title: 'Stu Rescue', tone: 'galah', body: 'Ways to describe people like: "He\'s got a farmer\'s tan" or "Tree hugger".' },
  { key: 'roo', title: 'Hugh Roo', tone: 'wattle', body: 'This is animal-related slang like: "Fit as a mallee bull" or "Mossie".' },
  { key: 'lace', title: 'Lace Face', tone: 'gum', body: "Everyday objects also have slang terms like: Sunnies, Grundies, Shaggin' wagon." },
  { key: 'beach', title: 'Beach Box', tone: 'wattle', body: 'Answer these beach-related questions to win the game.' },
]

export const OBSESSED = [
  { title: 'Perfect for any crew', body: 'Family game nights, teen birthday parties, get-togethers with the grandparents, BBQs with the neighbours, or a cheeky pub night with mates.' },
  { title: 'No slang knowledge needed.', body: "Tourists, expats, kids, in-laws — everyone's equally cooked. That's the joke." },
  { title: 'Built for chaos.', body: '30 to 90 minutes of arguing, laughing, and "wait, that\'s a real word?"' },
  { title: 'Iconic gift.', body: "Christmas, Father's Day, leaving parties, expat care packages — it crushes." },
  { title: 'Supports koala conservation.', body: "Every game helps protect Australia's most iconic mate." },
]

export const HOME_FAQ = [
  { q: 'How many players can play?', a: "It should be 2-6 players. It's built for the whole crew — family game nights, teens, parents, grandparents, the lot. Recommended ages 12+ for full giggles." },
  { q: 'How long does a game take?', a: 'Around 30–90 minutes depending how heated things get. Set aside an evening — once it starts, no one wants to stop.' },
  { q: 'Do I need to know Aussie slang to play?', a: "Not at all. That's half the fun. Tourists, expats and confused in-laws are usually the funniest players at the table." },
  { q: 'Is it good for tourists or as a gift?', a: "Absolutely. It's one of the best souvenirs you can take home and one of the most-laughed-at gifts you can give. Christmas and Father's Day are our biggest weeks." },
  { q: 'Is checkout secure?', a: 'Yep — every payment is securely processed through Stripe. We also support Afterpay so you can split it into 4 interest-free payments.' },
  { q: 'How fast does shipping arrive?', a: 'Free shipping Australia-wide. Most metro orders arrive in 5-7 business days. International shipping available at checkout.' },
]

export const FAQ_PAGE = [
  { q: 'What age group can play the game?', a: 'From 7 years old plus. Warning - small parts swallowed can cause choking.' },
  { q: 'How long does the game take to play?', a: 'You can play a timed game (you choose), a simple game or a hard game. The game can take 60-90 minutes if untimed.' },
  { q: 'Is it a physical game or online game and how many people can play?', a: 'This is a tabletop board game that needs to be physically manipulated. It involves tossing a die and moving wooden pieces around a board. Two and up to six players can play.' },
  { q: 'Is this a strategy game?', a: 'This game involves some knowledge, some guessing and some luck. There is some strategy involved in which cards to swap.' },
  { q: 'Product details: What is included in the box?', a: 'A game board, a die, 6 movers, 350 game cards and an instruction sheet. Box weight is 1.3 kgs and the dimensions are: L26cm x W26 cm x H 5 cm.' },
  { q: 'Return policy', a: 'Return Policy - 30 days returns are accepted for damage, not for change of mind. Buyer pays for return postage.' },
]

export const LAST_CALL_BADGES = ['Free Shipping', 'Afterpay $16.25 × 4', 'Stripe Secure', 'Limited First Edition']

export const SEO_COPY = [
  'Australia is known for its unique language, laid-back lifestyle, and unforgettable sense of humour. From the streets of Melbourne to beaches across Australia, Aussie slang is part of everyday conversation and an important part of Australian culture. Dacks On brings this colourful language to life with an entertaining Australian slang board game that challenges players to guess, learn, and laugh their way through hundreds of authentic Aussie expressions. Whether you’re a local, a visitor, or someone curious about Australian slang expressions, this Australian language game offers an experience that’s both educational and genuinely fun.',
  'Created with a passion for authentic Australian culture, Dacks On is more than just another slang game. Every card celebrates the unique vocabulary Australians have developed over generations, helping players understand the stories behind iconic Aussie slang words. From classic sayings to modern Australian surf slang, the game captures the humour, history, and personality that make Australia one of the world’s most distinctive cultures. If you’ve ever wondered about the dacks meaning, what a dack is, or how Aussies use expressions in everyday life, you’ll discover the answers while enjoying every round.',
  'Designed in Melbourne and enjoyed across Australia, Dacks On has become a favourite Aussie slang game for families, friends, travellers, teachers, and anyone wanting to experience real Australian conversations. Unlike generic trivia games, this Australian slang card game focuses on genuine language used by Australians, making every game session both entertaining and educational. Whether you’re hosting a barbecue, planning a road trip, relaxing after work, or looking for unique Australian games, Dacks On delivers hours of laughter while introducing players to authentic Aussie expressions.',
  'One of the most memorable parts of the game is learning the meaning behind iconic Australian words like dacks, dack, and dack slang. Many visitors hear these terms for the first time and quickly realise that Australian English has its own personality unlike anywhere else in the world. The game explores the origin of expressions, explains how they’re used in real conversations, and helps players build confidence as they learn Australian slang naturally. From discovering why someone might say dacks to understanding everyday Aussie slang words, every card adds another piece to the Australian language puzzle.',
  'Dacks On is also perfect for classrooms, workplaces, social gatherings, and tourism experiences because it encourages conversation between people of all ages. Instead of simply memorising vocabulary, players interact with Australian slang expressions in a relaxed and engaging environment. This makes it one of the most enjoyable ways to learn Australian slang while building stronger connections with friends, family, international visitors, and new Australians adapting to local life.',
  'For travellers planning an Australian adventure, understanding local language makes every experience more enjoyable. Whether you’re exploring Melbourne’s famous laneways, visiting regional Victoria, travelling the Great Ocean Road, or discovering destinations across Australia, knowing common Aussie expressions helps you connect with locals and appreciate the country’s unique identity. Dacks On transforms learning into entertainment, making it one of the most practical Australian language games available today.',
  'As an Aussie slang card game inspired by real Australian life, Dacks On combines quality design, authentic content, and genuine cultural knowledge. Every game reflects a commitment to celebrating Australian culture while creating memorable experiences for players of all backgrounds. Whether you’re searching for an aussie board game, an australian slang game, aussie slang playing cards, or games set in Australia, Dacks On offers something genuinely different from traditional board games.',
  'If you’re looking for a fun way to explore Australian slang, understand the meaning behind dacks, discover authentic Aussie slang words, and experience Australia’s famous sense of humour, Dacks On is the game that brings Australian language and culture together. Proudly connected to Melbourne and enjoyed across Australia, it’s the perfect way to learn, laugh, and share the best of Aussie life one card at a time.',
]

export const money = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' })
