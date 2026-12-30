const zhHant = {
  nav: {
    home: "首頁",
    projects: "專案",
    tools: "工具",
    downloads: "下載",
    about: "關於",
  },
  site: {
    role: "軟體工程師",
    tagline: "本地優先應用程式、瀏覽器工具與語言實驗。",
    description:
      "我是一名軟體工程師，專注於本地優先應用程式、瀏覽器擴充功能與開發者工具。這裡收錄我的原創開源專案、可下載的應用程式，以及免費且在你瀏覽器本地端運作的實用工具。",
    footerBlurb:
      "本地優先的應用程式、瀏覽器工具與語言實驗。所有專案都公開建構，並隨手記錄設計過程。",
    footerNavHeading: "導覽",
    footerElsewhereHeading: "其他",
    sitemap: "網站地圖",
    rights: "© {year} {name} 保留所有權利。",
    builtWith: "以 React 與 Vite 建構，託管於 GitHub Pages。",
    skillLabels: {
      languages: "程式語言",
      web: "網頁開發",
      tooling: "工具鏈",
      aiData: "AI 與資料",
    },
    focus: [
      {
        title: "本地優先應用程式",
        description:
          "把資料留在裝置上的 Android 與桌面軟體：離線可用，不需要多餘帳號。",
        tag: "隱私",
      },
      {
        title: "瀏覽器工具",
        description:
          "小而專注的 Chrome 與 Edge 擴充功能，幫你匯出資料、減少操作阻力，不打擾瀏覽。",
        tag: "擴充功能",
      },
      {
        title: "系統與語言",
        description:
          "用 Zig、Rust 以及與 C 相鄰的工具打造直譯器、爬蟲和底層實驗。",
        tag: "系統",
      },
      {
        title: "網頁與資料",
        description:
          "以 Python、React、Vue 與 FastAPI 打造的服務，重視可讀程式碼與實用文件。",
        tag: "網頁",
      },
    ],
    principles: [
      {
        title: "實用優先於炫技",
        description:
          "先解決具體問題，再把實作寫得夠清楚，方便長期維護。",
      },
      {
        title: "預設保護隱私",
        description:
          "資料留在裝置上；功能不需要時，就不加帳號、上傳和統計。",
      },
      {
        title: "記錄「為什麼」",
        description:
          "原始碼註解、README 和架構文件是產品的一部分，而不是事後補充。",
      },
    ],
  },
  ui: {
    skipToContent: "跳到主要內容",
    primaryNav: "主要導覽",
    mobileNav: "行動版導覽",
    breadcrumb: "麵包屑導覽",
    githubProfile: "GitHub 個人頁面（在新分頁開啟）",
    toggleTheme: "切換配色主題",
    openMenu: "開啟選單",
    closeMenu: "關閉選單",
    language: "語言",
    changeLanguage: "切換語言",
    home: "首頁",
    projects: "專案",
    tools: "工具",
    about: "關於",
    allProjects: "所有專案",
    browseGithub: "前往 GitHub ↗",
    viewGithub: "造訪 GitHub ↗",
    github: "GitHub ↗",
    aboutJohn: "關於 John",
    tryTheTools: "試用工具",
    howIBuild: "我的建構方式",
    moreAbout: "進一步了解 {name}",
    projectOnGithub: "{name} 的 GitHub 儲存庫（在新分頁開啟）",
    highlights: "專案亮點",
    stack: "技術棧",
    details: "詳細資訊",
    languageLabel: "語言",
    status: "狀態",
    license: "授權條款",
    updated: "更新於",
    notSpecified: "未註明",
    starredOn: "星號於 {date}",
    starsLabel: "{count} 星號",
    sourceOnGithub: "在 GitHub 查看原始碼 ↗",
    releases: "版本發佈 ↗",
    links: "連結",
    relatedProjects: "相關專案",
    prototypeEyebrow: "互動展示",
    prototypeTitle: "在瀏覽器中試用 {name}",
    prototypeBody:
      "這個自包含的 UX 原型使用合成範例資料，完全在你的瀏覽器中運作。它不是 Android 應用程式，也不會上傳或傳送任何資料。",
    prototypeLaunch: "啟動互動原型",
    prototypeOpenStandalone: "全螢幕開啟 ↗",
    prototypeFrameTitle: "{name} 互動原型",
    download: "下載",
    latestRelease: "最新版本",
    releaseAssetsNote:
      "下載資源來自專案儲存庫在建構時同步的 GitHub Release 資料。",
    releaseNotes: "版本說明 ↗",
    allReleases: "所有版本 ↗",
    sourceCode: "原始碼 ↗",
    stable: "穩定版",
    prerelease: "預發佈",
    noPackagedAsset: "此版本尚未提供打包檔案，可從下方原始碼自行建構。",
    noReleaseYet:
      "還沒有可下載的版本。請複製儲存庫，並依照其中的安裝說明從原始碼載入擴充功能。",
    platformApp: "Android",
    platformExtension: "Chrome / Edge",
    platformLibrary: "Android 建構產物",
    downloadAsset: "下載{asset}",
    assetLabels: {
      apk: "Android APK",
      zip: "擴充功能 ZIP",
      crx: "Chrome 安裝檔",
      checksum: "SHA-256 校驗檔案",
      tarball: "原始碼壓縮檔",
      other: "下載",
    },
    clientSide: "本地端運作",
    openTool: "開啟工具",
    available: "可用",
    statuses: {
      active: "活躍",
      maintained: "持續維護",
      sourceAvailable: "原始碼開放",
      inProgress: "開發中",
    },
    categories: {
      apps: "應用程式",
      browserTools: "瀏覽器工具",
      webData: "網頁與資料",
      systems: "系統與基礎架構",
    },
  },
  home: {
    badge: "開源 · 本地優先",
    titleA: "我做的工具，",
    titleAccent: "尊重你的資料。",
    lede: "我是 John，一名軟體工程師，打造本地優先應用程式、瀏覽器擴充功能和開發者工具。這裡的每一項作品都只為了解決一個具體問題，不會多拿一分資料。",
    exploreProjects: "瀏覽專案",
    viewGithub: "造訪 GitHub ↗",
    stats: [
      { value: "本地優先", label: "資料留在裝置上" },
      { value: "瀏覽器內運作", label: "無需上傳或註冊" },
      { value: "開源", label: "公開建構並記錄過程" },
    ],
    toolsEyebrow: "瀏覽器工具",
    toolsTitle: "小工具，點一下就能用。",
    toolsLede:
      "QR Code、密碼產生和圖片壓縮都在瀏覽器裡完成。無需安裝、無需帳號，也不會上傳任何資料。",
    focusEyebrow: "關注方向",
    focusTitle: "範圍克制，目標清晰。",
    focusLede:
      "比起大而全的平台，我更喜歡小而好懂的系統。以下是我長期投入的方向。",
    selectedEyebrow: "精選專案",
    selectedTitle: "有自己想法的專案。",
    selectedLede:
      "幾個原創專案，能看出我如何看待隱私、工具和可維護的系統。",
    openSourceEyebrow: "開源",
    openSourceTitle: "公開建構，過程也寫下來。",
    openSourceBody:
      "原始碼、版本說明和工具背後的取捨都放在 GitHub 上。如果有用，歡迎拆開研究，做成你自己的東西。",
    browseGithub: "前往 GitHub ↗",
    aboutJohn: "關於 John",
    terminal: {
      title: "john@localhost",
      whoami: "john —— 軟體工程師",
      focus: ["本地優先應用程式", "瀏覽器工具", "語言實驗"],
    },
  },
  projectsPage: {
    eyebrow: "專案",
    title: "原創作品，公開建構。",
    lede: "這裡是我建立並維護的應用程式、瀏覽器工具和系統專案精選。每個專案都在 GitHub 上提供原始碼、版本說明和文件。",
    starredEyebrow: "最近星號",
    starredTitle: "此刻在關注什麼。",
    starredLede: "這些是我最近在 GitHub 上加入星號的儲存庫，最新的排在前面。想看我此刻在讀什麼、試什麼、學什麼，這裡是最新的紀錄。",
    starredBrowse: "查看全部星號 ↗",
  },
  toolsPage: {
    eyebrow: "工具",
    title: "在瀏覽器裡運作的小工具。",
    lede: "不需要帳號，不上傳資料，也不經過伺服器。每個工具只做好一件事，資料始終留在你的裝置上。",
    webEyebrow: "線上工具",
    webTitle: "打開即用，無需安裝。",
    downloadsCtaEyebrow: "下載",
    downloadsCtaTitle: "想安裝應用程式或擴充功能？",
    downloadsCtaBody:
      "應用程式、瀏覽器擴充功能和原生建構產物有獨立的下載頁面，安裝檔會在網站建置時從 GitHub 讀取最新 Release。",
    downloadsCtaAction: "查看下載",
    privacyEyebrow: "隱私",
    privacyTitle: "你的輸入只留在這個分頁。",
    privacyBody:
      "這些工具只呼叫瀏覽器 API。產生 QR code、密碼或壓縮圖片的過程中，沒有後端、統計指令碼或第三方請求。",
  },
  downloadsPage: {
    eyebrow: "下載",
    title: "可安裝的工具與建構產物。",
    lede: "直接連到每個應用程式、瀏覽器擴充功能和原生函式庫的最新 GitHub Release。安裝檔會在網站建置時從 GitHub 取得，並列出主要檔案和可用的校驗檔案。",
    installableEyebrow: "可安裝的工具",
    installableTitle: "應用程式與瀏覽器擴充功能。",
    installableBody:
      "下載 Android 應用程式或 Chrome、Edge 擴充功能的發布檔案。如果專案還沒有打包好的版本，可以在 GitHub 上從原始碼建構。",
    developerEyebrow: "開發者下載",
    developerTitle: "原生專案的建構產物。",
    developerBody:
      "預先編譯的函式庫和工具鏈，供其他專案連結使用，而不是裝成獨立應用程式。",
    sourceEyebrow: "原始碼",
    sourceTitle: "每個下載都來自原創儲存庫。",
    sourceBody:
      "發布說明、校驗檔案和帶標籤的原始碼都在 GitHub 上。每個專案也有詳細頁面，說明它的用途和建構方式。",
    sourceAction: "瀏覽專案",
  },
  aboutPage: {
    eyebrow: "關於",
    title: "偏愛實用軟體的工程師。",
    lede: "我是 John，一名軟體工程師。我喜歡小到能讀懂、隱私上值得信任、文件足以支撐修改的工具。",
    atAGlance: "快速一覽",
    role: "角色",
    handle: "帳號",
    focus: "方向",
    focusValue: "本地優先與開發者工具",
    elsewhere: "其他",
    workTitle: "我在做什麼",
    workParagraphs: [
      "我做全端軟體：把資料留在裝置上的 Android 應用程式、幫人匯出自己資料的瀏覽器擴充功能、內部清晰的 Python 服務，以及讓程式設計概念變得具體的語言實驗。",
      "常用技術是 Python、React、FastAPI、Django 和 MySQL，部署用 Docker；專案需要時也會用 Kotlin、Rust 和 Zig。最近更多時間花在 LLM 工具、檢索和代理式工作流程上。",
      "共同點不是某種語言或框架，而是希望軟體誠實、把使用者資料交還給使用者，並為下一位維護者留下清楚的線索。",
    ],
    principlesEyebrow: "原則",
    principlesTitle: "我喜歡的建構方式。",
    contactEyebrow: "聯絡",
    contactTitle: "在 GitHub 上找到這些作品。",
    contactBody:
      "Issue、Pull Request 和版本說明是了解專案變化的最好方式。網站工具免費使用，全部在瀏覽器本地端運作。",
  },
  notFound: {
    code: "404",
    title: "這個頁面不存在。",
    body: "連結可能已失效，或頁面已經移動。可以回到首頁，或從專案和工具索引繼續瀏覽。",
    backHome: "返回首頁",
    browseTools: "瀏覽工具",
  },
  error: {
    code: "出錯了",
    title: "頁面發生問題",
    body: "頁面出現意外錯誤。請重新整理頁面，或返回首頁。",
    reload: "重新整理",
    backHome: "返回首頁",
  },
  qr: {
    eyebrow: "線上工具",
    title: "QR Code 產生器",
    lede: "把網址或短文字變成靜態 QR code。所有內容都在目前分頁中產生，可下載 SVG 或 PNG。",
    widgetTitle: "產生 QR code",
    textLabel: "文字或網址",
    placeholder: "https://example.com 或任意文字",
    bytesUsed:
      "已使用 {count} 個{unit}。靜態 QR code 不依賴轉址服務，可以一直使用。",
    byte: "位元組",
    bytes: "位元組",
    levelLabel: "錯誤更正等級",
    sizeLabel: "尺寸：{size}px",
    sizeHint: "尺寸越大，列印和掃描越方便。",
    validation: {
      empty: "請輸入要編碼的網址或文字。",
      tooLong:
        "目前內容為 {bytes} 位元組，超出 {level} 錯誤更正等級的容量上限（{max} 位元組）。請縮短內容或選擇較低的更正等級。",
    },
    levels: {
      L: "低（7%）",
      M: "中（15%）",
      Q: "較高（25%）",
      H: "高（30%）",
    },
    previewTitle: "所輸入文字的 QR code",
    emptyPreview: "輸入符合目前更正等級容量的文字後即可預覽。",
    downloadSvg: "下載 SVG",
    downloadPng: "下載 PNG",
    statusSvg: "SVG 已下載。",
    statusPng: "PNG 已下載。",
    exportError: "目前瀏覽器無法匯出 PNG，請改用 SVG 下載。",
    howTitle: "運作原理",
    howBody:
      "頁面使用本地 JavaScript 編碼器，輸入的文字不會上傳、記錄或傳送給第三方。產生的是靜態 QR code，資料直接寫進圖案裡，因此不依賴本站是否在線。",
    levelTitle: "如何選擇錯誤更正等級",
    levelBody:
      "等級越高，QR code 被遮住、弄髒或印得很小時越容易辨識，但可容納的文字越少。一般用「中」即可；印在包裝上或環境不可控時，可以選「高」。",
    printTitle: "列印建議",
    printItems: [
      "QR code 周圍留出足夠的空白區。",
      "盡量使用深色模組搭配淺色背景。",
      "需要無損列印品質時下載 SVG。",
      "用實際要掃描的手機測試印出來的 QR code。",
    ],
    questionsTitle: "常見問題",
  },
  password: {
    eyebrow: "線上工具",
    title: "密碼產生器",
    lede: "使用瀏覽器的加密隨機數產生密碼，選好長度和字元類型後，直接複製到密碼管理員。密碼不會被儲存，也不會離開本機。",
    widgetTitle: "產生密碼",
    outputEmpty: "請至少選擇一種字元類型。",
    copy: "複製",
    copied: "密碼已複製到剪貼簿。",
    copyError: "無法自動複製，請手動選取密碼後複製。",
    regenerate: "再產生一組",
    newPassword: "已產生新密碼。",
    entropy: "{bits} 位元熵",
    strengthLevels: {
      weak: "較弱",
      fair: "普通",
      strong: "強",
      veryStrong: "很強",
    },
    lengthLabel: "長度：{length}",
    lengthHint: "密碼越長越難猜，16–24 個字元是穩妥的預設值。",
    toggles: {
      lowercase: "小寫字母（a–z）",
      uppercase: "大寫字母（A–Z）",
      numbers: "數字（0–9）",
      symbols: "符號（!@#$…）",
    },
    excludeAmbiguous: "排除容易混淆的字元（I、l、1、O、0、o）",
    errorNoSet: "請至少選擇一種字元類型。",
    howTitle: "運作原理",
    howBody:
      "字元由 crypto.getRandomValues 選取，而不是 Math.random。產生器會確保每種已選字元至少出現一次，再打亂順序。密碼不會離開這個分頁，重新整理後即被丟棄。",
    strengthTitle: "強度條代表什麼",
    strengthBody:
      "估算值按可用字元數的密碼長度次方計算，以位元表示。它只是參考，不是保證：重複使用的密碼，或已經外洩的密碼，再長也不安全。",
    managerTitle: "使用密碼管理員",
    managerBody:
      "最穩妥的做法是每個帳號都用獨立密碼，並交給密碼管理員保存。重複使用密碼，意味著一次外洩可能連帶多個帳號。",
    questionsTitle: "常見問題",
  },
  projects: {
    "pocket-weibo": {
      tagline: "本地優先的 Android 微網誌式筆記應用程式。",
      summary:
        "用不同歷史人物身分寫短帖、附圖、發文字或語音留言、設定提醒，全部離線瀏覽。沒有帳號、沒有後端，也不呼叫網路 API。",
      description: [
        "PocketWeibo 是一款 Android 私人筆記應用程式，借用了社群動態的形式，卻完全不連網。所有內容都保存在裝置上：不需要帳號，沒有後端，也不呼叫網路 API。",
        "你可以用多個歷史身分發文，依排程自動切換身分，最多附上九張圖片，還能發文字或語音留言。草稿會自動還原，貼文可以置頂，介面提供英文、簡體中文和繁體中文。",
      ],
      highlights: [
        "多身分與排程切換",
        "完全離線的筆記、留言與圖片",
        "文字與語音留言",
        "每篇最多九張圖片，可壓縮",
        "支援英文、簡體中文、繁體中文",
      ],
    },
    "youtube-comments": {
      tagline: "把 YouTube 留言和巢狀回覆匯出為 CSV 或 HTML。",
      summary:
        "一款 Manifest V3 的 Chrome 與 Edge 擴充功能，可抓取影片留言和深層回覆，匯出 CSV 檔案以及適合列印的 HTML 報告。",
      description: [
        "YouTube Comments Downloader 是一款瀏覽器擴充功能，用來匯出 YouTube 影片下的全部留言和回覆。它會從目前網址辨識影片 ID，讀取頁面顯示的留言數，並在抓取過程中顯示進度。",
        "擴充功能會自動切換到「最新優先」排序，避免漏掉被「熱門留言」排序藏起來的內容；同時相容舊留言結構和目前的 ViewModel 資料，把相對時間換算成絕對時間，並在兩種匯出格式中記錄快照時間。",
      ],
      highlights: [
        "抓取頂層留言與多層回覆",
        "同時匯出 CSV 和易讀 HTML",
        "即時進度、暫停與繼續",
        "自動限速",
        "Shadow DOM 介面不干擾原頁面",
        "發佈包附帶 ZIP、CRX 與校驗檔案",
      ],
    },
    "juejin-comments": {
      tagline: "把掘金文章留言和回覆匯出為 CSV 和 HTML。",
      summary:
        "一款 Manifest V3 擴充功能，呼叫掘金公開留言 API，抓取文章的一級留言和二級回覆，並支援暫停、進度顯示和限速。",
      description: [
        "Juejin Comment Exporter 是一款 Chrome 與 Edge 擴充功能，用來匯出掘金文章下的留言。它從網址辨識文章 ID，抓取一級留言及其回覆。",
        "匯出結果包括帶 BOM 的 UTF-8 CSV，Excel 和 Numbers 都能直接開啟；還包括一份獨立 HTML 報告，回覆會巢狀排列在對應留言下方。抓取完成、暫停或出錯時，檔案都會自動下載。",
      ],
      highlights: [
        "一級留言與二級回覆",
        "UTF-8 CSV，試算表軟體直接開啟",
        "獨立 HTML 報告",
        "暫停、繼續與即時進度",
        "限速與 Shadow DOM 介面",
      ],
    },
    "fastapi-notes": {
      tagline: "帶中文註解的 FastAPI 0.65.1 原始碼閱讀。",
      summary:
        "以 FastAPI 0.65.1 原始碼為線索，配上中文註解、閱讀建議，以及 Starlette 與 Pydantic 如何協作的說明。",
      description: [
        "FastAPI Notes 是一份 FastAPI 0.65.1 的閱讀版原始碼。儲存庫保留原始程式碼，並加入中文註解，講解路由、依賴注入、請求驗證和 OpenAPI 產生等內部機制。",
        "README 同時充當索引：說明專案結構、推薦閱讀順序，並指出理解 FastAPI 時需要關注的 Starlette 與 Pydantic 部分。適合喜歡跟著真實原始碼學習的開發者。",
      ],
      highlights: [
        "逐行中文註解",
        "FastAPI 原始碼閱讀路線",
        "路由、驗證、依賴注入與 OpenAPI 筆記",
        "附 FastAPI 0.65.1 原始原始碼",
        "MIT 授權",
      ],
    },
    "tender-crawler": {
      tagline: "用 Rust 抓取招標資料，搭配 Vue 3 儀表板。",
      summary:
        "由 Rust 爬蟲、axum API 服務和 MySQL 組成後端，前端使用 Vue 3 與 Element Plus 分頁瀏覽抓取到的招標紀錄。",
      description: [
        "Tender Crawler 是一個端到端資料專案：Rust 爬蟲把資料寫入 MySQL，axum 服務提供健康檢查和分頁招標 API，Vue 3 前端用儀表板展示這些紀錄。",
        "爬蟲支援指定頁碼範圍，方便小批量匯入。前後端共用一套資料結構，開發時由 Vite 代理把 API 請求轉發給 Rust 服務。",
      ],
      highlights: [
        "可設定頁碼範圍的 Rust 爬蟲",
        "帶健康檢查與分頁 API 的 axum 服務",
        "爬蟲與服務共用的 MySQL 結構",
        "Vue 3 + Element Plus 儀表板",
        "簡單的本地開發流程",
      ],
    },
    zpython: {
      tagline: "用 Zig 從零撰寫的 Python 直譯器。",
      summary:
        "一個教學向直譯器：把 Python 原始碼變成詞法單元、AST 和樹遍歷虛擬機，附 REPL，並規劃了函式、集合與類別等後續階段。",
      description: [
        "zpython 是用 Zig 從零實作的 Python 直譯器。處理流程刻意保持清晰：原始碼先變成詞法單元，再產生由 arena 管理的 AST，最後由樹遍歷虛擬機執行。",
        "目前支援整數運算、變數、賦值和 print，既能執行檔案，也提供 REPL。路線圖分階段加入控制流、函式與閉包、字串與集合、類別、例外、產生器和匯入。",
      ],
      highlights: [
        "詞法分析、遞迴下降解析、AST 與樹遍歷虛擬機",
        "檔案執行與互動式 REPL",
        "arena 管理的 AST",
        "分階段語言特性路線圖",
        "儲存庫內附架構說明",
      ],
    },
    "ffmpeg-shared-libs": {
      tagline: "透過 GitHub Actions 建構的 Android FFmpeg 共享函式庫。",
      summary:
        "一條 GitHub Actions 流水線，為 Android 編譯 FFmpeg 共享函式庫，並把版本化的建構產物發佈到獨立分支和 Release。",
      description: [
        "FFmpeg Shared Libs 是面向 Android 的建構與發佈儲存庫。它用 GitHub Actions 編譯 FFmpeg 共享函式庫，並按版本發佈產物，供原生專案連結使用。",
        "專案基於 ffmpeg-android-maker 腳本，重點是可重複建構，而不是應用程式碼。產物按版本整理，下游 Android 專案可以固定使用已知的工具鏈。",
      ],
      highlights: [
        "在 GitHub Actions 中重複建構 FFmpeg",
        "可直接連結的 Android 共享函式庫",
        "版本化產物與發佈分支",
        "Apache-2.0 授權",
      ],
    },
    "ai-vision-inspector": {
      tagline:
        "邊緣 AI 缺陷檢測：PP-LCNetV2 視覺模型運行於 Paddle Inference，剔除閘門由 PLC 把關。",
      summary:
        "面向食品與醫藥產線的工業級檢測：工業相機擷取影像，PaddlePaddle 推理在邊緣本地運行，剔除決策由 PLC 獨立掌控。",
      description: [
        "ai-vision-inspector 是一套用於食品、醫藥生產線的邊緣 AI 缺陷檢測系統。工業相機擷取影像，邊緣服務在本地運行 Paddle Inference，剔除決策由 PLC 掌管。Vue3 儀表板經 nginx 在區域網路提供服務。",
        "判定結果持久化到 PostgreSQL，中央控制面提供模型註冊、設定邊界、稽核鏈、內容定址封存、設備監控與 IQ/OQ/PQ 驗證生命週期。",
      ],
      highlights: [
        "PP-LCNetV2 視覺模型配合 Paddle Inference",
        "工業相機輸入，PLC 掌控剔除閘門",
        "帶 REST API 的邊緣推理服務",
        "Vue3 區域網路儀表板，由 nginx 托管",
        "MIT 授權",
      ],
    },
    "pocket-gallery": {
      tagline:
        "私密、本地優先的 Android 相簿：搜尋照片裡的文字，找出長得像的照片。",
      summary:
        "Pocket Gallery 讓照片留在手機上，並依片中的文字與畫面內容檢索。OCR、影像嵌入與壓縮全部在裝置端完成——無帳號、無雲端、無 INTERNET 權限。",
      description: [
        "Pocket Gallery 是本地優先的 Android 相簿管理應用。離線 OCR 為截圖、票據、筆記和文件建立索引，裝置端影像嵌入找出畫面相似的照片。文字命中與語義相近的結果並排呈現。",
        "壓縮會縮小大體積照片，同時把無損原圖保存在獨立相簿中，可隨時恢復。應用支援英文、簡體中文、繁體中文，並提供淺色與深色主題。",
      ],
      highlights: [
        "離線 OCR，檢索照片中的文字",
        "裝置端影像相似度搜尋",
        "無 INTERNET 權限——絕不上傳",
        "支援英文、簡體中文、繁體中文",
        "壓縮不丟原圖，可隨時恢復",
      ],
    },
  },
  tools: {
    "qr-generator": {
      name: "QR Code 產生器",
      seoTitle: "QR Code 產生器 — 免費、私密、無需上傳 | John",
      tagline: "把網址或短文字變成靜態 QR code。",
      description:
        "在瀏覽器本地端產生 QR code，可調整尺寸和錯誤更正等級，並下載 SVG 或 PNG。",
      features: [
        "支援網址、文字、電子郵件地址和短訊息",
        "可調尺寸與錯誤更正等級",
        "下載清晰的 SVG 或高解析度 PNG",
        "全程在瀏覽器內產生",
      ],
      faqs: [
        {
          question: "QR code 會過期嗎？",
          answer:
            "不會。這裡產生的是把文字直接寫進圖案的靜態 QR code，不依賴轉址服務，只要內容本身有效就能一直使用。",
        },
        {
          question: "我輸入的 QR code 內容會被上傳嗎？",
          answer:
            "不會。QR code 由瀏覽器裡的 JavaScript 產生，輸入的文字不會傳送到本站或任何第三方 API。",
        },
        {
          question: "可以商用或列印嗎？",
          answer:
            "可以。下載的 SVG 或 PNG 可用於個人或商業專案。QR code 編碼的是你的內容，請自行確認內容以及商標、授權方面的要求。",
        },
        {
          question: "為什麼長文字會失敗？",
          answer:
            "QR code 容量有限，且與錯誤更正等級有關。更正等級越高，越耐污損，但能容納的文字越少。可以縮短內容，或選擇較低的更正等級。",
        },
      ],
    },
    "password-generator": {
      name: "密碼產生器",
      seoTitle: "密碼產生器 — 安全、本地端、加密級隨機 | John",
      tagline: "產生高強度隨機密碼，不傳送到任何地方。",
      description:
        "使用 Web Crypto API 在本機產生密碼，選擇字元類型後即可複製使用。",
      features: [
        "加密安全的隨機數",
        "可調長度與字元類型",
        "可排除易混淆字元",
        "顯示熵估算與強度",
        "不儲存、不留歷史、不發起網路請求",
      ],
      faqs: [
        {
          question: "這個密碼產生器安全嗎？",
          answer:
            "安全。它使用瀏覽器的 Web Crypto API，全程在你的裝置上運作。密碼不會被儲存、記錄或傳輸，重新整理頁面後目前密碼即被丟棄。",
        },
        {
          question: "密碼是怎麼產生的？",
          answer:
            "字元透過 crypto.getRandomValues 選取，這是為加密場景設計的隨機來源。產生器會確保每種已選字元至少出現一次，再打亂順序。",
        },
        {
          question: "密碼應該多長？",
          answer:
            "多數帳號使用 16 個字元以上、混合多種字元就足夠穩妥。搭配密碼管理員，就不需要記住每一個密碼。",
        },
        {
          question: "可以重複使用密碼嗎？",
          answer:
            "不建議。每個帳號使用獨立密碼，能在某個服務外洩時把影響限制在最小範圍。請把它們存進可靠的密碼管理員。",
        },
      ],
    },
    "image-compressor": {
      name: "圖片壓縮器",
      seoTitle: "圖片壓縮、轉換與裁剪 — 免費、私密 | John",
      tagline: "不上傳圖片，也能壓縮、轉換、裁剪並加入文字。",
      description: "在瀏覽器裡縮放照片、壓縮成 WebP、JPEG 或 PNG。用可拖曳的裁剪框裁剪，疊加文字，然後下載最佳化後的檔案。",
      features: [
        "在 WebP、JPEG 和 PNG 之間轉換，可調畫質",
        "限制最長邊，縮小大尺寸照片",
        "依自由或固定寬高比裁剪",
        "加入可定位、帶描邊的文字疊加",
        "全程在瀏覽器本地端運作，無需上傳",
      ],
      faqs: [
        {
          question: "圖片會被上傳嗎？",
          answer: "不會。解碼、裁剪、繪製和編碼都在目前瀏覽器分頁完成，圖片和中繼資料都不會離開你的裝置。",
        },
        {
          question: "應該選擇哪種格式？",
          answer: "WebP 通常檔案最小且畫質不錯，主流瀏覽器都支援。JPEG 對照片相容性最好。PNG 適合截圖、文字或需要無損透明背景的圖形。",
        },
        {
          question: "為什麼輸出檔案有時比原圖大？",
          answer: "重新壓縮已經壓縮過的圖片，或把照片存成 PNG，都可能讓檔案變大。可以試試 WebP、降低 JPEG 畫質，或縮小尺寸。下載前可在「輸出結果」看到對比。",
        },
        {
          question: "裁剪或文字之後還能修改嗎？",
          answer: "可以。隨時調整裁剪框，或關閉裁剪和文字選項，預覽和輸出會立即更新。裝置上的原始檔案不會被修改。",
        },
      ],
    },
  },
  image: {
    eyebrow: "線上工具",
    lede: "在這個分頁裡壓縮、轉換、裁剪圖片並加上文字。選擇輸出格式與畫質，拖曳裁剪框，疊加文字，然後下載結果。圖片不會上傳。",
    widgetTitle: "壓縮圖片",
    chooseFile: "選擇圖片",
    replaceFile: "換一張圖片",
    dropHint: "支援 PNG、JPEG、WebP、GIF 和 AVIF，最大 30 MB。也可以把檔案拖到這裡。",
    previewAlt: "所選圖片的預覽",
    emptyPreview: "選擇一張圖片後即可預覽並調整輸出設定。",
    sourceMeta: "{width}×{height} · {size}",
    outputTitle: "輸出結果",
    formatLabel: "輸出格式",
    formats: {
      webp: "WebP",
      jpeg: "JPEG",
      png: "PNG",
    },
    resizeLabel: "最大尺寸",
    resizeOriginal: "維持原始尺寸",
    resizeOption: "最長邊 {size}px",
    resizeHint: "只會縮小圖片，不會放大。",
    qualityLabel: "畫質：{quality}",
    qualityHint: "畫質越高細節越多，檔案也越大。PNG 不受此設定影響。",
    cropHeading: "裁剪",
    cropToggle: "裁剪圖片",
    cropAspectLabel: "寬高比",
    aspects: {
      free: "自由",
      square: "方形 (1:1)",
      fourThree: "橫圖 (4:3)",
      wide: "寬螢幕 (16:9)",
    },
    cropReset: "重設裁剪",
    cropLabel: "裁剪框涵蓋 {width}%×{height}%，位置 {x}%、{y}%。拖曳可移動；方向鍵微調，按住 Shift 加方向鍵可調整大小。",
    cropHint: "在框內拖曳可移動，拖曳四角可調整大小，也可以使用方向鍵。",
    textHeading: "文字疊加",
    textToggle: "在圖片上加入文字",
    textLabel: "文字",
    textPlaceholder: "例如：2026 夏天",
    textSizeLabel: "文字大小：{size}%",
    textColorLabel: "文字顏色",
    textOutline: "加上描邊提高對比",
    textPositionLabel: "位置",
    positions: {
      topLeft: "左上",
      topCenter: "上中",
      topRight: "右上",
      middleLeft: "左中",
      center: "置中",
      middleRight: "右中",
      bottomLeft: "左下",
      bottomCenter: "下中",
      bottomRight: "右下",
    },
    result: "{width}×{height} · {size}",
    smaller: "比原圖小 {percent}%。",
    larger: "比原圖大 {percent}%。",
    download: "下載圖片",
    statusDownloaded: "圖片已下載。",
    rendering: "正在產生預覽…",
    errors: {
      unsupported: "請選擇 PNG、JPEG、WebP、GIF 或 AVIF 圖片。",
      tooLarge: "檔案超過 {limit} MB，請換一張更小的圖片。",
      decode: "無法讀取這張圖片，請換一個檔案。",
      encode: "這個瀏覽器無法編碼 {format} 圖片，請更換輸出格式。",
    },
    howTitle: "運作方式",
    howBody: "圖片在本機解碼後繪製到離屏畫布，再由瀏覽器內建的編碼器重新壓縮。預覽和下載的都是最終輸出檔案，所見即所得。",
    cropTitle: "裁剪與縮放",
    cropBody: "裁剪框以相對圖片的比例儲存，因此縮放後依然精確。選擇寬高比即可對齊比例，拖曳可移動，四角可調整大小。也可以限制最長邊，讓大照片維持合適的檔案大小。",
    textTitle: "文字疊加",
    textBody: "文字使用系統無襯線字型繪製在最終圖片上。字級依圖片高度百分比計算，不同解析度下的視覺比例一致。可選描邊會依文字顏色自動選擇深色或淺色。",
    privacyTitle: "隱私",
    privacyBody: "所有處理都在目前分頁完成。圖片不會被上傳、儲存，也不會傳送到伺服器或第三方服務；這個頁面沒有追蹤指令碼。",
    questionsTitle: "常見問題",
  },
  seo: {
    home: {
      title: "John — 軟體工程師，開源工具與專案",
      description:
        "軟體工程師，專注於本地優先應用程式、瀏覽器擴充功能與開發者工具。瀏覽原創開源專案、可下載應用程式，以及免費且本地端運作的瀏覽器工具。",
    },
    projects: {
      title: "專案 — 開源應用程式與開發者工具 | John",
      description:
        "精選原創開源專案：Android 應用程式、瀏覽器擴充功能、網頁服務與系統實驗。",
    },
    tools: {
      title: "線上工具 — 本地端運作的免費瀏覽器工具 | John",
      description: "在瀏覽器分頁裡本地端運作的免費工具：QR code 產生器、密碼產生器和圖片壓縮轉換工具，無需上傳、註冊或經過伺服器。",
    },
    downloads: {
      title: "下載 — Android 應用程式、瀏覽器擴充功能與函式庫 | John",
      description:
        "來自最新 GitHub Release 的直接下載：PocketWeibo Android 應用程式、Chrome 與 Edge 擴充功能，以及預先編譯的 FFmpeg 共享函式庫。",
    },
    about: {
      title: "關於 John — 軟體工程師 | John",
      description:
        "John 是一名軟體工程師，使用 Python、React、Kotlin、Rust 和 Zig 建構本地優先應用程式、瀏覽器擴充功能與開發者工具。",
    },
    notFound: {
      title: "頁面不存在 | John",
      description: "這個頁面不存在。可以瀏覽專案展示或免費瀏覽器工具。",
    },
  },
};

export default zhHant;
