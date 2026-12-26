// ショート動画のアドレス
// 動画を YouTube に公開したら、"" の中にそのアドレス（https://youtube.com/shorts/… など）を貼りつけて保存してください。
// 空のままの動画は、サイトには表示されません（アドレスを入れたものだけボタンとサムネイルが出ます）。
// 日を決めて出すときは { url: "アドレス", from: "2026-12-27" } と書きます。その日の午前0時（日本時間）から自動で表示されます。
window.VIDEO_URLS = {
  "賃上げ促進税制の見直し": "https://www.youtube.com/shorts/Y1y9hRSmX0g",
  "省力化投資の税額控除": "https://www.youtube.com/shorts/6jvKZzj_W3Q",
  "中小企業経営強化税制の拡充": "https://www.youtube.com/shorts/2q4kuLErkuI",
  "交際費課税の見直し": "https://www.youtube.com/shorts/vkv3J3WHehM",
  "少額の減価償却資産の見直し": { url: "https://www.youtube.com/shorts/yfepiSk-G90", from: "2026-12-27" },
  "中小企業の軽減税率の見直し": { url: "https://www.youtube.com/shorts/6LIvtqZGCbw", from: "2026-12-28" },
  "租税特別措置の適用企業名の公表": "https://www.youtube.com/shorts/pDtz2XA3EN8",
  "新築マンションの投機的取引への対応": { url: "https://www.youtube.com/shorts/bJBaWNi2wBQ", from: "2026-12-29" },
  "結婚・子育て資金の一括贈与に係る非課税措置の終了": "",
  "法人事業税の税率の改正": "",
  "非居住者に対する課税の見直し": { url: "https://www.youtube.com/shorts/iOqQnYxBjZg", from: "2026-12-30" },
  "取引相場のない株式の評価見直し": "",
  "非上場株式の評価方式のしくみ": "",
  "リースによる株価引き下げへの対応": "https://www.youtube.com/shorts/A9vk5azfagQ",
  "評価方法の見直しの議論": "",
  "汎用的な租税回避スキームへの対応": "",
  "NISA（少額投資非課税制度）の見直し": "",
};

// 音声付き解説資料（約47分）
// サイトの中では、videos フォルダの slide01.mp4～slide60.mp4 を1ページ目から順に自動で再生します。
// 下の url は YouTube 版のアドレス。窓の「YouTube で見る」を押すと、これを再生します。
window.FULL_VIDEO = {
  url: "https://youtu.be/nRXOdxG0o4I",
};
