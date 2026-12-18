const img = (path) => `${import.meta.env.BASE_URL}images/${path}.jpg`;

export const streamers = {
  mira: {
    id: 'mira',
    user: 'MiraVoss',
    tag: 'Just Chatting & variety',
    av: img('avatars/mira'),
    banner: img('banners/mira'),
    bio: 'MiraVoss is a Just Chatting and variety streamer known for marathon subathons, late-night talk streams and one of the most welcoming chats on the platform. She started streaming from a spare bedroom and now broadcasts from her own studio.',
  },
  kai: {
    id: 'kai',
    user: 'KaiRush',
    tag: 'Competitive FPS',
    av: img('avatars/kai'),
    banner: img('banners/kai'),
    bio: 'KaiRush is a competitive FPS streamer who built his audience on high-level ranked play and honest coaching streams. He now creates content for one of the top Valorant organisations and co-streams their matches.',
  },
  theo: {
    id: 'theo',
    user: 'TheoPlays',
    tag: 'Variety & podcasts',
    av: img('avatars/theo'),
    banner: img('banners/theo'),
    bio: 'TheoPlays is a variety streamer and podcast host who mixes IRL travel streams with long conversations about creator life. His weekly podcast is recorded live on his channel every Wednesday.',
  },
  jay: {
    id: 'jay',
    user: 'JayNova',
    tag: 'Events & charity',
    av: img('avatars/jay'),
    banner: img('banners/jay'),
    bio: 'JayNova is the creator behind some of the biggest community meetups and charity streams of the year. His broadcasts blend gaming, live music and big shared moments with chat.',
  },
  lina: {
    id: 'lina',
    user: 'LinaBerg',
    tag: 'Cozy co-op',
    av: img('avatars/lina'),
    banner: img('banners/lina'),
    bio: 'LinaBerg is a Stockholm-based streamer known for cozy co-op games, charity marathons and a calm, community-first style. She runs a weekly late-night gaming club where viewers play alongside her.',
  },
  erik: {
    id: 'erik',
    user: 'ErikLund',
    tag: 'Competitive shooters',
    av: img('avatars/erik'),
    banner: img('banners/erik'),
    bio: 'ErikLund is a competitive shooter player and streamer from Gothenburg, known for clutch plays, long practice sessions and a dry sense of humour that keeps chat coming back.',
  },
};

// Newest first.
export const articles = [
  {
    id: 'm1', sid: 'mira', img: img('articles/m1'), pos: 'center 26%', cat: 'Just Chatting', ago: '2 hours ago', read: '4 min read',
    title: 'MiraVoss Breaks Her Viewer Record at Subathon Finale',
    lead: 'MiraVoss closed out her 30-day subathon with a 412,000-viewer peak, beating her previous record by more than 90,000. The finale ran for eleven hours with surprise guests, a live acoustic set and a final count of 186,000 subs.',
    bold: 'MiraVoss ended her month-long subathon on Sunday night with the biggest broadcast of her career, as chat stayed at full speed through an eleven-hour finale.',
    body: [
      'The stream opened with a recap of the month’s best moments before moving into guest segments with KaiRush and LinaBerg. Viewership climbed through the evening and peaked just after midnight, when Mira revealed she would take a short break before returning with a new weekly format.',
      '“I honestly didn’t think we’d get close to the old number,” she told viewers. “Thirty days is a long time to ask people to show up. You all did it anyway.” The full VOD stays up for two weeks, with highlights posted to her channel throughout.',
    ],
  },
  {
    id: 'k1', sid: 'kai', img: img('articles/k1'), pos: 'center', cat: 'Esports', ago: '3 hours ago', read: '5 min read',
    title: 'KaiRush Signs With Top Valorant Org for 2027',
    lead: 'KaiRush is joining a top-tier Valorant organisation as a content creator and substitute player. The two-year deal keeps him streaming full time while giving him a seat at the team’s bootcamps and international events.',
    bold: 'The signing ends months of speculation that began when KaiRush appeared at the organisation’s training facility during a stream in October.',
    body: [
      'Under the agreement, Kai will produce weekly behind-the-scenes content and co-stream the team’s official matches. He will also be available as a sixth player for online qualifiers.',
      '“I’ve wanted to be closer to the pro scene since I started streaming,” Kai said. “This lets me do both without giving up what my community signed up for.” His first co-stream is set for the season opener in February.',
    ],
  },
  {
    id: 'j1', sid: 'jay', img: img('articles/j1'), pos: 'center', cat: 'Events', ago: '4 hours ago', read: '5 min read',
    title: 'JayNova Sells Out Arena for Live Charity Stream',
    lead: 'JayNova’s first arena event sold out in under twenty minutes. Thirty thousand fans will watch the charity stream in person next month, while the broadcast runs live on his channel at the same time.',
    bold: 'All ticket revenue goes to a children’s hospital foundation, and Jay will match every donation made during the stream.',
    body: [
      'The night will mix creator matches, live music and a closing set from a surprise headliner. Jay says the format grew out of his yearly charity marathon, which outgrew his studio last year.',
      '“I wanted chat to feel what it’s like to be in the same room,” he said. A second date has not been confirmed, but organisers are looking at options for the autumn.',
    ],
  },
  {
    id: 'k2', sid: 'kai', img: img('articles/k2'), pos: 'center 30%', cat: 'Gaming', ago: '5 hours ago', read: '3 min read',
    title: 'KaiRush Reveals Masked Alter Ego for New Horror Series',
    lead: 'KaiRush surprised viewers on Friday by opening his stream in a glowing mask and under a new name. The character will host a weekly horror series, played in the dark with chat voting on every choice.',
    bold: 'The mask stays on for the whole series, and Kai says the character will never break to talk about his regular streams.',
    body: [
      'The first episode ran for four hours and drew more than double his usual Friday audience. Chat polls decided which doors to open, which items to keep and, at one point, whether to restart a save file.',
      'New episodes go live every Friday at 21:00 CET through the end of January, with a finale planned as a 12-hour marathon.',
    ],
  },
  {
    id: 't1', sid: 'theo', img: img('articles/t1'), pos: 'center', cat: 'Podcast', ago: '6 hours ago', read: '4 min read',
    title: 'TheoPlays Trades Daily Variety Streams for a Weekly Podcast',
    lead: 'TheoPlays is stepping back from daily variety streams to launch a weekly long-form podcast. Episodes will be recorded live on his channel every Wednesday, with full versions uploaded the next morning.',
    bold: 'Theo says the change comes after a year of trying to balance six streams a week with editing, sponsorships and family life.',
    body: [
      'Each episode will feature one guest, starting with fellow creators and later bringing in developers and event organisers. Shorter gaming streams will continue on weekends.',
      '“I love streaming, but I want to make one thing I’m really proud of every week,” Theo said. The first guest will be revealed on his socials next Monday.',
    ],
  },
  {
    id: 'l1', sid: 'lina', img: img('articles/l1'), pos: 'center', cat: 'Charity', ago: '8 hours ago', read: '4 min read',
    title: 'LinaBerg Raises $1.2M in 24-Hour Charity Marathon',
    lead: 'LinaBerg’s 24-hour charity marathon raised $1.2 million for mental health organisations. The stream was broadcast from a studio stage and featured more than thirty guests across the day.',
    bold: 'Donations peaked in the final hour, when more than $200,000 came in while Lina read messages from viewers live on stream.',
    body: [
      'The marathon was split into themed blocks, from speedruns and cooking to a late-night talk show where mental health professionals answered questions from chat.',
      '“Every donation came with a message, and I read as many as I could,” Lina said at the close. The money will be split between three organisations chosen by her community.',
    ],
  },
  {
    id: 'e1', sid: 'erik', img: img('articles/e1'), pos: 'center', cat: 'Esports', ago: '10 hours ago', read: '5 min read',
    title: 'ErikLund Wins Streamer Showdown in Final-Round Comeback',
    lead: 'ErikLund won the Streamer Showdown on Saturday after coming back from 0–2 down in the grand final. The win secures his place at the invitational’s winter finals.',
    bold: 'Two maps down and facing elimination, Erik switched to an aggressive style his opponents had not seen all tournament.',
    body: [
      'The last three maps went the distance, with the deciding round won in overtime. Erik’s stream peaked at 140,000 viewers during the final map.',
      '“I stopped playing not to lose and started playing to win,” he said after the match. The winter finals take place in Berlin at the end of January.',
    ],
  },
  {
    id: 'm2', sid: 'mira', img: img('articles/m2'), pos: 'center', cat: 'Setups', ago: '1 day ago', read: '3 min read',
    title: 'Inside MiraVoss’ New White-and-Lilac Stream Room',
    lead: 'After years in a spare bedroom, MiraVoss has moved her stream into a purpose-built studio. The new space swaps RGB clutter for soft white surfaces, lilac accent lighting and a desk built around her microphone.',
    bold: 'The redesign started with one rule from Mira: nothing on camera should compete with chat for attention.',
    body: [
      'The room was planned over three months. Cables run through the desk itself, the lighting is set to a single warm-lilac scene, and a second monitor is now dedicated to chat and alerts.',
      'Mira says the change has already made long streams easier. “It feels calmer to sit in for ten hours,” she said during the room tour, now one of her most-clipped streams this year.',
    ],
  },
  {
    id: 'j2', sid: 'jay', img: img('articles/j2'), pos: 'center', cat: 'Community', ago: '1 day ago', read: '4 min read',
    title: 'JayNova’s First Fan LAN Brings 2,000 Viewers Together',
    lead: 'Two thousand viewers met in person last weekend for JayNova’s first community LAN. The two-day event featured open tournaments, setup competitions and a live broadcast from the main stage.',
    bold: 'Jay played with fans at open stations throughout both days, often joining random matches without announcing himself.',
    body: [
      'Brackets ran across four games, with prizes funded by the community through a channel-points drive in the weeks before the event.',
      'Organisers say the LAN will return next year in a larger venue, with registration opening to subscribers first.',
    ],
  },
  {
    id: 't2', sid: 'theo', img: img('articles/t2'), pos: 'center', cat: 'Milestones', ago: '2 days ago', read: '2 min read',
    title: 'TheoPlays Hits 1 Million Followers After Viral Night-Train Clip',
    lead: 'TheoPlays crossed one million followers this week after a clip from his IRL stream spread across social media. The 40-second moment brought in more than 120,000 new followers in two days.',
    bold: 'Theo marked the milestone with an unplanned celebration stream that ran until four in the morning.',
    body: [
      'The clip, in which Theo gets off a night train at the wrong stop in northern Sweden, has been shared hundreds of thousands of times across short-form platforms.',
      'He thanked longtime viewers on stream and promised a community event in the spring to celebrate properly.',
    ],
  },
  {
    id: 'l2', sid: 'lina', img: img('articles/l2'), pos: 'center', cat: 'Community', ago: '3 days ago', read: '3 min read',
    title: 'LinaBerg Launches a Late-Night Gaming Club for Viewers',
    lead: 'LinaBerg is opening a weekly late-night gaming club where viewers join her in co-op games. Each session starts after her main stream and runs as long as chat wants to keep playing.',
    bold: 'Spots rotate every week so that new viewers get a chance to play alongside regulars.',
    body: [
      'The club starts with cozy co-op titles and will move to community-voted games in the new year. Lina says she wants the sessions to feel like hanging out rather than a show.',
      'Sign-ups open in her Discord every Monday, and the first session is set for Thursday at 23:00 CET.',
    ],
  },
  {
    id: 'e2', sid: 'erik', img: img('articles/e2'), pos: 'center', cat: 'Rumours', ago: '4 days ago', read: '2 min read',
    title: 'ErikLund Teases a Big Announcement After a Week Offline',
    lead: 'ErikLund has been offline for seven days, and his only post so far is a blacked-out image with a date. Fans have spent the week trying to work out what he has planned.',
    bold: 'The date points to next Friday, and Erik’s team has confirmed a stream will go live at 20:00 CET.',
    body: [
      'Theories range from a new team signing to a move abroad. Erik has not answered questions, but on Tuesday he updated his channel trailer with a ten-second countdown.',
      'Streamfluencer will update this story when the announcement goes live.',
    ],
  },
];

const byId = Object.fromEntries(articles.map((a) => [a.id, a]));

export const storyOrder = ['mira', 'kai', 'theo', 'jay', 'lina', 'erik'];
export const breakingIds = ['m1', 'k1', 'j1'];
export const latestIds = ['k2', 't1', 'l1', 'e1', 'm2', 'j2', 't2', 'l2', 'e2'];

/** Article with its streamer attached as `author`, or null if the id is unknown. */
export function getArticle(id) {
  const a = byId[id];
  return a ? { ...a, author: streamers[a.sid] } : null;
}

export function getStreamer(id) {
  return streamers[id] || null;
}

export function articlesBy(sid) {
  return articles.filter((a) => a.sid === sid).map((a) => getArticle(a.id));
}

export const allArticles = () => articles.map((a) => getArticle(a.id));
export const storyStreamers = () => storyOrder.map((id) => streamers[id]);
export const categories = [...new Set(articles.map((a) => a.cat))];
