/**
 * Composer offline unicode emoji pack — bundled catalog + device-local recent.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ CDN sticker invent · ≠ Tor Verified.
 */

import { MESSAGE_REACTION_EMOJI } from "./message-reaction-emoji";

export type OfflineEmojiCategoryId =
  | "recent"
  | "smileys"
  | "animals"
  | "food"
  | "travel"
  | "activities"
  | "objects"
  | "symbols"
  | "flags";

export type OfflineEmojiPackId = "unicode" | "quick" | "recent";

export type OfflineEmojiEntry = Readonly<{
  glyph: string;
  keywords: ReadonlyArray<string>;
  category: Exclude<OfflineEmojiCategoryId, "recent">;
}>;

export type OfflineEmojiCategory = Readonly<{
  id: OfflineEmojiCategoryId;
  label: string;
  icon: string;
}>;

export const OFFLINE_EMOJI_RECENT_STORAGE_KEY = "obscur.composer.offline-emoji.recent.v1";
export const OFFLINE_EMOJI_RECENT_MAX = 32;

export const OFFLINE_EMOJI_CATEGORIES: ReadonlyArray<OfflineEmojiCategory> = [
  { id: "recent", label: "Recent", icon: "🕒" },
  { id: "smileys", label: "Smileys & People", icon: "😀" },
  { id: "animals", label: "Animals & Nature", icon: "🐱" },
  { id: "food", label: "Food & Drink", icon: "🍔" },
  { id: "travel", label: "Travel & Places", icon: "🚗" },
  { id: "activities", label: "Activities", icon: "⚽" },
  { id: "objects", label: "Objects", icon: "💡" },
  { id: "symbols", label: "Symbols", icon: "💯" },
  { id: "flags", label: "Flags", icon: "🚩" },
];

export const OFFLINE_EMOJI_PACKS: ReadonlyArray<Readonly<{
  id: OfflineEmojiPackId;
  label: string;
}>> = [
  { id: "unicode", label: "Unicode" },
  { id: "quick", label: "Quick" },
  { id: "recent", label: "Recent" },
];

const entry = (
  glyph: string,
  category: Exclude<OfflineEmojiCategoryId, "recent">,
  keywords: ReadonlyArray<string>,
): OfflineEmojiEntry => ({ glyph, category, keywords });

/** Bundled offline unicode set — no network. */
export const OFFLINE_UNICODE_EMOJI_CATALOG: ReadonlyArray<OfflineEmojiEntry> = [
  entry("😀", "smileys", ["grin", "smile", "happy"]),
  entry("😃", "smileys", ["smile", "happy"]),
  entry("😄", "smileys", ["smile", "laugh"]),
  entry("😁", "smileys", ["grin", "beam"]),
  entry("😆", "smileys", ["laugh", "xd"]),
  entry("😅", "smileys", ["sweat", "relief"]),
  entry("🤣", "smileys", ["rofl", "laugh"]),
  entry("😂", "smileys", ["joy", "tears", "laugh"]),
  entry("🙂", "smileys", ["smile", "slight"]),
  entry("😉", "smileys", ["wink"]),
  entry("😊", "smileys", ["blush", "smile"]),
  entry("😇", "smileys", ["angel", "innocent"]),
  entry("🥰", "smileys", ["love", "hearts"]),
  entry("😍", "smileys", ["heart", "eyes", "love"]),
  entry("🤩", "smileys", ["star", "struck"]),
  entry("😘", "smileys", ["kiss", "blow"]),
  entry("😗", "smileys", ["kiss"]),
  entry("😚", "smileys", ["kiss", "closed"]),
  entry("😋", "smileys", ["yum", "tasty"]),
  entry("😛", "smileys", ["tongue"]),
  entry("😜", "smileys", ["wink", "tongue"]),
  entry("🤪", "smileys", ["zany", "goofy"]),
  entry("🤨", "smileys", ["raised", "eyebrow"]),
  entry("🧐", "smileys", ["monocle", "think"]),
  entry("🤓", "smileys", ["nerd", "glasses"]),
  entry("😎", "smileys", ["cool", "sunglasses"]),
  entry("🥸", "smileys", ["disguise"]),
  entry("🥳", "smileys", ["party", "celebrate"]),
  entry("😏", "smileys", ["smirk"]),
  entry("😒", "smileys", ["unamused"]),
  entry("😞", "smileys", ["disappointed"]),
  entry("😔", "smileys", ["pensive", "sad"]),
  entry("😟", "smileys", ["worried"]),
  entry("😕", "smileys", ["confused"]),
  entry("🙁", "smileys", ["frown"]),
  entry("☹️", "smileys", ["frown", "sad"]),
  entry("😣", "smileys", ["persevering"]),
  entry("😖", "smileys", ["confounded"]),
  entry("😫", "smileys", ["tired"]),
  entry("😩", "smileys", ["weary"]),
  entry("🥺", "smileys", ["pleading", "puppy"]),
  entry("😢", "smileys", ["cry", "sad"]),
  entry("😭", "smileys", ["sob", "cry"]),
  entry("😤", "smileys", ["huff", "triumph"]),
  entry("😠", "smileys", ["angry"]),
  entry("😡", "smileys", ["rage", "mad"]),
  entry("🤬", "smileys", ["cursing"]),
  entry("🤯", "smileys", ["mindblown", "explode"]),
  entry("😳", "smileys", ["flushed", "embarrassed"]),
  entry("🥵", "smileys", ["hot", "heat"]),
  entry("🥶", "smileys", ["cold", "freeze"]),
  entry("😱", "smileys", ["scream", "fear"]),
  entry("😨", "smileys", ["fearful"]),
  entry("😰", "smileys", ["anxious", "sweat"]),
  entry("😥", "smileys", ["sad", "relieved"]),
  entry("😓", "smileys", ["downcast", "sweat"]),
  entry("🤗", "smileys", ["hug"]),
  entry("🤔", "smileys", ["think", "hmm"]),
  entry("🫡", "smileys", ["salute"]),
  entry("🤫", "smileys", ["shush", "quiet"]),
  entry("🤭", "smileys", ["giggle", "hand"]),
  entry("🥱", "smileys", ["yawn", "tired"]),
  entry("😴", "smileys", ["sleep", "zzz"]),
  entry("🤤", "smileys", ["drool"]),
  entry("😪", "smileys", ["sleepy"]),
  entry("😮", "smileys", ["open", "mouth", "wow"]),
  entry("😯", "smileys", ["hushed"]),
  entry("😲", "smileys", ["astonished"]),
  entry("🤠", "smileys", ["cowboy"]),
  entry("🤡", "smileys", ["clown"]),
  entry("👻", "smileys", ["ghost"]),
  entry("💀", "smileys", ["skull"]),
  entry("☠️", "smileys", ["skull", "crossbones"]),
  entry("👽", "smileys", ["alien"]),
  entry("🤖", "smileys", ["robot"]),
  entry("💩", "smileys", ["poop"]),
  entry("😺", "smileys", ["cat", "smile"]),
  entry("😸", "smileys", ["cat", "grin"]),
  entry("😹", "smileys", ["cat", "joy"]),
  entry("😻", "smileys", ["cat", "heart"]),
  entry("👍", "smileys", ["thumbsup", "yes", "ok"]),
  entry("👎", "smileys", ["thumbsdown", "no"]),
  entry("👏", "smileys", ["clap", "applause"]),
  entry("🙌", "smileys", ["raise", "hands", "hooray"]),
  entry("👐", "smileys", ["open", "hands"]),
  entry("🤝", "smileys", ["handshake", "deal"]),
  entry("🙏", "smileys", ["pray", "thanks", "please"]),
  entry("💪", "smileys", ["muscle", "strong"]),
  entry("✌️", "smileys", ["peace", "victory"]),
  entry("🤞", "smileys", ["fingers", "crossed"]),
  entry("🤟", "smileys", ["love", "you"]),
  entry("🤘", "smileys", ["rock", "horns"]),
  entry("👌", "smileys", ["ok", "okay"]),
  entry("🤌", "smileys", ["pinched", "fingers"]),
  entry("👆", "smileys", ["point", "up"]),
  entry("👇", "smileys", ["point", "down"]),
  entry("👈", "smileys", ["point", "left"]),
  entry("👉", "smileys", ["point", "right"]),
  entry("👋", "smileys", ["wave", "hello", "bye"]),
  entry("🖐️", "smileys", ["hand", "five"]),
  entry("✋", "smileys", ["stop", "hand"]),
  entry("🖖", "smileys", ["vulcan", "spock"]),
  entry("❤️", "smileys", ["heart", "love", "red"]),
  entry("🧡", "smileys", ["heart", "orange"]),
  entry("💛", "smileys", ["heart", "yellow"]),
  entry("💚", "smileys", ["heart", "green"]),
  entry("💙", "smileys", ["heart", "blue"]),
  entry("💜", "smileys", ["heart", "purple"]),
  entry("🖤", "smileys", ["heart", "black"]),
  entry("🤍", "smileys", ["heart", "white"]),
  entry("💔", "smileys", ["broken", "heart"]),
  entry("❣️", "smileys", ["heart", "exclamation"]),
  entry("💕", "smileys", ["two", "hearts"]),
  entry("💞", "smileys", ["revolving", "hearts"]),
  entry("💓", "smileys", ["beating", "heart"]),
  entry("💗", "smileys", ["growing", "heart"]),
  entry("💖", "smileys", ["sparkling", "heart"]),
  entry("💘", "smileys", ["cupid", "heart"]),
  entry("💝", "smileys", ["gift", "heart"]),
  entry("🐶", "animals", ["dog", "puppy"]),
  entry("🐱", "animals", ["cat", "kitten"]),
  entry("🐭", "animals", ["mouse"]),
  entry("🐹", "animals", ["hamster"]),
  entry("🐰", "animals", ["rabbit", "bunny"]),
  entry("🦊", "animals", ["fox"]),
  entry("🐻", "animals", ["bear"]),
  entry("🐼", "animals", ["panda"]),
  entry("🐨", "animals", ["koala"]),
  entry("🐯", "animals", ["tiger"]),
  entry("🦁", "animals", ["lion"]),
  entry("🐮", "animals", ["cow"]),
  entry("🐷", "animals", ["pig"]),
  entry("🐸", "animals", ["frog"]),
  entry("🐵", "animals", ["monkey"]),
  entry("🦄", "animals", ["unicorn"]),
  entry("🐝", "animals", ["bee", "honey"]),
  entry("🐛", "animals", ["bug"]),
  entry("🦋", "animals", ["butterfly"]),
  entry("🐢", "animals", ["turtle"]),
  entry("🐍", "animals", ["snake"]),
  entry("🐙", "animals", ["octopus"]),
  entry("🦑", "animals", ["squid"]),
  entry("🦐", "animals", ["shrimp"]),
  entry("🦞", "animals", ["lobster"]),
  entry("🦀", "animals", ["crab"]),
  entry("🐠", "animals", ["fish", "tropical"]),
  entry("🐟", "animals", ["fish"]),
  entry("🐬", "animals", ["dolphin"]),
  entry("🐳", "animals", ["whale"]),
  entry("🦈", "animals", ["shark"]),
  entry("🐊", "animals", ["crocodile"]),
  entry("🌳", "animals", ["tree", "deciduous"]),
  entry("🌲", "animals", ["tree", "evergreen"]),
  entry("🌵", "animals", ["cactus"]),
  entry("🌸", "animals", ["cherry", "blossom", "flower"]),
  entry("🌺", "animals", ["hibiscus", "flower"]),
  entry("🌻", "animals", ["sunflower"]),
  entry("🌹", "animals", ["rose"]),
  entry("🌷", "animals", ["tulip"]),
  entry("🍀", "animals", ["clover", "luck"]),
  entry("🍁", "animals", ["maple", "leaf"]),
  entry("🌙", "animals", ["moon", "crescent"]),
  entry("⭐", "animals", ["star"]),
  entry("✨", "animals", ["sparkles", "shine"]),
  entry("⚡", "animals", ["zap", "lightning"]),
  entry("🔥", "animals", ["fire", "hot", "lit"]),
  entry("💧", "animals", ["droplet", "water"]),
  entry("🌈", "animals", ["rainbow"]),
  entry("☀️", "animals", ["sun", "sunny"]),
  entry("🌤️", "animals", ["sun", "cloud"]),
  entry("⛅", "animals", ["partly", "cloudy"]),
  entry("🌧️", "animals", ["rain", "cloud"]),
  entry("❄️", "animals", ["snow", "cold"]),
  entry("🍎", "food", ["apple", "red"]),
  entry("🍊", "food", ["orange", "tangerine"]),
  entry("🍋", "food", ["lemon"]),
  entry("🍌", "food", ["banana"]),
  entry("🍉", "food", ["watermelon"]),
  entry("🍇", "food", ["grapes"]),
  entry("🍓", "food", ["strawberry"]),
  entry("🍒", "food", ["cherries"]),
  entry("🍑", "food", ["peach"]),
  entry("🥭", "food", ["mango"]),
  entry("🍍", "food", ["pineapple"]),
  entry("🥥", "food", ["coconut"]),
  entry("🥝", "food", ["kiwi"]),
  entry("🍅", "food", ["tomato"]),
  entry("🥑", "food", ["avocado"]),
  entry("🍆", "food", ["eggplant"]),
  entry("🥔", "food", ["potato"]),
  entry("🥕", "food", ["carrot"]),
  entry("🌽", "food", ["corn"]),
  entry("🥦", "food", ["broccoli"]),
  entry("🍞", "food", ["bread"]),
  entry("🥐", "food", ["croissant"]),
  entry("🥖", "food", ["baguette"]),
  entry("🧀", "food", ["cheese"]),
  entry("🍔", "food", ["burger", "hamburger"]),
  entry("🍟", "food", ["fries"]),
  entry("🍕", "food", ["pizza"]),
  entry("🌭", "food", ["hotdog"]),
  entry("🥪", "food", ["sandwich"]),
  entry("🌮", "food", ["taco"]),
  entry("🌯", "food", ["burrito"]),
  entry("🍣", "food", ["sushi"]),
  entry("🍱", "food", ["bento"]),
  entry("🍜", "food", ["ramen", "noodles"]),
  entry("🍝", "food", ["pasta", "spaghetti"]),
  entry("🍲", "food", ["stew", "pot"]),
  entry("🥗", "food", ["salad"]),
  entry("🍿", "food", ["popcorn"]),
  entry("🍩", "food", ["donut", "doughnut"]),
  entry("🍪", "food", ["cookie"]),
  entry("🎂", "food", ["cake", "birthday"]),
  entry("🧁", "food", ["cupcake"]),
  entry("🍫", "food", ["chocolate"]),
  entry("🍬", "food", ["candy"]),
  entry("🍭", "food", ["lollipop"]),
  entry("🍦", "food", ["icecream", "soft"]),
  entry("🍨", "food", ["icecream"]),
  entry("☕", "food", ["coffee", "tea"]),
  entry("🍵", "food", ["tea", "green"]),
  entry("🧃", "food", ["juice", "box"]),
  entry("🥤", "food", ["cup", "straw"]),
  entry("🍺", "food", ["beer"]),
  entry("🍻", "food", ["cheers", "beers"]),
  entry("🍷", "food", ["wine"]),
  entry("🍸", "food", ["cocktail"]),
  entry("🍹", "food", ["tropical", "drink"]),
  entry("🧋", "food", ["boba", "bubble", "tea"]),
  entry("🚗", "travel", ["car", "auto"]),
  entry("🚕", "travel", ["taxi"]),
  entry("🚌", "travel", ["bus"]),
  entry("🚎", "travel", ["trolleybus"]),
  entry("🏎️", "travel", ["race", "car"]),
  entry("🚓", "travel", ["police", "car"]),
  entry("🚑", "travel", ["ambulance"]),
  entry("🚒", "travel", ["fire", "truck"]),
  entry("🚜", "travel", ["tractor"]),
  entry("🚲", "travel", ["bike", "bicycle"]),
  entry("🛵", "travel", ["scooter"]),
  entry("🏍️", "travel", ["motorcycle"]),
  entry("✈️", "travel", ["plane", "airplane"]),
  entry("🛫", "travel", ["departure", "plane"]),
  entry("🛬", "travel", ["arrival", "plane"]),
  entry("🚀", "travel", ["rocket", "space"]),
  entry("🛸", "travel", ["ufo", "saucer"]),
  entry("🚁", "travel", ["helicopter"]),
  entry("⛵", "travel", ["sailboat", "boat"]),
  entry("🚢", "travel", ["ship"]),
  entry("🚂", "travel", ["train", "steam"]),
  entry("🚆", "travel", ["train"]),
  entry("🚇", "travel", ["metro", "subway"]),
  entry("🏠", "travel", ["house", "home"]),
  entry("🏡", "travel", ["house", "garden"]),
  entry("🏢", "travel", ["office", "building"]),
  entry("🏥", "travel", ["hospital"]),
  entry("🏫", "travel", ["school"]),
  entry("🏰", "travel", ["castle"]),
  entry("🗼", "travel", ["tokyo", "tower"]),
  entry("🗽", "travel", ["statue", "liberty"]),
  entry("⛰️", "travel", ["mountain"]),
  entry("🌋", "travel", ["volcano"]),
  entry("🏕️", "travel", ["camping"]),
  entry("🏖️", "travel", ["beach", "umbrella"]),
  entry("🏝️", "travel", ["island"]),
  entry("🌍", "travel", ["earth", "africa", "europe"]),
  entry("🌎", "travel", ["earth", "americas"]),
  entry("🌏", "travel", ["earth", "asia", "australia"]),
  entry("🗺️", "travel", ["map", "world"]),
  entry("⚽", "activities", ["soccer", "football"]),
  entry("🏀", "activities", ["basketball"]),
  entry("🏈", "activities", ["football", "american"]),
  entry("⚾", "activities", ["baseball"]),
  entry("🎾", "activities", ["tennis"]),
  entry("🏐", "activities", ["volleyball"]),
  entry("🏉", "activities", ["rugby"]),
  entry("🎱", "activities", ["billiards", "pool", "8ball"]),
  entry("🏓", "activities", ["pingpong", "tabletennis"]),
  entry("🏸", "activities", ["badminton"]),
  entry("🥊", "activities", ["boxing"]),
  entry("🥋", "activities", ["martial", "arts"]),
  entry("⛳", "activities", ["golf"]),
  entry("⛸️", "activities", ["ice", "skate"]),
  entry("🎿", "activities", ["ski"]),
  entry("🏂", "activities", ["snowboard"]),
  entry("🏄", "activities", ["surf"]),
  entry("🏊", "activities", ["swim"]),
  entry("🚴", "activities", ["cyclist", "bike"]),
  entry("🏋️", "activities", ["lift", "weights", "gym"]),
  entry("🤸", "activities", ["cartwheel", "gymnastics"]),
  entry("🎮", "activities", ["game", "controller", "video"]),
  entry("🕹️", "activities", ["joystick"]),
  entry("🎲", "activities", ["dice", "game"]),
  entry("♟️", "activities", ["chess"]),
  entry("🎯", "activities", ["dart", "target", "bullseye"]),
  entry("🎳", "activities", ["bowling"]),
  entry("🎻", "activities", ["violin"]),
  entry("🎸", "activities", ["guitar"]),
  entry("🎹", "activities", ["piano", "keyboard"]),
  entry("🎺", "activities", ["trumpet"]),
  entry("🥁", "activities", ["drum"]),
  entry("🎤", "activities", ["mic", "karaoke", "sing"]),
  entry("🎧", "activities", ["headphones", "music"]),
  entry("🎼", "activities", ["score", "music"]),
  entry("🎵", "activities", ["note", "music"]),
  entry("🎶", "activities", ["notes", "music"]),
  entry("🎬", "activities", ["clapper", "movie"]),
  entry("🎨", "activities", ["art", "palette"]),
  entry("🖼️", "activities", ["frame", "picture"]),
  entry("🎭", "activities", ["theater", "masks"]),
  entry("🎪", "activities", ["circus", "tent"]),
  entry("🎟️", "activities", ["ticket"]),
  entry("🎫", "activities", ["ticket"]),
  entry("🏆", "activities", ["trophy", "win"]),
  entry("🥇", "activities", ["gold", "medal", "first"]),
  entry("🥈", "activities", ["silver", "medal"]),
  entry("🥉", "activities", ["bronze", "medal"]),
  entry("🏅", "activities", ["medal"]),
  entry("💡", "objects", ["bulb", "idea", "light"]),
  entry("🔦", "objects", ["flashlight"]),
  entry("🕯️", "objects", ["candle"]),
  entry("📱", "objects", ["phone", "mobile"]),
  entry("💻", "objects", ["laptop", "computer"]),
  entry("🖥️", "objects", ["desktop", "computer"]),
  entry("⌨️", "objects", ["keyboard"]),
  entry("🖱️", "objects", ["mouse"]),
  entry("🖨️", "objects", ["printer"]),
  entry("📷", "objects", ["camera"]),
  entry("📸", "objects", ["camera", "flash"]),
  entry("📹", "objects", ["video", "camera"]),
  entry("🎥", "objects", ["movie", "camera"]),
  entry("📺", "objects", ["tv", "television"]),
  entry("📻", "objects", ["radio"]),
  entry("🎙️", "objects", ["studio", "mic"]),
  entry("⏰", "objects", ["alarm", "clock"]),
  entry("⏱️", "objects", ["stopwatch"]),
  entry("⌚", "objects", ["watch"]),
  entry("🔋", "objects", ["battery"]),
  entry("🔌", "objects", ["plug", "electric"]),
  entry("💎", "objects", ["gem", "diamond"]),
  entry("💰", "objects", ["money", "bag"]),
  entry("💵", "objects", ["dollar", "cash"]),
  entry("💳", "objects", ["card", "credit"]),
  entry("✉️", "objects", ["envelope", "mail", "email"]),
  entry("📧", "objects", ["email"]),
  entry("📦", "objects", ["package", "box"]),
  entry("📫", "objects", ["mailbox"]),
  entry("📝", "objects", ["memo", "note", "write"]),
  entry("📒", "objects", ["ledger", "notebook"]),
  entry("📕", "objects", ["book", "closed"]),
  entry("📖", "objects", ["book", "open"]),
  entry("📚", "objects", ["books"]),
  entry("📌", "objects", ["pin", "pushpin"]),
  entry("📍", "objects", ["pin", "round"]),
  entry("✂️", "objects", ["scissors", "cut"]),
  entry("🔒", "objects", ["lock", "closed"]),
  entry("🔓", "objects", ["unlock", "open"]),
  entry("🔑", "objects", ["key"]),
  entry("🗝️", "objects", ["old", "key"]),
  entry("🔨", "objects", ["hammer"]),
  entry("🛠️", "objects", ["tools", "wrench", "hammer"]),
  entry("🧲", "objects", ["magnet"]),
  entry("🔗", "objects", ["link", "chain"]),
  entry("📎", "objects", ["paperclip", "attach"]),
  entry("📁", "objects", ["folder"]),
  entry("📂", "objects", ["folder", "open"]),
  entry("🗑️", "objects", ["trash", "wastebasket"]),
  entry("🎁", "objects", ["gift", "present"]),
  entry("🎈", "objects", ["balloon"]),
  entry("🎉", "objects", ["party", "tada", "confetti"]),
  entry("🎊", "objects", ["confetti", "ball"]),
  entry("🎀", "objects", ["ribbon", "bow"]),
  entry("💯", "symbols", ["hundred", "perfect", "score"]),
  entry("✅", "symbols", ["check", "done", "yes"]),
  entry("☑️", "symbols", ["ballot", "check"]),
  entry("✔️", "symbols", ["heavy", "check"]),
  entry("❌", "symbols", ["x", "cross", "no"]),
  entry("❎", "symbols", ["cross", "mark", "button"]),
  entry("❗", "symbols", ["exclamation", "bang"]),
  entry("❓", "symbols", ["question"]),
  entry("‼️", "symbols", ["double", "exclamation"]),
  entry("⁉️", "symbols", ["interrobang"]),
  entry("💬", "symbols", ["speech", "bubble", "chat"]),
  entry("💭", "symbols", ["thought", "bubble"]),
  entry("🗯️", "symbols", ["anger", "bubble"]),
  entry("💤", "symbols", ["zzz", "sleep"]),
  entry("💢", "symbols", ["anger"]),
  entry("💥", "symbols", ["collision", "boom"]),
  entry("💦", "symbols", ["sweat", "droplets"]),
  entry("💨", "symbols", ["dash", "wind"]),
  entry("👁️‍🗨️", "symbols", ["eye", "speech"]),
  entry("🔔", "symbols", ["bell", "notify"]),
  entry("🔕", "symbols", ["bell", "off", "mute"]),
  entry("🎵", "symbols", ["music", "note"]),
  entry("🎶", "symbols", ["music", "notes"]),
  entry("➕", "symbols", ["plus", "add"]),
  entry("➖", "symbols", ["minus"]),
  entry("➗", "symbols", ["divide"]),
  entry("✖️", "symbols", ["multiply"]),
  entry("♾️", "symbols", ["infinity"]),
  entry("©️", "symbols", ["copyright"]),
  entry("®️", "symbols", ["registered"]),
  entry("™️", "symbols", ["trademark"]),
  entry("🔴", "symbols", ["red", "circle"]),
  entry("🟠", "symbols", ["orange", "circle"]),
  entry("🟡", "symbols", ["yellow", "circle"]),
  entry("🟢", "symbols", ["green", "circle"]),
  entry("🔵", "symbols", ["blue", "circle"]),
  entry("🟣", "symbols", ["purple", "circle"]),
  entry("⚫", "symbols", ["black", "circle"]),
  entry("⚪", "symbols", ["white", "circle"]),
  entry("⬛", "symbols", ["black", "square"]),
  entry("⬜", "symbols", ["white", "square"]),
  entry("🟧", "symbols", ["orange", "square"]),
  entry("🟨", "symbols", ["yellow", "square"]),
  entry("🟩", "symbols", ["green", "square"]),
  entry("🟦", "symbols", ["blue", "square"]),
  entry("🟪", "symbols", ["purple", "square"]),
  entry("🟥", "symbols", ["red", "square"]),
  entry("🏳️", "flags", ["white", "flag"]),
  entry("🏴", "flags", ["black", "flag"]),
  entry("🏁", "flags", ["checkered", "flag", "race"]),
  entry("🚩", "flags", ["triangular", "flag", "red"]),
  entry("🏳️‍🌈", "flags", ["rainbow", "pride", "flag"]),
  entry("🏳️‍⚧️", "flags", ["transgender", "flag"]),
  entry("🏴‍☠️", "flags", ["pirate", "flag"]),
  entry("🇺🇸", "flags", ["usa", "united", "states"]),
  entry("🇬🇧", "flags", ["uk", "britain", "england"]),
  entry("🇨🇦", "flags", ["canada"]),
  entry("🇫🇷", "flags", ["france"]),
  entry("🇩🇪", "flags", ["germany"]),
  entry("🇪🇸", "flags", ["spain"]),
  entry("🇮🇹", "flags", ["italy"]),
  entry("🇯🇵", "flags", ["japan"]),
  entry("🇰🇷", "flags", ["korea", "south"]),
  entry("🇨🇳", "flags", ["china"]),
  entry("🇮🇳", "flags", ["india"]),
  entry("🇧🇷", "flags", ["brazil"]),
  entry("🇲🇽", "flags", ["mexico"]),
  entry("🇦🇺", "flags", ["australia"]),
  entry("🇳🇿", "flags", ["zealand", "new"]),
];

export const OFFLINE_QUICK_EMOJI_ENTRIES: ReadonlyArray<OfflineEmojiEntry> = (
  MESSAGE_REACTION_EMOJI.map((glyph) => entry(glyph, "smileys", ["quick", "reaction"]))
);

const normalizeQuery = (query: string): string => query.trim().toLowerCase();

export const filterOfflineEmojiCatalog = (
  catalog: ReadonlyArray<OfflineEmojiEntry>,
  query: string,
): ReadonlyArray<OfflineEmojiEntry> => {
  const needle = normalizeQuery(query);
  if (!needle) {
    return catalog;
  }
  return catalog.filter((row) => (
    row.glyph.includes(needle)
    || row.keywords.some((word) => word.includes(needle))
    || row.category.includes(needle)
  ));
};

export const listOfflineEmojiByCategory = (
  category: OfflineEmojiCategoryId,
  recentGlyphs: ReadonlyArray<string>,
): ReadonlyArray<OfflineEmojiEntry> => {
  if (category === "recent") {
    const byGlyph = new Map(OFFLINE_UNICODE_EMOJI_CATALOG.map((row) => [row.glyph, row]));
    return recentGlyphs.flatMap((glyph) => {
      const hit = byGlyph.get(glyph);
      if (hit) {
        return [hit];
      }
      return [entry(glyph, "smileys", ["recent"])];
    });
  }
  return OFFLINE_UNICODE_EMOJI_CATALOG.filter((row) => row.category === category);
};

export const readOfflineEmojiRecent = (
  storage: Pick<Storage, "getItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
): ReadonlyArray<string> => {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(OFFLINE_EMOJI_RECENT_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((row): row is string => typeof row === "string" && row.length > 0)
      .slice(0, OFFLINE_EMOJI_RECENT_MAX);
  } catch {
    return [];
  }
};

export const pushOfflineEmojiRecent = (
  glyph: string,
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
): ReadonlyArray<string> => {
  if (!glyph) {
    return readOfflineEmojiRecent(storage);
  }
  const prev = readOfflineEmojiRecent(storage).filter((row) => row !== glyph);
  const next = [glyph, ...prev].slice(0, OFFLINE_EMOJI_RECENT_MAX);
  if (storage) {
    try {
      storage.setItem(OFFLINE_EMOJI_RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Device storage full / blocked — keep in-memory result only.
    }
  }
  return next;
};
