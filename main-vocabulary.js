// Published curriculum overlay. Source: content/packs/unit-4-hobbies.json.
// Explicitly generated from that pack; the regression test enforces equality.
// This is read-only curriculum, never a Firestore or local-storage mutation.
export const PUBLISHED_CATEGORY = Object.freeze({id:"unit-4-hobbies",name:"Unit 4 취미",emoji:"🎨",base:true});
export const PUBLISHED_WORDS = Object.freeze([
  {
    "id": "unit4-hobbies-knit",
    "word": "knit",
    "meaning": "뜨개질하다",
    "emoji": "🧶",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-embroidery",
    "word": "embroidery",
    "meaning": "자수",
    "emoji": "🪡",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-chess",
    "word": "chess",
    "meaning": "체스",
    "emoji": "♟️",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-board-game",
    "word": "board game",
    "meaning": "보드 게임",
    "emoji": "🎲",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-draw",
    "word": "draw",
    "meaning": "그리다",
    "emoji": "🎨",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-build-models",
    "word": "build models",
    "meaning": "모형을 조립하다",
    "emoji": "🛠️",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-card-game",
    "word": "card game",
    "meaning": "카드 게임",
    "emoji": "🃏",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-computer-game",
    "word": "computer game",
    "meaning": "컴퓨터 게임",
    "emoji": "🎮",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-puzzle",
    "word": "puzzle",
    "meaning": "퍼즐",
    "emoji": "🧩",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-listen-to-music",
    "word": "listen to music",
    "meaning": "음악을 듣다",
    "emoji": "🎧",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-play-sports",
    "word": "play sports",
    "meaning": "운동을 하다",
    "emoji": "⚽",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-sing",
    "word": "sing",
    "meaning": "노래하다",
    "emoji": "🎤",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-watch-tv",
    "word": "watch tv",
    "meaning": "텔레비전을 보다",
    "emoji": "📺",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-go-see-a-movie",
    "word": "go see a movie",
    "meaning": "영화를 보러 가다",
    "emoji": "🎬",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-read-books",
    "word": "read books",
    "meaning": "책을 읽다",
    "emoji": "📚",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-play-with-dolls",
    "word": "play with dolls",
    "meaning": "인형을 가지고 놀다",
    "emoji": "🧸",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-photograph",
    "word": "photograph",
    "meaning": "사진",
    "emoji": "📷",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-surf-the-internet",
    "word": "surf the internet",
    "meaning": "인터넷 검색을 하다",
    "emoji": "💻",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-shopping",
    "word": "shopping",
    "meaning": "쇼핑",
    "emoji": "🛍️",
    "categoryId": "unit-4-hobbies",
    "base": true
  },
  {
    "id": "unit4-hobbies-collect-miniature-cars",
    "word": "collect miniature cars",
    "meaning": "모형 자동차를 수집하다",
    "emoji": "🚗",
    "categoryId": "unit-4-hobbies",
    "base": true
  }
].map(Object.freeze));
const wordIds = new Set(PUBLISHED_WORDS.map(w=>w.id));
// Preserve existing alphabetical order for other vocabulary; Unit 4 follows
// the textbook's left column top-to-bottom, then right column top-to-bottom.
export function orderPublishedWords(words) {
  const byId = new Map(words.map(w=>[w.id,w]));
  return [
    ...words.filter(w=>!wordIds.has(w.id)).sort((a,b)=>a.word.localeCompare(b.word)),
    ...PUBLISHED_WORDS.flatMap(w=>byId.has(w.id)?[byId.get(w.id)]:[])
  ];
}
export const isPublishedWord = id => wordIds.has(id);
export const isPublishedCategory = id => id === PUBLISHED_CATEGORY.id;
export function withPublishedVocabulary(categories, words, demo = false) {
  if (demo) return {categories,words};
  const cats = new Map(categories.map(c=>[c.id,c]));
  const items = new Map(words.map(w=>[w.id,w]));
  cats.set(PUBLISHED_CATEGORY.id,{...PUBLISHED_CATEGORY});
  for(const w of PUBLISHED_WORDS) items.set(w.id,{...w});
  return {categories:[...cats.values()],words:orderPublishedWords([...items.values()])};
}

// The main shell reads a storage envelope that intentionally excludes base
// curriculum. Add the same read-only overlay without writing to storage.
export function withPublishedEnvelope(raw, demo = false) {
  const envelope = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  if (demo) return envelope;
  const categories = Array.isArray(envelope.categories) ? envelope.categories.filter(c => c?.id) : [];
  const words = Array.isArray(envelope.words) ? envelope.words.filter(w => w?.id) : [];
  return {...envelope,...withPublishedVocabulary(categories,words)};
}
export function prioritizePublishedCategory(categories) {
  return [...categories.filter(c=>isPublishedCategory(c.id)),...categories.filter(c=>!isPublishedCategory(c.id))];
}
