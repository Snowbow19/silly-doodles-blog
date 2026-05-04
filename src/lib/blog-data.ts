export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  date: string;
  readTime: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'anatomy-of-a-perfect-scribble',
    title: 'The Anatomy of a Perfect Scribble',
    excerpt: 'Sometimes the best ideas start as incomprehensible messes.',
    content: `There's something magical about that first mark on a blank page. It doesn't matter if it's a circle, a squiggle, or a full-blown masterpiece — the act of starting is the hardest part.

I've filled hundreds of sketchbooks over the years, and the ones I treasure most aren't the polished pieces. They're the messy ones with coffee stains, crossed-out ideas, and little doodles in the margins that accidentally became my best work.

Here's what I've learned about the "perfect" scribble:

It's never planned. The moment you try to draw something perfect, you've already lost. The best scribbles come from letting your hand wander while your mind drifts.

It has character. A wobbly line has more personality than a ruler-straight one. Embrace the imperfection — that's where the magic lives.

It tells a story. Even the most abstract doodle captures a moment: boredom in a meeting, excitement about an idea, or just the simple joy of watching ink spread on paper.

So next time you pick up a pen, don't aim for perfection. Aim for honest. The rest will follow.`,
    tags: ['#sketches', '#ideas'],
    date: 'Sep 15, 2024',
    readTime: '4 min read',
    featured: true,
  },
  {
    id: 'coffee-ink-and-panic',
    title: 'Coffee, Ink, and Panic',
    excerpt: 'My daily routine when faced with a blank canvas.',
    content: `Every morning starts the same way: coffee in hand, blank page staring back at me, and a mild existential crisis about what to draw.

Here's my unglamorous creative process:

7:00 AM — Make coffee. This is the most important step. No coffee, no doodles.
7:15 AM — Sit at desk. Open sketchbook. Stare at blank page. Sip coffee.
7:20 AM — Check phone "for inspiration." Spend 20 minutes looking at other artists' work and feeling inadequate.
7:40 AM — Panic. The page is still blank.
7:45 AM — Draw a random squiggle just to break the ice.
7:46 AM — Realize the squiggle actually looks kind of cool.
7:47 AM — Fill three pages with variations of that squiggle.
8:30 AM — Look at what I've made. It's not what I planned, but it's honest.

The moral? Creative blocks aren't walls — they're just doors you haven't found the handle for yet. Sometimes you need to panic a little before the good stuff comes out.`,
    tags: ['#process'],
    date: 'Sep 12, 2024',
    readTime: '3 min read',
    featured: false,
  },
  {
    id: 'why-i-draw-badly-on-purpose',
    title: 'Why I Draw Badly on Purpose',
    excerpt: 'Perfectionism is the enemy of creativity.',
    content: `I know what you're thinking: "Drawing badly on purpose sounds like an excuse for not being good." And honestly? You're not entirely wrong. But hear me out.

When I was in art school, every assignment felt like a high-stakes performance. Every line had to be precise, every shade had to be intentional. And you know what happened? I hated drawing. The thing I loved most became a source of anxiety.

So I started a side project: deliberately bad drawings. Stick figures with wonky arms. Cats that looked like potatoes. Houses with impossible perspective. And something incredible happened — I started having fun again.

"Bad" drawing teaches you:
- Technique isn't everything
- Imperfection is human
- The best ideas come from play, not pressure
- Nobody cares if your cat looks like a potato

I still draw "seriously" sometimes. But my sketchbook is a judgment-free zone, and that freedom is what keeps me coming back.

So go ahead. Draw badly. I dare you.`,
    tags: ['#rants', '#process'],
    date: 'Sep 8, 2024',
    readTime: '3 min read',
    featured: false,
  },
  {
    id: 'tools-i-cannot-live-without',
    title: 'The Tools I Cannot Live Without',
    excerpt: 'A rundown of my favorite pens and notebooks.',
    content: `Every artist has their sacred tools — the ones they'd grab if the house was on fire (after the cat, obviously). Here are mine:

Pens:
- Uni Pin Fine Line 0.5mm — My daily driver. Smooth ink, consistent line weight.
- Pentel Brush Pen — For when I want drama. Thick, expressive lines.
- Pilot G2 0.7mm — The pen I steal from offices. Cheap, reliable.

Notebooks:
- Moleskine Large Sketchbook — The classic. Thick paper that handles ink well.
- Leuchtturm1917 Dotted — For organized doodling. The dots give structure.

Extras:
- Whiteout — Not for mistakes. For adding white details on dark ink.
- A good eraser — Because sometimes you need to undo your "happy accidents."

The truth is, tools don't make the artist. But having tools you love makes the process a whole lot more enjoyable.`,
    tags: ['#tools'],
    date: 'Sep 5, 2024',
    readTime: '3 min read',
    featured: false,
  },
  {
    id: 'creative-blocks-are-lies',
    title: 'Creative Blocks Are Lies We Tell Ourselves',
    excerpt: "Maybe you're not blocked. Maybe you're just scared.",
    content: `Hot take: creative blocks aren't real. At least, not in the way we think they are.

When I say "I'm blocked," what I usually mean is one of these things:
- I'm afraid what I make won't be good enough
- I don't know where to start
- I'm comparing myself to someone better
- I'm tired and need a nap (most common)

None of these are actually "blocks." They're just feelings. And feelings, unlike concrete walls, can be walked through.

Here's what actually works for me:

1. Lower the stakes. Tell yourself you're just warming up. Nothing you make right now "counts."
2. Set a timer. Five minutes. Just doodle whatever. When the timer goes off, you can stop. (You usually won't.)
3. Copy something. Not to publish — just to get your hand moving.
4. Take a walk. Seriously. Fresh air and movement do more for creativity than staring at a blank page.

The "block" is just resistance. Push through it gently, and you'll find the ideas waiting on the other side.`,
    tags: ['#rants', '#ideas'],
    date: 'Sep 1, 2024',
    readTime: '4 min read',
    featured: false,
  },
];
