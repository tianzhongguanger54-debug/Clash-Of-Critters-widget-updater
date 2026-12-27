// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: cyan; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: yellow; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: brown; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: light-gray; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: brown; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: green; icon-glyph: sf:leaf.fill;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: light-gray; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: brown; icon-glyph: sf:wand.and.stars;
// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: sf:wand.and.stars;

// =====================================================
// Clash Of Critters v2.5.0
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
    "弁当2倍・与ダメージ増加",
    "ピカピカ2倍・ボスダメージ増加",
    "餌付け2倍・ドリンク割引"
  ];

  const anchor = jstDate(2026, 12, 14, 0);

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
      '<button type="button" data-action="deleteShortcut" data-index="' +
      index + '">削除</button>' +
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
const GAMES = [
  { id: "esa", name: "餌を食え！", html: esaGameHTML }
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
    if (game) Timer.schedule(100, false, () => web.loadHTML(game.html()));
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
  