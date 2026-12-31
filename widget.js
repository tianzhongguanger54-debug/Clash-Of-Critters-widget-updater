// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: light-brown; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-gray; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: cyan; icon-glyph: sf:wand.and.stars;

// =====================================================
// Clash Of Critters v2.5.1
// =====================================================

// ★GitHubのconfig.jsonで「Raw」を押して開いたURLをここに貼る(空欄なら配信なし)
const CONFIG_URL = "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/config.json";

const SITE = "https://monsaba.com";
const HOME = SITE + "/";
const ZUKAN = SITE + "/wiki/zukan";
const TOOLS = SITE + "/tools/";
const GUIDE = SITE + "/wiki/";
const EVENTS = SITE + "/wiki/guide";
const CALCULATOR = SITE + "/tools/pinball-planner";

// =====================================================
// 時間帯・日時テスト設定
// =====================================================
const TEST_TIME_BAND = null;// morning / day / evening / night / midnight
const TEST_DATE = null;           // 例: "2026-12-20"
const TEST_CLOCK_TIME = null;   // null = 実際の時刻

function getTestNow() {
  const now = new Date();

  if (TEST_DATE) {
    const [y, m, d] = TEST_DATE.split("-").map(Number);
    now.setFullYear(y, m - 1, d);
  }

  if (TEST_CLOCK_TIME) {
    const [h, m] = TEST_CLOCK_TIME.split(":").map(Number);
    now.setHours(h, m, 0, 0);
  }

  return now;
}

function getThemeHour() {
  if (TEST_TIME_BAND === "morning") return 7;
  if (TEST_TIME_BAND === "day") return 12;
  if (TEST_TIME_BAND === "evening") return 17;
  if (TEST_TIME_BAND === "night") return 21;
  if (TEST_TIME_BAND === "midnight") return 3;
  return getTestNow().getHours();
}

// =====================================================
// ウィジェットサイズ
// =====================================================
const FORCE_WIDGET_SIZE = null;
const REF_W = 375;
const REF_H = 400;
const IPAD_W = 362;
const IPAD_H = 342;

function getWidgetSize() {
  if (FORCE_WIDGET_SIZE) return FORCE_WIDGET_SIZE;
  if (!Device.isPad()) return { w: REF_W, h: REF_H };
  return { w: IPAD_W, h: IPAD_H };
}

const WS = getWidgetSize();
const SX = WS.w / REF_W;
const SY = WS.h / REF_H;
const SF = Math.min(SX, SY);
const X = n => Math.round(n * SX);
const Y = n => Math.round(n * SY);
const F = n => Math.max(5, Math.round(n * SF * 10) / 10);

const CW = X(334);
const TILE_W = X(106);
const LINK_W = X(54);

// =====================================================
// 画像URL
// =====================================================
const ZOMBIE_RUSH_IMAGE_URL =
  "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/023C97CD-6D6C-40E9-9491-3AFAC2071C47.png";

const BUFF_IMAGE_URL =
  "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5760.png";

const TATARI_BACKGROUND_URLS = {
  morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5776.png",
  day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5779.png",
  evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5780.png",
  night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5775.png",
  midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/IMG_5781.jpeg"
};

// =====================================================
// ファイル管理
// =====================================================
const fm = FileManager.local();
const DOCS = fm.documentsDirectory();

const CACHE = fm.joinPath(DOCS, "TatariCache");
const BG = fm.joinPath(DOCS, "TatariBackgrounds");

const SETTINGS_PATH = fm.joinPath(DOCS, "TatariSettings.json");
const SELECTED_PATH = fm.joinPath(DOCS, "TatariSelected.json");
const PICK_PATH = fm.joinPath(DOCS, "TatariPick.json");

if (!fm.fileExists(CACHE)) fm.createDirectory(CACHE);
if (!fm.fileExists(BG)) fm.createDirectory(BG);

// =====================================================
// 初期メッセージ
// =====================================================
const DEFAULT_MESSAGES = {
  morning: [
    "おはよう！今日も頑張ろう！",
    "朝ごはんは食べた？",
    "今日もいいことあるかな？",
    "新しい一日の始まりだ！",
    "朝の空気って気持ちいいね！"
  ],
  day: [
    "お昼休みだ〜！",
    "ちょっとひと休み♪",
    "おいしいもの食べたいな！",
    "午後も頑張ろう！",
    "今日は何して遊ぶ？"
  ],
  evening: [
    "今日もお疲れさま！",
    "夕焼けがきれいだね",
    "そろそろキャンプの時間！",
    "のんびり過ごそう♪",
    "今日も一日ありがとう！"
  ],
  night: [
    "今夜も楽しもう！",
    "みんなでキャンプ！",
    "夜はこれからだよ！",
    "焚き火を囲もう♪",
    "今日の冒険はどうだった？"
  ],
  midnight: [
    "そろそろ寝る時間だよ",
    "いい夢を見てね♪",
    "夜更かししすぎないでね",
    "静かな夜だね……",
    "明日も一緒に遊ぼうね！"
  ]
};

// =====================================================
// 初期ショートカット
// =====================================================
const SHORTCUT_OPTIONS = {
  "図鑑": ZUKAN,
  "ツール": TOOLS,
  "攻略": GUIDE,
  "イベント": EVENTS,
  "計算": CALCULATOR
};

function makeDefaultShortcuts() {
  return [
    {
      id: "builtin-game",
      name: "ゲーム",
      url: "clashgame://menu",
      icon: "🎮",
      visible: false
    },
    {
      id: "builtin-zukan",
      name: "図鑑",
      url: ZUKAN,
      icon: "📖",
      visible: true
    },
    {
      id: "builtin-tools",
      name: "ツール",
      url: TOOLS,
      icon: "🧰",
      visible: true
    },
    {
      id: "builtin-guide",
      name: "攻略",
      url: GUIDE,
      icon: "🗺️",
      visible: true
    },
    {
      id: "builtin-events",
      name: "イベント",
      url: EVENTS,
      icon: "📅",
      visible: false
    },
    {
      id: "builtin-calculator",
      name: "計算",
      url: CALCULATOR,
      icon: "🧮",
      visible: false
    }
  ];
}

// =====================================================
// 背景設定
// =====================================================
const ATTRIBUTE_BACKGROUND_URLS = {
  "火": {
    morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/09659CF9-490C-4F19-ADA6-1C4D6763D5EA.jpeg",
    day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/3703E71C-2DCC-4F74-AE99-E9F9AFEDA380.jpeg",
    evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/C80EB9A6-0146-40AF-8B4A-97710B703558.jpeg",
    night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/683479ED-C3EA-4B11-9F00-E153A11F9358.jpeg",
    midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/85B55046-7A23-489B-9CA2-069931663A8E.jpeg"
  },
  "水": {
    morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/95F0AA1B-DA75-4BA2-9664-444BEA5C548F.jpeg",
    day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/5A80778A-0F95-47AA-AAD0-749B62871A89.jpeg",
    evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/2EAB8165-D430-4743-B3E7-259676D1B265.jpeg",
    night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/52CC8050-36DC-4024-8B2E-F733116710C5.jpeg",
    midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/91B4414C-7F3D-449C-BA2C-C7436985293A.jpeg"
  },
  "草": {
    morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/392DBD16-C897-45EB-B609-1A0E86854186.jpeg",
    day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/0C09C9A1-D529-4D14-85BA-35BE2890D280.jpeg",
    evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/99575FF6-C0AC-4DB2-9542-8B6127ED7034.jpeg",
    night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/EED8D4FE-76E0-4C3D-8AA2-2698C9AAFC4A.jpeg",
    midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/146ED54A-901B-4141-A49E-50BBD76F4B93.jpeg"
  },
  "岩": {
    morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/AA9337B6-4F55-4F1D-8BF3-1B7C575B0564.jpeg",
    day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/7B207C36-7F2A-40EC-BA06-3B690420E138.jpeg",
    evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/B2A8206E-15B2-44A8-BE19-A05FBCA87EC0.jpeg",
    night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/C9676A94-BC21-4C1F-ABB6-98EE1C13D2C9.jpeg",
    midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/0F30416A-58A2-4C8E-9021-9C71830CA7D7.jpeg"
  },
  "雷": {
    morning: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/C3B96762-34F2-439E-8BBA-6FCE74F7EFA5.jpeg",
    day: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/0BEAF308-4DD8-4017-8009-94FCE69B1AEE.jpeg",
    evening: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/FED4473A-A056-4AE3-9A7A-0D4D99BA8EF3.jpeg",
    night: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/7D12A05D-3435-4E90-AD14-2D3C2EB4B369.jpeg",
    midnight: "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/images/BAF7DA71-4A2C-4577-BFFA-0F1444348148.jpeg"
  }
};

const ATTRIBUTE_THEME_NAMES = {
  "火": "灼熱の溶岩湖",
  "水": "潮騒のビーチ",
  "草": "木漏れ日草原",
  "岩": "琥珀色の荒野",
  "雷": "陽だまり雲海"
};

// =====================================================
// 共通データ処理
// =====================================================
function cloneObject(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeMessages(raw) {
  const result = {};

  for (const key of Object.keys(DEFAULT_MESSAGES)) {
    result[key] =
      Array.isArray(raw?.[key])
        ? raw[key].filter(x => typeof x === "string")
        : cloneObject(DEFAULT_MESSAGES[key]);
  }

  return result;
}

function normalizeShortcuts(raw) {
  const defaults = makeDefaultShortcuts();

  if (!Array.isArray(raw)) return defaults;

  if (raw.every(x => typeof x === "string")) {
    const converted = raw
      .map(name => {
        const url = SHORTCUT_OPTIONS[name];
        if (!url) return null;

        const base = defaults.find(x => x.name === name);

        return {
          id: base ? base.id : "legacy-" + name,
          name,
          url,
          icon: base ? base.icon : "🔗",
          visible: true
        };
      })
      .filter(Boolean);

    for (const item of defaults) {
      if (!converted.some(x => x.url === item.url)) {
        converted.push({ ...item, visible: false });
      }
    }

    return converted;
  }

  // 以前の保存データにも「ゲーム」を追加する
  if (!raw.some(x => x && x.id === "builtin-game")) {
    raw = raw.concat(defaults.find(x => x.id === "builtin-game"));
  }

  return raw
    .filter(x => x && typeof x === "object")
    .map((x, i) => ({
      id: String(x.id || ("shortcut-" + i)),
      name: String(x.name || "ショートカット"),
      url: String(x.url || SITE),
      icon: String(x.icon || "🔗"),
      visible: !!x.visible
    }));
}

// =====================================================
// 追加デザイン
// =====================================================
function normalizeThemes(raw) {
  if (!Array.isArray(raw)) return [];
  const hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d;

  return raw.filter(x => x && typeof x === "object").map((x, i) => ({
    id: String(x.id || "theme-" + i),
    name: String(x.name || "追加デザイン"),
    color1: hex(x.color1, "#d5f0f1"),
    color2: hex(x.color2, hex(x.color1, "#cde8d7")),
    imageURL: String(x.imageURL || "").trim(),
    textColor: hex(x.textColor, ""),
    tatari: Array.isArray(x.tatari) ? x.tatari.map(String) : [],
    // 反映する体数(例: [1, 2])。空なら「選んだ数と4の小さい方」
    counts: Array.isArray(x.counts)
      ? [...new Set(x.counts.map(Number))].filter(n => [1, 2, 3, 4].includes(n))
      : []
  }));
}

// 更新のお知らせ
const APP_VERSION = "2.5.0";
let UPDATE = null;

function hasUpdate() {
  return !!(UPDATE && UPDATE.version && UPDATE.url &&
    String(UPDATE.version).localeCompare(APP_VERSION, undefined, { numeric: true }) > 0);
}

function addUpdateArea(widget) {
  const outer = widget.addStack();
  outer.addSpacer();
  const box = outer.addStack();
  box.size = new Size(CW, Y(155));
  box.centerAlignContent();
  box.cornerRadius = 14;
  box.backgroundColor = new Color("#E65B28");
  box.url = URLScheme.forRunningScript() + "?mode=update";
  box.addSpacer();
  addText(box, "更新してください！\nここをタップ", F(20), "#FFFFFF", true).centerAlignText();
  box.addSpacer();
  outer.addSpacer();
}

async function runUpdate() {
  await loadRemoteThemes();
  const a = new Alert();
  a.title = hasUpdate() ? "バージョン " + UPDATE.version + " があります" : "最新です";
  if (hasUpdate()) a.addAction("更新する");
  a.addCancelAction("閉じる");
  if (await a.presentAlert() !== 0 || !hasUpdate()) return;

  const code = await getPage(UPDATE.url);
  if (!code.includes('const APP_VERSION = "' + UPDATE.version + '"') ||
      !code.includes("createWidget")) {
    throw new Error("更新データが正しくありません");
  }
  const files = module.filename.includes("Mobile Documents")
    ? FileManager.iCloud() : FileManager.local();
  fm.writeString(fm.joinPath(DOCS, "widget-backup.txt"), files.readString(module.filename));
  files.writeString(module.filename, code);

  const done = new Alert();
  done.message = "更新しました。もう一度開いてください";
  done.addAction("OK");
  await done.presentAlert();
}

// 配信デザイン(取得できなければ前回の内容を使う)
let REMOTE_THEMES = [];
let REMOTE_TILES = [];

function customTiles(raw) {
  return (Array.isArray(raw) ? raw : [])
    .filter(x => x && ["cycle", "countdown", "text"].includes(x.type))
    .map((x, i) => ({ ...x, id: String(x.id || "tile-" + i) }));
}

async function loadRemoteThemes() {
  if (!CONFIG_URL) return;
  const path = fm.joinPath(CACHE, "config.json");

  try {
    const text = await getPage(CONFIG_URL);
    const data = JSON.parse(text);
    if (!Array.isArray(data.themes)) throw new Error("themesがありません");
    REMOTE_THEMES = normalizeThemes(data.themes);
    REMOTE_TILES = customTiles(data.tiles);
    UPDATE = data.update || null;
    fm.writeString(path, text);
  } catch (e) {
    console.log("配信デザインの取得失敗: " + e);
    if (fm.fileExists(path)) {
      const saved = JSON.parse(fm.readString(path));
      REMOTE_THEMES = normalizeThemes(saved.themes);
      REMOTE_TILES = customTiles(saved.tiles);
      UPDATE = saved.update || null;
    }
  }
}

// 4体のうち条件のタタリが出た数が、選んだ体数に含まれれば反映
// 優先順: 使用者のデザイン → GitHubのデザイン(なければ属性・通常)
// 使用者のデザインもGitHubのデザインも、一覧で上にあるものを優先
function findCustomTheme(four) {
  const hits = t => four.filter(f =>
    t.tatari.includes(f.id + "?") ||
    t.tatari.includes(f.id + (f.mark || ""))
  ).length;

  const counts = t => {
    const max = Math.min(new Set(t.tatari.map(k => k.replace(/([*?]|#\d+)$/, ""))).size, 4);
    const valid = (t.counts || []).filter(n => n <= max);
    return valid.length ? valid : [max];
  };

  const matches = t => t.tatari.length && counts(t).includes(hits(t));
  const local = USER_SETTINGS.themes || [];
  const remote = REMOTE_THEMES.filter(r => !local.some(l => l.id === r.id));

  return local.find(matches) || remote.find(matches) || null;
}

function mixColor(a, b, rate) {
  const part = (c, i) => parseInt(c.slice(i, i + 2), 16);

  return "#" + [1, 3, 5].map(i =>
    Math.round(part(a, i) * (1 - rate) + part(b, i) * rate)
      .toString(16).padStart(2, "0")
  ).join("");
}

// 背景色の明るさから文字やカードの色を自動で決める
function buildCustomTheme(c) {
  const mid = mixColor(c.color1, c.color2, 0.5);
  const [r, g, b] = [1, 3, 5].map(i => parseInt(mid.slice(i, i + 2), 16));
  const dark = r * 0.299 + g * 0.587 + b * 0.114 < 140;
  const base = dark ? "#000000" : "#ffffff";
  const card = [
    mixColor(c.color1, base, 0.35),
    mixColor(c.color2, base, 0.35)
  ];

  return {
    name: c.name,
    campName: c.name,
    text: c.textColor || (dark ? "#FFFFFF" : "#30344D"),
    sub: c.textColor || (dark ? "#E0E0F0" : "#555A70"),
    border: mixColor(mid, dark ? "#ffffff" : "#000000", 0.3),
    badge: mixColor(mid, "#000000", 0.35),
    widget: [c.color1, c.color2],
    cards: [card, card, card, card, card, card]
  };
}

// 選んだタイルのid(最大6個)
const TILE_TYPES = ["main", "paid", "rush", "buff", "boss", "next", "news"];

function normalizeTiles(raw) {
  if (!Array.isArray(raw)) return TILE_TYPES.slice(0, 6);
  return [...new Set(raw.map(String))].slice(0, 6);
}

function loadSettings() {
  try {
    if (fm.fileExists(SETTINGS_PATH)) {
      const saved = JSON.parse(fm.readString(SETTINGS_PATH));

      return {
        messages: normalizeMessages(saved.messages),
        shortcuts: normalizeShortcuts(saved.shortcuts),
        themes: normalizeThemes(saved.themes),
        tiles: normalizeTiles(saved.tiles),
        myTiles: customTiles(saved.myTiles)
      };
    }
  } catch (e) {
    console.log("設定読み込みエラー: " + e);
  }

  return {
    messages: cloneObject(DEFAULT_MESSAGES),
    shortcuts: makeDefaultShortcuts(),
    themes: [],
    tiles: normalizeTiles()
  };
}

function saveSettings(settings) {
  const safe = {
    messages: normalizeMessages(settings.messages),
    shortcuts: normalizeShortcuts(settings.shortcuts),
    themes: normalizeThemes(settings.themes),
    tiles: normalizeTiles(settings.tiles),
    myTiles: customTiles(settings.myTiles)
  };

  fm.writeString(SETTINGS_PATH, JSON.stringify(safe));
  USER_SETTINGS = safe;
}

function loadSelected() {
  try {
    if (!fm.fileExists(SELECTED_PATH)) return [];

    const data = JSON.parse(fm.readString(SELECTED_PATH));
    return Array.isArray(data) ? data.slice(0, 4) : [];
  } catch (e) {
    return [];
  }
}

function saveSelected(ids) {
  fm.writeString(
    SELECTED_PATH,
    JSON.stringify(ids.slice(0, 4))
  );
}

let USER_SETTINGS = loadSettings();

// =====================================================
// 時間帯別テーマ
// =====================================================
function getTheme() {
  const h = getThemeHour();

  if (h >= 6 && h < 10) return {
    name: "朝",
    campName: "☕️ 朝のキャンプ",
    text: "#493C52",
    sub: "#66566B",
    border: "#F2B9A6",
    badge: "#D9AFAF",
    widget: ["#FCE5D6", "#E8DDF5"],
    cards: [
      ["#FFF2E6", "#F7D8D2"], ["#F8E9F4", "#E8DDF5"],
      ["#FFF0D8", "#F5D8C7"], ["#EDE5F8", "#F8E2E8"],
      ["#E4F3F2", "#CDE8E5"], ["#FCE9D8", "#F2D0B8"]
    ]
  };

  if (h >= 10 && h < 16) return {
    name: "昼",
    campName: "🍽 昼のキャンプ",
    text: "#263F4C",
    sub: "#526C73",
    border: "#9DD8D0",
    badge: "#83BDB5",
    widget: ["#D5F0F1", "#CDE8D7"],
    cards: [
      ["#E5F7F8", "#CDEBEA"], ["#E4F5E9", "#CBE7D6"],
      ["#E4EFFB", "#D4E9F0"], ["#E7F4E8", "#D6EADB"],
      ["#F9EBD8", "#F0D9B9"], ["#F2E4F6", "#E2D2ED"]
    ]
  };

  if (h >= 16 && h < 19) return {
    name: "夕",
    campName: "🏕 夕のキャンプ",
    text: "#513B4B",
    sub: "#765766",
    border: "#E9A18F",
    badge: "#C98572",
    widget: ["#F5C7A8", "#D9B9DC"],
    cards: [
      ["#FFE0C8", "#F3C2B5"], ["#F6D7DC", "#DCC6E8"],
      ["#FFE1C2", "#E9C5D5"], ["#E8D4ED", "#F5C9BC"],
      ["#D9E9E7", "#C5DCD9"], ["#F6E1C9", "#EAC8B9"]
    ]
  };

  if (h >= 19 && h < 24) return {
    name: "夜",
    campName: "🎉 夜のキャンプ",
    text: "#FFFFFF",
    sub: "#D9D7F0",
    border: "#887DC5",
    badge: "#514477",
    widget: ["#20264D", "#392C60"],
    cards: [
      ["#343B70", "#514477"], ["#3A416F", "#51416C"],
      ["#354C70", "#493D69"], ["#493D70", "#653E69"],
      ["#31565C", "#3E6468"], ["#62445D", "#754B62"]
    ]
  };

  return {
    name: "深夜",
    campName: "💤 深夜のキャンプ",
    text: "#E8ECFF",
    sub: "#AEBBE8",
    border: "#53649B",
    badge: "#29345F",
    widget: ["#0B1028", "#171D3D"],
    cards: [
      ["#202B50", "#29345F"], ["#252B4D", "#34345E"],
      ["#1D3652", "#294365"], ["#30294F", "#44335F"],
      ["#1C414B", "#28535A"], ["#40304F", "#55375E"]
    ]
  };
}

const ATTRIBUTE_PALETTES = {
  "火": {
    morning: { text: "#56352F", sub: "#795044", border: "#D98B62", widget: ["#F8D9B8", "#F4B982"], badge: "#D98759", cards: [["#FFE8D0","#F7CBA7"], ["#F9DCC7","#EFB89B"], ["#FFF0D5","#F4D0A0"], ["#F5D9C2","#E9B18C"], ["#F8E4D4","#E8C0A5"], ["#FCEBD9","#F1C7A1"]] },
    day: { text: "#4D3028", sub: "#765043", border: "#D47B42", widget: ["#F6D0A0", "#EBA45F"], badge: "#C96D36", cards: [["#FFE5BD","#F7BC7C"], ["#F9D5A6","#EFA66C"], ["#FFF0D0","#F3C58D"], ["#F6D9B5","#E9A978"], ["#F9E1C1","#E9B98A"], ["#FBEAD0","#E8B17A"]] },
    evening: { text: "#4B2E2B", sub: "#76504A", border: "#C86D4E", widget: ["#EFC1A5", "#D98461"], badge: "#B85B45", cards: [["#F9D0B5","#E9A07D"], ["#F4C1B1","#D98270"], ["#FBE0BD","#E9A66F"], ["#EBC0B1","#D98C83"], ["#F2D5C2","#DFA58C"], ["#F6D7B8","#D98B61"]] },
    night: { text: "#FFF0E5", sub: "#E9B9A3", border: "#A94E3F", widget: ["#482A32", "#67313A"], badge: "#9B4B3B", cards: [["#754047","#9B5144"], ["#653A45","#8A4B4B"], ["#744334","#A45A3E"], ["#583747","#82455A"], ["#4A5554","#55766B"], ["#75433B","#A65A43"]] },
    midnight: { text: "#F4E8E3", sub: "#C9A9A3", border: "#744B50", widget: ["#201D2D", "#392635"], badge: "#684047", cards: [["#352A3B","#59404A"], ["#3C2B3B","#64404A"], ["#45313A","#70483F"], ["#302B43","#51405A"], ["#263D42","#3C5B58"], ["#4C303A","#75434A"]] }
  },
  "水": {
    morning: { text: "#294B5A", sub: "#557C86", border: "#83B9C2", widget: ["#D7F0F0", "#8FCBD0"], badge: "#5D9EAC", cards: [["#E4F7F5","#B9E2E2"], ["#D9F0F4","#A9D7E2"], ["#E9F5F7","#C2E2EA"], ["#D7ECEB","#A9D4D5"], ["#E4F4EF","#B9DED3"], ["#E5F0F8","#B8D4E8"]] },
    day: { text: "#214653", sub: "#4B7180", border: "#56A8B5", widget: ["#BDE8E8", "#61B9C3"], badge: "#398B9C", cards: [["#D7F5F2","#A3DCD9"], ["#D2EFF5","#9DD2E2"], ["#E1F4F8","#B6DDE8"], ["#D4F0E8","#A6D8C9"], ["#E4F2F2","#BBDDDD"], ["#D9EAF4","#AFCFE4"]] },
    evening: { text: "#344B5B", sub: "#617D89", border: "#699AA5", widget: ["#C6DDE2", "#7EADB8"], badge: "#527E91", cards: [["#DCECF0","#B1D0D9"], ["#D8E7F1","#B1C9DD"], ["#E7E9F1","#C9CDE0"], ["#D4E8E8","#A9D0D0"], ["#DCEDE7","#B7D8CD"], ["#E5E5F0","#C5C7DE"]] },
    night: { text: "#EAF5FA", sub: "#B8D5E5", border: "#4D7898", widget: ["#1C344C", "#294E69"], badge: "#477E99", cards: [["#294B63","#3D7185"], ["#263F5C","#3E6480"], ["#2D526B","#4B8092"], ["#343F66","#4E5E83"], ["#245B60","#397C7B"], ["#3B4F72","#5B7190"]] },
    midnight: { text: "#E3F0F8", sub: "#A9C8DF", border: "#355C7A", widget: ["#101D34", "#1D3550"], badge: "#345D78", cards: [["#1A304A","#294C66"], ["#1B3651","#2D5A72"], ["#203B55","#365E76"], ["#282D50","#3C416B"], ["#19434B","#28616A"], ["#303A5A","#4B5878"]] }
  },
  "草": {
    morning: { text: "#35513A", sub: "#64815C", border: "#9DBB78", widget: ["#E7F0C9", "#B8D49A"], badge: "#7EAA70", cards: [["#F0F5D9","#D4E5B5"], ["#E4F1D5","#C1DFAE"], ["#F6F0D4","#E3D9A8"], ["#E1EEDB","#BFD8B9"], ["#E3F2E8","#B9DED0"], ["#F2EBD5","#DCCB9E"]] },
    day: { text: "#284A36", sub: "#55785A", border: "#77A96E", widget: ["#CFE9B9", "#8FBE7D"], badge: "#5C965F", cards: [["#DDF1C8","#B6D99B"], ["#D1EBCB","#A9D5A8"], ["#EEF0C8","#D7D99C"], ["#D3E9D7","#A9D0B2"], ["#D4EFE3","#A8D8C6"], ["#E8EACB","#C9D19B"]] },
    evening: { text: "#3F4D3D", sub: "#71805D", border: "#A2A66A", widget: ["#E3D9B2", "#B8B47C"], badge: "#8C9564", cards: [["#F0E4C5","#D8C99A"], ["#E7D9B9","#C9C39A"], ["#F3E2B7","#D9B77D"], ["#D9DDBF","#B9C49B"], ["#D5E5D3","#B0CEB8"], ["#EAD9C1","#D1B28E"]] },
    night: { text: "#EDF3D9", sub: "#B8C9A6", border: "#617C5A", widget: ["#1C342B", "#2B4B37"], badge: "#4D704B", cards: [["#2B4935","#41654A"], ["#304E3C","#4C7253"], ["#3F4E35","#65704A"], ["#293F3B","#41635A"], ["#244B4B","#36706B"], ["#4B4B35","#6D6948"]] },
    midnight: { text: "#E6F0E0", sub: "#AFC6B0", border: "#48664F", widget: ["#14251F", "#20382B"], badge: "#3D614A", cards: [["#20372C","#315340"], ["#263E31","#3C6149"], ["#394331","#596344"], ["#243B39","#385B53"], ["#1F4543","#30645E"], ["#3A4433","#59684A"]] }
  },
  "岩": {
    morning: { text: "#594634", sub: "#816B4E", border: "#C1A16D", widget: ["#F1E1BF", "#D6B77D"], badge: "#A98853", cards: [["#F8EACD","#E5D0A2"], ["#F0DFC0","#D9C094"], ["#F7E7C6","#E7C68C"], ["#E9DFC9","#D1C2A1"], ["#E5E8D7","#C8D2B4"], ["#F4E2C6","#DCC09A"]] },
    day: { text: "#4C3D2D", sub: "#78634A", border: "#AE8C54", widget: ["#E8D4A5", "#C5A05C"], badge: "#987541", cards: [["#F2E1B4","#DCC28A"], ["#EAD8B5","#D0B17C"], ["#F5E7C2","#E0C27F"], ["#E4D8C0","#CDBA96"], ["#E1E4D1","#BEC9AC"], ["#EBD8B7","#D4B083"]] },
    evening: { text: "#514034", sub: "#80634B", border: "#B98257", widget: ["#E5C3A0", "#C9966B"], badge: "#986B4B", cards: [["#F0D2B0","#D9A77E"], ["#E9C8B0","#D19B83"], ["#F3D6AD","#DCA875"], ["#E4CBB6","#C9A28A"], ["#DCE0D0","#B8C3A7"], ["#EBD0B1","#CE9B6D"]] },
    night: { text: "#F3E9D8", sub: "#C8B49A", border: "#8C704F", widget: ["#302A28", "#494039"], badge: "#70583F", cards: [["#493B31","#66523E"], ["#514033","#765C43"], ["#5A4632","#826345"], ["#40383A","#625052"], ["#344745","#4B6259"], ["#5B4435","#806044"]] },
    midnight: { text: "#E8E0D2", sub: "#B9AA96", border: "#6E5A45", widget: ["#1E1C1B", "#302B26"], badge: "#514333", cards: [["#302A25","#4B4034"], ["#383027","#594735"], ["#403427","#66503A"], ["#302D30","#4A4247"], ["#293C3B","#405752"], ["#49372B","#6B5039"]] }
  },
  "雷": {
    morning: { text: "#4A4566", sub: "#77749A", border: "#B0A5D8", widget: ["#E8E4FA", "#BDB5E9"], badge: "#8E85C7", cards: [["#F0EDFF","#D8D1F5"], ["#E5E8FC","#C8D3F0"], ["#F7E9F8","#E5CFF0"], ["#E6E0F8","#CFC5EB"], ["#E0F1F3","#BBDDE0"], ["#F4E7F5","#DCC9E9"]] },
    day: { text: "#3D4567", sub: "#697B9B", border: "#829BD0", widget: ["#D6E5FA", "#9FBCEB"], badge: "#6F8FC7", cards: [["#E2ECFF","#BDD3F5"], ["#DCEBFA","#B5D9EC"], ["#E8E5FC","#C9C9F0"], ["#DDE2F8","#BFC9EB"], ["#D7F0F1","#B1DEDF"], ["#EDE4FA","#D2C6ED"]] },
    evening: { text: "#49425F", sub: "#776C91", border: "#A69BC8", widget: ["#DDD4F0", "#B5A6D5"], badge: "#8875B2", cards: [["#E9DFF5","#CDBDE5"], ["#DDE2F3","#BAC8E5"], ["#F0DDF0","#D8BBDD"], ["#D8D9EF","#B8BCE0"], ["#D4E9E9","#AED2D4"], ["#EADCF0","#CDB8DE"]] },
    night: { text: "#F0EEFF", sub: "#C2C2E8", border: "#7774B5", widget: ["#202342", "#343765"], badge: "#5B5D9B", cards: [["#34375F","#4C5790"], ["#2D4568","#466B96"], ["#453A70","#66518F"], ["#39345F","#5B4E85"], ["#244F5A","#397681"], ["#4C3C6C","#70558E"]] },
    midnight: { text: "#E9E8FF", sub: "#B7B8E3", border: "#5E609D", widget: ["#11152C", "#202747"], badge: "#3C4C82", cards: [["#1D2544","#303D68"], ["#1E304C","#315575"], ["#2D2852","#494176"], ["#282647","#45406D"], ["#183C48","#2B5A6A"], ["#343052","#514A7A"]] }
  }
};

function getThemeForFour(four) {
  const mixed = getTheme();
  const elements = (four || []).map(t => String(t.element || "").trim());

  if (
    elements.length === 4 &&
    elements[0] &&
    elements.every(el => el === elements[0]) &&
    ATTRIBUTE_PALETTES[elements[0]]
  ) {
    const key = getBackgroundKey();
    const timeName = mixed.name;
    const themeName = ATTRIBUTE_THEME_NAMES[elements[0]];
    const palette = ATTRIBUTE_PALETTES[elements[0]][key];

    return {
      ...palette,
      name: themeName + "（" + timeName + "）",
      campName: themeName + "（" + timeName + "）"
    };
  }

  return mixed;
}

let T = getTheme();

// =====================================================
// 共通処理
// =====================================================
function gradient(colors) {
  const g = new LinearGradient();
  g.colors = colors.map(c => new Color(c));
  g.locations = [0, 1];
  g.startPoint = new Point(0, 0);
  g.endPoint = new Point(1, 1);
  return g;
}

function addText(parent, value, size, color, bold = false) {
  const t = parent.addText(String(value ?? ""));
  t.font = bold
    ? Font.blackRoundedSystemFont(size)
    : Font.regularRoundedSystemFont(size);
  t.textColor = new Color(color);
  t.lineLimit = 2;
  t.minimumScaleFactor = 0.6;
  return t;
}

function attr(tag, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    "(?:^|\\s)" + escaped + "\\s*=\\s*[\\x22\\x27]([^\\x22\\x27]*)[\\x22\\x27]",
    "i"
  );
  const m = tag.match(re);
  return m ? m[1] : "";
}

function decodeHTML(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function normalizeURL(src) {
  if (!src) return "";

  src = decodeHTML(String(src).trim());

  if (
    !src ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) return "";

  src = src.replace(/\s*\/\s*/g, "/");

  if (/^https?:\/\//i.test(src)) {
    return encodeURI(src);
  }

  src = src.replace(/^(\.\.\/)+/, "");
  src = src.replace(/^\.?\//, "");
  src = src.replace(/^\/+/, "");

  return SITE + "/" + encodeURI(src);
}

async function getPage(url) {
  const req = new Request(url);
  req.headers = { "User-Agent": "Mozilla/5.0" };
  req.timeoutInterval = 10;
  return await req.loadString();
}

async function loadImage(url) {
  if (!url) return null;

  const referers = [ZUKAN, HOME];

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const req = new Request(url);

      req.headers = {
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        "Referer": referers[attempt % referers.length],
        "Accept":
          "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
      };

      const img = await req.loadImage();
      if (img) return img;
    } catch (e) {
      console.log("画像取得失敗: " + e);
    }
  }

  return null;
}

function jstDate(y, m, d, h = 0) {
  return new Date(y, m - 1, d, h, 0, 0);
}

function fmtDate() {
  return getTestNow().toLocaleDateString("ja-JP", {
    month: "numeric",
    day: "numeric",
    weekday: "short"
  });
}

function countdown(target, now = getTestNow()) {
  const ms = target.getTime() - now.getTime();

  if (ms <= 0) return "まもなく";

  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);

  if (d > 0) return "あと" + d + "日" + h + "時間";
  return "あと" + h + "時間" + m + "分";
}

// =====================================================
// 画像キャッシュ
// =====================================================
async function cachedImage(url) {
  if (!url) return null;

  let hash = 0;
  for (const ch of url) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const path = fm.joinPath(CACHE, "img-" + hash + ".png");

  if (fm.fileExists(path)) {
    const saved = fm.readImage(path);
    if (saved) return saved;
  }

  const img = await loadImage(url);
  if (img) fm.writeImage(path, img);
  return img;
}

// =====================================================
// タタリ図鑑データ
// =====================================================
function getImageSource(imgTag) {
  if (!imgTag) return "";

  let src =
    attr(imgTag, "data-src") ||
    attr(imgTag, "data-lazy-src") ||
    attr(imgTag, "data-original") ||
    attr(imgTag, "src");

  if (src) return src;

  const srcset =
    attr(imgTag, "data-srcset") ||
    attr(imgTag, "srcset");

  if (srcset) {
    const candidates = srcset.split(",");
    const last = candidates[candidates.length - 1].trim();
    return last.split(/\s+/)[0];
  }

  return "";
}


function normalizeTatariStage(unit) {
  const value = String(unit || "").trim();

  // data-unit のハイフン後ろの数字を進化段階として取得
  const match = value.match(/^\d+-([1-4])$/);

  if (!match) return "";

  return "T" + match[1];
}

async function getTatariList() {
  const path = fm.joinPath(CACHE, "zukan.json");

  try {
    const list = await fetchTatariList();
    fm.writeString(path, JSON.stringify(list));
    return list;
  } catch (e) {
    if (!fm.fileExists(path)) throw e;
    console.log("保存済みの図鑑を使用: " + e);
    return JSON.parse(fm.readString(path));
  }
}

async function fetchTatariList() {
  const html = await getPage(ZUKAN);
  const cards = html.match(/<a\b[^>]*href="\/wiki\/tata\/[^"]+"[^>]*>[\s\S]*?<\/a>/gi) || [];
  const list = [];
  const seen = new Set();

  for (const card of cards) {
    const tag = card.match(/^<a\b[^>]*>/i)[0];
    const slug = attr(tag, "href").split("/").pop()
      .replace(/\.html$/, "").replace(/-t1$/, "");

    // 例: aria-label="アタタマ T1 火 ガーディアン"
    const info = attr(tag, "aria-label")
      .match(/^(.+?)\s+(T[1-4])\s+(水|火|草|岩|雷)/);
    const img = card.match(/<img\b[^>]*>/i);
    const image = img ? normalizeURL(getImageSource(img[0])) : "";

    if (!info || !image || seen.has(slug)) continue;
    seen.add(slug);

    list.push({
      id: slug,
      slug,
      path: attr(tag, "href").split("/").pop().replace(/\.html$/, ""),
      family: attr(tag, "data-open") || slug,
      jp: decodeHTML(info[1]),
      en: decodeHTML((card.match(/<small>([^<]*)<\/small>/i) || ["", ""])[1]),
      element: info[3],
      stage: info[2],
      image
    });
  }

  console.log("タタリ取得数: " + list.length);

  if (list.length < 4) {
    throw new Error("タタリ図鑑の取得数が不足しています: " + list.length);
  }

  return list;
}


// =====================================================
// タタリ画像
// =====================================================
// 追加するコード
function unitData(page, slugs) {
  for (const slug of slugs) {
    const start = page.indexOf('{"slug":"' + slug + '","id":');
    if (start < 0) continue;
    let depth = 0, quoted = false;
    for (let i = start; i < page.length; i++) {
      const c = page[i];
      if (quoted) {
        if (c.charCodeAt(0) === 92) i++;
        else if (c === '"') quoted = false;
      } else if (c === '"') quoted = true;
      else if (c === "{") depth++;
      else if (c === "}" && --depth === 0) return JSON.parse(page.substring(start, i + 1));
    }
  }
  return null;
}

// "" = 通常、"*" = ピカピカ、"#0"〜 = 虹色
function variantList(page, t, site) {
  const list = [["", t.image]];
  const data = unitData(page, [t.slug, t.path || t.slug]);
  if (!data) {
    // サイトに情報が無い時はGitHubの画像を候補にする（無い画像は選択画面で消える）
    const repo = "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/";
    const name = encodeURIComponent(t.slug);
    // ピカピカは図鑑ページのデータから探し、無ければGitHubの画像を使う
    let glitter = "";
    for (const key of [t.path, t.slug]) {
      const at = key ? page.indexOf('"slug":"' + key + '","route"') : -1;
      if (at < 0) continue;
      const next = page.indexOf('"slug":"', at + 8);
      const found = page.slice(at, next < 0 ? at + 3000 : next).match(/"glitter":\["([^"]+)"/);
      if (found) { glitter = site + "/" + found[1].replace(/^\//, ""); break; }
    }
    list.push(["*", glitter || repo + "Glitter/" + name + ".png"]);
    for (let i = 0; i < 7; i++) list.push(["#" + i, repo + "Sparkle%20colors/" + name + "-" + (i + 1) + ".png"]);
    return list;
  }
  const url = file => site + "/assets/tata26/" + file;
  const glitter = data.media && data.media.glitter;
  if (glitter) list.push(["*", url(glitter[0])]);
  // 虹色はGitHubの「Sparkle colors」を優先（3番目は無い時の予備）
  (data.looks || []).forEach((look, i) => list.push(["#" + i,
    "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/Sparkle%20colors/" + encodeURIComponent(t.slug) + "-" + (i + 1) + ".png",
    url(look[0])]));
  return list;
}

// 設定画面で動くコード
function settingsExtra(site) {
  baseId = key => key.replace(/([*?]|#[0-9]+)$/, "");
  const markName = m => {
    if (m === "") return "通常";
    if (m === "*") return "ピカピカ✨";
    if (m === "?") return "（両方）";
    const n = Number(m.slice(1));
    return "虹色🌈" + (n < 5 ? n + 1 : "★" + (n - 4));
  };
  keyName = key => {
    const id = baseId(key);
    const t = allUnits.find(x => x.id === id);
    const m = key.slice(id.length);
    return (t ? t.jp : id) + (m ? " " + markName(m) : "");
  };
  validCounts = t => {
    const max = Math.min(new Set(t.tatari.map(baseId)).size, 4);
    const valid = (t.counts || []).filter(n => n <= max).sort();
    return valid.length || !max ? valid : [max];
  };
  const oldRender = renderTatari;
  renderTatari = () => {
    oldRender();
    document.querySelectorAll(".tatari-card.selected").forEach(card => {
      const marks = current().filter(k => baseId(k) === card.dataset.id)
        .map(k => k.slice(card.dataset.id.length));
      const check = card.querySelector(".check");
      if (check) check.textContent = marks.some(m => m.startsWith("#")) ? "🌈"
        : marks.includes("*") ? "✨" : "✓";
    });
  };

  toggleTatari = id => {
    const t = allUnits.find(x => x.id === id);
    let chosen = current().filter(k => baseId(k) === id).map(k => k.slice(id.length))
      .flatMap(m => m === "?" ? ["", "*"] : [m]);
    let variants = null;

    const back = document.createElement("div");
    back.className = "modal-backdrop open";
    document.body.appendChild(back);

    const draw = () => {
      back.innerHTML = '<div class="modal"><h2>' + escapeHTML(t.jp) + '</h2><p>' +
        (picking ? "複数選べます" : "1つ選んでね") + '</p><div class="gallery">' +
        (variants || []).map((v, i) =>
          '<div class="tatari-card' + (chosen.includes(v[0]) ? " selected" : "") +
          '" data-i="' + i + '"><img src="' + escapeHTML(v[1]) +
          (v[2] ? '" data-alt="' + escapeHTML(v[2]) + '" onerror="this.onerror=null;this.src=this.dataset.alt'
            : v[0] ? '" onerror="this.parentNode.remove()' : "") +
          '"><strong>' +
          markName(v[0]) + '</strong></div>').join("") +
        '</div>' + (variants ? "" : "<p>読み込み中…</p>") +
        '<div class="modal-actions"><button type="button" class="modal-cancel">キャンセル</button>' +
        '<button type="button" class="modal-save">決定</button></div></div>';

      back.querySelectorAll("[data-i]").forEach(el => el.onclick = () => {
        const m = variants[Number(el.dataset.i)][0];
        if (chosen.includes(m)) chosen = chosen.filter(x => x !== m);
        else chosen = picking ? chosen.concat(m) : [m];
        draw();
      });
      back.querySelector(".modal-cancel").onclick = () => back.remove();
      back.querySelector(".modal-save").onclick = () => {
        if (!variants) return;
        const list = current();
        const at = list.findIndex(k => baseId(k) === id);
        if (!picking && at < 0 && chosen.length && list.length >= 4) {
          showStatus("固定できるタタリは4体までだよ。先に1体解除してね。");
          return;
        }
        const rest = list.filter(k => baseId(k) !== id);
        rest.splice(at < 0 ? rest.length : at, 0, ...chosen.map(m => id + m));
        list.length = 0;
        list.push(...rest);
        back.remove();
        renderTatari();
      };
    };
    draw();

    if (t.zombie) {
      variants = [["", t.image]];
      draw();
      return;
    }
    fetch(site + "/wiki/zukan")
      .then(r => r.text())
      .then(page => { variants = variantList(page, t, site); })
      .catch(() => { variants = [["", t.image]]; })
      .then(() => { if (back.isConnected) draw(); });
  };
}

async function getTatariImage(t) {
  const mark = t.mark || "";
  const name = t.slug + (mark === "*" ? "-glitter" : mark ? "-look" + mark.slice(1) : "") + ".png";
  // 虹色：GitHubの画像を先に探す
  if (mark.startsWith("#")) {
    const n = Number(mark.slice(1)) + 1;
    const own = fm.joinPath(CACHE, t.slug + "-sparkle" + n + ".png");
    if (fm.fileExists(own)) {
      const saved = fm.readImage(own);
      if (saved) return saved;
    }
    const img = await loadImage("https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/Sparkle%20colors/" + encodeURIComponent(t.slug) + "-" + n + ".png");
    if (img) {
      fm.writeImage(own, img);
      return img;
    }
  }

  const path = fm.joinPath(CACHE, name);
  if (fm.fileExists(path)) {
    const saved = fm.readImage(path);
    if (saved) return saved;
  }

  let url = t.image;
  if (mark) {
    try {
      const page = await getPage(SITE + "/wiki/zukan");
      const found = variantList(page, t, SITE).find(v => v[0] === mark);
      if (found) url = found[2] || found[1];
    } catch (e) {
      console.log("見た目の取得失敗: " + e);
    }
  }
  if (!url) return null;

  const img = url.startsWith("data:")
    ? Image.fromData(Data.fromBase64String(url.split(",")[1]))
    : await loadImage(url);
  // 通常の画像で代用した時は保存しない
  if (img && (!mark || url !== t.image)) fm.writeImage(path, img);
  return img;
}

// ゾンビ（手動で選んだ時だけ表示。ランダムには出ない）
// [名前, 属性, 英語名, ボス, 予備の画像番号]
// =====================================================
const ZOMBIE_PAGE = SITE + "/wiki/zobo";

// 図鑑に画像がない2体は、並び順から推定した画像番号を使う
const EXTRA_IMAGE_NO = { "Psycho": "1102", "Hanger-On": "1119" };

const ZOMBIES = [
  ["ふつうゾンビ", "無", "Ordinary", 0, "1101"],
  ["Psycho Zobo", "無", "Psycho", 0, ""],
  ["釣りバカゾンビ", "水", "Fisherman", 0, "1103"],
  ["マッチゾンビ", "火", "Matchstick", 0, "1104"],
  ["八百屋ゾンビ", "草", "Plant", 0, "1105"],
  ["シャベルゾンビ", "岩", "Miner", 0, "1106"],
  ["ロックゾンビ", "雷", "Rocker", 0, "1107"],
  ["枯れ草ゾンビ", "草", "Tumbleweed", 0, "1108"],
  ["カウボーイゾンビ", "岩", "Cowboy", 0, "1110"],
  ["ドアゾンビ", "水", "Junker", 0, "1111"],
  ["大家ゾンビ", "火", "Landlady", 0, "1112"],
  ["看護師ゾンビ", "雷", "Nurse", 0, "1113"],
  ["点滴ゾンビ", "水", "Patient", 0, "1114"],
  ["バーニングゾンビ", "火", "Firehead", 0, "1115"],
  ["転職ゾンビ", "草", "Clerk", 0, "1116"],
  ["ピッケルゾンビ", "岩", "Digger", 0, "1117"],
  ["スケートゾンビ", "雷", "Hockey", 0, "1118"],
  ["Hanger-On Zobo", "草", "Hanger-On", 0, ""],
  ["散弾銃ゾンビ", "草", "Shotgun", 0, "1120"],
  ["レンガゾンビ", "岩", "Brick", 0, "1121"],
  ["バッテリーゾンビ", "雷", "Battery", 0, "1122"],
  ["火打石ゾンビ", "火", "Kindling", 0, "1123"],
  ["ホーンゾンビ", "水", "Bugler", 0, "1124"],
  ["ナイフゾンビ", "雷", "Dagger", 0, ""],
  ["登山ゾンビ", "岩", "Trekker", 0, ""],
  ["ケミストゾンビ", "草", "Chemist", 0, ""],
  ["ドラム缶ゾンビ", "火", "Barrel", 0, ""],
  ["サーフゾンビ", "水", "Surfer", 0, ""],
  ["雷拳ゾンビ", "雷", "Arc-Punch", 0, ""],
  ["噛みつきゾンビ", "岩", "Ripper", 0, ""],
  ["パチンコゾンビ", "草", "Slingshot", 0, ""],
  ["爆弾ゾンビ", "火", "Bombard", 0, ""],
  ["水鉄砲ゾンビ", "水", "Spritz", 0, ""],
  ["キャディーゾンビ", "雷", "Retriever", 0, ""],
  ["奴隷ゾンビ", "岩", "Laborer", 0, ""],
  ["イバラゾンビ", "草", "Thorn", 0, ""],
  ["ウェイターゾンビ", "火", "Waitress", 0, ""],
  ["カーリングゾンビ", "水", "Curling", 0, ""],
  ["爆走ゾンビ", "火", "Biker", 0, ""],
  ["葉っぱゾンビ", "草", "Bush", 0, ""],
  ["幽霊ゾンビ", "水", "Genie", 0, ""],
  ["標識ゾンビ", "雷", "Sign", 0, ""],
  ["補修ゾンビ", "岩", "Welder", 0, ""],
  ["Wヘッドゾンビ", "無", "Two-Headed", 1, ""],
  ["怪魚ゾンビ", "水", "Goonch", 1, "2002"],
  ["スターゾンビ", "雷", "Popstar", 1, "2003"],
  ["タイヤゾンビ", "岩", "Roadhog", 1, "2004"],
  ["酔っ払いゾンビ", "火", "Tipsy", 1, "2005"],
  ["社長ゾンビ", "草", "Manager", 1, "2006"],
  ["電撃ゾンビ", "雷", "Shocker", 1, ""],
  ["シャーマンゾンビ", "草", "Shaman", 1, ""],
  ["ワームゾンビ", "岩", "Sandworm", 1, ""],
  ["火山ゾンビ", "火", "Volcano", 1, ""],
  ["イエティゾンビ", "水", "Yeti", 1, ""],
  ["ピエロゾンビ", "雷", "Clown", 1, ""],
  ["船乗りゾンビ", "水", "Sailor", 1, ""],
  ["クライムゾンビ", "岩", "Climber", 1, ""],
  ["ガーデンゾンビ", "草", "Garden", 1, ""],
  ["溶鉱炉ゾンビ", "火", "Forge", 1, ""],
  ["騎士ゾンビ", "草", "Knight", 1, ""],
  ["ファラオゾンビ", "岩", "Pharaoh", 1, ""],
  ["船長ゾンビ", "火", "Captain", 1, ""],
  ["水鉄砲ゾンビ", "水", "Hydro", 1, ""],
  ["レーザーゾンビ", "雷", "Laser", 1, ""],
  ["魚銛ゾンビ", "水", "Harpoon", 1, ""],
  ["ゴルフゾンビ", "雷", "Golf", 1, ""],
  ["石像ゾンビ", "岩", "Totem", 1, ""],
  ["ビッグプラントゾンビ", "草", "Botanical", 1, ""],
  ["シェフゾンビ", "火", "Chef", 1, ""],
  ["フロストゾンビ", "水", "Brainfreeze", 1, ""],
  ["重機ゾンビ", "雷", "Driver", 1, ""],
  ["鉱主ゾンビ", "岩", "Baron", 1, ""],
  ["草車ゾンビ", "草", "Tire", 1, ""],
  ["ハンマーゾンビ", "火", "Hammer", 1, ""]
].map(([jp, element, en, boss, no]) => {
  const key = no || en.toLowerCase();
  return {
    id: "zombie-" + key,
    slug: "zombie-v2-" + key,
    jp,
    en: en + " Zobo",
    element,
    stage: "",
    boss: !!boss,
    zombie: true,
    image: no || EXTRA_IMAGE_NO[en]
      ? SITE + "/assets/ui-a011/" + (no || EXTRA_IMAGE_NO[en]) + ".webp"
      : ""
  };
});

// 図鑑ページの画像（altが名前と一致するもの）を各ゾンビに割り当てる
async function loadZombieImages() {
  const path = fm.joinPath(CACHE, "zobo-images.json");
  let found = {};

  try {
    const html = await getPage(ZOMBIE_PAGE);
    const tags = html.match(/<img\b[^>]*>/gi) || [];
    const used = new Set();

    for (const z of ZOMBIES) {
      const names = [z.jp, z.en, z.jp + z.en];
      const index = tags.findIndex((tag, i) =>
        !used.has(i) &&
        names.includes(decodeHTML(attr(tag, "alt")).trim()) &&
        getImageSource(tag)
      );
      if (index < 0) continue;

      used.add(index);
      const src = getImageSource(tags[index]);
      found[z.id] = src.startsWith("data:") ? src : normalizeURL(src);
    }

    console.log("ゾンビ画像の取得数: " + Object.keys(found).length);
    if (Object.keys(found).length) {
      fm.writeString(path, JSON.stringify(found));
    }
  } catch (e) {
    console.log("ゾンビ図鑑の取得失敗: " + e);
  }

  if (!Object.keys(found).length && fm.fileExists(path)) {
    found = JSON.parse(fm.readString(path));
  }

  for (const z of ZOMBIES) {
    if (found[z.id]) z.image = found[z.id];
  }
}

// =====================================================
// 固定タタリ＋ランダムタタリ
// =====================================================
function chooseFour(list) {
  const selectedIds = loadSelected();

  const fixed = selectedIds
    .map(key => {
      const id = key.replace(/([*?]|#\d+)$/, "");
      const t = list.concat(ZOMBIES).find(x => x.id === id || x.slug === id);
      return t ? { ...t, mark: key.slice(id.length) } : null;
    })
    .filter(Boolean)
    .slice(0, 4);

  const fixedIds = new Set(fixed.map(t => t.id));
  const randomPool = list.filter(t => !fixedIds.has(t.id));

  while (fixed.length < 4 && randomPool.length > 0) {
    const index = Math.floor(Math.random() * randomPool.length);
    fixed.push(randomPool.splice(index, 1)[0]);
  }

  return fixed;
}

// =====================================================
// 時間帯判定
// =====================================================
function getBackgroundKey() {
  const h = getThemeHour();

  if (h >= 6 && h < 10) return "morning";
  if (h >= 10 && h < 16) return "day";
  if (h >= 16 && h < 19) return "evening";
  if (h >= 19 && h < 24) return "night";

  return "midnight";
}

// =====================================================
// 背景画像
// =====================================================
async function getBackgroundImage(four) {
  const elements = (four || []).map(t => String(t.element || "").trim());
  const key = getBackgroundKey();
  let url = "";
  let cacheName = "";

  if (
    elements.length === 4 &&
    elements[0] &&
    elements.every(el => el === elements[0]) &&
    ATTRIBUTE_BACKGROUND_URLS[elements[0]]
  ) {
    url = ATTRIBUTE_BACKGROUND_URLS[elements[0]][key] || "";
    cacheName = "tatari-background-v3-" + elements[0] + "-" + key + ".png";
  }

  // 属性が混在している場合、または属性別画像の取得に失敗した場合は
  // 従来の時間帯別キャンプ背景を使用する。
  if (url) {
    const cachePath = fm.joinPath(BG, cacheName);
    if (fm.fileExists(cachePath)) {
      try { return fm.readImage(cachePath); } catch (e) {}
    }

    try {
      const img = await loadImage(url);
      if (img) {
        fm.writeImage(cachePath, img);
        return img;
      }
    } catch (e) {
      console.log("属性別背景取得エラー: " + e);
    }
  }

  const mixedCachePath = fm.joinPath(
    BG,
    "tatari-background-v2-" + key + ".png"
  );

  if (fm.fileExists(mixedCachePath)) {
    try { return fm.readImage(mixedCachePath); } catch (e) {}
  }

  try {
    const img = await loadImage(TATARI_BACKGROUND_URLS[key]);
    if (img) {
      fm.writeImage(mixedCachePath, img);
      return img;
    }
  } catch (e) {
    console.log("キャンプ背景取得エラー: " + e);
  }

  return null;
}

// =====================================================
// タタリ抽選
// =====================================================
async function getPick() {
  const key = getBackgroundKey();
  let list = [];

  try {
    list = await getTatariList();
  } catch (e) {
    console.log("図鑑なしで表示: " + e);
  }

  if (loadSelected().some(k => k.startsWith("zombie-"))) {
    await loadZombieImages();
  }

  const four = chooseFour(list);

  const messages =
    USER_SETTINGS.messages[key] || DEFAULT_MESSAGES[key];

  const message = messages.length
    ? messages[Math.floor(Math.random() * messages.length)]
    : "";

  const pick = {
    time: Date.now(),
    key,
    four,
    message
  };

  fm.writeString(PICK_PATH, JSON.stringify(pick));

  return pick;
}
// =====================================================
// タタリ表示
// =====================================================
async function addTatariArea(widget, pick) {
  const badgeColor = new Color(T.badge || T.border, 0.72);
  const four = pick.four;

  const outer = widget.addStack();
  outer.layoutHorizontally();
  outer.addSpacer();

  const box = outer.addStack();
  box.size = new Size(CW, Y(155));
  box.layoutVertically();
  box.spacing = 0;
  box.cornerRadius = 14;
  box.borderWidth = 1;
  box.borderColor = new Color(T.border);
  box.setPadding(0, X(7), 0, X(7));

  let bg = null;

  try {
    if (pick.custom) bg = await cachedImage(pick.custom.imageURL);
  } catch (e) {
    console.log("追加背景の取得エラー: " + e);
  }

  if (!bg) bg = await getBackgroundImage(four);

  if (bg) {
    box.backgroundImage = bg;
  } else {
    box.backgroundGradient = gradient(T.cards[0]);
  }

  const labelRow = box.addStack();
  labelRow.layoutHorizontally();

  const campBadge = labelRow.addStack();
  campBadge.layoutHorizontally();
  campBadge.backgroundColor = badgeColor;
  campBadge.cornerRadius = 7;
  campBadge.borderWidth = 3;
  campBadge.borderColor = new Color("#FFFFFF", 0.9);
  campBadge.setPadding(2, 8, 2, 8);

  addText(campBadge, T.campName, F(12), "#FFFFFF", true);

  labelRow.addSpacer();
  box.addSpacer();

  const row = box.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  row.size = new Size(CW - 2 * X(7), Y(92));
  row.addSpacer();

  for (let i = 0; i < four.length; i++) {
    const t = four[i];

    const cell = row.addStack();
    cell.layoutVertically();
    cell.centerAlignContent();
    cell.size = new Size(X(62), Y(90));

    const img = await getTatariImage(t);

    if (img) {
      const iv = cell.addImage(img);
      iv.imageSize = new Size(Y(66), Y(66));
      iv.centerAlignImage();
    } else {
      const fallback = addText(cell, "🐾", F(28), "#FFFFFF");
      fallback.centerAlignText();
    }

    cell.addSpacer(2);

    const nameRow = cell.addStack();
    nameRow.layoutHorizontally();
    nameRow.centerAlignContent();
    nameRow.backgroundColor = badgeColor;
    nameRow.cornerRadius = 5;
    nameRow.borderWidth = 3;
    nameRow.borderColor = new Color("#FFFFFF", 0.9);
    nameRow.setPadding(1, 3, 1, 3);
    nameRow.size = new Size(X(62), Y(16));
    nameRow.addSpacer();

    const name = nameRow.addText((t.mark === "*" ? "✨" : (t.mark || "").startsWith("#") ? "🌈" : "") + t.jp);
    name.font = Font.blackRoundedSystemFont(F(9));
    name.textColor = new Color("#FFFFFF");
    name.centerAlignText();
    name.lineLimit = 1;
    name.minimumScaleFactor = 0.5;

    nameRow.addSpacer();

    if (i < four.length - 1) row.addSpacer(X(18));
  }

  row.addSpacer();
  box.addSpacer();

  const messageRow = box.addStack();
  messageRow.layoutHorizontally();
  messageRow.addSpacer();

  if (pick.message) {
    const messageBadge = messageRow.addStack();
    messageBadge.layoutHorizontally();
    messageBadge.centerAlignContent();
    messageBadge.backgroundColor = badgeColor;
    messageBadge.cornerRadius = 7;
    messageBadge.borderWidth = 3;
    messageBadge.borderColor = new Color("#FFFFFF", 0.9);
    messageBadge.setPadding(2, 8, 2, 8);

    const messageText = addText(
      messageBadge,
      pick.message,
      F(10),
      "#FFFFFF",
      true
    );

    messageText.lineLimit = 1;
    messageText.minimumScaleFactor = 0.65;
  }

  outer.addSpacer();
}

// =====================================================
// メインイベント
// =====================================================
const MAIN_EVENTS = [
  "ラフトレース",
  "遺跡探索",
  "ゾンビ包囲戦",
  "魔法の農場",
  "釣り大会",
  "お宝探し"
];

const MAIN_ANCHOR = jstDate(2026, 12, 14, 9);
const MAIN_ANCHOR_INDEX = 5;

function getMainInfo() {
  const now = getTestNow();
  const diff = now.getTime() - MAIN_ANCHOR.getTime();
  const cycle = Math.floor(diff / (3 * 86400000));

  const index =
    ((MAIN_ANCHOR_INDEX + cycle) % MAIN_EVENTS.length +
      MAIN_EVENTS.length) % MAIN_EVENTS.length;

  const nextIndex = (index + 1) % MAIN_EVENTS.length;

  const nextStart = new Date(
    MAIN_ANCHOR.getTime() + (cycle + 1) * 3 * 86400000
  );

  return {
    current: MAIN_EVENTS[index],
    next: MAIN_EVENTS[nextIndex],
    nextStart,
    remaining: countdown(nextStart, now)
  };
}

// =====================================================
// ヘッダー警告
// =====================================================
function getHeaderAlert() {
  const now = getTestNow();
  const secondsNow =
    now.getHours() * 3600 +
    now.getMinutes() * 60 +
    now.getSeconds();

  const main = getMainInfo();
  const next = main.nextStart;

  const isMainEndDay =
    next.getFullYear() === now.getFullYear() &&
    next.getMonth() === now.getMonth() &&
    next.getDate() === now.getDate() &&
    next.getHours() === 9;

  const eventPrefix = isMainEndDay ? "イベント・" : "";

  const alerts = [
    {
      start: 8 * 3600,
      end: 8 * 3600 + 45 * 60,
      countdownEnd: 9 * 3600,
      text: "⚠️" + eventPrefix + "ボスラリー・デイリー・餌やり"
    },
    {
      start: 8 * 3600 + 45 * 60,
      end: 9 * 3600,
      countdownEnd: 9 * 3600,
      text: "⚠️" + eventPrefix + "ゾンラ・ボスラリー・デイリー・餌やり"
    },
    {
      start: 12 * 3600 + 45 * 60,
      end: 13 * 3600,
      countdownEnd: 13 * 3600,
      text: "⚠️ゾンラ"
    },
    {
      start: 16 * 3600 + 45 * 60,
      end: 17 * 3600,
      countdownEnd: 17 * 3600,
      text: "⚠️ゾンラ"
    },
    {
      start: 20 * 3600 + 45 * 60,
      end: 21 * 3600,
      countdownEnd: 21 * 3600,
      text: "⚠️ゾンラ"
    },
    {
      start: 45 * 60,
      end: 60 * 60,
      countdownEnd: 60 * 60,
      text: "⚠️ゾンラ"
    },
    {
      start: 4 * 3600 + 45 * 60,
      end: 5 * 3600,
      countdownEnd: 5 * 3600,
      text: "⚠️ゾンラ"
    }
  ];

  for (const alert of alerts) {
    if (
      secondsNow >= alert.start &&
      secondsNow < alert.end
    ) {
      return {
        text: alert.text,
        remaining: (alert.countdownEnd / 3600) + ":00まで"
      };
    }
  }

  return null;
}

// =====================================================
// 課金イベント
// =====================================================
const PAID_EVENTS = [
  "餌付け",
  "貯金箱",
  "フェス",
  "ルーレット"
];

const PAID_ANCHOR = jstDate(2026, 12, 15, 9);

function getPaidEvent() {
  const now = getTestNow();

  const days = Math.floor(
    (now.getTime() - PAID_ANCHOR.getTime()) / 86400000
  );

  const cycle = Math.floor(days / 3);

  const index =
    ((cycle % PAID_EVENTS.length) + PAID_EVENTS.length) %
    PAID_EVENTS.length;

  const nextStart = new Date(
    PAID_ANCHOR.getTime() + (cycle + 1) * 3 * 86400000
  );

  return {
    name: PAID_EVENTS[index],
    nextStart,
    endRemaining: countdown(nextStart, now)
  };
}

// =====================================================
// 今週のバフ
// =====================================================
function getBuff() {
  const weeks = [
    "餌付け2倍・ドリンク割引",
    "弁当2倍・与ダメージ増加",
    "ピカピカ2倍・ボスダメージ増加"
  ];

  const anchor = jstDate(2026, 12, 14, 9);

  const week = Math.floor(
    (getTestNow().getTime() - anchor.getTime()) /
    (7 * 86400000)
  );

  return weeks[((week % 3) + 3) % 3];
}

// =====================================================
// ゾンビラッシュ
// =====================================================
function getZombieRush() {
  const now = getTestNow();
  const hours = [2, 6, 10, 14, 18, 22];

  let active = null;
  let next = null;

  for (let offset = -1; offset <= 2; offset++) {
    for (const hour of hours) {
      const start = new Date(now);
      start.setDate(start.getDate() + offset);
      start.setHours(hour, 0, 0, 0);

      const end = new Date(start.getTime() + 3 * 3600000);

      if (start <= now && now < end) {
        active = { start, end };
      }

      if (start > now && (!next || start < next)) {
        next = start;
      }
    }
  }

  if (active) {
    return {
      title: "開催中",
      value: "終了まで " + countdown(active.end, now),
      endAt: active.end
    };
  }

  return {
    title: "次回開催",
    value: next
      ? "開始まで " + countdown(next, now)
      : "確認中",
    endAt: null
  };
}

// =====================================================
// ボスラリー
// =====================================================
const BOSSES = [
  { key: "President Zombie", jp: "社長ゾンビ" },
  { key: "Monster Fish Zombie", jp: "怪魚ゾンビ" },
  { key: "Rockstar Zombie", jp: "スターゾンビ" },
  { key: "Tire Zombie", jp: "タイヤゾンビ" },
  { key: "Drunk Zombie", jp: "酔っぱらいゾンビ" }
];

const BOSS_ANCHOR = jstDate(2026, 12, 2, 9);

const BOSS_IMAGE_URLS = {
  "President Zombie": SITE + "/assets/ui-a011/2006.webp",
  "Monster Fish Zombie": SITE + "/assets/ui-a011/2002.webp",
  "Rockstar Zombie": SITE + "/assets/ui-a011/2003.webp",
  "Tire Zombie": SITE + "/assets/ui-a011/2004.webp",
  "Drunk Zombie": SITE + "/assets/ui-a011/2005.webp"
};

function getBossInfo() {
  const now = getTestNow();

  const day = Math.floor(
    (now.getTime() - BOSS_ANCHOR.getTime()) / 86400000
  );

  const cycle = Math.floor(day / 2);

  const index =
    ((cycle % BOSSES.length) + BOSSES.length) % BOSSES.length;

  const start = new Date(
    BOSS_ANCHOR.getTime() + cycle * 2 * 86400000
  );

  const end = new Date(start.getTime() + 2 * 86400000);

  return {
    boss: BOSSES[index],
    next: BOSSES[(index + 1) % BOSSES.length],
    end
  };
}

async function getBossImage(bossKey) {
  const cachePath = fm.joinPath(
    CACHE,
    "boss-zobo-" + bossKey.replace(/\s/g, "-") + ".png"
  );

  if (fm.fileExists(cachePath)) {
    try {
      return fm.readImage(cachePath);
    } catch (e) {}
  }

  try {
    const url = BOSS_IMAGE_URLS[bossKey];
    if (!url) return null;

    const img = await loadImage(url);

    if (img) {
      fm.writeImage(cachePath, img);
      return img;
    }
  } catch (e) {
    console.log("ボス画像取得エラー: " + e);
  }

  return null;
}

// =====================================================
// タイル画像
// =====================================================
const CALENDAR_EVENT_IMAGES = {
  "ラフトレース": SITE + "/assets/home/events/trial-raft.webp",
  "遺跡探索": SITE + "/assets/home/events/torch-1.webp",
  "ゾンビ包囲戦": SITE + "/assets/home/events/trial-shooter.webp",
  "魔法の農場": SITE + "/assets/home/events/cozyfarm.png",
  "釣り大会": SITE + "/assets/home/events/fishingcontest.png",
  "お宝探し": SITE + "/assets/home/events/pickaxe.png",
  "餌付け": SITE + "/assets/home/events/popup-food.png",
  "貯金箱": SITE + "/assets/home/events/popup-piggy.png",
  "フェス": SITE + "/assets/home/events/popup-feast.png",
  "ルーレット": SITE + "/assets/home/events/popup-spin.png"
};

async function getTileImage(type, value) {
  try {
    if (
      type === "main" ||
      type === "next" ||
      type === "paid"
    ) {
      const url = CALENDAR_EVENT_IMAGES[value];
      if (!url) return null;
      return await cachedImage(url);
    }

    return null;
  } catch (e) {
    console.log("タイル画像取得エラー: " + e);
    return null;
  }
}

// =====================================================
// タイル本体
// =====================================================
function makeTile(
  parent,
  title,
  value,
  colors,
  emoji,
  image = null,
  highlight = false
) {
  const frame = parent.addStack();
  frame.layoutVertically();
  frame.backgroundColor = new Color(
    highlight ? "#FF3333" : T.border
  );
  frame.cornerRadius = 12;
  frame.setPadding(1, 1, 1, 1);
  frame.size = new Size(TILE_W, Y(57));

  const card = frame.addStack();
  card.layoutHorizontally();
  card.backgroundGradient = gradient(
    highlight
      ? ["#FFE1E1", "#FFC4C4"]
      : colors
  );
  card.cornerRadius = 11;
  card.setPadding(5, 5, 5, 5);
  card.size = new Size(TILE_W - 2, Y(55));

  if (image) {
    const iv = card.addImage(image);
    iv.imageSize = new Size(Y(29), Y(29));
    iv.centerAlignImage();
  } else {
    const icon = card.addText(emoji);
    icon.font = Font.systemFont(F(23));
    icon.centerAlignText();
  }

  card.addSpacer(4);

  const info = card.addStack();
  info.layoutVertically();
  info.centerAlignContent();

  const head = addText(
    info,
    title,
    F(9),
    highlight ? "#C00000" : T.sub,
    true
  );

  head.lineLimit = 1;
  info.addSpacer(3);

  const body = addText(
    info,
    value,
    F(10),
    highlight ? "#C00000" : T.text,
    true
  );

  body.lineLimit = 3;
  body.minimumScaleFactor = 0.55;

  return card;
}

// =====================================================
// タイル行
// =====================================================
function addTileRow(parent, items) {
  const outerRow = parent.addStack();
  outerRow.layoutHorizontally();
  outerRow.centerAlignContent();
  outerRow.addSpacer();

  const row = outerRow.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  row.size = new Size(CW, Y(57));

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    makeTile(
      row,
      item.title,
      item.value,
      item.colors,
      item.emoji,
      item.image,
      item.highlight || false
    );

    if (i < items.length - 1) row.addSpacer();
  }

  outerRow.addSpacer();
}

// =====================================================
// 6タイル表示
// =====================================================
async function addTiles(widget) {
  const main = getMainInfo();
  const paid = getPaidEvent();
  const rush = getZombieRush();
  const boss = getBossInfo();
  const buff = getBuff();

  const mainImage = await getTileImage("main", main.current);
  const paidImage = await getTileImage("paid", paid.name);
  const nextImage = await getTileImage("next", main.next);

  const rushImage = await cachedImage(ZOMBIE_RUSH_IMAGE_URL);
  const buffImage = await cachedImage(BUFF_IMAGE_URL);

  let bossImage = null;

  try {
    bossImage = await getBossImage(boss.boss.key);
  } catch (e) {}

  const now = getTestNow();
  const h = now.getHours();

  const mainDiff =
    main.nextStart.getTime() - now.getTime();

  const mainAlert =
    mainDiff > 0 &&
    mainDiff <= 60 * 60 * 1000;

  const rushDiff = rush.endAt
    ? rush.endAt.getTime() - now.getTime()
    : 0;

  const rushAlert =
    rushDiff > 0 &&
    rushDiff <= 30 * 60 * 1000;

  const bossAlert = h >= 8 && h < 9;

  const paidDiff =
    paid.nextStart.getTime() - now.getTime();

  const paidAlert =
    paidDiff > 0 &&
    paidDiff <= 60 * 60 * 1000;

  const defaults = [
    {
      title: "メイン",
      value: main.current + "\n終了まで " + main.remaining,
      colors: T.cards[0],
      emoji: "🎯",
      image: mainImage,
      highlight: mainAlert
    },
    {
      title: "課金",
      value: paid.name + "\n終了まで " + paid.endRemaining,
      colors: T.cards[1],
      emoji: "🎁",
      image: paidImage,
      highlight: paidAlert
    },
    {
      title: "ゾンビラッシュ",
      value: rush.title + "\n" + rush.value,
      colors: T.cards[2],
      emoji: "⚔️",
      image: rushImage,
      highlight: rushAlert
    },
    {
      title: "今週のバフ",
      value: buff,
      colors: T.cards[3],
      emoji: "✨",
      image: buffImage
    },
    {
      title: bossAlert ? "ボスラリー！" : "ボスラリー",
      value: bossAlert
        ? "まもなく更新"
        : "交代まで\n" + countdown(boss.end, now),
      colors: bossAlert
        ? ["#FFD36A", "#FF9B4A"]
        : T.cards[4],
      emoji: "👾",
      image: bossImage,
      highlight: bossAlert
    },
    {
      title: "メイン（予定）",
      value: main.next + "\n" + main.remaining,
      colors: T.cards[5],
      emoji: "⏭️",
      image: nextImage
    }
  ];

  const latest = syncNews().items.find(x => !x.read);
  defaults.push({
    title: "お知らせ",
    value: latest ? latest.title.replace("のお知らせ", "") + "\n" +
      ((latest.themes || latest.tiles || [])
        .map(x => x.name || x.title).join("・") || latest.date + "更新") : "新着なし",
    colors: T.cards[0],
    emoji: "📢",
    highlight: !!latest
  });

  const items = await pickTiles(defaults);
  addTileRow(widget, items.slice(0, 3));
  addTileRow(widget, items.slice(3, 6));
}

// 選んだ6個を並べる。足りない分や配信終了分は標準で埋める
async function pickTiles(defaults) {
  const exists = id =>
    TILE_TYPES.includes(id) || all.some(t => t.id === id);
  const settings = loadSettings();
  const all = REMOTE_TILES.concat(settings.myTiles || []);
  const ids = settings.tiles.filter(exists);

  for (const id of TILE_TYPES) {
    if (ids.length < 6 && !ids.includes(id)) ids.push(id);
  }

  // 未読のお知らせがある間は、お知らせタイルを自動で表示
  if (syncNews().items.some(x => !x.read) && !ids.includes("news")) ids[5] = "news";

  const result = [];

  for (let i = 0; i < 6; i++) {
    const builtin = TILE_TYPES.indexOf(ids[i]);

    if (builtin >= 0) {
      result.push({ ...defaults[builtin], colors: defaults[i].colors });
      continue;
    }

    const c = all.find(t => t.id === ids[i]);
    let image = null;

    try {
      if (c.imageURL) image = await cachedImage(c.imageURL);
    } catch (e) {
      console.log("タイル画像取得エラー: " + e);
    }

    result.push({
      title: c.title || "タイル",
      value: tileValue(c),
      colors: defaults[i].colors,
      emoji: c.emoji || "⭐️",
      image
    });
  }

  return result;
}

function tileValue(c) {
  if (c.type === "text") return c.text || "";

  const now = getTestNow();
  const start = new Date(c.start);
  if (isNaN(start.getTime())) return "日時を確認";

  if (c.type === "countdown") {
    return (c.text ? c.text + "\n" : "") +
      (start > now ? countdown(start, now) : "終了");
  }

  const list = String(c.items || "").split("\n").filter(x => x.trim());
  const span = Number(c.hours) * 3600000;
  if (!list.length || !(span > 0)) return "設定を確認";

  const n = Math.floor((now - start) / span);
  const next = new Date(start.getTime() + (n + 1) * span);
  return list[((n % list.length) + list.length) % list.length] +
    "\n切替まで " + countdown(next, now);
}
// =====================================================
// WebView設定画面
// =====================================================

function jsonForHTML(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

// CONFIG_URLと同じリポジトリの画像を一覧にする(フォルダ内も含む)
async function getImages() {
  const g = CONFIG_URL.match(
    /githubusercontent\.com\/([^/]+)\/([^/]+)\/(?:refs\/heads\/)?([^/]+)\//
  );
  if (!g) return { list: [], error: "CONFIG_URLを確認してください" };

  const [, owner, repo, branch] = g;

  try {
    const tree = JSON.parse(await getPage(
      "https://api.github.com/repos/" + owner + "/" + repo +
      "/git/trees/" + branch + "?recursive=1"
    )).tree;

    return {
      list: tree
        .filter(f => f.type === "blob" && /\.(png|jpe?g|webp|gif)$/i.test(f.path))
        .map(f => ({
          path: f.path,
          url: "https://raw.githubusercontent.com/" + owner + "/" + repo + "/" +
            branch + "/" + f.path.split("/").map(encodeURIComponent).join("/")
        })),
      error: ""
    };
  } catch (e) {
    return { list: [], error: "配布画像一覧を取得できませんでした（" + e.message + "）" };
  }
}

// =====================================================
// お知らせ
// =====================================================
// ★今後スクリプトを更新するときは、この一覧の一番上に追加する(idは毎回変える)
const APP_NEWS = [
  {
    "id": "app-1798709298290-2908",
    "date": "12/31",
    "title": "更新のお知らせ（過去のお知らせを含みます）",
    "body": "12/31に更新されました！変更点は次のとおりです。\n\n・スパのバフが間違っていたので修正しました。\n・12/30に更新されました！変更点は次のとおりです。\n・ゲームに[おべんとうパズル]が追加！\n・12/25 12/25に更新されました！変更点は次のとおりです。\n・ニジイロタタの選択が可能になりました！\n・12/28に更新されました！変更点は次のとおりです。\n・ピカピカ、ニジイロが表示されない不具合を修正しました。\n・ショートカットにゲームを追加！\n・ゲームに[餌を食え！(暫定)]を追加！*ゲームは今後も追加されますに更新されました！変更点は次のとおりです。\n・ニジイロタタの選択が可能になりました！\n・12/28に更新されました！変更点は次のとおりです。\n・ピカピカ、ニジイロが表示されない不具合を修正しました。\n・ショートカットにゲームを追加！\n・ゲームに[餌を食え！(暫定)]を追加！*ゲームは今後も追加されます"
  },
  {
    "id": "app-1798620073265-5125",
    "date": "12/30",
    "title": "更新のお知らせ（12/25.28のお知らせが抜けていたので再度載せています）",
    "body": "12/30に更新されました！変更点は次のとおりです。\n\n・ゲームに[おべんとうパズル]が追加！\n・12/25 12/25に更新されました！変更点は次のとおりです。\n・ニジイロタタの選択が可能になりました！\n・12/28に更新されました！変更点は次のとおりです。\n・ピカピカ、ニジイロが表示されない不具合を修正しました。\n・ショートカットにゲームを追加！\n・ゲームに[餌を食え！(暫定)]を追加！*ゲームは今後も追加されますに更新されました！変更点は次のとおりです。\n・ニジイロタタの選択が可能になりました！\n・12/28に更新されました！変更点は次のとおりです。\n・ピカピカ、ニジイロが表示されない不具合を修正しました。\n・ショートカットにゲームを追加！\n・ゲームに[餌を食え！(暫定)]を追加！*ゲームは今後も追加されます"
  },
  {
    "id": "app-1798406894450-7410",
    "date": "12/28",
    "title": "更新のお知らせ",
    "body": "12/28に更新されました！変更点は次のとおりです。\n\n・ピカピカ、ニジイロが表示されない不具合を修正しました。\n・ショートカットにゲームを追加！\n・ゲームに[餌を食え！(暫定)]を追加！*ゲームは今後も追加されます"
  },
  {
    "id": "app-1798189024435-4329",
    "date": "12/25",
    "title": "更新のお知らせ",
    "body": "12/25に更新されました！変更点は次のとおりです。\n\n・ニジイロタタの選択が可能になりました！"
  },
  {
    "id": "app-2026-12-25-look",
    "date": "12/25",
    "title": "更新のお知らせ",
    "body": "・タタ選択で通常、ピカピカ、虹色を選べるようになりました"
  },
  {
    "id": "app-1798094186666-9023",
    "date": "12/24",
    "title": "更新のお知らせ",
    "body": "12/24に更新されました！変更点は次のとおりです。\n\n・新規タタのが追加されました"
  },
  {
    "id": "app-1798069632652-1181",
    "date": "12/24",
    "title": "更新のお知らせ（テスト）",
    "body": "12/24に更新されました！変更点は次のとおりです。\n\n・テストです"
  },
  {
    "id": "app-2026-12-24",
    "date": "12/24",
    "title": "更新のお知らせ",
    "body": "・新デザインのお知らせに条件とプレビューを表示\n・設定メニューに[説明書]ボタンを追加\n・SpecialThanksを追加\n・お知らせタイルを追加\n・デザインの文字色を選べるように"
  },
  {
    "id": "app-2026-12-23",
    "date": "12/23",
    "title": "更新のお知らせ",
    "body": "12/23に更新されました！変更点は次のとおりです。\n\n・デザイン一覧を追加。自作デザインの優先順位を変えられます\n・配信デザインも一覧で確認できます\n・設定メニューに「デザイン管理」を追加\n・「一言メッセージ編集」に名前を変更\n・お知らせ機能を追加"
  }
];

function loadNews() {
  const path = fm.joinPath(fm.documentsDirectory(), "ClashNews.json");
  let data = { items: [], knownThemes: null };

  try {
    if (fm.fileExists(path)) data = JSON.parse(fm.readString(path));
  } catch (e) {
    console.log("お知らせ読み込みエラー: " + e);
  }

  // 一度受け取ったidは覚えておき、消えた古いお知らせが復活しないようにする
  const seen = data.seen || data.items.map(x => x.id);
  const fresh = APP_NEWS.filter(n => !seen.includes(n.id));
  data.seen = seen.concat(fresh.map(n => n.id));
  // コードから削除した更新のお知らせは、端末からも消す
  data.items = data.items.filter(x =>
    !x.id.startsWith("app-") || APP_NEWS.some(n => n.id === x.id));
  // 同じidのお知らせは、本文を追記しても反映する
  data.items = data.items.map(x => {
    const n = APP_NEWS.find(a => a.id === x.id);
    return n ? { ...n, read: x.read } : x;
  });
  data.items = fresh.map(n => ({ ...n, read: false }))
    .concat(data.items).slice(0, 10);
  return data;
}

function saveNews(data) {
  const path = fm.joinPath(fm.documentsDirectory(), "ClashNews.json");
  data.items = data.items.slice(0, 10);
  fm.writeString(path, JSON.stringify(data));
}

// 配信デザインに新しいidが増えたら、お知らせを作る
function syncNews() {
  const data = loadNews();

  // 配信内容を一度も取得できていないときは比較しない
  if (fm.fileExists(fm.joinPath(CACHE, "config.json"))) {
    const known = data.knownThemes;
    const added = known ? REMOTE_THEMES.filter(t => !known.includes(t.id)) : [];

    if (added.length) {
      const now = getTestNow();
      const date = (now.getMonth() + 1) + "/" + now.getDate();
      data.items.unshift({
        id: "design-" + Date.now(),
        date,
        title: "新デザインのお知らせ",
        body: date + "に新しいデザインが配信されました！\n\n" +
          added.map(t => "・" + t.name).join("\n"),
        themes: added,
        read: false
      });
    }

    const knownTiles = data.knownTiles;
    const newTiles = knownTiles ? REMOTE_TILES.filter(t => !knownTiles.includes(t.id)) : [];

    if (newTiles.length) {
      const now = getTestNow();
      const date = (now.getMonth() + 1) + "/" + now.getDate();
      data.items.unshift({
        id: "tile-news-" + Date.now(),
        date,
        title: "新タイルのお知らせ",
        body: "新しいタイルが追加されました！\n\n" +
          newTiles.map(t => "・" + (t.title || "タイル")).join("\n"),
        tiles: newTiles,
        read: false
      });
    }

    data.knownTiles = [...new Set([...(knownTiles || []), ...REMOTE_TILES.map(t => t.id)])];
    data.knownThemes = [...new Set([...(known || []), ...REMOTE_THEMES.map(t => t.id)])];
  }

  saveNews(data);
  return data;
}

function markNewsRead(ids) {
  const data = loadNews();
  data.items.forEach(x => {
    if (ids.includes(x.id)) x.read = true;
  });
  saveNews(data);
}

// ヘッダーの[お知らせ]をタップしたとき
async function showUnreadNews() {
  await loadRemoteThemes();
  const unread = syncNews().items.filter(x => !x.read);

  const a = new Alert();
  a.title = "お知らせ";
  a.message = unread.length
    ? unread.map(x => "【" + x.title + " " + x.date + "】\n" + x.body).join("\n\n")
    : "新しいお知らせはありません";
  a.addCancelAction("閉じる");
  await a.presentAlert();

  markNewsRead(unread.map(x => x.id));
}

function makeSettingsHTML(tatariList, images) {
  const initialData = {
    selected: loadSelected(),
    settings: loadSettings(),
    tatari: tatariList,
    zombies: ZOMBIES,
    remoteTiles: REMOTE_TILES,
    remoteThemes: REMOTE_THEMES,
    news: syncNews().items,
    images: images,
    normalBg: TATARI_BACKGROUND_URLS[getBackgroundKey()]
  };

  const dataJSON = jsonForHTML(initialData);

  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta charset="UTF-8">
<title>Clash Of Critters 設定</title>

<style>
:root {
  --bg:#f4f5fb;
  --panel:#ffffff;
  --ink:#30344d;
  --sub:#777d98;
  --accent:#8275c8;
  --accent2:#a99bdf;
  --line:#e5e4f0;
  --soft:#f0edfb;
  --danger:#dc6b79;
  --shadow:0 5px 18px rgba(52,45,94,.08);
}

* {
  box-sizing:border-box;
  -webkit-tap-highlight-color:transparent;
}

body {
  margin:0;
  padding:0 0 35px;
  background:var(--bg);
  color:var(--ink);
  font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;
}

header {
  padding:25px 20px 20px;
  color:white;
  background:linear-gradient(135deg,#7167b8,#a69bd8);
  border-radius:0 0 25px 25px;
}

header .small {
  font-size:11px;
  opacity:.8;
  letter-spacing:1px;
}

header h1 {
  margin:7px 0 4px;
  font-size:23px;
  font-weight:850;
}

header p {
  margin:0;
  font-size:12px;
  opacity:.9;
}

main {
  padding:18px 15px;
}

.page { display:none; }
.page.active { display:block; }

.section-title {
  font-size:17px;
  font-weight:850;
  margin:4px 2px 12px;
}

.section-sub {
  font-size:12px;
  color:var(--sub);
  line-height:1.6;
  margin:-5px 2px 14px;
}

.home-grid {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
}

button {
  font:inherit;
  border:0;
  cursor:pointer;
  -webkit-appearance:none;
  appearance:none;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}

.home-tile {
  height:120px;
  min-height:120px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  border:1px solid var(--line);
  border-radius:18px;
  background:white;
  box-shadow:var(--shadow);
  padding:16px 14px;
  text-align:left;
  color:var(--ink);
}

.home-tile .emoji {
  font-size:28px;
  margin-bottom:10px;
}

.home-tile strong {
  display:block;
  font-size:15px;
}

.home-tile small {
  display:block;
  margin-top:5px;
  font-size:11px;
  color:var(--sub);
  line-height:1.4;
}

.home-tile.wide {
  grid-column:span 1;
  height:120px;
  min-height:120px;
}

.back {
  padding:11px 14px;
  border-radius:12px;
  background:var(--soft);
  color:#6559a6;
  font-size:12px;
  font-weight:800;
  margin-bottom:14px;
}

.panel {
  background:white;
  border:1px solid var(--line);
  border-radius:17px;
  padding:13px;
  margin-bottom:12px;
  box-shadow:var(--shadow);
}

.counter {
  display:flex;
  justify-content:space-between;
  align-items:center;
  font-size:12px;
  font-weight:800;
  margin-bottom:10px;
}

.counter b {
  color:var(--accent);
  font-size:16px;
}

.filters {
  display:flex;
  flex-wrap:wrap;
  gap:7px;
  margin-bottom:10px;
}

.chip {
  padding:10px 13px;
  border-radius:20px;
  background:#f0eff6;
  color:#64647d;
  font-size:11px;
  font-weight:750;
  min-height:36px;
}

.chip.active {
  background:var(--accent);
  color:white;
}

input,textarea,select {
  width:100%;
  border:1px solid var(--line);
  border-radius:12px;
  padding:12px;
  background:#fbfbfe;
  color:var(--ink);
  font:inherit;
  font-size:13px;
  outline:none;
}

input:focus,textarea:focus,select:focus {
  border-color:var(--accent2);
}

.search { margin-bottom:11px; }

.gallery {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:9px;
}

.tatari-card {
  position:relative;
  min-width:0;
  padding:8px 5px 9px;
  background:white;
  border:2px solid var(--line);
  border-radius:14px;
  text-align:center;
  color:var(--ink);
  min-height:130px;
}

.tatari-card.selected {
  border-color:var(--accent);
  background:#f4f1ff;
}

.tatari-card img {
  width:100%;
  height:76px;
  object-fit:contain;
  pointer-events:none;
}

.tatari-card strong {
  display:block;
  font-size:11px;
  overflow:hidden;
  white-space:nowrap;
  text-overflow:ellipsis;
}

.tatari-card small {
  display:block;
  color:var(--sub);
  font-size:9px;
  margin-top:3px;
}

.check {
  position:absolute;
  top:5px;
  right:5px;
  width:19px;
  height:19px;
  border-radius:50%;
  background:var(--accent);
  color:white;
  font-size:12px;
  line-height:19px;
  font-weight:900;
}

.pager {
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin-top:13px;
}

.pager button,.secondary {
  padding:11px 15px;
  border-radius:11px;
  background:var(--soft);
  color:#6559a6;
  font-size:12px;
  font-weight:800;
}

.primary {
  width:100%;
  padding:14px;
  border-radius:13px;
  color:white;
  background:linear-gradient(135deg,#766cc0,#a69bd8);
  font-size:13px;
  font-weight:850;
  margin-top:10px;
}

.danger {
  color:var(--danger);
  background:#fff0f1;
}

.row-item {
  display:flex;
  align-items:center;
  gap:8px;
  padding:11px 0;
  border-bottom:1px solid var(--line);
}

.row-item:last-child { border-bottom:0; }
.row-item .grow { flex:1; min-width:0; }

.row-item strong {
  display:block;
  font-size:13px;
  overflow-wrap:anywhere;
}

.row-item small {
  display:block;
  color:var(--sub);
  font-size:10px;
  margin-top:3px;
  overflow-wrap:anywhere;
}

.row-item button {
  padding:9px 10px;
  border-radius:9px;
  background:var(--soft);
  color:#6559a6;
  font-size:11px;
  font-weight:800;
  flex-shrink:0;
}

.form-label {
  display:block;
  margin:12px 0 6px;
  font-size:11px;
  color:var(--sub);
  font-weight:800;
}

.message-item {
  padding:10px 0;
  border-bottom:1px solid var(--line);
  display:flex;
  gap:8px;
  align-items:center;
}

.message-item span {
  flex:1;
  min-width:0;
  font-size:13px;
  overflow-wrap:anywhere;
}

.message-item button {
  padding:9px 10px;
  border-radius:9px;
  background:var(--soft);
  color:#6559a6;
  font-size:11px;
  flex-shrink:0;
}

.toggle {
  width:42px;
  height:25px;
  border-radius:20px;
  background:#d9d9e5;
  position:relative;
  flex-shrink:0;
  padding:0;
}

.toggle:after {
  content:"";
  width:19px;
  height:19px;
  border-radius:50%;
  background:white;
  position:absolute;
  top:3px;
  left:3px;
  transition:.15s;
}

.toggle.on { background:var(--accent); }
.toggle.on:after { left:20px; }

.notice {
  padding:11px;
  border-radius:12px;
  background:#f2efff;
  color:#6559a6;
  font-size:11px;
  line-height:1.6;
  margin-bottom:12px;
}

.empty {
  padding:25px 10px;
  text-align:center;
  color:var(--sub);
  font-size:12px;
  grid-column:1 / -1;
}

footer {
  text-align:center;
  color:#a1a1b2;
  font-size:10px;
  padding:15px;
}

/* 編集ダイアログ */
.modal-backdrop {
  display:none;
  position:fixed;
  inset:0;
  z-index:1000;
  background:rgba(25,25,45,.48);
  padding:22px;
  align-items:center;
  justify-content:center;
}

.modal-backdrop.open { display:flex; }

.modal {
  width:100%;
  max-width:420px;
  max-height:85vh;
  overflow:auto;
  background:white;
  border-radius:20px;
  padding:19px;
  box-shadow:0 12px 40px rgba(0,0,0,.2);
}

.modal h2 {
  margin:0 0 8px;
  font-size:18px;
}

.modal p {
  margin:0 0 12px;
  color:var(--sub);
  font-size:12px;
  line-height:1.5;
  white-space:pre-wrap;
}

.modal-actions {
  display:flex;
  gap:8px;
  margin-top:15px;
}

.modal-actions button {
  flex:1;
  padding:13px 9px;
  border-radius:12px;
  font-size:12px;
  font-weight:800;
}

.modal-cancel {
  background:var(--soft);
  color:#6559a6;
}

.modal-save {
  background:var(--accent);
  color:white;
}

.modal-delete {
  background:#fff0f1;
  color:var(--danger);
}

.status-message {
  position:fixed;
  left:15px;
  right:15px;
  bottom:16px;
  z-index:1100;
  padding:12px 15px;
  border-radius:13px;
  background:#393452;
  color:white;
  font-size:12px;
  text-align:center;
  display:none;
  box-shadow:var(--shadow);
}
/* =================================
   ウィジェットプレビュー
================================= */

.preview-title{
  font-size:13px;
  font-weight:800;
  color:#77718f;
  margin:18px 0 8px;
}

/* 正方形のウィジェット本体 */
.preview-widget{
  width:100%;
  aspect-ratio:1 / 1;
  overflow:hidden;
  position:relative;
  border-radius:22px;
  padding:7px;
  background:linear-gradient(135deg,var(--c1),var(--c2));
  box-shadow:0 5px 15px #0002;
  color:var(--tc,white);
}

.preview-widget:before{
  content:"";
  position:absolute;
  inset:0;
  border:1px solid #ffffff55;
  border-radius:22px;
  pointer-events:none;
  z-index:5;
}

/* 実際のウィジェットに近い縦配置 */
.preview-layout{
  height:100%;
  display:grid;
  grid-template-rows:10% 38% minmax(0,1fr) 10% 4%;
  gap:5px;
  position:relative;
  z-index:1;
  min-height:0;
}

/* ヘッダー */
.preview-header{
  min-width:0;
  display:flex;
  align-items:center;
  gap:3px;
  overflow:hidden;
}

.preview-header-title{
  flex:1;
  min-width:0;
  font-size:clamp(10px,3.4vw,17px);
  font-weight:900;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  text-shadow:0 1px 3px #0004;
}

.preview-date{
  flex:0 0 auto;
  font-size:clamp(7px,2.2vw,10px);
  font-weight:800;
  white-space:nowrap;
  opacity:.9;
}

/* タタ表示エリア */
.preview-top{
  min-height:0;
  border-radius:12px;
  overflow:hidden;
  position:relative;
  background:
    linear-gradient(135deg,#ffffff20,#00000018),
    linear-gradient(135deg,var(--c1),var(--c2));
  background-size:cover;
  background-position:center;
  border:1px solid #ffffff55;
}

.preview-top:after{
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(
    180deg,
    #0001 0%,
    #0000 55%,
    #0004 100%
  );
  pointer-events:none;
}

.preview-pets{
  position:absolute;
  inset:5px 5px 5px;
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:3px;
  align-items:end;
  z-index:2;
}

.preview-pet{
  min-width:0;
  height:100%;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  align-items:center;
}

.preview-pet img{
  width:100%;
  height:78%;
  min-height:0;
  object-fit:contain;
  filter:drop-shadow(0 2px 3px #0008);
}

.preview-pet-name{
  width:100%;
  max-width:100%;
  padding:2px 2px;
  margin-top:1px;
  border-radius:6px;
  background:#28204bbd;
  border:1px solid #ffffff88;
  color:white;
  font-size:clamp(6px,1.9vw,9px);
  font-weight:800;
  text-align:center;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  text-shadow:0 1px 2px #000;
}

.preview-empty-pet{
  width:100%;
  height:78%;
  display:flex;
  align-items:center;
  justify-content:center;
  color:#ffffffaa;
  font-size:clamp(6px,1.8vw,9px);
  text-align:center;
}

/* 6つのタイル */
.preview-middle{
  min-height:0;
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  grid-template-rows:repeat(2,minmax(0,1fr));
  gap:4px;
}

.preview-tile{
  min-width:0;
  min-height:0;
  border-radius:9px;
  border:1px solid #ffffff55;
  background:#ffffff24;
  display:flex;
  align-items:center;
  gap:3px;
  padding:3px;
  overflow:hidden;
}

.preview-tile:nth-child(even){
  background:#ffffff32;
}

.preview-tile-icon{
  flex:0 0 29%;
  font-size:clamp(13px,4.6vw,23px);
  text-align:center;
  filter:drop-shadow(0 1px 2px #0005);
}

.preview-tile-text{
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:2px;
  color:var(--tc,white);
  font-size:clamp(6px,1.8vw,9px);
  font-weight:800;
  line-height:1.2;
  overflow:hidden;
}

.preview-tile-text strong{
  font-size:clamp(7px,2.1vw,10px);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}

.preview-tile-text span{
  overflow:hidden;
  display:-webkit-box;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
}

/* 下段：5つのボタン */
.preview-bottom{
  min-height:0;
  display:grid;
  grid-template-columns:repeat(5,minmax(0,1fr));
  gap:4px;
}

.preview-nav{
  display:flex;
  justify-content:center;
  align-items:center;
  min-width:0;
  border-radius:8px;
  border:1px solid #ffffff66;
  background:#ffffff24;
  color:var(--tc,white);
  font-size:clamp(7px,2.2vw,10px);
  font-weight:900;
  white-space:nowrap;
  overflow:hidden;
}

/* フッター */
.preview-footer{
  min-width:0;
  display:flex;
  justify-content:center;
  align-items:center;
  color:var(--tc,#ffffffbb);
  font-size:clamp(6px,1.8vw,8px);
  font-weight:700;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}

/* 編集画面の説明 */
.preview-note{
  font-size:11px;
  color:#8b879d;
  margin:7px 2px 14px;
  line-height:1.5;
}
#dlOrder[hidden], #dlCancel[hidden], #themeDelete[hidden] { display:none; }
.dl-tabs { display:flex; gap:8px; margin:8px 0; }
.dl-tabs button { flex:1; padding:11px; border:1px solid #cfc9e8; border-radius:12px; background:#fff; color:#5a4fa0; font-weight:800; }
.dl-tabs button.on { background:#7b70c0; border-color:#7b70c0; color:#fff; }
.dl-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin:8px 0; }
.dl-tile { position:relative; min-width:0; display:flex; flex-direction:column; gap:4px; padding:6px; border:2px solid transparent; border-radius:12px; text-align:left; font:inherit; }
.dl-tile.on { border-color:#7b70c0; box-shadow:0 0 0 2px #7b70c0; }
.dl-tile strong { font-size:13px; overflow-wrap:anywhere; }
.dl-tile small { font-size:10px; overflow-wrap:anywhere; }
.dl-thumb { width:100%; height:72px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); grid-template-rows:minmax(0,1fr); align-items:end; gap:2px; padding:4px; border-radius:8px; overflow:hidden; background-size:cover; background-position:center; }
.dl-thumb img { width:100%; height:48px; min-width:0; object-fit:contain; }
.dl-badge { position:absolute; top:2px; left:2px; min-width:22px; height:22px; line-height:22px; border-radius:11px; background:#7b70c0; color:#fff; font-size:12px; text-align:center; }
.news-item { background:#fff; color:#33334d; border-radius:14px; padding:14px; margin:8px 0; }
.news-item summary { font-weight:800; }
.news-item p { white-space:pre-wrap; font-size:13px; line-height:1.6; margin:10px 0 0; }
</style>
</head>

<body>

<header>
  <div class="small">MONSABA WIDGET CUSTOMIZE</div>
  <h1>Clash Of Critters</h1>
  <button type="button" data-action="page" data-value="home" style="display:block;padding:0;background:none;color:inherit;font-size:12px;opacity:.9">ウィジェット設定</button>
</header>

<main>

<section id="home" class="page active">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <div class="section-title">設定メニュー</div>
    <button type="button" class="back" data-action="page" data-value="manual">📖 説明書</button>
  </div>
  <p class="section-sub">変更したい項目を選んでね。</p>

  <div class="home-grid">
    <button type="button" class="home-tile" data-action="page" data-value="tatari">
      <div class="emoji">🐾</div>
      <strong>タタ選択</strong>
      <small>属性・T1〜T4からお気に入りを選択</small>
    </button>

    <button type="button" class="home-tile" data-action="page" data-value="messages">
      <div class="emoji">💬</div>
      <strong>一言メッセージ編集</strong>
      <small>時間帯ごとのメッセージを編集</small>
    </button>

    <button type="button" class="home-tile wide" data-action="page" data-value="shortcuts">
      <div class="emoji">🔗</div>
      <strong>ショートカット管理</strong>
      <small>好きなページを登録してウィジェットに表示</small>
    </button>

    <button type="button" class="home-tile wide" data-action="page" data-value="tileSelect">
      <div class="emoji">🧩</div>
      <strong>タイル選択</strong>
      <small>表示する6個を選ぶ</small>
    </button>

    <button type="button" class="home-tile wide" data-action="page" data-value="themes">
      <div class="emoji">🎨</div>
      <strong>デザイン管理</strong>
      <small>デザインの追加と優先順位の変更</small>
    </button>

    <button type="button" class="home-tile wide" data-action="page" data-value="news">
      <div class="emoji">📢</div>
      <strong>お知らせ</strong>
      <small>更新や新デザインの内容をあとから確認</small>
    </button>
  </div>

  <div class="notice" style="margin-top:16px">
    タタリは最大4体まで固定できます。選ばなかった枠はランダムで登場します。
  </div>
</section>

<section id="tatari" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>

  <div id="pickTitle" class="section-title">🐾 タタ選択</div>
  <p class="section-sub">タタをタップして見た目を選んでね。</p>

  <div class="panel">
    <div class="counter">
      <span>固定するタタリ</span>
      <span><b id="selectedCount">0</b><span id="countLimit"> / 4体</span></span>
    </div>

    <div id="selectedNames" class="section-sub">まだ選択されていません</div>

    <button type="button" class="secondary danger" data-action="clearTatari">
      選択をすべて解除
    </button>
  </div>

  <div class="panel">
    <input id="tatariSearch" class="search" placeholder="タタリ名で検索...">

    <div class="section-sub">属性</div>
    <div id="attributeFilters" class="filters"></div>

    <div id="stageLabel" class="section-sub">進化段階</div>
    <div id="stageFilters" class="filters"></div>

    <div id="stageNotice" class="section-sub"></div>
  </div>

  <div id="tatariGallery" class="gallery"></div>

  <div class="pager">
    <button type="button" data-action="pageChange" data-value="-1">前へ</button>
    <span id="pageInfo"></span>
    <button type="button" data-action="pageChange" data-value="1">次へ</button>
  </div>

  <button type="button" id="pickSave" class="primary" data-action="saveTatari">
    タタ選択を保存
  </button>
</section>

<section id="messages" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>

  <div class="section-title">💬 一言メッセージ編集</div>
  <p class="section-sub">時間帯を選んで、表示する文章を編集できます。</p>

  <div class="panel">
    <label class="form-label" for="messageBand">時間帯</label>

    <select id="messageBand">
      <option value="morning">朝（6:00〜10:00）</option>
      <option value="day">昼（10:00〜16:00）</option>
      <option value="evening">夕方（16:00〜19:00）</option>
      <option value="night">夜（19:00〜24:00）</option>
      <option value="midnight">深夜（0:00〜6:00）</option>
    </select>

    <div id="messageList"></div>

    <label class="form-label" for="newMessage">新しいメッセージ</label>
    <textarea id="newMessage" rows="2" placeholder="追加する文章を入力..."></textarea>

    <button type="button" class="primary" data-action="addMessage">
      メッセージを追加
    </button>
  </div>
</section>

<section id="shortcuts" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>

  <div class="section-title">🔗 ショートカット管理</div>
  <p class="section-sub">登録数に制限はありません。ウィジェットに表示するものを3つまで選べます。</p>

  <div class="notice">
    表示中のショートカットは最大3つです。表示スイッチを切り替えてね。
  </div>

  <div class="panel">
    <div id="shortcutList"></div>
  </div>

  <div class="panel">
    <div class="section-title">新しいショートカット</div>

    <label class="form-label" for="shortcutIcon">アイコン（絵文字）</label>
    <input id="shortcutIcon" value="🔗" maxlength="4">

    <label class="form-label" for="shortcutName">名前</label>
    <input id="shortcutName" placeholder="例：タタリ図鑑">

    <label class="form-label" for="shortcutURL">URL</label>
    <input id="shortcutURL" placeholder="https://example.com" inputmode="url">

    <button type="button" class="primary" data-action="addShortcut">
      ショートカットを追加
    </button>
  </div>
</section>

<section id="themes" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>
  <div class="section-title">🎨 デザイン管理</div>
  <button type="button" class="primary" data-action="page" data-value="themeOrder">📋 デザイン一覧（優先順位）</button>
  <button type="button" class="primary" data-action="newTheme">新しいデザインを追加</button>
  <button type="button" class="primary" data-action="copyThemes">配信用JSONをコピー</button>
  <button type="button" class="secondary" data-action="toggleImages" data-value="listImages">配布画像一覧</button>
  <div id="listImages" hidden></div>
</section>

<section id="themeOrder" class="page">
  <button type="button" class="back" data-action="page" data-value="themes">← デザイン管理へ</button>
  <div class="section-title">📋 デザイン一覧</div>
  <div class="dl-tabs">
    <button type="button" id="dlLocal" data-action="themeSource" data-value="local">自作デザイン</button>
    <button type="button" id="dlRemote" data-action="themeSource" data-value="remote">配信デザイン</button>
  </div>
  <p class="section-sub" id="dlNote"></p>
  <button type="button" class="primary" id="dlOrder" data-action="orderToggle">順番変更</button>
  <button type="button" class="secondary" id="dlCancel" data-action="orderCancel" hidden>順番変更をやめる</button>
  <div class="dl-grid" id="dlList"></div>
</section>

<section id="manual" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>
  <div class="section-title">📖 説明書</div>
  <div class="panel" style="margin-bottom:10px"><strong>ウィジェットの見方</strong><p>上にタタリ、中段に6つのタイルが表示されます。[設定]でこの画面、[お知らせ]で未読のお知らせが開きます。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>🐾 タタ選択</strong><p>固定したいタタリを最大4体選んで保存します。選ばなかった枠はランダムです。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>💬 一言メッセージ編集</strong><p>時間帯ごとのメッセージを追加・編集・削除できます。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>🔗 ショートカット管理</strong><p>リンクは何個でも登録でき、ウィジェットに出すものを3つまで選びます。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>🧩 タイル選択</strong><p>6個まで選びます。足りない分は標準タイルが入ります。新しい配信タイルは、ここで選ぶと表示されます。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>🎨 デザイン管理</strong><p>条件のタタリと体数を決めてデザインを追加します。自作が配信より優先され、一覧の上ほど優先です。</p></div>
  <div class="panel" style="margin-bottom:10px"><strong>📢 お知らせ</strong><p>更新内容と新デザインの条件・プレビューを確認できます。</p></div>
  <p class="section-sub" style="text-align:center">SpecialThanks：みゃ</p>
</section>

<section id="news" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>
  <div class="section-title">📢 お知らせ</div>
  <div id="newsList"></div>
</section>

<section id="themeEdit" class="page">
  <button type="button" class="back" data-action="page" data-value="themes">← 一覧へ（保存しない）</button>
  <div class="panel">
    <label class="form-label">名前</label><input id="themeName">
    <label class="form-label">背景色（同じ色にすると単色）</label>
    <div style="display:flex;gap:8px">
      <input type="color" id="themeColor1" style="height:48px">
      <input type="color" id="themeColor2" style="height:48px">
    </div>
    <label class="form-label">文字の色</label>
    <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="themeTextOn" style="width:auto;margin:0">指定する（オフは自動）</label>
    <input type="color" id="themeText" style="height:48px">
    <label class="form-label">背景画像のURL（空欄なら通常の背景）</label>
    <input id="themeURL" inputmode="url" placeholder="https://...">
    <button type="button" class="secondary" data-action="toggleImages" data-value="formImages">配布画像から選ぶ</button>
    <div id="formImages" hidden></div>
    <label class="form-label">条件</label>
    <div id="themeCond" class="section-sub"></div>
    <button type="button" class="secondary" data-action="pickTheme">タタリを選ぶ</button>
    <label class="form-label">反映する体数（複数選択可）</label>
    <div id="themeCounts" style="display:flex;gap:14px;flex-wrap:wrap"></div>
  </div>
  <div class="preview-title">
    プレビュー｜実際のウィジェット表示イメージ
  </div>

  <div class="preview-widget" id="preview">
    <div class="preview-layout">

      <!-- ヘッダー -->
      <div class="preview-header">
        <div class="preview-header-title">
          Clash Of Critters🎄
        </div>
        <div class="preview-date">12/21</div>
      </div>

      <!-- タタ表示エリア -->
      <div class="preview-top" id="previewTop">
        <div class="preview-pets" id="previewPets"></div>
      </div>

      <!-- 中段：6つのタイル -->
      <div class="preview-middle">

        <div class="preview-tile">
          <div class="preview-tile-icon">💎</div>
          <div class="preview-tile-text">
            <strong>メイン</strong>
            <span>ラフトレース</span>
            <span>終了まであと10時間19分</span>
          </div>
        </div>

        <div class="preview-tile">
          <div class="preview-tile-icon">🎰</div>
          <div class="preview-tile-text">
            <strong>課金</strong>
            <span>貯金箱</span>
            <span>終了まであと1日10時間</span>
          </div>
        </div>

        <div class="preview-tile">
          <div class="preview-tile-icon">🧟</div>
          <div class="preview-tile-text">
            <strong>ゾンビラッシュ</strong>
            <span>開催中</span>
            <span>終了まであと19分</span>
          </div>
        </div>

        <div class="preview-tile">
          <div class="preview-tile-icon">🏝️</div>
          <div class="preview-tile-text">
            <strong>今週のバフ</strong>
            <span>弁当2倍・与ダメージ増加</span>
          </div>
        </div>

        <div class="preview-tile">
          <div class="preview-tile-icon">⚔️</div>
          <div class="preview-tile-text">
            <strong>ボスラリー</strong>
            <span>交代まであと10時間19分</span>
          </div>
        </div>

        <div class="preview-tile">
          <div class="preview-tile-icon">🔥</div>
          <div class="preview-tile-text">
            <strong>メイン（予定）</strong>
            <span>遺跡探索</span>
            <span>あと10時間19分</span>
          </div>
        </div>

      </div>

      <!-- 下段：5つのボタン -->
      <div class="preview-bottom">
        <div class="preview-nav">図鑑</div>
        <div class="preview-nav">ツール</div>
        <div class="preview-nav">更新</div>
        <div class="preview-nav">攻略</div>
        <div class="preview-nav">イベント</div>
      </div>

      <!-- フッター -->
      <div class="preview-footer" id="previewFooter">
        monsaba.com | テーマ名
      </div>

    </div>
  </div>
  <div id="pvNote" class="section-sub"></div>
  <button type="button" class="primary" data-action="saveTheme">このデザインを保存</button>
  <button type="button" class="secondary" id="themeDelete" data-action="deleteTheme">このデザインを削除</button>
</section>

<section id="tileSelect" class="page">
  <button type="button" class="back" data-action="page" data-value="home">← 設定トップへ</button>
  <div class="section-title">🧩 タイル選択</div>
  <p class="section-sub">タップした順に並びます（左上から右へ）。足りない分は標準タイルが入ります。</p>
  <div class="panel"><div id="tileList"></div></div>
  <div class="panel">
    <strong>自分のタイルを作る</strong>
    <label class="form-label">種類</label>
    <select id="myType">
      <option value="text">文字</option>
      <option value="countdown">カウントダウン</option>
      <option value="cycle">順番に切り替え</option>
    </select>
    <label class="form-label">タイトル</label><input id="myTitle">
    <label class="form-label">絵文字（空欄は⭐️）</label><input id="myEmoji">
    <label class="form-label">文章（文字・カウントダウン用）</label><input id="myText">
    <label class="form-label">日時（カウントダウンの期限、切り替えの開始）</label><input id="myStart" type="datetime-local">
    <label class="form-label">何時間ごと（切り替え用）</label><input id="myHours" type="number" value="24">
    <label class="form-label">切り替える内容（1行に1つ）</label><textarea id="myItems" rows="3"></textarea>
    <button type="button" class="primary" data-action="addMyTile">タイルを追加</button>
  </div>
</section>

</main>

<footer>monsaba.com · Clash Of Critters</footer>

<div id="modalBackdrop" class="modal-backdrop">
  <div class="modal">
    <h2 id="modalTitle"></h2>
    <p id="modalDescription"></p>
    <div id="modalFields"></div>
    <div class="modal-actions" id="modalActions"></div>
  </div>
</div>

<div id="statusMessage" class="status-message"></div>

<script>
const DATA = ${dataJSON};

let selected = [...(DATA.selected || [])];
let settings = DATA.settings || {};
let tatari = DATA.tatari || [];
const zombies = DATA.zombies || [];
const allUnits = tatari.concat(zombies);
let showZombies = false;
let zombieAttribute = "すべて";
let zombieRank = "すべて";

settings.themes = settings.themes || [];
let savedSelected = [...selected];
let draft = null;
let picking = false;

function current() {
  return picking ? draft.tatari : selected;
}

function baseId(key) {
  return key.replace(/[*?]$/, "");
}

function keyName(key) {
  const t = allUnits.find(x => x.id === baseId(key));
  const mark = key.endsWith("*") ? "✨" : key.endsWith("?") ? "（両方）" : "";
  return (t ? t.jp : baseId(key)) + mark;
}

function validCounts(t) {
  const max = Math.min(t.tatari.length, 4);
  const valid = (t.counts || []).filter(n => n <= max).sort();
  return valid.length || !max ? valid : [max];
}

function condText(t) {
  if (!t.tatari.length) return "未選択";
  return t.tatari.map(keyName).join("・") + " のうち " +
    validCounts(t).map(n => n + "体").join("か") + " が出たら切り替え";
}

function renderCounts() {
  const max = Math.min(new Set(draft.tatari.map(baseId)).size, 4);
  const on = validCounts(draft);
  let html = "";
  for (let n = 1; n <= max; n++) {
    html += '<label style="display:flex;align-items:center;gap:4px">' +
      '<input type="checkbox" value="' + n + '" style="width:auto;margin:0"' +
      (on.includes(n) ? " checked" : "") + '>' + n + '体</label>';
  }
  document.getElementById("themeCounts").innerHTML = html || "先にタタリを選んでね";
  document.getElementById("themeCond").textContent = condText(draft);
}

document.getElementById("themeCounts").addEventListener("change", () => {
  draft.counts = [...document.querySelectorAll("#themeCounts input:checked")]
    .map(x => Number(x.value));
  // 全部外した場合は最大の体数に戻る
  renderCounts();
});

// お知らせに載せる配信デザイン(古いお知らせは名前で探す)
function newsThemes(n) {
  if (n.themes) return n.themes;
  if (n.title !== "新デザインのお知らせ") return [];
  return (DATA.remoteThemes || []).filter(t =>
    (n.body + String.fromCharCode(10)).includes("・" + t.name + String.fromCharCode(10)));
}

// 編集画面のプレビューを複製して、反映時の見た目を作る
function themePreview(t) {
  const w = document.getElementById("preview").cloneNode(true);
  const q = c => w.querySelector("." + c);
  w.removeAttribute("id");
  w.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
  w.style.setProperty("--c1", t.color1);
  w.style.setProperty("--c2", t.color2);
  w.style.setProperty("--tc", t.textColor || "");
  w.style.background = "linear-gradient(135deg," + t.color1 + "," + t.color2 + ")";
  const url = t.imageURL && validWebURL(t.imageURL) ? t.imageURL : DATA.normalBg;
  q("preview-top").style.backgroundImage = "url(" + JSON.stringify(url) + ")";
  const footer = q("preview-footer");
  if (footer) footer.textContent = "monsaba.com | " + t.name;
  q("preview-pets").innerHTML = t.tatari.slice(0, 4).map(key => {
    const u = allUnits.find(x => x.id === baseId(key));
    return u ? '<div class="preview-pet"><img src="' + escapeHTML(u.image) +
      '"><div class="preview-pet-name">' + escapeHTML(keyName(key)) + '</div></div>' : "";
  }).join("");
  return w.outerHTML;
}

// お知らせ一覧(開いたものは既読にする)
function renderNews() {
  const box = document.getElementById("newsList");
  box.innerHTML = (DATA.news || []).map(n =>
    '<details class="news-item" data-id="' + escapeHTML(n.id) + '"><summary>' +
    (n.read ? "" : "🆕 ") + escapeHTML(n.title + " " + n.date) +
    '</summary><p>' + escapeHTML(n.body) + '</p>' +
    newsThemes(n).map(t => '<p><strong>' + escapeHTML(t.name) + '</strong><br>条件：' +
      escapeHTML(condText(t)) + '</p>' + themePreview(t)).join("") + '</details>'
  ).join("") || '<div class="empty">お知らせはありません</div>';

  box.querySelectorAll("details").forEach(d => {
    d.addEventListener("toggle", () => {
      const item = DATA.news.find(n => n.id === d.dataset.id);
      if (!d.open || !item || item.read) return;
      item.read = true;
      window.location.href = "clashsettings://read?id=" + encodeURIComponent(item.id);
    });
  });
}

// デザイン一覧(番号が小さいほど優先)
let themeSource = "local";
let picked = null; // 順番変更中はタップした順の番号

function renderThemeOrder() {
  const local = themeSource === "local";
  const list = local ? settings.themes : (DATA.remoteThemes || []);

  document.getElementById("dlLocal").classList.toggle("on", local);
  document.getElementById("dlRemote").classList.toggle("on", !local);
  document.getElementById("dlOrder").hidden = !local || list.length < 2;
  document.getElementById("dlOrder").textContent = picked ? "決定" : "順番変更";
  document.getElementById("dlCancel").hidden = !picked;
  document.getElementById("dlNote").textContent = !local
    ? "配信デザインは確認のみです。順番は変更できません。自作デザインが当てはまらないときに、番号順で使われます。"
    : picked
      ? "優先したい順にタップしてください（もう一度タップで解除）"
      : "番号が小さいほど優先。タップで編集できます";

  document.getElementById("dlList").innerHTML = list.map((t, i) => {
    const no = picked ? picked.indexOf(i) + 1 : i + 1;
    const mid = mixHex(t.color1, t.color2, 0.5);
    const [r, g, b] = [1, 3, 5].map(n => parseInt(mid.slice(n, n + 2), 16));
    const color = r * 0.299 + g * 0.587 + b * 0.114 < 140 ? "#fff" : "#000";
    const gradient = "linear-gradient(135deg," + t.color1 + "," + t.color2 + ")";
    const bg = t.imageURL && validWebURL(t.imageURL)
      ? "url(" + JSON.stringify(t.imageURL) + ")"
      : gradient;
    const pets = t.tatari.slice(0, 4).map(key => {
      const unit = allUnits.find(x => x.id === baseId(key));
      return unit ? '<img src="' + escapeHTML(unit.image) + '">' : "";
    }).join("");

    return '<button type="button" class="dl-tile' + (picked && no ? " on" : "") +
      '" data-action="themeTap" data-index="' + i +
      '" style="background:' + gradient + ';color:' + color + '">' +
      (no ? '<span class="dl-badge">' + no + '</span>' : "") +
      '<div class="dl-thumb" style="background-image:' + escapeHTML(bg) + '">' + pets + '</div>' +
      '<strong>' + escapeHTML(t.name) + '</strong>' +
      '<small>' + escapeHTML(condText(t)) + '</small></button>';
  }).join("") || '<div class="empty">' +
    (local ? "追加デザインはまだありません" : "配信デザインはありません") + '</div>';
}

function toggleOrder() {
  if (themeSource !== "local") return;
  if (!picked) {
    picked = [];
  } else {
    // タップしなかったデザインは今の順番のまま後ろに並ぶ
    if (picked.length) {
      settings.themes = picked.map(i => settings.themes[i])
        .concat(settings.themes.filter((t, i) => !picked.includes(i)));
      saveSettingsOnly();
    }
    picked = null;
  }
  renderThemeOrder();
}

function tapTheme(index) {
  if (themeSource !== "local") return;
  if (!picked) {
    editTheme(index);
    return;
  }
  const p = picked.indexOf(index);
  if (p < 0) picked.push(index);
  else picked.splice(p, 1);
  renderThemeOrder();
}

function mixHex(a, b, rate) {
  return "#" + [1, 3, 5].map(i =>
    Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - rate) +
      parseInt(b.slice(i, i + 2), 16) * rate).toString(16).padStart(2, "0")
  ).join("");
}

// 配布テーマ制作ツールと同じ見た目のプレビュー
function renderPreview() {
  const $ = id => document.getElementById(id);
  const c1 = $("themeColor1").value;
  const c2 = $("themeColor2").value;
  const url = $("themeURL").value.trim();
  const gradient = "linear-gradient(135deg," + c1 + "," + c2 + ")";
  const widget = $("preview");
  widget.style.setProperty("--tc", $("themeTextOn").checked ? $("themeText").value : "");
  widget.style.setProperty("--c1", c1);
  widget.style.setProperty("--c2", c2);
  widget.style.background = gradient;

  const note = $("pvNote");
  const src = url && validWebURL(url) ? url : DATA.normalBg;
  const show = u => {
    $("previewTop").style.backgroundImage =
      "linear-gradient(#0001,#0001),url(" + JSON.stringify(u) + ")";
  };
  note.textContent = "";
  show(src);
  const test = new Image();
  test.onerror = () => {
    if ($("themeURL").value.trim() !== url) return;
    note.textContent = "画像を読み込めません。画像そのもののURLか確認してね。";
    show(DATA.normalBg);
  };
  test.src = src;

  $("previewFooter").textContent =
    "monsaba.com | " + ($("themeName").value.trim() || "テーマ名");

  $("previewPets").innerHTML = [0, 1, 2, 3].map(i => {
    const key = draft.tatari[i];
    const t = key && allUnits.find(x => x.id === baseId(key));
    if (!t) {
      return '<div class="preview-pet"><div class="preview-empty-pet">' +
        (key ? "画像なし" : "タタ未選択") + '</div></div>';
    }
    return '<div class="preview-pet"><img src="' + escapeHTML(t.image) +
      '"><div class="preview-pet-name">' + escapeHTML(keyName(key)) + '</div></div>';
  }).join("");
}

["themeName", "themeColor1", "themeColor2", "themeURL", "themeText", "themeTextOn"].forEach(id =>
  document.getElementById(id).addEventListener("input", renderPreview));

// 配布画像一覧(GitHubの同じリポジトリの画像)
function toggleImages(boxId) {
  const box = document.getElementById(boxId);
  box.hidden = !box.hidden;
  if (box.hidden) return;

  const data = DATA.images;
  if (data.error || !data.list.length) {
    box.textContent = data.error || "配布画像はまだありません";
    return;
  }

  box.innerHTML = data.list.map((f, i) =>
    '<div style="margin:12px 0">' +
    '<img loading="lazy" src="' + escapeHTML(f.url) +
    '" style="width:100%;max-height:140px;object-fit:cover;border-radius:8px">' +
    '<div style="font-size:12px;word-break:break-all">' + escapeHTML(f.path) + '</div>' +
    '<button type="button" class="secondary" data-action="copyImage" data-index="' + i + '">URLをコピー</button>' +
    (boxId === "formImages"
      ? '<button type="button" class="secondary" data-action="useImage" data-index="' + i + '">背景に使う</button>'
      : "") +
    '</div>'
  ).join("");
}

function editTheme(index) {
  document.getElementById("formImages").hidden = true;
  const old = settings.themes[index];
  draft = old
    ? {...old, tatari:[...old.tatari], counts:[...(old.counts || [])]}
    : {id:"theme-" + Date.now(), name:"", color1:"#d5f0f1", color2:"#cde8d7", imageURL:"", tatari:[], counts:[]};
  document.getElementById("themeName").value = draft.name;
  document.getElementById("themeColor1").value = draft.color1;
  document.getElementById("themeColor2").value = draft.color2;
  document.getElementById("themeTextOn").checked = !!draft.textColor;
  document.getElementById("themeText").value = draft.textColor || "#ffffff";
  document.getElementById("themeURL").value = draft.imageURL;
  const del = document.getElementById("themeDelete");
  del.hidden = !old;
  del.dataset.index = index;
  openPage("themeEdit");
}

function readDraft() {
  draft.name = document.getElementById("themeName").value.trim();
  draft.color1 = document.getElementById("themeColor1").value;
  draft.color2 = document.getElementById("themeColor2").value;
  draft.textColor = document.getElementById("themeTextOn").checked ? document.getElementById("themeText").value : "";
  draft.imageURL = document.getElementById("themeURL").value.trim();
}

function saveTheme() {
  readDraft();
  if (!draft.tatari.length) {
    showStatus("条件のタタリを1体以上選んでね。");
    return;
  }
  if (draft.imageURL && !validWebURL(draft.imageURL)) {
    showStatus("URLは https:// または http:// から入力してね。");
    return;
  }
  draft.counts = validCounts(draft);
  draft.name = draft.name || "追加デザイン";
  const i = settings.themes.findIndex(t => t.id === draft.id);
  if (i >= 0) settings.themes[i] = draft;
  else settings.themes.push(draft);
  openPage("themes");
  saveSettingsOnly();
  showStatus("保存したよ。設定画面を閉じると反映されるよ。");
}

let attributeFilter = "すべて";
let stageFilter = "すべて";
let currentPage = 0;

const PAGE_SIZE = 12;

const bands = [
  ["morning","朝"],
  ["day","昼"],
  ["evening","夕方"],
  ["night","夜"],
  ["midnight","深夜"]
];

let modalAction = null;
let modalIndex = -1;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[c]));
}

function showStatus(message) {
  const el = document.getElementById("statusMessage");
  el.textContent = message;
  el.style.display = "block";

  if (window.statusTimer) {
    clearTimeout(window.statusTimer);
  }

  window.statusTimer = setTimeout(() => {
    el.style.display = "none";
  }, 2200);
}

const BUILTIN_TILES = [["main","メイン"],["paid","課金"],["rush","ゾンビラッシュ"],["buff","今週のバフ"],["boss","ボスラリー"],["next","メイン（予定）"],["news","お知らせ（自動表示）"]];

function tilePool() {
  return BUILTIN_TILES.map(x => ({id:x[0], title:x[1]})).concat(DATA.remoteTiles, settings.myTiles || []);
}

function renderTileSelect() {
  settings.tiles = settings.tiles.filter(id => tilePool().some(t => t.id === id));
  document.getElementById("tileList").innerHTML = tilePool().map(t => {
    const n = settings.tiles.indexOf(t.id) + 1;
    return '<div class="row-item"><div class="grow"><strong>' +
      escapeHTML((t.emoji ? t.emoji + " " : "") + (t.title || "タイル")) +
      '</strong></div><button type="button" data-action="toggleTile" data-id="' +
      escapeHTML(t.id) + '">' + (n ? n + "番目 ✓" : "選ぶ") + '</button>' +
      ((settings.myTiles || []).some(m => m.id === t.id)
        ? '<button type="button" data-action="deleteTile" data-id="' + escapeHTML(t.id) + '">削除</button>' : "") +
      '</div>';
  }).join("");
}

function addMyTile() {
  const v = id => document.getElementById(id).value.trim();
  const tile = {
    id: "my-" + Date.now(), type: v("myType"), title: v("myTitle"),
    emoji: v("myEmoji"), text: v("myText"), start: v("myStart"),
    hours: Number(v("myHours")), items: v("myItems")
  };
  if (!tile.title) return showStatus("タイトルを入れてね。");
  if (tile.type !== "text" && !tile.start) return showStatus("日時を入れてね。");
  if (tile.type === "cycle" && !(tile.items && tile.hours > 0)) return showStatus("切り替える内容と時間を入れてね。");
  settings.myTiles = (settings.myTiles || []).concat(tile);
  renderTileSelect();
  saveSettingsOnly();
  showStatus("追加したよ。「選ぶ」を押すと表示されます。");
}

function deleteTile(id) {
  settings.myTiles = settings.myTiles.filter(t => t.id !== id);
  renderTileSelect();
  saveSettingsOnly();
}

function toggleTile(id) {
  const i = settings.tiles.indexOf(id);
  if (i >= 0) settings.tiles.splice(i, 1);
  else if (settings.tiles.length >= 6) {
    showStatus("選べるのは6個まで。先に1個外してね。");
    return;
  } else settings.tiles.push(id);
  renderTileSelect();
  saveSettingsOnly();
}

function openPage(id) {
  if (picking && id === "home") {
    picking = false;
    id = "themeEdit";
  }
  document.querySelectorAll(".page").forEach(x => {
    x.classList.remove("active");
  });

  const page = document.getElementById(id);
  if (!page) return;

  page.classList.add("active");

  if (id === "news") renderNews();
  if (id === "themeOrder") {
    picked = null;
    renderThemeOrder();
  }
  if (id === "themeEdit") {
    renderCounts();
    renderPreview();
  }

  if (id === "tatari") {
    document.getElementById("pickTitle").textContent = picking ? "🎨 条件のタタリを選択" : "🐾 タタ選択";
    document.getElementById("countLimit").textContent = picking ? "体" : " / 4体";
    document.getElementById("pickSave").textContent = picking ? "この条件で決定" : "タタ選択を保存";
    currentPage = 0;
    renderFilters();
    renderTatari();
  }

  if (id === "tileSelect") renderTileSelect();
  if (id === "messages") renderMessages();
  if (id === "shortcuts") renderShortcuts();

  window.scrollTo(0, 0);
}

function filterChips(values, active, action) {
  return values.map(value =>
    '<button type="button" class="chip ' +
    (active === value ? "active" : "") +
    '" data-action="' + action + '" data-value="' +
    escapeHTML(value) + '">' +
    escapeHTML(value) +
    '</button>'
  ).join("");
}

function renderFilters() {
  const attributeOrder = ["水", "火", "草", "岩", "雷"];
  const allAttrs = [...new Set(tatari.map(t => t.element).filter(Boolean))];
  const attrs = showZombies
    ? ["無", ...attributeOrder]
    : [
        ...attributeOrder.filter(value => allAttrs.includes(value)),
        ...allAttrs.filter(value => !attributeOrder.includes(value))
      ];
  const stages = showZombies ? ["ノーマル", "ボス"] : ["T1", "T2", "T3", "T4"];

  document.getElementById("attributeFilters").innerHTML = filterChips(
    ["すべて", ...attrs],
    showZombies ? zombieAttribute : attributeFilter,
    "attributeFilter"
  );

  document.getElementById("stageLabel").textContent =
    showZombies ? "区分" : "進化段階";

  document.getElementById("stageFilters").innerHTML =
    filterChips(
      ["すべて", ...stages],
      showZombies ? zombieRank : stageFilter,
      "stageFilter"
    ) +
    '<button type="button" class="chip" data-action="zombieFilter">' +
    (showZombies ? "タタ" : "ゾンビ") + '</button>';

  const stageCount = tatari.filter(t => t.stage).length;

  document.getElementById("stageNotice").textContent =
    !showZombies && stageCount === 0
      ? "この図鑑データでは進化段階を判定できないため、T1〜T4の絞り込み結果が表示されない場合があります。"
      : "";
}

function setAttributeFilter(value) {
  if (showZombies) zombieAttribute = value;
  else attributeFilter = value;
  currentPage = 0;
  renderFilters();
  renderTatari();
}

function toggleZombies() {
  showZombies = !showZombies;
  currentPage = 0;
  renderFilters();
  renderTatari();
}

function setStageFilter(value) {
  if (showZombies) zombieRank = value;
  else stageFilter = value;
  currentPage = 0;
  renderFilters();
  renderTatari();
}

function getFilteredTatari() {
  const keyword = document
    .getElementById("tatariSearch")
    .value.trim()
    .toLowerCase();

  const attribute = showZombies ? zombieAttribute : attributeFilter;

  return (showZombies ? zombies : tatari).filter(t => {
    if (attribute !== "すべて" && t.element !== attribute) return false;

    if (showZombies) {
      if (zombieRank !== "すべて" && t.boss !== (zombieRank === "ボス")) {
        return false;
      }
    } else if (stageFilter !== "すべて" && t.stage !== stageFilter) {
      return false;
    }

    if (keyword) {
      const text = (t.jp + " " + t.en).toLowerCase();
      if (!text.includes(keyword)) return false;
    }

    return true;
  });
}

function renderSelectedInfo() {
  document.getElementById("selectedCount").textContent =
    current().length;

  document.getElementById("selectedNames").textContent =
    current().length
      ? current().map(keyName).join("・")
      : "まだ選択されていません";
}

function renderTatari() {
  const filtered = getFilteredTatari();
  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  currentPage = Math.min(currentPage, totalPages - 1);
  currentPage = Math.max(0, currentPage);

  const start = currentPage * PAGE_SIZE;
  const shown = filtered.slice(start, start + PAGE_SIZE);

  const gallery = document.getElementById("tatariGallery");

  if (!shown.length) {
    gallery.innerHTML =
      '<div class="empty">該当するタタリがいません</div>';
  } else {
    gallery.innerHTML = shown.map(t => {
      const key = current().find(k => baseId(k) === t.id);
      const isSelected = !!key;
      const mark = !key ? "" : key.endsWith("*") ? "✨" : key.endsWith("?") ? "両" : "✓";

      return '<button type="button" class="tatari-card ' +
        (isSelected ? "selected" : "") +
        '" data-action="toggleTatari" data-id="' +
        escapeHTML(t.id) + '">' +
        (isSelected ? '<span class="check">' + mark + '</span>' : '') +
        '<img src="' + escapeHTML(t.image) + '" loading="lazy" alt="">' +
        '<strong>' + escapeHTML(t.jp) + '</strong>' +
        '<small>' + escapeHTML(t.element || "属性不明") +
        ' · ' + escapeHTML(t.zombie ? (t.boss ? "ボス" : "ノーマル") : t.stage || "段階不明") + '</small>' +
        '</button>';
    }).join("");
  }

  document.getElementById("pageInfo").textContent =
    (currentPage + 1) + " / " + totalPages +
    " ページ · " + filtered.length + "体";

  renderSelectedInfo();
}

function changePage(delta) {
  const filtered = getFilteredTatari();
  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  currentPage = Math.max(
    0,
    Math.min(totalPages - 1, currentPage + delta)
  );

  renderTatari();
}

function toggleTatari(id) {
  const list = current();
  const index = list.findIndex(k => baseId(k) === id);

  if (index < 0) {
    if (!picking && list.length >= 4) {
      showStatus("固定できるタタリは4体までだよ。先に1体解除してね。");
      return;
    }
    list.push(id);
  } else if (list[index] === id && !zombies.some(z => z.id === id)) {
    list[index] = id + "*";
  } else if (picking && list[index] === id + "*") {
    list[index] = id + "?";
  } else {
    list.splice(index, 1);
  }

  renderTatari();
}

function clearTatari() {
  current().length = 0;
  renderTatari();
  showStatus("選択を解除したよ。保存ボタンを押してね。");
}

function saveTatari() {
  if (picking) {
    openPage("home");
    return;
  }
  savedSelected = [...selected];
  sendToScriptable();
  showStatus("変更を受け取ったよ。設定画面を閉じると保存されるよ。");
}

function renderMessages() {
  const key = document.getElementById("messageBand").value;
  const messages = settings.messages[key] || [];

  document.getElementById("messageList").innerHTML =
    messages.length
      ? messages.map((message, index) =>
          '<div class="message-item">' +
          '<span>' + escapeHTML(message) + '</span>' +
          '<button type="button" data-action="editMessage" data-index="' +
          index + '">編集</button>' +
          '<button type="button" data-action="deleteMessage" data-index="' +
          index + '">削除</button>' +
          '</div>'
        ).join("")
      : '<div class="empty">メッセージがありません</div>';
}

function addMessage() {
  const key = document.getElementById("messageBand").value;
  const value = document.getElementById("newMessage").value.trim();

  if (!value) {
    showStatus("メッセージを入力してね。");
    return;
  }

  if (!settings.messages[key]) {
    settings.messages[key] = [];
  }

  settings.messages[key].push(value);
  document.getElementById("newMessage").value = "";

  renderMessages();
  saveSettingsOnly();
  showStatus("メッセージを追加したよ。");
}

function renderShortcuts() {
  const list = settings.shortcuts || [];
  const visibleCount = list.filter(x => x.visible).length;

  document.getElementById("shortcutList").innerHTML =
    list.map((item, index) =>
      '<div class="row-item">' +
      '<div style="font-size:23px;width:32px;text-align:center">' +
      escapeHTML(item.icon || "🔗") + '</div>' +
      '<div class="grow"><strong>' + escapeHTML(item.name) +
      '</strong><small>' + escapeHTML(item.url) + '</small></div>' +
      '<button type="button" data-action="editShortcut" data-index="' +
      index + '">編集</button>' +
      '<button type="button" class="toggle ' +
      (item.visible ? "on" : "") +
      '" data-action="toggleShortcut" data-index="' +
      index + '" aria-label="表示切替"></button>' +
      (item.id === "builtin-game"
        // 見えないボタンを置いて、他の項目と位置を揃える
        ? '<button type="button" style="visibility:hidden" disabled>削除</button>'
        : '<button type="button" data-action="deleteShortcut" data-index="' +
          index + '">削除</button>') +
      '</div>'
    ).join("") +
    '<div class="section-sub" style="margin-top:10px">ウィジェット表示中：' +
    visibleCount + ' / 3</div>';
}

function validWebURL(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch (e) {
    return false;
  }
}

function addShortcut() {
  const icon =
    document.getElementById("shortcutIcon").value.trim() || "🔗";

  const name =
    document.getElementById("shortcutName").value.trim();

  const url =
    document.getElementById("shortcutURL").value.trim();

  if (!name || !url) {
    showStatus("名前とURLを入力してね。");
    return;
  }

  if (!validWebURL(url)) {
    showStatus("URLは https:// または http:// から入力してね。");
    return;
  }

  settings.shortcuts.push({
    id: "custom-" + Date.now() + "-" +
      Math.floor(Math.random() * 10000),
    name,
    url,
    icon,
    visible: false
  });

  document.getElementById("shortcutName").value = "";
  document.getElementById("shortcutURL").value = "";

  renderShortcuts();
  saveSettingsOnly();
  showStatus("ショートカットを追加したよ。");
}

function toggleShortcut(index) {
  const item = settings.shortcuts[index];
  if (!item) return;

  if (!item.visible) {
    const count = settings.shortcuts.filter(x => x.visible).length;

    if (count >= 3) {
      showStatus("ウィジェットに表示できるのは3つまでだよ。");
      return;
    }
  }

  item.visible = !item.visible;
  renderShortcuts();
  saveSettingsOnly();
}

function saveSettingsOnly() {
  sendToScriptable();
}

function openModal(title, description, fields, actions) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDescription").textContent =
    description || "";

  document.getElementById("modalFields").innerHTML =
    fields || "";

  document.getElementById("modalActions").innerHTML =
    actions || "";

  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  modalAction = null;
  modalIndex = -1;
}

function editMessage(index) {
  const key = document.getElementById("messageBand").value;
  const old = settings.messages[key][index];

  if (old === undefined) return;

  modalAction = "saveMessage";
  modalIndex = index;

  openModal(
    "メッセージを編集",
    "文章を変更して保存してね。",
    '<label class="form-label" for="modalText">メッセージ</label>' +
    '<textarea id="modalText" rows="4">' +
    escapeHTML(old) + '</textarea>',
    '<button type="button" class="modal-cancel" data-action="closeModal">キャンセル</button>' +
    '<button type="button" class="modal-save" data-action="confirmModal">保存</button>'
  );
}

function deleteMessage(index) {
  const key = document.getElementById("messageBand").value;

  if (!settings.messages[key] ||
      settings.messages[key][index] === undefined) return;

  modalAction = "confirmDeleteMessage";
  modalIndex = index;

  openModal(
    "メッセージを削除",
    "このメッセージを削除する？",
    "",
    '<button type="button" class="modal-cancel" data-action="closeModal">キャンセル</button>' +
    '<button type="button" class="modal-delete" data-action="confirmModal">削除する</button>'
  );
}

function editShortcut(index) {
  const item = settings.shortcuts[index];
  if (!item) return;

  modalAction = "saveShortcut";
  modalIndex = index;

  openModal(
    "ショートカットを編集",
    "名前・URL・アイコンを変更できるよ。",
    '<label class="form-label" for="modalName">名前</label>' +
    '<input id="modalName" value="' + escapeHTML(item.name) + '">' +
    '<label class="form-label" for="modalURL">URL</label>' +
    '<input id="modalURL" value="' + escapeHTML(item.url) + '" inputmode="url">' +
    '<label class="form-label" for="modalIcon">アイコン（絵文字）</label>' +
    '<input id="modalIcon" value="' + escapeHTML(item.icon || "🔗") + '" maxlength="4">',
    '<button type="button" class="modal-cancel" data-action="closeModal">キャンセル</button>' +
    '<button type="button" class="modal-save" data-action="confirmModal">保存</button>'
  );
}

function deleteShortcut(index) {
  if (!settings.shortcuts[index]) return;

  modalAction = "confirmDeleteShortcut";
  modalIndex = index;

  openModal(
    "ショートカットを削除",
    "このショートカットを削除する？",
    "",
    '<button type="button" class="modal-cancel" data-action="closeModal">キャンセル</button>' +
    '<button type="button" class="modal-delete" data-action="confirmModal">削除する</button>'
  );
}

function confirmModal() {
  if (modalAction === "confirmDeleteTheme") {
    settings.themes.splice(modalIndex, 1);
    closeModal();
    openPage("themeOrder");
    saveSettingsOnly();
    return;
  }

  if (modalAction === "saveMessage") {
    const key = document.getElementById("messageBand").value;
    const value = document.getElementById("modalText").value.trim();

    if (!value) {
      showStatus("空欄にはできないよ。削除を使ってね。");
      return;
    }

    settings.messages[key][modalIndex] = value;
    closeModal();
    renderMessages();
    saveSettingsOnly();
    showStatus("メッセージを編集したよ。");
    return;
  }

  if (modalAction === "confirmDeleteMessage") {
    const key = document.getElementById("messageBand").value;

    settings.messages[key].splice(modalIndex, 1);
    closeModal();
    renderMessages();
    saveSettingsOnly();
    showStatus("メッセージを削除したよ。");
    return;
  }

  if (modalAction === "saveShortcut") {
    const name =
      document.getElementById("modalName").value.trim();

    const url =
      document.getElementById("modalURL").value.trim();

    const icon =
      document.getElementById("modalIcon").value.trim() || "🔗";

    if (!name || !url) {
      showStatus("名前とURLを入力してね。");
      return;
    }

    if (!validWebURL(url)) {
      showStatus("URLは https:// または http:// から入力してね。");
      return;
    }

    const item = settings.shortcuts[modalIndex];
    if (!item) return;

    settings.shortcuts[modalIndex] = {
      ...item,
      name,
      url,
      icon
    };

    closeModal();
    renderShortcuts();
    saveSettingsOnly();
    showStatus("ショートカットを編集したよ。");
    return;
  }

  if (modalAction === "confirmDeleteShortcut") {
    settings.shortcuts.splice(modalIndex, 1);
    closeModal();
    renderShortcuts();
    saveSettingsOnly();
    showStatus("ショートカットを削除したよ。");
  }
}

// Scriptable側へ保存データを渡す
function sendToScriptable() {
  const payload = {
    type: "save",
    selected: savedSelected,
    settings
  };

  const encoded = encodeURIComponent(JSON.stringify(payload));
  window.location.href =
    "clashsettings://save?payload=" + encoded;
}

// =====================================================
// イベント処理：ボタン操作を一括管理
// =====================================================
document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;
  const index = Number(button.dataset.index);

  if (action === "toggleTile") toggleTile(button.dataset.id);
  else if (action === "addMyTile") addMyTile();
  else if (action === "deleteTile") deleteTile(button.dataset.id);
  else if (action === "copyThemes") {
    const json = JSON.stringify({themes: settings.themes, tiles: DATA.remoteTiles}, null, 2);
    window.location.href = "clashsettings://copy?payload=" + encodeURIComponent(json);
    showStatus("コピーしたよ。config.jsonの中身を全部置き換えてね。");
  }
  else if (action === "toggleImages") toggleImages(value);
  else if (action === "copyImage") {
    window.location.href = "clashsettings://copy?payload=" + encodeURIComponent(DATA.images.list[index].url);
    showStatus("URLをコピーしたよ。");
  }
  else if (action === "useImage") {
    document.getElementById("themeURL").value = DATA.images.list[index].url;
    document.getElementById("formImages").hidden = true;
    renderPreview();
  }
  else if (action === "newTheme") editTheme(-1);
  else if (action === "themeSource") {
    themeSource = value;
    picked = null;
    renderThemeOrder();
  }
  else if (action === "orderToggle") toggleOrder();
  else if (action === "orderCancel") {
    picked = null;
    renderThemeOrder();
  }
  else if (action === "themeTap") tapTheme(index);
  else if (action === "editTheme") editTheme(index);
  else if (action === "saveTheme") saveTheme();
  else if (action === "pickTheme") {
    readDraft();
    picking = true;
    openPage("tatari");
  }
  else if (action === "deleteTheme") {
    modalAction = "confirmDeleteTheme";
    modalIndex = index;
    openModal("デザインを削除", "このデザインを削除する？", "",
      '<button type="button" class="modal-cancel" data-action="closeModal">キャンセル</button>' +
      '<button type="button" class="modal-delete" data-action="confirmModal">削除する</button>');
  }
  else if (action === "page") openPage(value);
  else if (action === "attributeFilter") setAttributeFilter(value);
  else if (action === "stageFilter") setStageFilter(value);
  else if (action === "zombieFilter") toggleZombies();
  else if (action === "toggleTatari") toggleTatari(button.dataset.id);
  else if (action === "clearTatari") clearTatari();
  else if (action === "saveTatari") saveTatari();
  else if (action === "pageChange") changePage(Number(value));
  else if (action === "addMessage") addMessage();
  else if (action === "editMessage") editMessage(index);
  else if (action === "deleteMessage") deleteMessage(index);
  else if (action === "addShortcut") addShortcut();
  else if (action === "editShortcut") editShortcut(index);
  else if (action === "toggleShortcut") toggleShortcut(index);
  else if (action === "deleteShortcut") deleteShortcut(index);
  else if (action === "closeModal") closeModal();
  else if (action === "confirmModal") confirmModal();
});

document.getElementById("tatariSearch").addEventListener("input", () => {
  currentPage = 0;
  renderTatari();
});

document.getElementById("messageBand").addEventListener("change", () => {
  renderMessages();
});

document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target.id === "modalBackdrop") closeModal();
});

${unitData.toString()}
${variantList.toString()}
(${settingsExtra.toString()})(${JSON.stringify(SITE)});

// 初期表示
renderSelectedInfo();
</script>
</body>
</html>`;
}
// =====================================================
// WebViewを開いて設定を保存
// =====================================================
async function showSettings() {
  let tatariList;

  try {
    tatariList = await getTatariList();
  } catch (e) {
    const a = new Alert();
    a.title = "図鑑を取得できませんでした";
    a.message = String(e);
    a.addAction("OK");
    await a.presentAlert();
    return;
  }

  await loadRemoteThemes();
  await loadZombieImages();

  const web = new WebView();
  const html = makeSettingsHTML(tatariList, await getImages());

  let savedPayload = null;

  web.shouldAllowRequest = request => {
    try {
      const url = request.url || "";

      if (url.startsWith("clashsettings://copy")) {
        Pasteboard.copyString(decodeURIComponent(url.split("payload=")[1] || ""));
        return false;
      }

      if (url.startsWith("clashsettings://read")) {
        markNewsRead([decodeURIComponent(url.split("id=")[1] || "")]);
        return false;
      }

      if (url.startsWith("clashsettings://save")) {
        const query = url.split("?")[1] || "";
        const params = {};

        for (const part of query.split("&")) {
          const pair = part.split("=");
          params[pair[0]] = pair.slice(1).join("=");
        }

        if (params.payload) {
          savedPayload = JSON.parse(
            decodeURIComponent(params.payload)
          );
        }

        return false;
      }
    } catch (e) {
      console.log("設定受信エラー: " + e);
    }

    return true;
  };

  await web.loadHTML(html, SITE);
  await web.present(true);

  // WebViewを閉じた後、最後に受信したデータを保存
  if (savedPayload) {
    if (Array.isArray(savedPayload.selected)) {
      saveSelected(savedPayload.selected);
    }

    if (savedPayload.settings) {
      saveSettings(savedPayload.settings);
    }

  }
}

// =====================================================
// 画面を閉じたあと、Scriptableも閉じる
// =====================================================
function closeApp() {
  if (typeof App.close === "function") App.close();
}

// =====================================================
// ショートカット表示
// =====================================================
function addLinks(widget) {
  const outerRow = widget.addStack();
  outerRow.layoutHorizontally();
  outerRow.centerAlignContent();
  outerRow.addSpacer();

  const row = outerRow.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  row.size = new Size(CW, Y(31));

  USER_SETTINGS = loadSettings();

  const shortcuts = (USER_SETTINGS.shortcuts || [])
    .filter(x => x.visible)
    .slice(0, 3);

  const links = [
    ["設定", "settings"],
    ["更新", "refresh"],
    ...shortcuts.map(x => [
      x.name,
      x.url
    ])
  ];

  while (links.length < 5) {
    links.push(["未設定", null]);
  }

  for (let i = 0; i < 5; i++) {
    const labelText = links[i][0];
    const destination = links[i][1];

    const frame = row.addStack();
    frame.layoutVertically();
    frame.backgroundColor = new Color(T.border);
    frame.cornerRadius = 9;
    frame.setPadding(1, 1, 1, 1);
    frame.size = new Size(LINK_W, Y(31));

    const item = frame.addStack();
    item.layoutHorizontally();
    item.centerAlignContent();
    item.backgroundColor = new Color(T.cards[1][0]);
    item.cornerRadius = 9;
    item.setPadding(3, 2, 3, 2);
    item.size = new Size(LINK_W - 2, Y(29));

    item.addSpacer();

    const label = item.addText(labelText);
    label.font = Font.blackRoundedSystemFont(F(8));
    label.textColor = new Color(T.text);
    label.centerAlignText();
    label.lineLimit = 1;
    label.minimumScaleFactor = 0.45;

    item.addSpacer();

    if (destination === "settings") {
      item.url =
        URLScheme.forRunningScript() + "?mode=settings";

    } else if (destination === "refresh") {
      // setActionに対応した実行環境では、
      // Scriptableの画面を開かずに更新処理を呼び出す。
      if (typeof item.setAction === "function") {
        item.setAction("更新", { id: "refresh" });
      } else {
        // 通常のScriptableではURLSchemeで更新処理を起動する。
        item.url =
          URLScheme.forRunningScript() + "?mode=refresh";
      }

    } else if (destination === "clashgame://menu") {
      item.url = URLScheme.forRunningScript() + "?mode=games";

    } else if (destination) {
      item.url = destination;
    }

    if (i < 4) row.addSpacer();
  }

  outerRow.addSpacer();
}

// =====================================================
// ゲーム
// =====================================================
// サムネイル：GitHubの「Games」フォルダに「id.png」を置く
const GAME_THUMBS = "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/Games/";

// ゲームを増やす時はここに追加する
// ===== おべんとうパズル =====
async function bentoGameHTML() {
// =====================================================
// BENTO PUZZLE v0.7
// Full WebView Layout / Responsive Screen
// =====================================================

const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@800;900&display=swap">
<style>
*{box-sizing:border-box}

:root{
 --bg:#f4ead6;
 --brown:#493522;
 --light:#fffaf0;
 --border:#e4d2b6;
 --wood:#d8b78c;
 --wood-dark:#9c7047;
}

html,body{
 margin:0;
 width:100%;
 height:100%;
 min-height:100%;
 overflow:hidden;
 overscroll-behavior:none;
 background:var(--bg);
 color:var(--brown);
 font-family:-apple-system,BlinkMacSystemFont,sans-serif;
 user-select:none;
 -webkit-user-select:none;
 -webkit-touch-callout:none;
}

body{
 position:fixed;
 inset:0;
 width:100%;
 height:100%;
 touch-action:none;
}

button{
 border:0;
 border-radius:12px;
 padding:13px 10px;
 font-size:14px;
 font-weight:bold;
 background:#754d2d;
 color:white;
 touch-action:manipulation;
}

button.secondary{background:#b38b5d}
button:disabled{opacity:.35}

.screen{
 position:absolute;
 inset:0;
 display:none;
 overflow:hidden;
 padding:
  max(8px,env(safe-area-inset-top))
  max(10px,env(safe-area-inset-right))
  max(8px,env(safe-area-inset-bottom))
  max(10px,env(safe-area-inset-left));
}

.screen.active{
 display:flex;
 flex-direction:column;
}

/* START */

#startScreen{
 align-items:center;
 justify-content:flex-start;
 text-align:center;
 background:linear-gradient(160deg,#f9edda,#ead1a9);
 overflow-y:auto;
 touch-action:pan-y;
}

#startScreen>:first-child{margin-top:auto}
#startScreen>:last-child{margin-bottom:auto}

.logo{
 font-size:clamp(44px,12vw,62px);
 margin-bottom:8px;
}

.start-title{
 font-size:clamp(25px,7vw,30px);
 font-weight:900;
 letter-spacing:1px;
}

.start-sub{
 font-size:12px;
 color:#987b5c;
 margin-top:5px;
}

.start-bento{
 width:min(270px,75vw);
 aspect-ratio:1.35;
 background:var(--wood);
 border:7px solid var(--wood-dark);
 border-radius:24px;
 padding:10px;
 margin:clamp(12px,3vh,24px) auto;
 display:grid;
 grid-template-columns:repeat(3,1fr);
 grid-template-rows:repeat(2,1fr);
 gap:7px;
 box-shadow:0 6px 0 #805b39;
 flex-shrink:0;
}

.start-food{
 background:#fff4df;
 border-radius:12px;
 display:flex;
 align-items:center;
 justify-content:center;
 font-size:35px;
}

.rules{
 width:100%;
 max-width:340px;
 text-align:left;
 background:#fffaf0;
 border:1px solid var(--border);
 border-radius:14px;
 padding:13px;
 margin-bottom:18px;
 font-size:12px;
 line-height:1.8;
 flex-shrink:0;
}

.start-button{
 width:100%;
 max-width:340px;
 font-size:17px;
 padding:16px;
 flex-shrink:0;
}

.start-note{
 font-size:10px;
 color:#987b5c;
 margin-top:12px;
 flex-shrink:0;
}

/* GAME */

#gameScreen{
 padding:
  max(6px,env(safe-area-inset-top))
  max(10px,env(safe-area-inset-right))
  max(6px,env(safe-area-inset-bottom))
  max(10px,env(safe-area-inset-left));
 justify-content:space-between;
 gap:clamp(2px,0.7dvh,8px);
}

.header{
 display:flex;
 justify-content:space-between;
 align-items:center;
 margin:0;
 flex-shrink:0;
}

h1{
 font-size:clamp(17px,5vw,21px);
 margin:0;
 letter-spacing:1px;
}

.version{
 font-size:9px;
 color:#987b5c;
}

.stats{
 display:flex;
 gap:7px;
 margin:0;
 flex-shrink:0;
}

.stat{
 flex:1;
 background:var(--light);
 border:1px solid var(--border);
 border-radius:11px;
 padding:clamp(4px,0.8dvh,7px);
 text-align:center;
}

.stat small{
 display:block;
 font-size:9px;
 color:#987b5c;
}

.stat strong{
 font-size:clamp(17px,5vw,20px);
}

.section-title{
 font-size:12px;
 font-weight:bold;
 margin:0;
 flex-shrink:0;
}

/* BOARD */

.board-wrap{
 background:var(--wood);
 border:5px solid var(--wood-dark);
 border-radius:15px;
 padding:6px;
 box-shadow:0 4px 0 #805b39;

 width:min(100%,420px,52dvh);
 aspect-ratio:6/5;
 margin:0 auto;
 flex-shrink:1;
 min-height:0;
}

#board{
 width:100%;
 height:100%;
 display:grid;
 grid-template-columns:repeat(6,1fr);
 grid-template-rows:repeat(5,1fr);
 gap:3px;
}

.cell{
 position:relative;
 background:#fff8e9;
 border-radius:5px;
 border:1px solid #e3d3b9;
 display:flex;
 align-items:center;
 justify-content:center;
 font-size:clamp(14px,4.5vw,25px);
 min-width:0;
 min-height:0;
}

.cell.filled{background:#f4d9a9}
.cell.decoration{
 background:#d8e8bd;
 font-size:clamp(15px,4.5vw,25px);
}

.cell.preview-good{
 background:#b9e6a8;
 outline:2px solid #378d38;
}

.cell.preview-bad{
 background:#f3aaaa;
 outline:2px solid #bd3939;
}

.cell.wall-right{border-right:4px solid #a65e34}
.cell.wall-bottom{border-bottom:4px solid #a65e34}
.cell.wall-left{border-left:4px solid #a65e34}
.cell.wall-top{border-top:4px solid #a65e34}

#message{
 text-align:center;
 font-size:11px;
 color:#846747;
 min-height:16px;
 margin:0;
 flex-shrink:0;
}

/* PIECES */

.pieces{
 display:grid;
 grid-template-columns:repeat(3,1fr);
 gap:7px;
 flex-shrink:0;
}

.piece{
 background:var(--light);
 border:2px solid #e1cba9;
 border-radius:11px;
 padding:5px 3px;
 min-height:clamp(65px,10dvh,85px);
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:center;
 gap:4px;
 touch-action:none;
}

.piece.selected{
 border:3px solid #ed9b22;
 background:#fff0d3;
}

.piece.used{
 opacity:.25;
 pointer-events:none;
}

.piece-name{
 font-size:10px;
 font-weight:bold;
}

.mini{
 display:grid;
 gap:2px;
 justify-content:center;
 align-content:center;
}

.mini-cell{
 width:clamp(12px,4vw,16px);
 height:clamp(12px,4vw,16px);
 background:#e7b45e;
 border-radius:3px;
 font-size:clamp(9px,3vw,11px);
 display:flex;
 align-items:center;
 justify-content:center;
}

.controls{
 display:flex;
 gap:8px;
 margin:0;
 flex-shrink:0;
}

.controls button{
 flex:1;
 padding:clamp(8px,1.3dvh,11px) 6px;
 font-size:12px;
}

.angle{
 font-size:10px;
 color:#b07827;
 font-weight:bold;
}

.help{
 font-size:9px;
 color:#947b60;
 line-height:1.4;
 margin:0;
 flex-shrink:0;
 text-align:center;
}

#error{
 display:none;
 background:#ffe0dc;
 color:#9c2118;
 padding:9px;
 border-radius:8px;
 font-size:10px;
 white-space:pre-wrap;
 margin-top:5px;
 overflow:auto;
 max-height:70px;
}

/* DIALOG */

#overlay{
 display:none;
 position:fixed;
 inset:0;
 background:rgba(45,30,18,.72);
 align-items:center;
 justify-content:center;
 padding:20px;
 z-index:20;
}

#overlay.show{display:flex}

.dialog{
 background:#fff8e9;
 padding:22px;
 border-radius:18px;
 width:100%;
 max-width:330px;
 text-align:center;
}

.dialog h2{margin:0 0 10px}

.dialog p{
 font-size:13px;
 line-height:1.6;
 white-space:pre-line;
}

/* RESULT */

#resultScreen{
 padding:
  max(10px,env(safe-area-inset-top))
  max(12px,env(safe-area-inset-right))
  max(10px,env(safe-area-inset-bottom))
  max(12px,env(safe-area-inset-left));
 gap:clamp(6px,1.2dvh,10px);
}

.result-header{
 text-align:center;
 flex-shrink:0;
}

.result-header h2{
 font-size:27px;
 margin:2px 0 4px;
 color:#9b5b2e;
}

.result-header p{
 font-size:11px;
 color:#987b5c;
 margin:0;
}

.result-stats{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:8px;
 flex-shrink:0;
}

.result-stat{
 background:var(--light);
 border:1px solid var(--border);
 border-radius:12px;
 text-align:center;
 padding:8px;
}

.result-stat strong{
 display:block;
 font-size:23px;
}

.result-stat small{
 font-size:10px;
 color:#987b5c;
}

.collection-title{
 font-size:13px;
 font-weight:bold;
 flex-shrink:0;
}

.collection-scroll{
 flex:1;
 min-height:0;
 overflow-y:auto;
 overflow-x:hidden;
 overscroll-behavior:contain;
 -webkit-overflow-scrolling:touch;
 touch-action:pan-y;
 background:#ead8bb;
 border-radius:13px;
 padding:8px;
}

.collection-grid{
 display:grid;
 grid-template-columns:repeat(2,minmax(0,1fr));
 gap:8px;
}

.bento-card{
 background:var(--light);
 border:1px solid #dfc7a4;
 border-radius:11px;
 padding:7px;
 min-width:0;
}

.bento-label{
 font-size:10px;
 font-weight:bold;
 margin-bottom:5px;
 text-align:center;
}

.bento-thumb{
 background:var(--wood);
 border:3px solid var(--wood-dark);
 border-radius:8px;
 padding:4px;
 display:grid;
 grid-template-columns:repeat(6,1fr);
 grid-template-rows:repeat(5,1fr);
 gap:2px;
 aspect-ratio:6/5;
}

.thumb-cell{
 min-width:0;
 min-height:0;
 border-radius:2px;
 background:#fff8e9;
 display:flex;
 align-items:center;
 justify-content:center;
 font-size:clamp(10px,3vw,17px);
}

.thumb-cell.food{background:#f4d9a9}
.thumb-cell.deco{background:#d8e8bd}
.thumb-cell.wall-r{border-right:3px solid #a65e34}
.thumb-cell.wall-b{border-bottom:3px solid #a65e34}
.thumb-cell.wall-l{border-left:3px solid #a65e34}
.thumb-cell.wall-t{border-top:3px solid #a65e34}

.empty-collection{
 text-align:center;
 padding:28px 10px;
 font-size:12px;
 color:#987b5c;
 line-height:1.8;
}

.result-buttons{
 display:flex;
 gap:8px;
 flex-shrink:0;
}

.result-buttons button{
 flex:1;
 font-size:12px;
 padding:12px 5px;
}

.cell,.mini-cell,.thumb-cell{position:relative}
.art{position:absolute;inset:0;background-repeat:no-repeat}

/* CONVEYOR */

.belt{
 position:relative;
 overflow:hidden;
 flex-shrink:0;
 padding:7px 6px 17px;
 border-radius:14px;
 border-top:4px solid #9a9691;
 background:linear-gradient(90deg,#57534f 50%,#66625d 50%);
 background-size:28px 100%;
}

.belt::after{
 content:"";
 position:absolute;
 left:0;
 right:0;
 bottom:0;
 height:11px;
 background:#3c3936 radial-gradient(circle,#c9c5bf 0 3px,#85817c 4px,transparent 5px) 0 0/28px 11px;
}

.belt.moving{animation:belt .25s linear infinite}
@keyframes belt{to{background-position:-28px 0}}

/* SMALL SCREEN */

@media(max-height:740px){
 #gameScreen{gap:3px}
 .board-wrap{
  width:min(100%,420px,45dvh);
  padding:4px;
  border-width:4px;
 }
 .stat{padding:4px}
 .piece{min-height:62px;padding:3px}
 .controls button{padding:7px 5px}
 .help{font-size:8px}
 #message{font-size:10px;min-height:14px}
}

@media(max-height:620px){
 #gameScreen{gap:2px}
 .board-wrap{width:min(100%,420px,39dvh)}
 .section-title{font-size:10px}
 .piece{min-height:54px}
 .piece-name{font-size:9px}
 .help{font-size:7px}
 .header h1{font-size:16px}
 .stat strong{font-size:16px}
}

/* WIDE SCREEN */

@media(min-width:600px){
 #gameScreen{align-items:center}
 #gameScreen>*{width:100%;max-width:500px}
 #gameScreen .header,
 #gameScreen .stats,
 #gameScreen .section-title,
 #gameScreen #message,
 #gameScreen .pieces,
 #gameScreen .controls,
 #gameScreen .help{width:100%}
 #gameScreen .board-wrap{width:min(100%,420px,52dvh)}
}
/* 余白を詰める */
#gameScreen{
 padding-left:max(6px,env(safe-area-inset-left));
 padding-right:max(6px,env(safe-area-inset-right));
 justify-content:center;
 gap:6px;
}
#gameScreen .section-title,#gameScreen .help{display:none}
#gameScreen .board-wrap{width:min(100%,480px,56dvh);padding:4px}

/* ゲーム内風フレーム */
.boxart{width:130px;height:96px;flex-shrink:0;background:url(data:image/png;base64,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) center/contain no-repeat}
.boxart.small{width:66px;height:48px}

/* バラン（仕切り） */
.cell.wall-right{border-right:5px solid #35a23a}
.cell.wall-bottom{border-bottom:5px solid #35a23a}
.cell.wall-left{border-left:5px solid #35a23a}
.cell.wall-top{border-top:5px solid #35a23a}
.thumb-cell.wall-r{border-right:3px solid #35a23a}
.thumb-cell.wall-b{border-bottom:3px solid #35a23a}
.thumb-cell.wall-l{border-left:3px solid #35a23a}
.thumb-cell.wall-t{border-top:3px solid #35a23a}

#gameScreen{background:radial-gradient(#f1ead4 2px,transparent 3px) 0 0/22px 22px,#fffcef}
#gameScreen .header{
 padding:12px 10px 6px;
 border:3px solid #15101c;
 border-radius:20px 20px 10px 10px;
 background:
  linear-gradient(90deg,#f7b52c 25%,#a875e8 25% 50%,#c9e45a 50% 75%,#a875e8 75%) 0 0/88px 9px repeat-x,
  repeating-conic-gradient(#2b2830 0 25%,#1d1b22 0 50%) 0 0/24px 24px;
}
#gameScreen .header h1{color:#ffd95a;text-shadow:2px 2px 0 #15101c,-1px -1px 0 #15101c,1px -1px 0 #15101c,-1px 1px 0 #15101c}
#gameScreen .header .version{color:#cfc8e0}
#gameScreen .stat{background:#fffdf4;border:3px solid #15101c}
#gameScreen .board-wrap{background:#fffcef;border:3px solid #15101c;box-shadow:0 4px 0 #15101c}
#gameScreen .cell:not(.filled):not(.decoration):not(.preview-good):not(.preview-bad){background:#d9e2f8}
#gameScreen .cell{border-radius:8px}
#gameScreen .belt{border:3px solid #15101c}
#gameScreen .piece{border:3px solid #15101c;background:#d9e2f8}
#gameScreen .piece.selected{border-color:#ffb21f;background:#fff0d3}
#gameScreen .controls{
 padding:8px;
 border:3px solid #15101c;
 border-radius:14px;
 background:repeating-conic-gradient(#474064 0 25%,#3d3757 0 50%) 0 0/28px 28px;
}
#gameScreen .controls button{background:#9a55d8;border:3px solid #15101c;font-size:16px}

/* 結果画面の背景とキャラ */
.result-header{position:relative;overflow:hidden;flex-shrink:0}
.result-header>h2,.result-header>p{position:relative;z-index:1}
#resultBg{position:absolute;inset:0;background-size:cover;background-position:center}
#resultChara{position:relative;z-index:1;width:100%;height:min(22dvh,180px);background-repeat:no-repeat;background-position:center bottom;background-size:contain}

/* ゲーム画面のキャラクター */
.chara-top,.chara-bottom{background-repeat:no-repeat;background-position:center bottom;background-size:contain;pointer-events:none}
.chara-top{width:80px;height:64px;margin-left:auto;flex-shrink:0}
#gameScreen .controls{position:relative}
.chara-bottom{position:absolute;left:-4px;bottom:-4px;width:90px;height:90px}

/* タイトル */
#startScreen{background-color:#fff3d6;background-size:cover;background-position:center}
#startScreen:not(.has-bg){background-image:radial-gradient(#fff 3px,transparent 4px);background-size:22px 22px}
#startScreen.has-bg{background-size:cover;background-position:center;background-repeat:no-repeat}
#titleLogo,#titleHero,#titleHero>div{background-repeat:no-repeat;background-position:center bottom;background-size:contain;flex-shrink:0}
#titleLogo{width:100%;height:22dvh;display:flex;flex-direction:column;justify-content:center}
#titleLogo span{font-size:44px;line-height:1.15;font-weight:900;color:#f08a24;text-shadow:0 0 6px #fff,3px 3px 0 #fff,-3px -3px 0 #fff}
#titleLogo small{font-weight:900;color:#6a3b1f;font-size:18px}
#titleLogo.has-art>*{display:none}
#titleHero{position:relative;width:100%;height:40dvh;margin:8px 0}
#titleBento{position:absolute;inset:0}
#titleBento .boxart{margin:20px auto;width:200px;height:148px}
#titleBento.has-art .boxart{display:none}
#titleChara{position:absolute;left:0;bottom:0;width:58%;height:70%}
#startScreen .start-button{background:linear-gradient(#ffd85c,#f5a623);border:3px solid #a8641c;box-shadow:0 5px 0 #a8641c;border-radius:22px;font-size:28px;flex-shrink:0}
.howto{margin-top:14px;padding:10px 24px;font-size:16px;font-weight:700;color:#fff;background:#e9a23b;border:3px solid #a8641c;border-radius:14px;flex-shrink:0}
#startScreen .rules{display:none;flex-shrink:0;margin-top:12px}
#startScreen .rules.open{display:block}

/* ゲーム画面 */
#gameScreen .header{background:linear-gradient(90deg,#f7b52c 50%,#c9e45a 50%) 0 0/70px 9px repeat-x,#9255d0;border-color:#3d2163}
#gameScreen .header h1{color:#fff;font-size:21px;white-space:nowrap}
#gameScreen .header .version,#gameScreen .header .boxart{display:none}
#gameScreen .chara-top{width:96px;height:76px}
#gameScreen .board-wrap{border-color:#5a2f8f;box-shadow:0 4px 0 #5a2f8f}
#gameScreen #board{gap:0}
#gameScreen .cell{border-width:0;border-radius:0;box-shadow:inset 0 0 0 2px #fffcef}
#gameScreen .cell.wall-right{border-right:5px solid #35a23a}
#gameScreen .cell.wall-bottom{border-bottom:5px solid #35a23a}
#gameScreen .cell.wall-left{border-left:5px solid #35a23a}
#gameScreen .cell.wall-top{border-top:5px solid #35a23a}
#gameScreen .cell:has(.art){background:#f6e2bd;box-shadow:none}
.mini{gap:3px!important}
:has(>.thumb-cell){gap:0!important}
.thumb-cell:has(.art){border-radius:0}

/* 結果画面 */
.result-header h2{font-size:48px;color:#ffb321;text-shadow:2px 2px 0 #8a4b12,-2px -2px 0 #8a4b12,2px -2px 0 #8a4b12,-2px 2px 0 #8a4b12}
.result-header p{color:#5a3418;font-weight:700}
.collection-grid>:only-child{grid-column:1/-1}
#resultScreen .result-buttons button{background:#d9952f;border-bottom:5px solid #9a6417}
#resultScreen .result-buttons button.secondary{background:#9a82c9;border-bottom-color:#6c579b}

/* 縁取り */
#resultScreen .result-header{border:4px solid #7a4a22;border-radius:22px;background-clip:padding-box}
#resultScreen .collection-scroll{border:4px solid #7a4a22;border-radius:20px}
#resultScreen .result-buttons button,#resultScreen .result-buttons button.secondary,#startScreen .start-button,.howto,#gameScreen .controls button{border:4px solid #7a4a22;border-radius:18px}

/* ゲーム内風の太文字 */
body,button{font-family:"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif;font-weight:800}
h1,h2,button,strong,#titleLogo span{font-weight:900}
button,#gameScreen .header h1,.result-header h2{paint-order:stroke fill;-webkit-text-stroke:4px #5a3114;color:#fff;text-shadow:0 2px 0 #5a3114}
.result-header h2{color:#ffc31f;-webkit-text-stroke-width:7px}
.result-header p,.collection-title,#message{font-weight:900;color:#5a3418;text-shadow:0 0 3px #fff,0 0 3px #fff}

/* 遊び方ポップアップ */
#startScreen .rules.open{
 position:fixed;
 z-index:20;
 left:18px;
 right:18px;
 top:50%;
 transform:translateY(-50%);
 width:auto;
 max-width:420px;
 max-height:76dvh;
 overflow-y:auto;
 margin:0 auto;
 background:#fffaf0;
 border:4px solid #7a4a22;
 border-radius:22px;
 box-shadow:0 0 0 100vmax rgba(40,20,5,.55);
}
.rules .howto{display:block;margin:14px auto 0}

/* セット終了の縁は黒 */
#gameScreen .controls button{border-color:#000}

/* 上の帯：紫の中に白枠と2色タイル */
#gameScreen .header{position:relative;padding:18px 16px 12px;overflow:visible}
#gameScreen .header::before{
 content:"";
 position:absolute;
 inset:14px 7px 7px;
 border:3px solid #fff;
 border-radius:12px;
 background:linear-gradient(#9255d0 50%,#b98ce8 50%);
}
#gameScreen .header>*{position:relative;z-index:1}

/* 上のリス：大きめ＋白い縁取り */
#gameScreen .chara-top{
 width:116px;
 height:94px;
 margin-top:-14px;
 margin-bottom:-6px;
 filter:drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff);
}

/* 配置した具材は外周だけ縁取り */
.edge{position:absolute;inset:0;box-sizing:border-box;border:0 solid #5a3114;pointer-events:none}
.mini-cell .edge{display:none}

/* 下のリスにも白い縁取り */
#gameScreen .chara-bottom{filter:drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)}

/* 細いバラン */
#gameScreen .cell.wall-right{border-right:2px solid #35a23a}
#gameScreen .cell.wall-bottom{border-bottom:2px solid #35a23a}
#gameScreen .cell.wall-left{border-left:2px solid #35a23a}
#gameScreen .cell.wall-top{border-top:2px solid #35a23a}
.thumb-cell.wall-r{border-right:1.5px solid #35a23a}
.thumb-cell.wall-b{border-bottom:1.5px solid #35a23a}
.thumb-cell.wall-l{border-left:1.5px solid #35a23a}
.thumb-cell.wall-t{border-top:1.5px solid #35a23a}

/* 内側の角の丸みが隣のマスにも描けるようにする */
#gameScreen .cell,.thumb-cell{overflow:visible}

.art{z-index:1}
.edge{z-index:2}

</style>
</head>
<body>

<!-- START -->
<div id="startScreen" class="screen active art-title_bg">
 <div id="titleLogo" class="art-title_logo"><span>おべんとう<br>パズル</span><small>BENTO PUZZLE</small></div>
 <div id="titleHero">
  <div id="titleBento" class="art-title_bento"><div class="boxart"></div></div>
  <div id="titleChara" class="art-chara_title"></div>
 </div>
 <button class="start-button" onclick="startGame()">スタート ▶</button>
 <button type="button" class="howto" onclick="document.querySelector('.rules').classList.add('open')">？ あそびかた</button>
 <div class="rules">
  <b>📖 あそびかた</b><br>
  ・具材をタップすると向きが回転するよ。<br>
  ・具材をドラッグしてお弁当箱に配置！<br>
  ・お弁当箱をすべて埋めるとステージクリア。<br>
  ・バランは具材をまたいで置けない仕切りだよ。<br>
  ・飾りのマスには具材を置けないよ。<br>
  <b>💰 コストのしくみ</b><br>
  3個使用：消費0 ／ 2個使用：消費1<br>
  1個使用：消費2 ／ 0個使用：消費3<br>
  最初のコストは10。ステージクリアで10に回復！
 <br>
  <button type="button" class="howto" onclick="this.parentNode.classList.remove('open')">閉じる</button>
 </div>

</div>

<!-- GAME -->
<div id="gameScreen" class="screen">
 <div class="header">
  <div>
   <h1>おべんとうパズル</h1>
   <div class="version">VERSION 0.7</div>
  </div>
  <div class="chara-top art-chara_game1"></div>
  <div class="boxart small"></div>
 </div>

 <div class="stats">
  <div class="stat"><small>STAGE</small><strong id="stage">1</strong></div>
  <div class="stat"><small>COST</small><strong id="cost">10</strong></div>
  <div class="stat"><small>空きマス</small><strong id="remaining">30</strong></div>
 </div>

 <div class="section-title">🍱 お弁当箱</div>
 <div class="board-wrap"><div id="board"></div></div>
 <div id="message">タップで回転、ドラッグで配置！</div>

 <div class="section-title">🍳 具材（3個セット）</div>
 <div class="belt" id="belt"><div class="pieces" id="pieces"></div></div>

 <div class="controls">
  <button type="button" class="secondary" id="finish" onclick="finishSet()">セット終了</button>
  <div class="chara-bottom art-chara_game2"></div>
 </div>

 <div class="help">
  タップ：回転　／　ドラッグ：お弁当箱へ配置
 </div>

 <div id="error"></div>
</div>

<!-- RESULT -->
<div id="resultScreen" class="screen">
 <div class="result-header">
  <div id="resultBg"></div>
  <h2>RESULT!</h2>
  <p>今回のお弁当づくりの記録</p>
  <div id="resultChara"></div>
 </div>

 <div class="result-stats">
  <div class="result-stat"><strong id="resultStage">1</strong><small>到達ステージ</small></div>
  <div class="result-stat"><strong id="resultCount">0</strong><small>完成したお弁当</small></div>
 </div>

 <div class="collection-title">🍱 今回作ったお弁当</div>

 <div class="collection-scroll" id="collectionScroll">
  <div class="collection-grid" id="collectionGrid"></div>
 </div>

 <div class="result-buttons">
  <button onclick="restartGame()">もう一度遊ぶ</button>
  <button class="secondary" onclick="showTitle()">タイトルに戻る</button>
 </div>
</div>

<div id="overlay">
 <div class="dialog">
  <h2 id="dialogTitle">🎉 STAGE CLEAR!</h2>
  <p id="dialogText"></p>
  <button type="button" id="dialogButton" onclick="dialogAction()">次のステージへ</button>
 </div>
</div>

<script>
"use strict";

var W=6,H=5;
var board=[],walls=new Set(),pieces=[];
var selected=-1,gesture=null,drag=null;
var stage=1,cost=10,gameOver=false;
var completedBentos=[];
var gameStarted=false;
var nextSetTimer=null;
var conveying=false;

var foods=[
 {name:"たまご焼き",key:"tamagoyaki",emoji:"🍳",shape:[[0,0],[1,0]]},
 {name:"からあげ",key:"karaage",emoji:"🍗",shape:[[0,0],[1,0],[0,1],[1,1]]},
 {name:"ポテトサラダ",key:"broccoli",emoji:"🥦",shape:[[0,0],[0,1],[1,1]]},
 {name:"いなり寿司",key:"inari",emoji:"🍣",shape:[[0,0],[1,0],[2,0]]},
 {name:"ミニトマト",key:"minitomato",emoji:"🍅",shape:[[0,0]]},
 {name:"おにぎり",key:"onigiri",emoji:"🍙",shape:[[0,0],[1,0],[0,1],[1,1]]},
 {name:"えびフライ",key:"ebifry",emoji:"🍤",shape:[[0,0],[0,1],[1,1],[2,1]]},
 {name:"アスパラベーコン",key:"asparagus_bacon",emoji:"🥓",shape:[[1,0],[0,1],[1,1],[2,1],[1,2]]}
];

function error(e){
 var el=document.getElementById("error");
 if(!el)return;
 el.style.display="block";
 el.textContent="エラー：\\n"+(e.stack||String(e));
}

window.onerror=function(m,s,l,c){
 error(m+"\\n行："+l+" 列："+c);
 return true;
};

window.onunhandledrejection=function(e){
 error(e.reason||e);
};

function say(t){
 document.getElementById("message").textContent=t;
}

function key(x,y){return x+","+y;}

function showScreen(id){
 document.querySelectorAll(".screen").forEach(function(s){
  s.classList.remove("active");
 });
 document.getElementById(id).classList.add("active");
}

function startGame(){
 stage=1;
 cost=10;
 completedBentos=[];
 gameStarted=true;
 makeStage();
 showScreen("gameScreen");
}

function restartGame(){startGame();}

function showTitle(){
 document.getElementById("overlay").classList.remove("show");
 showScreen("startScreen");
}

function addWall(x1,y1,x2,y2){
 walls.add(key(x1,y1)+"|"+key(x2,y2));
 walls.add(key(x2,y2)+"|"+key(x1,y1));
}

function wallBetween(a,b){
 return walls.has(key(a[0],a[1])+"|"+key(b[0],b[1]));
}

function rotateShape(shape){
 var next=shape.map(function(p){
  return [-p[1],p[0]];
 });
 var minX=Math.min.apply(null,next.map(function(p){return p[0];}));
 var minY=Math.min.apply(null,next.map(function(p){return p[1];}));
 return next.map(function(p){
  return [p[0]-minX,p[1]-minY];
 });
}

function makeStage(){
 board=Array(W*H).fill(null);
 walls=new Set();
 selected=-1;
 gesture=null;
 drag=null;
 gameOver=false;

 var decoCount=Math.min(2,Math.floor(stage/2)+1);
 var candidates=[];

 for(var i=0;i<W*H;i++)candidates.push(i);

 for(var d=0;d<decoCount;d++){
  var n=Math.floor(Math.random()*candidates.length);
  var idx=candidates.splice(n,1)[0];
  board[idx]={
   type:"decoration",
   emoji:d%2===0?"🥕":"🌼",
   art:{key:d%2===0?"carrot":"flower",x:0,y:0,w:1,h:1,rot:0}
  };
 }

 var edges=[];

 for(var y=0;y<H;y++){
  for(var x=0;x<W;x++){
   if(x<W-1)edges.push([[x,y],[x+1,y]]);
   if(y<H-1)edges.push([[x,y],[x,y+1]]);
  }
 }

 var wallCount=Math.min(3,Math.floor(stage/2)+1);

 for(var w=0;w<wallCount;w++){
  var pick=Math.floor(Math.random()*edges.length);
  var edge=edges.splice(pick,1)[0];
  addWall(edge[0][0],edge[0][1],edge[1][0],edge[1][1]);
 }

 newSet();
}

function setBelt(on){
 conveying=on;
 document.getElementById("belt").classList[on?"add":"remove"]("moving");
}

// 今のおかずを左へ流してから、次のセットを呼ぶ
function sendNextSet(){
 clearTimeout(nextSetTimer);
 selected=-1;
 setBelt(true);
 renderPieces();
 updateControls();

 document.querySelectorAll(".piece").forEach(function(el){
  el.animate(
   [{transform:"translateX(0)"},{transform:"translateX(-110vw)"}],
   {duration:450,easing:"ease-in",fill:"forwards"}
  );
 });

 nextSetTimer=setTimeout(newSet,450);
}

// 右からおかずが流れてくる
function conveyIn(){
 setBelt(true);
 updateControls();

 document.querySelectorAll(".piece").forEach(function(el,i){
  el.animate(
   [{transform:"translateX(110vw)"},{transform:"translateX(0)"}],
   {duration:700,delay:i*150,easing:"ease-out",fill:"backwards"}
  );
 });

 nextSetTimer=setTimeout(function(){
  setBelt(false);
  updateControls();
 },1000);
}

// 画像の中の、このマスが担当する部分
function artInfo(p,k){
 return {
  key:p.key,
  x:p.base[k][0],
  y:p.base[k][1],
  w:Math.max.apply(null,p.base.map(function(v){return v[0];}))+1,
  h:Math.max.apply(null,p.base.map(function(v){return v[1];}))+1,
  rot:p.rotation
 };
}

// 画像があれば画像、なければ絵文字
function drawFood(el,emoji,a){
 if(!a||!window.ART||!window.ART[a.key]){
  el.textContent=emoji||"";
  return;
 }
 var t=document.createElement("div");
 t.className="art art-"+a.key;
 t.style.backgroundSize=(a.w*100)+"% "+(a.h*100)+"%";
 t.style.backgroundPosition=(a.w>1?a.x/(a.w-1)*100:0)+"% "+(a.h>1?a.y/(a.h-1)*100:0)+"%";
 t.style.transform="rotate("+a.rot+"deg)";
 // ポテトサラダは画像のつなぎ目に隙間があるので、顔のマスを胴体側へ寄せる
 if(a.key==="broccoli"&&a.x===1&&el.className.indexOf("mini")<0){
  t.style.transform+=" translateX(-7%)";
 }
 el.appendChild(t);
}

// 完成数で結果画面の背景とキャラを切り替える
function showResultArt(count){
 var tier=count>=4?"gold":["angry","normal","bronze","silver"][count];
 document.getElementById("resultBg").className="art-bg_"+tier;
 document.getElementById("resultChara").className="art-chara_"+tier;
}

if(window.ART&&window.ART.title_logo)document.getElementById("titleLogo").classList.add("has-art");
if(window.ART&&window.ART.title_bento)document.getElementById("titleBento").classList.add("has-art");

if(window.ART&&window.ART.title_bg)document.getElementById("startScreen").classList.add("has-bg");

// カップの色：[縁, マス]（緑はバランの色なので使わない）
var CUPS={
 tamagoyaki:["#1f6b3a","#cfe6d3"],
 karaage:["#45c39c","#d3f4e8"],
 broccoli:["#e8701a","#ffd8b5"],
 inari:["#d3302f","#ffcaca"],
 minitomato:["#e0b000","#fff0a6"],
 onigiri:["#1f2f66","#cdd4ee"],
 ebifry:["#3fb4e8","#d3f0fc"],
 asparagus_bacon:["#e0559b","#ffd3e8"]
};

// 同じおかずが隣り合うマスは、ひとつのカップにまとめる
function drawCup(el,arr,x,y,size){
 var v=arr[y*W+x];
 var key=v&&v.art&&v.art.key;
 var color=CUPS[key];
 if(!color)return;

 function same(dx,dy){
  var nx=x+dx,ny=y+dy;
  if(nx<0||ny<0||nx>=W||ny>=H)return false;
  var n=arr[ny*W+nx];
  return !!(n&&n.art&&n.art.key===key);
 }

 var t=same(0,-1),r=same(1,0),b=same(0,1),l=same(-1,0);
 var rad=(size*3)+"px";
 var corner=[!t&&!l,!t&&!r,!b&&!r,!b&&!l].map(function(on){return on?rad:"0";}).join(" ");

 el.style.background=color[1];
 el.style.borderRadius=corner;

 var line=document.createElement("div");
 line.className="edge";
 line.style.borderColor=color[0];
 line.style.borderWidth=[t,r,b,l].map(function(s){return s?"0":size+"px";}).join(" ");
 line.style.borderRadius=corner;
 el.appendChild(line);

 // L字の内側の角：空いている側へ丸くはみ出して埋める
 var R=size*5;
 [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(d){
  var dx=d[0],dy=d[1];
  if(!same(dx,0)||!same(0,dy)||same(dx,dy))return;
  var fill=document.createElement("div");
  fill.style.position="absolute";
  fill.style.zIndex="3";
  fill.style.pointerEvents="none";
  fill.style.width=fill.style.height=(R+size)+"px";
  fill.style[dx>0?"left":"right"]="calc(100% - "+size+"px)";
  fill.style[dy>0?"top":"bottom"]="calc(100% - "+size+"px)";
  fill.style.background="radial-gradient(circle at "+(dx>0?"100%":"0")+" "+(dy>0?"100%":"0")+
   ",transparent "+(R-.5)+"px,"+color[0]+" "+R+"px,"+color[0]+" "+(R+size)+"px,"+color[1]+" "+(R+size+.5)+"px)";
  el.appendChild(fill);
 });
}

function newSet(){
 clearTimeout(nextSetTimer);
 pieces=[];

 for(var i=0;i<3;i++){
  var f=foods[Math.floor(Math.random()*foods.length)];
  pieces.push({
   name:f.name,
   emoji:f.emoji,
   key:f.key,
   base:f.shape,
   shape:f.shape.map(function(p){return [p[0],p[1]];}),
   used:false,
   rotation:0
  });
 }

 selected=-1;
 gesture=null;
 drag=null;
 render();
 conveyIn();
}

function renderBoard(){
 var el=document.getElementById("board");
 el.innerHTML="";

 for(var y=0;y<H;y++){
  for(var x=0;x<W;x++){
   var idx=y*W+x;
   var cell=document.createElement("div");

   cell.className="cell";
   cell.dataset.x=x;
   cell.dataset.y=y;

   var v=board[idx];

   if(v){
    cell.classList.add(
     v.type==="decoration"?"decoration":"filled"
    );
    drawFood(cell,v.emoji,v.art);
    drawCup(cell,board,x,y,2);
   }

   if(x<W-1&&walls.has(key(x,y)+"|"+key(x+1,y)))
    cell.classList.add("wall-right");

   if(x>0&&walls.has(key(x,y)+"|"+key(x-1,y)))
    cell.classList.add("wall-left");

   if(y<H-1&&walls.has(key(x,y)+"|"+key(x,y+1)))
    cell.classList.add("wall-bottom");

   if(y>0&&walls.has(key(x,y)+"|"+key(x,y-1)))
    cell.classList.add("wall-top");

   el.appendChild(cell);
  }
 }

 updateRemaining();
}

function updateRemaining(){
 document.getElementById("remaining").textContent=
  board.filter(function(v){return v===null;}).length;
}

function renderPieces(){
 var el=document.getElementById("pieces");
 el.innerHTML="";

 pieces.forEach(function(p,i){
  var box=document.createElement("div");
  box.className="piece";

  if(i===selected)box.classList.add("selected");
  if(p.used)box.classList.add("used");

  var maxX=Math.max.apply(null,p.shape.map(function(v){return v[0];}));
  var maxY=Math.max.apply(null,p.shape.map(function(v){return v[1];}));

  var mini=document.createElement("div");
  mini.className="mini";
  mini.style.gridTemplateColumns="repeat("+(maxX+1)+",16px)";
  mini.style.gridTemplateRows="repeat("+(maxY+1)+",16px)";

  for(var y=0;y<=maxY;y++){
   for(var x=0;x<=maxX;x++){
    var c=document.createElement("div");
    c.className="mini-cell";

    var found=p.shape.some(function(v){
     return v[0]===x&&v[1]===y;
    });

    if(found){
     var k=p.shape.findIndex(function(v){return v[0]===x&&v[1]===y;});
     drawFood(c,p.emoji,artInfo(p,k));
    }
    else c.style.visibility="hidden";

    mini.appendChild(c);
   }
  }

  var name=document.createElement("div");
  name.className="piece-name";
  name.textContent=p.name;

  box.appendChild(mini);
  box.appendChild(name);

  box.addEventListener("pointerdown",function(e){
   e.preventDefault();

   if(p.used||gameOver||conveying||drag||gesture)return;

   // 描き直すと指の追跡が切れるので、見た目のクラスだけ変える
   selected=i;
   document.querySelectorAll(".piece").forEach(function(el){
    el.classList.remove("selected");
   });
   box.classList.add("selected");

   gesture={
    index:i,
    startX:e.clientX,
    startY:e.clientY,
    time:Date.now(),
    pointerId:e.pointerId
   };
  });

  el.appendChild(box);
 });
}

function updateControls(){
 document.getElementById("finish").disabled=conveying;
}

function render(){
 renderBoard();
 renderPieces();

 document.getElementById("stage").textContent=stage;
 document.getElementById("cost").textContent=cost;

 updateControls();
}

function rotatePiece(i){
 var p=pieces[i];
 if(!p||p.used||gameOver||conveying)return;

 p.shape=rotateShape(p.shape);
 p.rotation=(p.rotation+90)%360;
 renderPieces();
 say(p.name+"を回転したよ！");
}

function getPlacement(p,ox,oy){
 var cells=p.shape.map(function(v){
  return [ox+v[0],oy+v[1]];
 });

 for(var i=0;i<cells.length;i++){
  var x=cells[i][0],y=cells[i][1];

  if(x<0||x>=W||y<0||y>=H)return false;
  if(board[y*W+x]!==null)return false;
 }

 for(var a=0;a<cells.length;a++){
  for(var b=a+1;b<cells.length;b++){
   if(wallBetween(cells[a],cells[b]))return false;
  }
 }

 return cells;
}

function clearPreview(){
 document.querySelectorAll(".cell").forEach(function(c){
  c.classList.remove("preview-good","preview-bad");
 });
}

function getAnchor(clientX,clientY,p){
 var rect=document.getElementById("board").getBoundingClientRect();
 var stepX=rect.width/W;
 var stepY=rect.height/H;

 var maxX=Math.max.apply(null,p.shape.map(function(v){return v[0];}));
 var maxY=Math.max.apply(null,p.shape.map(function(v){return v[1];}));

 var width=maxX+1;
 var height=maxY+1;

 return {
  x:Math.round((clientX-rect.left)/stepX-width/2),
  y:Math.round((clientY-rect.top)/stepY-height/2)
 };
}

function previewAt(clientX,clientY){
 clearPreview();

 if(!drag)return false;

 var p=pieces[drag.index];
 var anchor=getAnchor(clientX,clientY,p);
 var cells=getPlacement(p,anchor.x,anchor.y);

 if(cells){
  cells.forEach(function(v){
   var el=document.querySelector(
    '.cell[data-x="'+v[0]+'"][data-y="'+v[1]+'"]'
   );
   if(el)el.classList.add("preview-good");
  });

  drag.anchor=anchor;
  return true;
 }

 var rect=document.getElementById("board").getBoundingClientRect();

 var badX=Math.max(
  0,
  Math.min(W-1,Math.floor((clientX-rect.left)/(rect.width/W)))
 );

 var badY=Math.max(
  0,
  Math.min(H-1,Math.floor((clientY-rect.top)/(rect.height/H)))
 );

 var bad=document.querySelector(
  '.cell[data-x="'+badX+'"][data-y="'+badY+'"]'
 );

 if(bad)bad.classList.add("preview-bad");

 drag.anchor=null;
 return false;
}

document.addEventListener("pointermove",function(e){
 var active=drag||gesture;
 if(active&&e.pointerId!==active.pointerId)return;
 if(gesture&&!drag){
  var dx=e.clientX-gesture.startX;
  var dy=e.clientY-gesture.startY;

  if(Math.sqrt(dx*dx+dy*dy)>10){
   var idx=gesture.index;

   drag={index:idx,anchor:null,pointerId:gesture.pointerId};
   gesture=null;

   say("具材の中心を合わせて運んでね！");
   previewAt(e.clientX,e.clientY);
  }
 }

 if(drag){
  e.preventDefault();
  previewAt(e.clientX,e.clientY);
 }
},{passive:false});

document.addEventListener("pointerup",function(e){
 var active=drag||gesture;
 if(active&&e.pointerId!==active.pointerId)return;
 // 指がほとんど動かず、短く離した時だけ回転
 if(gesture){
  var tap=gesture;
  gesture=null;

  var moved=Math.hypot(e.clientX-tap.startX,e.clientY-tap.startY);
  if(moved<=10&&Date.now()-tap.time<400)rotatePiece(tap.index);
  return;
 }

 if(!drag)return;

 previewAt(e.clientX,e.clientY);

 var current=drag;
 var anchor=current.anchor;

 clearPreview();
 drag=null;

 if(!anchor){
  say("そこには置けないよ。場所を変えてね！");
  return;
 }

 placePiece(current.index,anchor.x,anchor.y);
});

document.addEventListener("pointercancel",function(e){
 var active=drag||gesture;
 if(active&&e.pointerId!==active.pointerId)return;
 gesture=null;

 if(drag){
  drag=null;
  clearPreview();
  say("配置をキャンセルしたよ。");
 }
});

function placePiece(i,x,y){
 var p=pieces[i];

 if(!p||p.used)return;

 var cells=getPlacement(p,x,y);

 if(!cells){
  say("そこには置けないよ！");
  return;
 }

 cells.forEach(function(v,k){
  board[v[1]*W+v[0]]={
   type:"food",
   emoji:p.emoji,
   art:artInfo(p,k)
  };
 });

 p.used=true;
 selected=-1;

 render();

 if(board.every(function(v){return v!==null;})){
  stageClear();
  return;
 }

 if(pieces.every(function(v){return v.used;})){
  say("3個使い切った！コスト消費なし。");

  nextSetTimer=setTimeout(function(){
   if(!gameOver)sendNextSet();
  },450);
 }else{
  say("配置できた！残りの具材も使ってみよう。");
 }
}

window.finishSet=function(){
 if(gameOver||conveying||drag||gesture)return;

 var unused=pieces.filter(function(p){
  return !p.used;
 }).length;

 if(unused===0){
  sendNextSet();
  return;
 }

 cost-=unused;

 if(cost<=0){
  cost=0;
  render();
  endGame();
  return;
 }

 render();

 say("未使用"+unused+"個分のコストを消費！");
 sendNextSet();
};

function saveCompletedBento(){
 completedBentos.push({
  stage:stage,

  board:board.map(function(v){
   return v?{type:v.type,emoji:v.emoji,art:v.art}:null;
  }),

  walls:Array.from(walls)
 });
}

function stageClear(){
 gameOver=true;
 saveCompletedBento();

 document.getElementById("dialogTitle").textContent="🎉 STAGE CLEAR!";

 document.getElementById("dialogText").textContent=
  "お弁当箱をきれいに詰められたよ！\\n次のステージではコストが10に回復するよ。";

 document.getElementById("dialogButton").textContent="次のステージへ";

 document.getElementById("overlay").classList.add("show");
}

function endGame(){
 gameOver=true;
 showResult();
}

function dialogAction(){
 document.getElementById("overlay").classList.remove("show");

 stage++;
 cost=10;

 makeStage();
}

function renderCollection(){
 var grid=document.getElementById("collectionGrid");
 grid.innerHTML="";

 if(completedBentos.length===0){
  var empty=document.createElement("div");
  empty.className="empty-collection";

  empty.textContent=
   "今回は完成したお弁当がなかったよ。\\n次はもっと先まで進んでみよう！";

  grid.appendChild(empty);
  return;
 }

 completedBentos.forEach(function(bento,index){
  var card=document.createElement("div");
  card.className="bento-card";

  var label=document.createElement("div");
  label.className="bento-label";
  label.textContent="STAGE "+bento.stage+"　🍱";

  card.appendChild(label);

  var thumb=document.createElement("div");
  thumb.className="bento-thumb";

  var wallSet=new Set(bento.walls);

  for(var y=0;y<H;y++){
   for(var x=0;x<W;x++){
    var cell=document.createElement("div");
    cell.className="thumb-cell";

    var v=bento.board[y*W+x];

    if(v){
     cell.classList.add(v.type==="decoration"?"deco":"food");
     drawFood(cell,v.emoji,v.art);
     drawCup(cell,bento.board,x,y,1);
    }

    if(x<W-1&&wallSet.has(key(x,y)+"|"+key(x+1,y)))
     cell.classList.add("wall-r");

    if(x>0&&wallSet.has(key(x,y)+"|"+key(x-1,y)))
     cell.classList.add("wall-l");

    if(y<H-1&&wallSet.has(key(x,y)+"|"+key(x,y+1)))
     cell.classList.add("wall-b");

    if(y>0&&wallSet.has(key(x,y)+"|"+key(x,y-1)))
     cell.classList.add("wall-t");

    thumb.appendChild(cell);
   }
  }

  card.appendChild(thumb);
  grid.appendChild(card);
 });
}

function showResult(){
 document.getElementById("resultStage").textContent=stage;
 document.getElementById("resultCount").textContent=completedBentos.length;
 showResultArt(completedBentos.length);

 renderCollection();

 document.getElementById("collectionScroll").scrollTop=0;

 showScreen("resultScreen");
}

// 結果一覧以外は画面スクロールを禁止
document.addEventListener("touchmove",function(e){
 if(e.target.closest(".collection-scroll,#startScreen"))return;
 e.preventDefault();
},{passive:false});

try{
 showScreen("startScreen");
}catch(e){
 error(e);
}
</script>
</body>
</html>
`;

// ===== 画像の読み込み（GitHub → 端末に保存） =====
const IMAGE_BASE = "https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/food/";
// GitHubの画像を差し替えたら、この数字を増やす
const IMAGE_VERSION = 1;
const IMAGE_KEYS = ["tamagoyaki","karaage","broccoli","inari","minitomato","onigiri","ebifry","asparagus_bacon","carrot","flower","title_logo","title_bg","title_bento","chara_title","chara_game1","chara_game2","chara_gold","bg_gold","chara_silver","bg_silver","chara_bronze","bg_bronze","chara_normal","bg_normal","chara_angry","bg_angry"];

const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), "bento_images_v" + IMAGE_VERSION);
if (!fm.fileExists(dir)) fm.createDirectory(dir);

function shrink(img, max) {
 const rate = Math.min(1, max / Math.max(img.size.width, img.size.height));
 const size = new Size(Math.round(img.size.width * rate), Math.round(img.size.height * rate));
 const ctx = new DrawContext();
 ctx.size = size;
 ctx.opaque = false;
 ctx.respectScreenScale = false;
 ctx.drawImageInRect(img, new Rect(0, 0, size.width, size.height));
 return ctx.getImage();
}

async function loadArt(key) {
 const path = fm.joinPath(dir, key + ".png");
 if (!fm.fileExists(path)) {
  for (const file of [key + ".png", key + ".png.PNG", key + ".PNG", key + ".png.JPEG", key + ".png.JPG", key + ".jpg", key + ".jpeg"]) {
   try {
    const req = new Request((/^(chara|bg|title)_/.test(key) ? IMAGE_BASE + "ui/" : IMAGE_BASE) + file);
    req.timeoutInterval = 5;
    const data = await req.load();
    if (req.response.statusCode !== 200) continue;
    fm.write(path, Data.fromPNG(shrink(Image.fromData(data), /^(bg|title)_/.test(key) ? 760 : 360)));
    break;
   } catch (e) {
    console.log(key + ": " + e);
   }
  }
 }
 return fm.fileExists(path) ? Data.fromFile(path).toBase64String() : null;
}

const loaded = await Promise.all(IMAGE_KEYS.map(loadArt));
// ページ内で実行：透明や背景色だけの余白を切り落とす
function trimArt(sources) {
 Object.keys(sources).forEach(function (key) {
  var style = document.createElement("style");
  function use(url) {
   style.textContent = key === "title_bg"
    ? "#startScreen,#gameScreen,#resultScreen{background:url(" + url + ") center/cover no-repeat!important}"
    : ".art-" + key + "{background-image:url(" + url + ")}";
  }
  use(sources[key]);
  document.head.appendChild(style);
  // 背景は切り落とさない
  if (key.indexOf("bg_") === 0 || key === "title_bg") return;

  var img = new Image();
  img.onload = function () {
   var W = img.width, H = img.height;
   var c = document.createElement("canvas");
   c.width = W;
   c.height = H;
   var g = c.getContext("2d");
   g.drawImage(img, 0, 0);
   var d = g.getImageData(0, 0, W, H).data;
   var x0 = W, y0 = H, x1 = -1, y1 = -1;

   for (var y = 0; y < H; y++) {
    for (var x = 0; x < W; x++) {
     var i = (y * W + x) * 4;
     if (d[i + 3] < 20) continue;
     // 左上の色が塗られている画像は、その色も余白とみなす
     if (d[3] >= 20 && Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) < 30) continue;
     x0 = Math.min(x0, x);
     x1 = Math.max(x1, x);
     y0 = Math.min(y0, y);
     y1 = Math.max(y1, y);
    }
   }
   if (x1 < 0) return;

   var out = document.createElement("canvas");
   out.width = x1 - x0 + 1;
   out.height = y1 - y0 + 1;
   out.getContext("2d").drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
   use(out.toDataURL("image/png"));
  };
  img.src = sources[key];
 });
}

const found = {};
const sources = {};
IMAGE_KEYS.forEach((key, i) => {
 if (!loaded[i]) return;
 found[key] = 1;
 sources[key] = "data:image/png;base64," + loaded[i];
});
const artTags = "<script>window.ART=" + JSON.stringify(found) + ";(" + trimArt.toString() + ")(" + JSON.stringify(sources) + ");</scr" + "ipt></head>";

return html.replace("</head>", () => artTags);
}

const GAMES = [
  { id: "esa", name: "餌を食え！", html: esaGameHTML },
  { id: "bento", name: "おべんとうパズル", html: bentoGameHTML }
];

async function showGames() {
  const tiles = GAMES.map(g =>
    '<a href="clashgame://play/' + g.id + '"><div class="thumb">🎮' +
    '<img src="' + GAME_THUMBS +g.id + '.png.JPEG" onerror="this.remove()"></div>' +
    g.name + '</a>').join("");

  const menu = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{margin:0;padding:24px 16px;background:#fff4dc;color:#5a3b22;font-family:-apple-system}' +
    'h1{font-size:22px;text-align:center}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
    'a{color:inherit;text-decoration:none;text-align:center;font-weight:800}' +
    '.thumb{position:relative;aspect-ratio:1;margin-bottom:6px;border-radius:18px;overflow:hidden;' +
    'background:#f3d9a4;display:flex;align-items:center;justify-content:center;font-size:48px}' +
    '.thumb img{position:absolute;width:100%;height:100%;object-fit:cover}</style>' +
    '<h1>ゲームを選んでね</h1><div class="grid">' + tiles + '</div>';

  const web = new WebView();
  web.shouldAllowRequest = request => {
    const url = request.url || "";
    if (!url.startsWith("clashgame://play/")) return true;
    const game = GAMES.find(g => url.endsWith("/" + g.id));
    if (game) Timer.schedule(100, false, async () => web.loadHTML(await game.html()));
    return false;
  };
  await web.loadHTML(menu);
  await web.present(true);
}

function esaGameHTML() {
const CHEAT_MODE = true;
const GAME_TIME = 30;
const PREVIEW_COUNT = 5;
const SPECIAL_LIMIT = 50;
const SPECIAL_COUNT = 3;
const SPECIAL_SCORE = 15;

const FAMILIES = [
{name:"ヒニャオ",forms:[
["ヒニャオ","portrait-a69e57160d15c732a4af.webp"],
["マネビネコ","portrait-7b562199162f6f700b05.webp"],
["ネコマダラ","portrait-16e95a690de7614f3911.webp"],
["ネコノミコト","portrait-65322cadadf22a513176.webp"]]},
{name:"ヒマワリン",forms:[
["ヒマワリン","portrait-7407235f3c20642b4713.webp"],
["キラワー","portrait-d5d50a8fb38a38c0c920.webp"],
["サーフワリン","portrait-1510086443c02e67c3c2.webp"],
["サンフワリン","portrait-baec94902598af942715.webp"]]},
{name:"ボウズヘビ",forms:[
["ボウズヘビ","portrait-62f5ae842332be85343f.webp"],
["ネンブツヘビ","portrait-ab35ab3f39ab0eab76bc.webp"],
["ボンノオロチ","portrait-88b36b433364cad30aa1.webp"],
["ナムアミダイジャ","portrait-c009cc71730e53d56ff7.webp"]]},
{name:"コロカメ",forms:[
["コロカメ","portrait-bd43ebc77341545b0202.webp"],
["ガントル","portrait-aba89cd0b30decdf5489.webp"],
["ガンタス","portrait-76bff17ce34ccef33e11.webp"],
["ガンバンタス","portrait-21a0b3dcec5860cc9ef1.webp"]]},
{name:"ホルリン",forms:[
["ホルリン","portrait-2a4873e4b2b5128bad21.webp"],
["ドリルー","portrait-697bb0e0e8613d39db5f.webp"],
["ボーランバ","portrait-65377a7c270ec5e65a24.webp"],
["エクスカボーラー","portrait-62eb61379f0ba513c157.webp"]]},
{name:"マルッシュ",forms:[
["マルッシュ","portrait-f3a572162f03c4f3d7ea.webp"],
["マボロッシュ","portrait-916d85ee05b5850ac41f.webp"],
["マダムッシュ","portrait-fbc9012a99dced13e99b.webp"],
["イルミラージュ","portrait-3b19c7b8b9ec2202f961.webp"]]},
{name:"ピカル",forms:[
["ピカル","portrait-258650d880641886c0bc.webp"],
["ボルタル","portrait-7c98f3d27dfb6463d50f.webp"],
["ルシフタル","portrait-8944ddeec7dc8c2a610e.webp"],
["ルミナリオン","portrait-6b5c18d0bd20b393d9ce.webp"]]},
{name:"コワガルー",forms:[
["コワガルー","portrait-7366436ee5bfce4fe774.webp"],
["ボコガルー","portrait-15e7fa9cf843a9ec61c0.webp"],
["ガルッキー","portrait-46d0517c89ce56dcd299.webp"],
["ガルチャンプ","portrait-f4a92b778969e42ee249.webp"]]},
{name:"ベロパカ",forms:[
["ベロパカ","portrait-f9374f4ee8e18c5f75b4.webp"],
["ツバルカ","portrait-3358a05a35faa7daaa1d.webp"],
["ビチャルパカ","portrait-aebc03e9353e0853164b.webp"],
["ジャンガルパカ","portrait-f05278eacfd9a5b8cd19.webp"]]}
];

const IMAGE_BASE =
"https://monsaba.com/assets/cd05r5/game/tatari-data/portraits/";

const FOOD_BASE =
"https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/food/";

const FEEDER_GIF_URL =
"https://raw.githubusercontent.com/tianzhongguanger54-debug/Clash-Of-Critters-widget-updater/main/food/generated_gif_1798253432.962933.gif";

const FAMILY_ATTRIBUTE = {
"ヒニャオ":"fire",
"ヒマワリン":"grass",
"マルッシュ":"grass",
"ベロパカ":"grass",
"ボウズヘビ":"rock",
"コロカメ":"rock",
"コワガルー":"rock",
"ホルリン":"rock",
"ピカル":"thunder"
};

const SHINY_IMAGES = {
"portrait-a69e57160d15c732a4af.webp":"portrait-70f4d127a6098ebf5aa5.webp",
"portrait-7b562199162f6f700b05.webp":"portrait-c7063d8dda36e28aa543.webp",
"portrait-16e95a690de7614f3911.webp":"portrait-97314b108b8318136e42.webp",
"portrait-65322cadadf22a513176.webp":"portrait-af96f5188847731d2884.webp",
"portrait-7407235f3c20642b4713.webp":"portrait-11235cf9428cef20b030.webp",
"portrait-d5d50a8fb38a38c0c920.webp":"portrait-fe2d1504f9962940d167.webp",
"portrait-1510086443c02e67c3c2.webp":"portrait-ecdd312350d16eda039a.webp",
"portrait-baec94902598af942715.webp":"portrait-3cdfcfd5086529bd0c53.webp",
"portrait-62f5ae842332be85343f.webp":"portrait-22aa11d943fbf5ac2549.webp",
"portrait-ab35ab3f39ab0eab76bc.webp":"portrait-e67fd7b0a6018f3f7ac4.webp",
"portrait-88b36b433364cad30aa1.webp":"portrait-556867227ca23bd972f5.webp",
"portrait-c009cc71730e53d56ff7.webp":"portrait-291caef9c23eb300a619.webp",
"portrait-bd43ebc77341545b0202.webp":"portrait-173ddd72a152f2d13013.webp",
"portrait-aba89cd0b30decdf5489.webp":"portrait-95dd04823ba3d5733263.webp",
"portrait-76bff17ce34ccef33e11.webp":"portrait-e8055f2d71815f217e9c.webp",
"portrait-21a0b3dcec5860cc9ef1.webp":"portrait-3aedee458d8357fdd7f2.webp",
"portrait-2a4873e4b2b5128bad21.webp":"portrait-5a2aa4816da8732b17a3.webp",
"portrait-697bb0e0e8613d39db5f.webp":"portrait-139a0a89245d5c8caab5.webp",
"portrait-65377a7c270ec5e65a24.webp":"portrait-7befa387f5b00ec615d6.webp",
"portrait-62eb61379f0ba513c157.webp":"portrait-4458dfa68cc780c08de6.webp",
"portrait-f3a572162f03c4f3d7ea.webp":"portrait-7f8d49297b9588440792.webp",
"portrait-916d85ee05b5850ac41f.webp":"portrait-5ba16bf589170d16cde5.webp",
"portrait-fbc9012a99dced13e99b.webp":"portrait-d7e8f3f1088f6651faec.webp",
"portrait-3b19c7b8b9ec2202f961.webp":"portrait-25d231afd9b28a79bc2f.webp",
"portrait-258650d880641886c0bc.webp":"portrait-fffc0656ce6126d782f1.webp",
"portrait-7c98f3d27dfb6463d50f.webp":"portrait-4d7ece962189317b53a7.webp",
"portrait-8944ddeec7dc8c2a610e.webp":"portrait-2885f61aa1152ee8e43f.webp",
"portrait-6b5c18d0bd20b393d9ce.webp":"portrait-c04253e4cc64df7bf7d4.webp",
"portrait-7366436ee5bfce4fe774.webp":"portrait-e589d60b73f8879c9c0c.webp",
"portrait-15e7fa9cf843a9ec61c0.webp":"portrait-5c2c3735f828e4f0464e.webp",
"portrait-46d0517c89ce56dcd299.webp":"portrait-265a09e553f86cf90544.webp",
"portrait-f4a92b778969e42ee249.webp":"portrait-9a4ff09484f99a862d0c.webp",
"portrait-f9374f4ee8e18c5f75b4.webp":"portrait-4f6ec4b9879700ef7214.webp",
"portrait-3358a05a35faa7daaa1d.webp":"portrait-446b9cfb71bb3c433fa4.webp",
"portrait-aebc03e9353e0853164b.webp":"portrait-73da46cc68e5668e642c.webp",
"portrait-f05278eacfd9a5b8cd19.webp":"portrait-9a8f8a7a4d6ecdb4e393.webp"
};


const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>餌を食え！</title>

<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap" rel="stylesheet">
<style>
*{
 box-sizing:border-box;
 -webkit-tap-highlight-color:transparent;
}

html,body{
 margin:0;
 padding:0;
 width:100%;
 height:100%;
 overflow:hidden;
 background:#171923;
 color:#fff;
 font-family:-apple-system,BlinkMacSystemFont,sans-serif;
}

button{
 border:0;
 font-weight:bold;
 touch-action:manipulation;
 cursor:pointer;
 color:white;
}

#app{
 width:100%;
 height:100%;
 position:relative;
 overflow:hidden;
}

/* =================================================
   共通画面
================================================= */

.screen{
 position:absolute;
 inset:0;
 padding:24px 17px 18px;
 display:none;
 flex-direction:column;
 align-items:center;
 justify-content:center;
 overflow:hidden;
}

.screen.active{
 display:flex;
}

/* =================================================
   猫耳一体型フレーム
   画面の端まで広げたネイビーブルーの外枠
================================================= */

.catFrame{
 position:absolute;
 z-index:1;
 pointer-events:none;
 inset:0;
 overflow:hidden;
}

.catFrame svg{
 display:block;
 width:100%;
 height:100%;
 overflow:hidden;
}

/* フレーム本体 */

.catFrame .frameMain{
 fill:#172747;
 fill-rule:evenodd;
}

/* 耳の市松模様 */

.catFrame .goldEar{
 fill:url(#goldCheck);
}

.catFrame .brownEar{
 fill:url(#brownCheck);
}

/* フレームより前に画面内容を配置 */

.screen>*:not(.catFrame){
 position:relative;
 z-index:2;
}

/* =================================================
   スタート画面
================================================= */

#titleScreen{
 background:
 radial-gradient(circle at 50% 35%,#41476b,#171923 70%);
}

.logo{
 font-size:39px;
 font-weight:1000;
 letter-spacing:2px;
 color:#fff5c7;
 text-shadow:
  0 4px 0 #a85c36,
  0 7px 0 #663b35,
  0 9px 12px rgba(0,0,0,.45);
 margin:12px 0 4px;
}

.titlePet{
 width:190px;
 height:175px;
 display:flex;
 align-items:center;
 justify-content:center;
 margin:6px 0 8px;
 border-radius:35px;
 background:rgba(255,255,255,.08);
 border:3px solid rgba(255,226,145,.35);
 box-shadow:
  inset 0 0 22px rgba(255,255,255,.08),
  0 8px 20px rgba(0,0,0,.25);
 overflow:hidden;
}

.titlePet img{
 width:100%;
 height:100%;
 object-fit:contain;
}

.description{
 text-align:center;
 color:#e7e4f1;
 line-height:1.8;
 font-size:12px;
 margin:7px 0 17px;
}

.mainButton{
 width:80%;
 max-width:300px;
 padding:16px;
 border-radius:18px;
 background:linear-gradient(135deg,#ffbd4d,#ed5b62);
 font-size:20px;
 color:#fff;
 border:3px solid #ffe5a2;
 box-shadow:
  0 5px 0 #9c3848,
  0 8px 12px rgba(0,0,0,.3);
}

.mainButton:active{
 transform:translateY(3px);
 box-shadow:0 2px 0 #9c3848;
}

/* =================================================
   ゲーム画面
================================================= */

#gameScreen{
 justify-content:flex-start;

 /* 猫耳部分を避けて上部に余白を確保 */
 padding:48px 20px 24px;

 /* ストライプは背景だけに設定 */
 background:repeating-linear-gradient(
  90deg,
  #55c8ed 0px,
  #55c8ed 24px,
  #1684c5 24px,
  #1684c5 48px
 );
}

/* 背景専用の暗色グラデーション
   子要素・レーン・カードには影響しない */

#gameScreen::before{
 content:"";
 position:absolute;
 inset:0;
 z-index:0;
 pointer-events:none;
 background:linear-gradient(
  to bottom,
  rgba(0,0,0,0) 0%,
  rgba(0,0,0,.025) 35%,
  rgba(0,0,0,.10) 70%,
  rgba(0,0,0,.19) 100%
 );
}

/* フレームは背景グラデーションより前 */
#gameScreen .catFrame{
 z-index:1;
}

/* ゲーム内容はフレームより前 */
#gameScreen>*:not(.catFrame){
 z-index:2;
}

.header{
 width:100%;
 display:flex;
 justify-content:space-between;
 align-items:center;
 padding:8px 4px 8px;
}

.headerTitle{
 font-size:17px;
 font-weight:1000;
 color:#fff;
 text-shadow:0 2px 3px #155a80;
}

.info{
 display:flex;
 gap:10px;
 font-size:14px;
 font-weight:1000;
 text-shadow:0 2px 3px #155a80;
}

.info span{
 white-space:nowrap;
}

#timer{
 color:#fff2a6;
}

.status{
 width:100%;
 display:flex;
 justify-content:space-between;
 font-size:12px;
 font-weight:bold;
 color:#fff;
 text-shadow:0 1px 3px #145a83;
 margin-bottom:7px;
}

/* ベルトコンベアー */

.machine{
 width:100%;
 flex:1;
 min-height:0;
 display:grid;
 grid-template-columns:repeat(3,minmax(0,1fr));
 gap:7px;
 padding:8px;
 border-radius:17px;
 background:
 linear-gradient(180deg,#aeb4bb,#747e89 48%,#aab1b8);
 border:3px solid #e1e5e8;
 box-shadow:
  inset 0 2px 5px rgba(255,255,255,.7),
  0 5px 0 #53606b,
  0 8px 14px rgba(0,0,0,.25);
}

.lane{
 min-width:0;
 display:flex;
 flex-direction:column;
 align-items:center;
 background:
 linear-gradient(180deg,#e5e8e9,#aeb7bd);
 border:2px solid #737f89;
 border-radius:12px;
 padding:7px 4px;
 gap:5px;
 box-shadow:inset 0 2px 4px rgba(255,255,255,.8);
}

.laneTitle{
 font-size:15px;
 font-weight:1000;
 color:#31536a;
 height:22px;
 text-shadow:0 1px 0 white;
}

.food{
 width:100%;
 flex:1;
 min-height:0;
 display:flex;
 align-items:center;
 justify-content:center;
 border-radius:9px;
 background:linear-gradient(145deg,#7f8992,#aeb6bd);
 border:1px solid #68747e;
 overflow:hidden;
 padding:3px;
 box-shadow:inset 0 2px 5px rgba(0,0,0,.18);
}

.food img{
 width:100%;
 height:100%;
 max-width:58px;
 max-height:58px;
 object-fit:contain;
 display:block;
}

.food.special{
 background:linear-gradient(135deg,#7654a7,#d18bd7);
 border:2px solid #ffe88a;
 box-shadow:0 0 10px #e6b6ff;
}

.food.current{
 border:3px solid #ffe477;
 box-shadow:0 0 12px #ffcf66;
 background:linear-gradient(145deg,#d2b65d,#f6dc85);
 transform:scale(1.04);
 position:relative;
}

.food.current:after{
 content:"NOW";
 position:absolute;
 bottom:3px;
 font-size:9px;
 font-weight:1000;
 color:#76521b;
}

.food.empty{
 background:rgba(60,70,80,.15);
}

/* =================================================
   タタ選択カード
================================================= */

.petArea{
 width:100%;
 display:grid;
 grid-template-columns:repeat(3,minmax(0,1fr));
 gap:7px;
 padding-top:9px;
}

.pet{
 min-width:0;
 width:100%;
 appearance:none;
 -webkit-appearance:none;
 border:3px solid #fff0b1;
 border-radius:13px;
 padding:7px 3px;
 text-align:center;
 color:#60452b;
 cursor:pointer;
 box-shadow:0 4px 0 #a16d3c;
 background-size:36px 36px;
}

/* A・C */
.pet:nth-child(1),
.pet:nth-child(3){
 background-color:#FFEAB3;
 background-image:conic-gradient(
  from 30deg,
  #FFEAB3 25%,
  #FFE5A6 0 50%,
  #FFEAB3 0 75%,
  #FFE5A6 0
 );
}

/* B */
.pet:nth-child(2){
 background-color:#FFD285;
 background-image:conic-gradient(
  from 30deg,
  #FFD285 25%,
  #FFD991 0 50%,
  #FFD285 0 75%,
  #FFD991 0
 );
}

.pet:active{
 transform:scale(.96);
}

.pet:disabled{
 opacity:1;
}

.petFace{
 height:65px;
 display:flex;
 align-items:center;
 justify-content:center;
 overflow:hidden;
}

.petFace img{
 width:100%;
 height:100%;
 object-fit:contain;
 display:block;
}

.petFace .fallback{
 font-size:13px;
 color:#777;
}

.petName{
 font-size:11px;
 font-weight:1000;
 color:#60452b;
 margin:3px 0 2px;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
}

.petStage{
 font-size:10px;
 color:#86623a;
 margin-bottom:5px;
}

.bottomInfo{
 width:100%;
 min-height:32px;
 padding-top:8px;
 text-align:center;
 font-size:12px;
 font-weight:bold;
 color:#fff;
 text-shadow:0 1px 3px #145a83;
}

.bottomButtons{
 width:100%;
 display:flex;
 justify-content:center;
 gap:10px;
 padding-top:5px;
}

.smallButton{
 padding:8px 15px;
 border-radius:10px;
 background:#526a7b;
 border:2px solid rgba(255,255,255,.5);
 font-size:12px;
 box-shadow:0 3px 0 #304b5e;
}

#cheatButton{
 background:#7855a6;
}

/* =================================================
   結果画面
================================================= */

#resultScreen{
 background-color:#FFD285;
 background-image:conic-gradient(
  from 30deg,
  #FFD285 25%,
  #FFD991 0 50%,
  #FFD285 0 75%,
  #FFD991 0
 );
 background-size:36px 36px;
 color:#684629;
}

.resultTitle{
 font-size:31px;
 font-weight:1000;
 color:#fff;
 text-shadow:
  0 3px 0 #a85c36,
  0 5px 0 #70452d;
 margin:43px 0 8px;
}

.resultScore{
 font-size:46px;
 font-weight:1000;
 color:#e56c37;
 text-shadow:0 2px 0 #fff;
 margin:4px;
}

.resultText{
 color:#75512f;
 line-height:1.8;
 margin:7px 0 8px;
 text-align:center;
 font-size:12px;
 font-weight:bold;
}

.resultPets{
 width:100%;
 display:grid;
 grid-template-columns:repeat(3,minmax(0,1fr));
 gap:7px;
 margin:7px 0 12px;
}

.resultPet{
 background:linear-gradient(160deg,#fff8df,#f3d18a);
 border:2px solid #fff;
 border-radius:12px;
 padding:6px 3px;
 text-align:center;
 min-width:0;
 box-shadow:0 3px 0 #b78a4d;
}

.resultPet img{
 width:100%;
 height:70px;
 object-fit:contain;
 display:block;
}

.resultPetName{
 font-size:10px;
 font-weight:1000;
 color:#65472c;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
}

.resultPetStage{
 font-size:10px;
 color:#926d3e;
 margin-top:3px;
}

/* 結果画面の上部ボタン */

#resultScreen [data-action="restart"],
#resultScreen [data-action="title"]{
 position:absolute;
 top:24px;
 width:calc(50% - 25px);
 max-width:160px;
 height:39px;
 padding:7px 4px;
 margin:0!important;
 border-radius:12px;
 font-size:12px;
 z-index:6;
}

#resultScreen [data-action="restart"]{
 left:22px;
 background:linear-gradient(135deg,#ff9b42,#ed5b62);
 box-shadow:0 3px 0 #9c3848;
 border:2px solid #fff0b6;
}

#resultScreen [data-action="title"]{
 right:22px;
 background:#526a7b;
 border:2px solid #fff0b6;
 box-shadow:0 3px 0 #304b5e;
}

/* =================================================
   カウントダウン
================================================= */

#countdownOverlay{
 position:absolute;
 z-index:30;
 inset:0;
 display:none;
 align-items:center;
 justify-content:center;
 flex-direction:column;
 background:rgba(5,15,35,.78);
 pointer-events:all;
}

#countdownOverlay.show{
 display:flex;
}

.countdownNumber{
 font-size:112px;
 line-height:1;
 font-weight:1000;
 color:#fff;
 text-shadow:
  0 5px 0 #e18a36,
  0 0 25px rgba(255,255,255,.9);
 transform:scale(.75);
 opacity:0;
 animation:countPop .72s ease-out forwards;
}

.countdownLabel{
 font-size:16px;
 font-weight:1000;
 letter-spacing:4px;
 color:#fff5c2;
 margin-top:14px;
 text-shadow:0 2px 5px #000;
}

#countdownOverlay.level1{
 background:rgba(5,15,35,.72);
}

#countdownOverlay.level2{
 background:rgba(5,15,35,.48);
}

#countdownOverlay.level3{
 background:rgba(5,15,35,.22);
}

#countdownOverlay.levelGo{
 background:rgba(255,255,255,.08);
}

#countdownOverlay.levelGo .countdownNumber{
 color:#fff8a9;
 text-shadow:
  0 5px 0 #ed7a38,
  0 0 35px #fff;
}

@keyframes countPop{
 0%{transform:scale(.65);opacity:0}
 35%{transform:scale(1.12);opacity:1}
 70%{transform:scale(1);opacity:1}
 100%{transform:scale(1);opacity:1}
}

/* =================================================
   チート画面
================================================= */

#cheatPanel{
 position:absolute;
 z-index:40;
 top:8%;
 left:5%;
 width:90%;
 height:84%;
 display:none;
 flex-direction:column;
 background:#242a3d;
 border:2px solid #a57bd8;
 border-radius:16px;
 padding:13px;
 box-shadow:0 0 0 999px rgba(0,0,0,.7);
}

#cheatPanel.open{
 display:flex;
}

.cheatTitle{
 font-weight:1000;
 font-size:18px;
 margin-bottom:10px;
}

.cheatScroll{
 overflow-y:auto;
 min-height:0;
 flex:1;
 padding-bottom:10px;
}

.cheatGroup{
 border-top:1px solid #505770;
 padding:10px 0;
}

.cheatGroupTitle{
 font-size:13px;
 color:#d8b7ff;
 font-weight:bold;
 margin-bottom:8px;
}

.cheatRow{
 display:flex;
 flex-wrap:wrap;
 gap:6px;
 margin-bottom:7px;
}

.cheatRow button{
 padding:9px 11px;
 border-radius:8px;
 background:#555e7d;
 font-size:12px;
}

.cheatRow button.active{
 background:#a15cbd;
}

.cheatInput{
 width:75px;
 padding:8px;
 border-radius:7px;
 border:0;
 background:#111522;
 color:white;
 font-size:14px;
}

.cheatClose{
 width:100%;
 padding:12px;
 background:#a15cbd;
 border-radius:9px;
 margin-top:8px;
 flex-shrink:0;
}

.hidden{
 display:none!important;
}

#errorBox{
 display:none;
 position:absolute;
 z-index:50;
 left:8px;
 right:8px;
 bottom:8px;
 padding:10px;
 background:#7c2028;
 color:white;
 border:1px solid #ff8b8b;
 border-radius:8px;
 font-size:12px;
 white-space:pre-wrap;
 max-height:40%;
 overflow:auto;
}

/* 猫耳フレーム（画像風） */
.catFrame{
 --top:max(14px,calc(env(safe-area-inset-top,0px) - 18px));
 --head:calc(100vw * 90 / 390);
 --corner:52px;
 border-radius:var(--corner);
}
.catSky{
 position:absolute;left:0;right:0;top:0;
 height:calc(var(--top) + var(--head) - 3px);
 background:
  radial-gradient(ellipse 46px 15px at 24% 34%,#fff 65%,transparent 68%),
  radial-gradient(ellipse 28px 18px at 29% 28%,#fff 65%,transparent 68%),
  radial-gradient(ellipse 50px 16px at 72% 52%,#fff 65%,transparent 68%),
  radial-gradient(ellipse 28px 19px at 68% 46%,#fff 65%,transparent 68%),
  linear-gradient(#4db8ff,#c4ecff);
}
.catFrame .catHead{position:absolute;top:var(--top);left:0;width:100%;height:var(--head);overflow:hidden;}
.catBody{
 position:absolute;left:0;right:0;bottom:0;
 top:calc(var(--top) + var(--head) - 1px);
 border:solid #FFAB00;border-width:0 9px 9px;
 border-radius:0 0 var(--corner) var(--corner);
}
.screen,#gameScreen{
 padding:calc(max(14px,env(safe-area-inset-top,0px) - 18px) + 100vw * 90 / 390 + 10px) 20px 30px;
}
.logo,.headerTitle{display:none;}
.header{justify-content:center;}

/* 枠の色と角丸 */
.catBody{border:0;overflow:hidden;border-radius:0 0 var(--corner) var(--corner);}
.catBody::before{
 content:"";position:absolute;top:2px;left:9px;right:9px;bottom:9px;
 border-radius:24px 24px 43px 43px;
 box-shadow:0 0 0 2px #763800,0 0 0 80px #FFAB00;
}
/* ゲーム画面：下ほど暗く */
#gameScreen::before{
 background:linear-gradient(to bottom,transparent 0%,transparent 35%,rgba(0,0,0,.25) 70%,rgba(0,0,0,.55) 100%);
}

/* 結果画面：ボタンをゲーム終了の直上に */
.resultBtns{display:flex;justify-content:center;gap:10px;width:100%;}
#resultScreen .resultBtns button{position:static;flex:1;width:auto;}
#resultScreen .resultTitle{margin-top:12px;}

/* 下枠の外線（耳の輪郭と段差なし） */
.catBody{border:solid #763800;border-width:0 3px 3px;}
.catBody::before{top:2px;left:6px;right:6px;bottom:6px;box-shadow:0 0 0 3px #763800,0 0 0 80px #FFAB00;}
/* 30度傾けた市松模様 */
.pet:nth-child(1),.pet:nth-child(3),.resultPet:nth-child(1),.resultPet:nth-child(3){background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'%3E%3Cdefs%3E%3Cpattern id='p' width='36' height='36' patternUnits='userSpaceOnUse' patternTransform='rotate(30)'%3E%3Crect width='36' height='36' fill='%23FFEAB3'/%3E%3Cpath d='M0 0h18v18h18v18H18V18H0z' fill='%23FFE5A6'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%' height='100%' fill='url(%23p)'/%3E%3C/svg%3E");}
.pet:nth-child(2),.resultPet:nth-child(2),#resultScreen{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'%3E%3Cdefs%3E%3Cpattern id='p' width='36' height='36' patternUnits='userSpaceOnUse' patternTransform='rotate(30)'%3E%3Crect width='36' height='36' fill='%23FFD285'/%3E%3Cpath d='M0 0h18v18h18v18H18V18H0z' fill='%23FFD991'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%' height='100%' fill='url(%23p)'/%3E%3C/svg%3E");}

/* 枠150%・上下の角をそろえる */
.catFrame{--corner:55px;}
.catBody{border:solid #763800;border-width:0 4.5px 4.5px;border-radius:0 0 var(--corner) var(--corner);}
.catBody::before{
 top:2px;left:4.5px;right:4.5px;bottom:4.5px;
 border:4.5px solid #763800;
 border-radius:calc(var(--corner) - 9px);
 box-shadow:0 0 0 80px #FFAB00;
}

/* 四隅の空白を埋める */
.catFrame{border-radius:0;}
.catBody{box-shadow:0 0 0 80px #763800;}
.catSky{z-index:1;}
.catFrame .catHead{z-index:2;}

/* 餌が降るアニメーション */
#resultScreen #foodRain{position:absolute;left:13.5px;right:13.5px;bottom:13.5px;top:25%;z-index:0;overflow:hidden;pointer-events:none;}
.rainFood{position:absolute;top:0;width:44px;height:44px;transform:translateY(-100vh);animation:foodDrop .7s cubic-bezier(.45,0,1,1) forwards;}
.rainFood img{width:100%;height:100%;object-fit:contain;}
@keyframes foodDrop{
 0%{transform:translateY(-100vh) rotate(0);}
 80%{transform:translateY(var(--y)) rotate(var(--r));}
 90%{transform:translateY(calc(var(--y) - 10px)) rotate(var(--r));}
 100%{transform:translateY(var(--y)) rotate(var(--r));}
}
/* 文字の縁取り */
#resultScreen>div:not(.catFrame):not(#foodRain):not(.resultPets):not(.resultBtns){text-shadow:2px 0px 0 #fff,-2px 0px 0 #fff,0px 2px 0 #fff,0px -2px 0 #fff,1.5px 1.5px 0 #fff,-1.5px 1.5px 0 #fff,1.5px -1.5px 0 #fff,-1.5px -1.5px 0 #fff;}
#resultScreen>.resultTitle{text-shadow:2px 0px 0 #70452d,-2px 0px 0 #70452d,0px 2px 0 #70452d,0px -2px 0 #70452d,1.5px 1.5px 0 #70452d,-1.5px 1.5px 0 #70452d,1.5px -1.5px 0 #70452d,-1.5px -1.5px 0 #70452d,0 5px 0 #70452d;}

/* ゲーム終了！の縁取りを太い茶色に */
#resultScreen>.resultTitle{font-size:34px;color:#fff;-webkit-text-stroke:8px #763800;paint-order:stroke fill;text-shadow:none;}

/* 枠を超えたらピカピカ */
#resultScreen #foodRain{top:calc(max(14px,env(safe-area-inset-top,0px) - 18px) + 100vw * 90 / 390);}
#resultScreen #foodFlash{position:absolute;inset:0;z-index:8;pointer-events:none;background:#fff6a8;opacity:0;animation:foodFlash .5s ease-in-out 4;}
@keyframes foodFlash{50%{opacity:.7;}}

/* ゲーム風の太いブロック体 */
body,body *{font-family:'Dela Gothic One','Hiragino Sans',sans-serif!important;font-weight:400!important;}

.food.current:after{font-size:14px;color:#FF8A00;-webkit-text-stroke:4px #fff;paint-order:stroke fill;z-index:3;}

#cheatButton.hidden{display:none!important;}
.titlePet{touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;}
</style>
</head>

<body>
<div id="app">

<!-- タイトル画面 -->

<div id="titleScreen" class="screen">

 <div class="catFrame">
  <div class="catSky"></div>
  <div class="catBody"></div>
  <svg class="catHead" viewBox="0 0 390 90" aria-hidden="true">
   <defs><pattern id="titleG" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#FFB000"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#FFA600"/></pattern><pattern id="titleB" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#733700"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#6A3200"/></pattern></defs>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 390 40 390 84 L390 90 Z" fill="url(#titleG)"/>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 C103 60 80 86 43 90 Z" fill="url(#titleB)"/>
   <path d="M2.25 90 L2.25 84 C2.25 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 387.75 40 387.75 84 L387.75 90" fill="none" stroke="#763800" stroke-width="4.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
   <path d="M35 36l3 9M45 33l3 9" stroke="#3d1c00" stroke-width="5" stroke-linecap="round"/>
   <path d="M342 24l3 9M352 27l3 9" stroke="#e57600" stroke-width="5" stroke-linecap="round"/>
   <text x="195" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fff" stroke="#24120a" stroke-width="6" stroke-linejoin="round" paint-order="stroke">餌を食え！</text>
  </svg>
 </div>

 <div class="logo">餌を食え！</div>

 <div class="titlePet">
  <img src="${FEEDER_GIF_URL}" alt="給餌器"
   onerror="this.style.display='none';this.parentElement.innerHTML='🐣'">
 </div>

 <div class="description">
  3つのレーンを見て、正しいタタを選ぼう！<br>
  30秒間でどれだけ餌を食べさせられるかな？<br><br>
  間違えたら同じ問題に再挑戦！
 </div>

 <button class="mainButton" data-action="start">スタート！</button>
</div>

<!-- ゲーム画面 -->

<div id="gameScreen" class="screen">

 <div class="catFrame">
  <div class="catSky"></div>
  <div class="catBody"></div>
  <svg class="catHead" viewBox="0 0 390 90" aria-hidden="true">
   <defs><pattern id="gameG" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#FFB000"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#FFA600"/></pattern><pattern id="gameB" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#733700"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#6A3200"/></pattern></defs>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 390 40 390 84 L390 90 Z" fill="url(#gameG)"/>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 C103 60 80 86 43 90 Z" fill="url(#gameB)"/>
   <path d="M2.25 90 L2.25 84 C2.25 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 387.75 40 387.75 84 L387.75 90" fill="none" stroke="#763800" stroke-width="4.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
   <path d="M35 36l3 9M45 33l3 9" stroke="#3d1c00" stroke-width="5" stroke-linecap="round"/>
   <path d="M342 24l3 9M352 27l3 9" stroke="#e57600" stroke-width="5" stroke-linecap="round"/>
   <text x="195" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fff" stroke="#24120a" stroke-width="6" stroke-linejoin="round" paint-order="stroke">餌を食え！</text>
  </svg>
 </div>

 <div class="header">
  <div class="headerTitle">🍖 餌を食え！</div>
  <div class="info">
   <span id="timer">30.0秒</span>
   <span id="score">0点</span>
  </div>
 </div>

 <div class="status">
  <span id="questionText">第1問</span>
  <span id="comboText">0コンボ</span>
 </div>

 <div class="machine">
  ${['A','B','C'].map(l=>`
   <div class="lane">
    <div class="laneTitle">${l}</div>
    ${Array.from({length:5},(_,i)=>`
     <div class="food" id="food${l}${i}"></div>
    `).join('')}
   </div>
  `).join('')}
 </div>

 <div class="petArea">
  ${['A','B','C'].map((l,i)=>`
   <button class="pet"
    data-action="answer"
    data-lane="${i}"
    id="answer${l}">
    <div class="petFace" id="petFace${i}">🥚</div>
    <div class="petName" id="petName${i}">タタ</div>
    <div class="petStage" id="petStage${i}">T1</div>
   </button>
  `).join('')}
 </div>

 <div class="bottomInfo" id="message">
  正しいレーンのタタを選ぼう！
 </div>

 <div class="bottomButtons">
  <button class="smallButton" data-action="title">タイトルへ</button>
  <button class="smallButton" id="cheatButton" data-action="cheat">チート</button>
 </div>
</div>

<!-- 結果画面 -->

<div id="resultScreen" class="screen">

 <div class="catFrame">
  <div class="catSky"></div>
  <div class="catBody"></div>
  <svg class="catHead" viewBox="0 0 390 90" aria-hidden="true">
   <defs><pattern id="resultG" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#FFB000"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#FFA600"/></pattern><pattern id="resultB" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="24" height="24" fill="#733700"/><path d="M0 0h12v12h12v12H12V12H0z" fill="#6A3200"/></pattern></defs>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 390 40 390 84 L390 90 Z" fill="url(#resultG)"/>
   <path d="M0 90 L0 84 C0 40 23 3 59 3 C77 3 93 15 103 31 C103 60 80 86 43 90 Z" fill="url(#resultB)"/>
   <path d="M2.25 90 L2.25 84 C2.25 40 23 3 59 3 C77 3 93 15 103 31 L287 31 C297 15 313 3 331 3 C367 3 387.75 40 387.75 84 L387.75 90" fill="none" stroke="#763800" stroke-width="4.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
   <path d="M35 36l3 9M45 33l3 9" stroke="#3d1c00" stroke-width="5" stroke-linecap="round"/>
   <path d="M342 24l3 9M352 27l3 9" stroke="#e57600" stroke-width="5" stroke-linecap="round"/>
   <text x="195" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fff" stroke="#24120a" stroke-width="6" stroke-linejoin="round" paint-order="stroke">餌を食え！</text>
  </svg>
 </div>

 <div class="resultBtns"><button class="mainButton" data-action="restart">もう一度遊ぶ</button>
 <button class="smallButton" data-action="title">タイトルへ戻る</button></div>

 <div class="resultTitle">ゲーム終了！</div>

 <div style="font-weight:bold">今回のスコア</div>
 <div class="resultScore" id="resultScore">0</div>

 <div style="margin-top:5px;color:#a66a27;font-size:14px;font-weight:bold">
  🏆 HIGH SCORE
 </div>

 <div id="highScoreDisplay"
  style="font-size:29px;font-weight:1000;color:#76502d;margin:3px">
  0点
 </div>

 <div id="recordMessage"
  style="color:#d65c36;font-size:15px;font-weight:1000;margin:4px">
 </div>

 <div class="resultText" id="resultText"></div>
 <div class="resultPets" id="resultPets"></div>
</div>

<!-- カウントダウン -->

<div id="countdownOverlay">
 <div class="countdownNumber" id="countdownNumber">3</div>
 <div class="countdownLabel" id="countdownLabel">READY</div>
</div>

<!-- チート画面 -->

<div id="cheatPanel">

 <div class="cheatTitle">🛠 チートメニュー</div>

 <div class="cheatScroll">

  <div class="cheatGroup">
   <div class="cheatGroupTitle">次の回答</div>

   <div class="cheatRow">
    <button data-action="force" data-value="correct">次を正解</button>
    <button data-action="force" data-value="miss">次を不正解</button>
    <button data-action="force" data-value="none">解除</button>
   </div>

   <div class="cheatRow">
    <button id="autoButton" data-action="auto">自動正解 OFF</button>
    <button data-action="special">次を特別餌にする</button>
   </div>
  </div>

  <div class="cheatGroup">
   <div class="cheatGroupTitle">ゲーム進行</div>

   <div class="cheatRow">
    <input class="cheatInput" id="jumpInput"
     type="number" value="1" min="1">
    <button data-action="jump">問題番号へ移動</button>
   </div>

   <div class="cheatRow">
    <input class="cheatInput" id="scoreInput"
     type="number" value="0">
    <button data-action="score">スコア変更</button>
   </div>

   <div class="cheatRow">
    <button id="pauseButton" data-action="pause">タイマー停止 OFF</button>
   </div>
  </div>

  <div class="cheatGroup">
   <div class="cheatGroupTitle">キラキラ設定</div>

   <div class="cheatRow">
    ${[0,1,2].map(i=>`
     <button data-action="shiny" data-index="${i}">
      ${['A','B','C'][i]} キラキラ切替
     </button>
    `).join('')}
   </div>

   <div class="cheatRow">
    <button data-action="allshiny" data-value="true">全員キラキラ</button>
    <button data-action="allshiny" data-value="false">全員解除</button>
   </div>
  </div>
 </div>

 <button class="cheatClose" data-action="cheat">閉じる</button>
</div>

<div id="errorBox"></div>
</div>

<script>
'use strict';

let CHEAT=false;
let gifTaps=0;
document.querySelector('.titlePet').addEventListener('click',()=>{gifTaps++;});
function setCheat(on){
 CHEAT=on&&${CHEAT_MODE};
 $('cheatButton').classList.toggle('hidden',!CHEAT);
 $('cheatPanel').classList.remove('hidden','open');
}
const GAME_TIME=${GAME_TIME};
const PREVIEW_COUNT=${PREVIEW_COUNT};
const SPECIAL_LIMIT=${SPECIAL_LIMIT};
const SPECIAL_COUNT=${SPECIAL_COUNT};
const SPECIAL_SCORE=${SPECIAL_SCORE};

const FAMILIES=${JSON.stringify(FAMILIES)};
const IMAGE_BASE=${JSON.stringify(IMAGE_BASE)};
const FOOD_BASE=${JSON.stringify(FOOD_BASE)};
const FAMILY_ATTRIBUTE=${JSON.stringify(FAMILY_ATTRIBUTE)};
const SHINY_IMAGES=${JSON.stringify(SHINY_IMAGES)};

const $=id=>document.getElementById(id);

let highScore=0;
try{
 highScore=Number(localStorage.getItem('esa_game_high_score'))||0;
}catch(e){}

let score=0;
let question=1;
let combo=0;
let maxCombo=0;
let missCount=0;

let timeLeft=GAME_TIME;
let running=false;
let timerInterval=null;
let lastTick=0;

let questions=[];
let pets=[];

let specialSpawnStopped=false;
let forceNext=null;
let autoCorrect=false;
let timerPaused=false;

let countdownToken=0;

/* エラー表示 */

function showError(e){
 const box=$('errorBox');
 box.style.display='block';
 box.textContent='エラー：'+(e&&e.stack?e.stack:String(e));
}

window.addEventListener('error',e=>showError(e.error||e.message));
window.addEventListener('unhandledrejection',e=>showError(e.reason));

/* 画面切り替え */

function showScreen(id){
 document.querySelectorAll('.screen').forEach(el=>{
  el.classList.remove('active');
 });
 $(id).classList.add('active');
}

function shuffle(a){
 a=[...a];
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}

/* ペット生成 */

function createPets(){
 pets=shuffle(FAMILIES).slice(0,3).map(f=>({
  family:f,
  shiny:false
 }));
}

/* 問題生成 */

function generateQuestions(){
 questions=[];

 const positions=shuffle(
  Array.from({length:SPECIAL_LIMIT},(_,i)=>i+1)
 ).slice(0,SPECIAL_COUNT).sort((a,b)=>a-b);

 const targets=shuffle([0,1,2]);

 for(let n=1;n<=2000;n++){
  const ix=positions.indexOf(n);
  const special=ix!==-1;
  const lane=special?targets[ix]:Math.floor(Math.random()*3);

  questions.push({
   lane,
   special,
   target:special?lane:-1,
   specialIndex:special?ix+1:0
  });
 }
}

function stopFutureSpecials(){
 specialSpawnStopped=true;

 const firstHiddenIndex=question+PREVIEW_COUNT-1;

 for(let i=firstHiddenIndex;i<questions.length;i++){
  if(questions[i].special){
   questions[i].special=false;
   questions[i].target=-1;
  }
 }
}

function removeSpecialsForShinyPets(){
 if(pets.every(p=>p.shiny)){
  for(let i=question;i<questions.length;i++){
   if(questions[i].special){
    questions[i].special=false;
    questions[i].target=-1;
   }
  }
  return;
 }

 for(let i=question;i<questions.length;i++){
  const q=questions[i];

  if(q.special&&pets[q.target]&&pets[q.target].shiny){
   q.special=false;
   q.target=-1;
  }
 }
}

function current(){
 return questions[question-1]||null;
}

function normalScore(n){
 return n<=20?1:n<=40?5:n<=60?10:30;
}

function stage(){
 if(score>=508)return 4;
 if(score>=54)return 3;
 if(question>=11)return 2;
 return 1;
}

function getPetForm(i){
 const p=pets[i];
 return p?p.family.forms[stage()-1]:null;
}

function getPetImageFilename(i){
 const p=pets[i];
 const form=getPetForm(i);

 if(!p||!form)return null;

 return p.shiny&&SHINY_IMAGES[form[1]]
  ?SHINY_IMAGES[form[1]]
  :form[1];
}

/* 餌画像 */

function getFoodFilename(q,qIndex){
 if(!q)return null;

 if(q.special){
  return 'food_shiny_01.png.PNG';
 }

 const s=stage();

 if(s===1){
  return 'food_1_01.png.PNG';
 }

 const pet=pets[q.lane];
 const familyName=pet&&pet.family?pet.family.name:'';
 const attribute=FAMILY_ATTRIBUTE[familyName]||'fire';

 return 'food_'+attribute+'_'+s+'_01.png.PNG';
}

function makeFoodHTML(filename){
 const src=FOOD_BASE+encodeURIComponent(filename);
 const altSrc=FOOD_BASE+encodeURIComponent(' '+filename);

 return '<img src="'+src+'" data-alt-src="'+altSrc+
  '" alt="" onerror="foodImageRetry(this)">';
}

window.foodImageRetry=function(img){
 if(img.dataset.triedAlt!=='true'&&img.dataset.altSrc){
  img.dataset.triedAlt='true';
  img.src=img.dataset.altSrc;
  return;
 }
 window.foodImageFallback(img);
};

window.foodImageFallback=function(img){
 img.onerror=null;
 img.style.display='none';

 const parent=img.parentElement;

 if(parent&&!parent.querySelector('.foodFallback')){
  const fallback=document.createElement('span');
  fallback.className='foodFallback';
  fallback.textContent='🍖';
  fallback.style.fontSize='25px';
  parent.appendChild(fallback);
 }
};

/* タタ画像 */

function makeImageHTML(filename){
 return '<img src="'+IMAGE_BASE+filename+
  '" onerror="tryImageFallback(this)" alt="">';
}

window.tryImageFallback=function(img){
 img.onerror=null;
 img.style.display='none';

 const parent=img.parentElement;

 if(parent&&!parent.querySelector('.fallback')){
  const fallback=document.createElement('span');
  fallback.className='fallback';
  fallback.textContent='画像なし';
  parent.appendChild(fallback);
 }
};

/* ペット表示更新 */

function updatePetDisplay(){
 for(let i=0;i<3;i++){
  const p=pets[i];
  const form=getPetForm(i);
  const face=$('petFace'+i);

  if(!p||!form){
   face.textContent='🥚';
   face.removeAttribute('data-image-key');
   continue;
  }

  const imageKey=getPetImageFilename(i);

  if(face.dataset.imageKey!==imageKey){
   face.innerHTML=makeImageHTML(imageKey);
   face.dataset.imageKey=imageKey;
  }

  $('petName'+i).textContent=form[0];
  $('petStage'+i).textContent='T'+stage()+
   (p.shiny?' ✨ピカピカ':'');
 }
}

/* ゲーム画面更新 */

function update(){
 $('timer').textContent=Math.max(0,timeLeft).toFixed(1)+'秒';
 $('score').textContent=score+'点';
 $('questionText').textContent='第'+question+'問';
 $('comboText').textContent=combo+'コンボ';

 for(let lane=0;lane<3;lane++){
  for(let slot=0;slot<PREVIEW_COUNT;slot++){
   const el=$('food'+['A','B','C'][lane]+slot);
   const qIndex=question+PREVIEW_COUNT-slot-2;
   const q=questions[qIndex];

   el.className='food';

   if(!q){
    el.innerHTML='';
    el.removeAttribute('data-image-key');
    el.classList.add('empty');
    continue;
   }

   if(q.lane===lane){
    const filename=getFoodFilename(q,qIndex);

    if(el.dataset.imageKey!==filename){
     el.innerHTML=makeFoodHTML(filename);
     el.dataset.imageKey=filename;
    }

    if(q.special)el.classList.add('special');
    if(slot===PREVIEW_COUNT-1)el.classList.add('current');

   }else{
    el.innerHTML='';
    el.removeAttribute('data-image-key');
    el.classList.add('empty');
   }
  }
 }

 ['answerA','answerB','answerC'].forEach(id=>{
  $(id).disabled=!running;
 });
}

/* タイマー停止 */

function stop(){
 running=false;

 countdownToken++;

 if(timerInterval){
  clearInterval(timerInterval);
  timerInterval=null;
 }

 $('countdownOverlay').classList.remove('show');

 ['answerA','answerB','answerC'].forEach(id=>{
  $(id).disabled=true;
 });
}

/* カウントダウン */

function wait(ms){
 return new Promise(resolve=>setTimeout(resolve,ms));
}

async function runCountdown(token){
 const overlay=$('countdownOverlay');
 const number=$('countdownNumber');
 const label=$('countdownLabel');

 const sequence=[
  {value:'3',label:'READY',level:'level1'},
  {value:'2',label:'GET READY',level:'level2'},
  {value:'1',label:'ALMOST!',level:'level3'},
  {value:'GO!',label:'EAT!',level:'levelGo'}
 ];

 for(let i=0;i<sequence.length;i++){
  if(token!==countdownToken)return;

  const item=sequence[i];

  overlay.className='show '+item.level;

  number.style.animation='none';
  void number.offsetWidth;
  number.style.animation='';

  number.textContent=item.value;
  label.textContent=item.label;

  await wait(i===3?500:750);
 }

 if(token!==countdownToken)return;

 overlay.classList.remove('show');

 running=true;
 lastTick=Date.now();

 update();

 timerInterval=setInterval(()=>{
  if(!running||timerPaused){
   lastTick=Date.now();
   return;
  }

  const now=Date.now();
  timeLeft-=(now-lastTick)/1000;
  lastTick=now;

  if(timeLeft<=0){
   timeLeft=0;
   update();
   end();
   return;
  }

  update();
 },100);
}

/* ゲーム開始 */

async function start(){
 try{
  stop();

  score=0;
  question=1;
  combo=0;
  maxCombo=0;
  missCount=0;
  eatenFoods=[];
  clearFoodRain();

  timeLeft=GAME_TIME;
  specialSpawnStopped=false;

  createPets();

  forceNext=null;
  autoCorrect=false;
  timerPaused=false;

  $('autoButton').textContent='自動正解 OFF';
  $('pauseButton').textContent='タイマー停止 OFF';

  $('autoButton').classList.remove('active');
  $('pauseButton').classList.remove('active');

  $('cheatPanel').classList.remove('open');
  $('errorBox').style.display='none';

  $('message').textContent='正しいレーンのタタを選ぼう！';

  generateQuestions();

  running=false;

  showScreen('gameScreen');

  updatePetDisplay();
  update();

  const token=countdownToken;

  await runCountdown(token);

 }catch(e){
  showError(e);
 }
}

/* 結果画面 */

function resultPetHTML(i){
 const p=pets[i];
 const form=getPetForm(i);

 if(!p||!form)return '';

 const filename=getPetImageFilename(i);

 return '<div class="resultPet">'+
  '<img src="'+IMAGE_BASE+filename+
  '" onerror="tryImageFallback(this)" alt="">'+
  '<div class="resultPetName">'+form[0]+'</div>'+
  '<div class="resultPetStage">T'+stage()+
  (p.shiny?' ✨ピカピカ':'')+
  '</div></div>';
}

let eatenFoods=[];

function clearFoodRain(){
 const old=$('foodRain');
 if(old)old.remove();
 const flash=$('foodFlash');
 if(flash)flash.remove();
}

/* 取った餌を上から降らせて積む */
function startFoodRain(){
 clearFoodRain();
 const screen=$('resultScreen');
 const rain=document.createElement('div');
 rain.id='foodRain';
 screen.prepend(rain);

 const w=rain.clientWidth,h=rain.clientHeight;
 const cols=7;
 const size=w/(cols*0.75+0.25);
 const step=(w-size)/(cols-1);
 let flashed=false;
 const heights=new Array(cols).fill(0);
 const gap=Math.min(120,4000/Math.max(1,eatenFoods.length));

 eatenFoods.forEach((name,n)=>{
  /* 一番低い列のどれかに積む */
  const min=Math.min(...heights);
  const low=heights.map((v,i)=>v<=min+8?i:-1).filter(i=>i>=0);
  const c=low[Math.floor(Math.random()*low.length)];
  const y=Math.max(0,h-size-heights[c]);
  const over=heights[c]+size>h;
  heights[c]+=size*0.55;

  const item=document.createElement('div');
  item.className='rainFood';
  item.innerHTML=makeFoodHTML(name);
  item.style.left=(c*step)+'px';
  item.style.width=item.style.height=size+'px';
  if(over&&!flashed){
   flashed=true;
   const flash=document.createElement('div');
   flash.id='foodFlash';
   flash.style.animationDelay=(n*gap+600)+'ms';
   screen.appendChild(flash);
  }
  item.style.setProperty('--y',y+'px');
  item.style.setProperty('--r',(Math.random()*70-35)+'deg');
  item.style.animationDelay=(n*gap)+'ms';
  rain.appendChild(item);
 });
}

function end(){
 stop();

 let newRecord=false;

 if(score>highScore){
  highScore=score;
  newRecord=true;

  try{
   localStorage.setItem('esa_game_high_score',String(highScore));
  }catch(e){}
 }

 $('resultScore').textContent=score+'点';
 $('highScoreDisplay').textContent=highScore+'点';

 $('recordMessage').textContent=
  newRecord?'🏆 ハイスコア更新！！':'';

 $('resultText').innerHTML=
  '到達問題：'+(question-1)+'問<br>'+
  '最大コンボ：'+maxCombo+'<br>'+
  'ミス回数：'+missCount+'<br>'+
  'キラキラ：'+pets.filter(p=>p.shiny).length+'体';

 $('resultPets').innerHTML=
  pets.map((p,i)=>resultPetHTML(i)).join('');

 showScreen('resultScreen');
 startFoodRain();
}

/* 回答処理 */

function answer(lane){
 if(!running)return;

 const q=current();

 if(!q){
  end();
  return;
 }

 let correct=lane===q.lane;

 if(CHEAT){
  if(forceNext==='correct')correct=true;
  if(forceNext==='miss')correct=false;
  if(autoCorrect)correct=true;
 }

 forceNext=null;

 if(!correct){
  combo=0;
  missCount++;

  stopFutureSpecials();

  timeLeft-=1;

  if(timeLeft<=0){
   timeLeft=0;
   update();
   end();
   return;
  }

  update();

  $('message').textContent=
   '不正解！同じ問題に再挑戦！ 残り時間 -1秒';

  return;
 }

 eatenFoods.push(getFoodFilename(q));

 combo++;
 maxCombo=Math.max(maxCombo,combo);

 if(q.special){
  score+=SPECIAL_SCORE;
  pets[q.target].shiny=true;

  removeSpecialsForShinyPets();

  $('message').textContent=
   '✨ 特別餌！ +'+SPECIAL_SCORE+'点！';

 }else{
  const gained=normalScore(question);
  score+=gained;

  $('message').textContent='正解！ +'+gained+'点！';
 }

 question++;

 updatePetDisplay();
 update();

 if(question>questions.length)end();
}

/* チート */

function toggleCheat(){
 if(CHEAT)$('cheatPanel').classList.toggle('open');
}

function forceSpecial(){
 if(!CHEAT||!running)return;

 if(specialSpawnStopped){
  $('message').textContent=
   'コンボが途切れたため、特別餌は終了！';
  return;
 }

 const q=current();
 if(!q)return;

 const available=pets.map((p,i)=>!p.shiny?i:-1)
  .filter(i=>i!==-1);

 if(!available.length){
  $('message').textContent=
   '全員キラキラなので特別餌は設定できないよ！';
  return;
 }

 const lane=available[Math.floor(Math.random()*available.length)];

 q.lane=lane;
 q.special=true;
 q.target=lane;
 q.specialIndex=1;

 update();
}

/* ボタン操作 */

function handle(action,el){
 try{
  switch(action){

   case 'start':
    setCheat(gifTaps>=5);
    gifTaps=0;
    start();
    break;

   case 'restart':
    start();
    break;

   case 'answer':
    answer(Number(el.dataset.lane));
    break;

   case 'title':
    gifTaps=0;
    stop();
    $('cheatPanel').classList.remove('open');
    showScreen('titleScreen');
    break;

   case 'cheat':
    toggleCheat();
    break;

   case 'force':
    if(CHEAT){
     forceNext=el.dataset.value==='none'
      ?null
      :el.dataset.value;
    }
    break;

   case 'auto':
    if(CHEAT){
     autoCorrect=!autoCorrect;

     $('autoButton').textContent=
      '自動正解 '+(autoCorrect?'ON':'OFF');

     $('autoButton').classList.toggle('active',autoCorrect);
    }
    break;

   case 'special':
    forceSpecial();
    break;

   case 'jump':
    if(CHEAT&&running){
     const v=parseInt($('jumpInput').value,10);

     if(Number.isFinite(v)){
      question=Math.max(1,Math.min(2000,v));
      combo=0;
      updatePetDisplay();
      update();
     }
    }
    break;

   case 'score':
    if(CHEAT&&running){
     const v=parseInt($('scoreInput').value,10);

     if(Number.isFinite(v)){
      score=Math.max(0,v);
      updatePetDisplay();
      update();
     }
    }
    break;

   case 'pause':
    if(CHEAT){
     timerPaused=!timerPaused;
     lastTick=Date.now();

     $('pauseButton').textContent=
      'タイマー停止 '+(timerPaused?'ON':'OFF');

     $('pauseButton').classList.toggle('active',timerPaused);
    }
    break;

   case 'shiny':
    if(CHEAT&&running){
     const i=Number(el.dataset.index);

     pets[i].shiny=!pets[i].shiny;

     updatePetDisplay();
    }
    break;

   case 'allshiny':
    if(CHEAT&&running){
     pets.forEach(p=>{
      p.shiny=el.dataset.value==='true';
     });

     updatePetDisplay();
    }
    break;
  }

 }catch(e){
  showError(e);
 }
}

document.addEventListener('click',event=>{
 const el=event.target.closest('[data-action]');

 if(!el)return;

 event.preventDefault();
 handle(el.dataset.action,el);
});

/* チート機能OFF時 */

setCheat(false);

showScreen('titleScreen');

</script>
</body>
</html>`;

return html;
}

// =====================================================
// ウィジェット本体
// =====================================================
async function createWidget() {
  // 抽選結果を一度だけ作り、その4体に合わせて全体テーマを決定する。
  const pick = await getPick();
  await loadRemoteThemes();
  pick.custom = findCustomTheme(pick.four);
  T = pick.custom
    ? buildCustomTheme(pick.custom)
    : getThemeForFour(pick.four);

  const w = new ListWidget();

  w.setPadding(Y(4), X(8), Y(5), X(8));
  w.backgroundGradient = gradient(T.widget);
  w.spacing = Y(8);

  const header = w.addStack();
  header.layoutHorizontally();
  header.centerAlignContent();

  const alert = getHeaderAlert();

  const title = header.addText(
    alert
      ? "    " + alert.text + " " + alert.remaining
      : "      Clash Of Critters🎄"
  );

  title.font = Font.blackRoundedSystemFont(
    F(alert ? 25 : 40)
  );

  title.textColor = new Color(
    alert ? "#E65B28" : T.text
  );

  title.lineLimit = 1;
  title.minimumScaleFactor = 0.4;

  header.addSpacer();

  let unread = false;
  try {
    unread = syncNews().items.some(x => !x.read);
  } catch (e) {
    console.log("お知らせエラー: " + e);
  }

  if (unread) {
    const badge = header.addStack();
    badge.backgroundColor = new Color("#E65B28");
    badge.cornerRadius = 7;
    badge.setPadding(2, 5, 2, 5);
    badge.url = URLScheme.forRunningScript() + "?mode=news";

    const text = badge.addText("お知らせ");
    text.font = Font.blackRoundedSystemFont(F(9));
    text.textColor = new Color("#FFFFFF");
    text.lineLimit = 1;

    header.addSpacer(5);
  }

  const date = header.addText(fmtDate());
  date.font = Font.blackRoundedSystemFont(F(10));
  date.textColor = new Color(T.sub);
  date.rightAlignText();

  try {
    if (hasUpdate()) addUpdateArea(w);
    else await addTatariArea(w, pick);
  } catch (e) {
    const error = w.addText(
      "タタリ画像を取得できませんでした"
    );

    error.font = Font.regularRoundedSystemFont(9);
    error.textColor = new Color(T.text);

    console.log("タタリ取得エラー: " + e);
  }

  await addTiles(w);
  addLinks(w);

  const footer = w.addText(
    "monsaba.com  |  " + T.name
  );

  footer.font = Font.regularRoundedSystemFont(F(7));
  footer.textColor = new Color(T.sub);
  footer.centerAlignText();

  // 15分ごとの自動更新
  w.refreshAfterDate = new Date(
    Date.now() + 15 * 60 * 1000
  );

  return w;
}





// =====================================================
// 実行
// =====================================================
try {
  const query = args.queryParameters || {};
  const mode = query.mode || "";
  const actionId = query.id || "";

  if (mode === "settings") {
    await showSettings();

    // 閉じたあと新しい設定でウィジェットを作り直す
    // (ホーム画面に反映するタイミングはiOS次第)
    try {
      Script.setWidget(await createWidget());
    } catch (e) {
      console.log("更新エラー: " + e);
    }

    Script.complete();
    closeApp();

  } else if (mode === "games") {
    await showGames();
    Script.complete();
    closeApp();

  } else if (mode === "update") {
    await runUpdate();
    Script.complete();
    closeApp();

  } else if (mode === "news") {
    await showUnreadNews();

    // 閉じたあと[お知らせ]を消した状態で作り直す
    Script.setWidget(await createWidget());
    Script.complete();
    closeApp();

  } else if (
    mode === "refresh" ||
    actionId === "refresh"
  ) {
    // 更新処理では大きなプレビュー画面を開かない
    const w = await createWidget();
    Script.setWidget(w);
    Script.complete();

  } else {
    {
    const w = await createWidget();

    Script.setWidget(w);

    if (config.runsInWidget) {
      // ホーム画面ウィジェットとして表示
    } else {
      await w.presentLarge();
    }

    Script.complete();
    if (!config.runsInWidget) closeApp();
    }
  }

} catch (e) {
  console.log("実行エラー: " + e);

  const a = new Alert();
  a.title = "エラー";
  a.message = String(e);
  a.addAction("OK");
  await a.presentAlert();

  Script.complete();
}
  