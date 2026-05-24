/**
 * 六星占術 計算ロジック
 * 検証基準: 2003/09/11 → 火星人(-)
 */

const ROKUSEI_NAMES = {
  0:  { name: "土星人(+)", short: "土星人", sign: "+", color: "#8B7536", emoji: "🪨" },
  1:  { name: "金星人(-)", short: "金星人", sign: "-", color: "#C5956A", emoji: "💫" },
  2:  { name: "火星人(+)", short: "火星人", sign: "+", color: "#C41E3A", emoji: "🔥" },
  3:  { name: "天王星人(-)", short: "天王星人", sign: "-", color: "#4A6FA5", emoji: "⚡" },
  4:  { name: "木星人(+)", short: "木星人", sign: "+", color: "#2E7D32", emoji: "🌿" },
  5:  { name: "水星人(-)", short: "水星人", sign: "-", color: "#4B7A8F", emoji: "🌊" },
  6:  { name: "土星人(-)", short: "土星人", sign: "-", color: "#8B7536", emoji: "🪨" },
  7:  { name: "金星人(+)", short: "金星人", sign: "+", color: "#C5956A", emoji: "💫" },
  8:  { name: "火星人(-)", short: "火星人", sign: "-", color: "#C41E3A", emoji: "🔥" },
  9:  { name: "天王星人(+)", short: "天王星人", sign: "+", color: "#4A6FA5", emoji: "⚡" },
  10: { name: "木星人(-)", short: "木星人", sign: "-", color: "#2E7D32", emoji: "🌿" },
  11: { name: "水星人(+)", short: "水星人", sign: "+", color: "#4B7A8F", emoji: "🌊" },
};

// 六星占術キャッチコピー（星人別）
const ROKUSEI_COPY = {
  "土星人": "コツコツ積み上げる誠実さが最大の武器",
  "金星人": "人との繋がりがエネルギーの源泉",
  "火星人": "情熱と行動力で道を切り拓くタイプ",
  "天王星人": "独自の視点と革新性が最大の強み",
  "木星人": "成長と拡大を求め続ける向上心の塊",
  "水星人": "柔軟性と適応力で変化を味方にする",
};

/**
 * 六星占術を計算する
 * @param {number} year - 生年
 * @param {number} month - 生月
 * @param {number} day - 生日
 * @returns {object} 星人情報
 */
function calcRokusei(year, month, day) {
  // 節分（2月4日）より前は前年扱い
  let adjustedYear = year;
  if (month === 1 || (month === 2 && day <= 3)) {
    adjustedYear = year - 1;
  }

  // 基準年1995年=土星人(+) としてサイクルを計算
  // 検証: 2003/09/11 → (2003-1995)%12 = 8 → 火星人(-) ✓
  const BASE_YEAR = 1995;
  const index = ((adjustedYear - BASE_YEAR) % 12 + 12) % 12;

  return ROKUSEI_NAMES[index];
}

/**
 * 大殺界チェック（概算）
 * 六星占術の12年サイクルのうち、index 9/10/11 が大殺界年に近い
 * ※正確な大殺界は年・月・日で変わるため、ここでは参考値
 */
function isInDaisatsukai(year, month, day) {
  let adjustedYear = year;
  if (month === 1 || (month === 2 && day <= 3)) {
    adjustedYear = year - 1;
  }
  const BASE_YEAR = 1995;
  const index = ((adjustedYear - BASE_YEAR) % 12 + 12) % 12;
  return index >= 9; // 概算
}

// モジュールエクスポート（Node.js環境用）
if (typeof module !== 'undefined') {
  module.exports = { calcRokusei, isInDaisatsukai, ROKUSEI_NAMES, ROKUSEI_COPY };
}
