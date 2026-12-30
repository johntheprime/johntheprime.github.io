const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    tools: "Tools",
    downloads: "Downloads",
    about: "About",
  },
  site: {
    role: "Software Engineer",
    tagline: "Local-first apps, browser tools, and language experiments.",
    description:
      "Software engineer building local-first apps, browser extensions, and developer tools. Explore original open-source projects, downloads, and free browser-based utilities.",
    footerBlurb:
      "Local-first apps, browser tools, and language experiments. Built in the open and documented as it goes.",
    footerNavHeading: "Navigate",
    footerElsewhereHeading: "Elsewhere",
    sitemap: "Sitemap",
    rights: "© {year} {name}. All rights reserved.",
    builtWith: "Built with React and Vite. Hosted on GitHub Pages.",
    skillLabels: {
      languages: "Languages",
      web: "Web",
      tooling: "Tooling",
      aiData: "AI and data",
    },
    focus: [
      {
        title: "Local-first apps",
        description:
          "Android and desktop software that keeps user data on the device, works offline, and avoids unnecessary accounts.",
        tag: "Privacy",
      },
      {
        title: "Browser tools",
        description:
          "Small, focused Chrome and Edge extensions that export data, remove friction, and stay out of the way.",
        tag: "Extensions",
      },
      {
        title: "Systems and languages",
        description:
          "Interpreters, crawlers, and low-level experiments in Zig, Rust, and C-adjacent tooling.",
        tag: "Systems",
      },
      {
        title: "Web and data",
        description:
          "Python, React, Vue, and FastAPI services with an emphasis on readable code and useful documentation.",
        tag: "Web",
      },
    ],
    principles: [
      {
        title: "Useful over clever",
        description:
          "Ship tools that solve a specific problem, then make the implementation readable enough to maintain.",
      },
      {
        title: "Private by default",
        description:
          "Keep data on the device. Avoid accounts, uploads, and analytics when the feature does not need them.",
      },
      {
        title: "Document the why",
        description:
          "Source notes, READMEs, and architecture docs are part of the product, not an afterthought.",
      },
    ],
  },
  ui: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    breadcrumb: "Breadcrumb",
    githubProfile: "GitHub profile (opens in a new tab)",
    toggleTheme: "Toggle color theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    changeLanguage: "Change language",
    home: "Home",
    projects: "Projects",
    tools: "Tools",
    about: "About",
    allProjects: "All projects",
    browseGithub: "Browse GitHub ↗",
    viewGithub: "View GitHub ↗",
    github: "GitHub ↗",
    aboutJohn: "About John",
    tryTheTools: "Try the tools",
    howIBuild: "How I build",
    moreAbout: "More about {name}",
    projectOnGithub: "{name} on GitHub (opens in a new tab)",
    highlights: "Highlights",
    stack: "Stack",
    details: "Details",
    languageLabel: "Language",
    status: "Status",
    license: "License",
    updated: "Updated",
    notSpecified: "Not specified",
    starredOn: "Starred {date}",
    starsLabel: "{count} stars",
    sourceOnGithub: "Source on GitHub ↗",
    releases: "Releases ↗",
    links: "Links",
    relatedProjects: "Related projects",
    prototypeEyebrow: "Interactive demo",
    prototypeTitle: "Try {name} in your browser.",
    prototypeBody:
      "This self-contained UX prototype uses synthetic sample data and runs entirely in your browser. It is not the Android app, and nothing is uploaded or sent to a server.",
    prototypeLaunch: "Launch interactive prototype",
    prototypeOpenStandalone: "Open full screen ↗",
    prototypeFrameTitle: "{name} interactive prototype",
    download: "Download",
    latestRelease: "Latest release",
    releaseAssetsNote:
      "Assets are pulled from the repository's GitHub Release data at build time.",
    releaseNotes: "Release notes ↗",
    allReleases: "All releases ↗",
    sourceCode: "Source code ↗",
    stable: "Stable",
    prerelease: "Pre-release",
    noPackagedAsset:
      "No packaged asset in this release. Build from source below.",
    noReleaseYet:
      "No packaged release yet. Clone the repository and follow its setup notes to install the extension from source.",
    platformApp: "Android",
    platformExtension: "Chrome / Edge",
    platformLibrary: "Android build",
    downloadAsset: "Download {asset}",
    assetLabels: {
      apk: "Android APK",
      zip: "Extension ZIP",
      crx: "Chrome package",
      checksum: "SHA-256 checksums",
      tarball: "Source tarball",
      other: "Download",
    },
    clientSide: "Client-side",
    openTool: "Open tool",
    available: "Available",
    statuses: {
      active: "Active",
      maintained: "Maintained",
      sourceAvailable: "Source available",
      inProgress: "In progress",
    },
    categories: {
      apps: "Apps",
      browserTools: "Browser tools",
      webData: "Web & data",
      systems: "Systems & infrastructure",
    },
  },
  home: {
    badge: "Open source · Local-first",
    titleA: "I build tools that ",
    titleAccent: "respect your data.",
    lede: "I'm John, a software engineer building local-first apps, browser extensions, and developer tools. Everything here is designed to solve a specific problem without taking more than it needs.",
    exploreProjects: "Explore projects",
    viewGithub: "View GitHub ↗",
    stats: [
      { value: "Local-first", label: "Data stays on device" },
      { value: "Client-side", label: "No uploads or accounts" },
      { value: "Open source", label: "Built and documented in public" },
    ],
    toolsEyebrow: "Browser tools",
    toolsTitle: "Small utilities, one click away.",
    toolsLede:
      "QR codes, passwords, and image compression run entirely in your browser. No install, no account, and no uploads.",
    focusEyebrow: "Focus",
    focusTitle: "Software with a narrow scope and a clear purpose.",
    focusLede:
      "I prefer small, understandable systems over sprawling platforms. These are the areas I keep coming back to.",
    selectedEyebrow: "Selected work",
    selectedTitle: "Projects with a point of view.",
    selectedLede:
      "A few original projects that show how I think about privacy, tooling, and maintainable systems.",
    openSourceEyebrow: "Open source",
    openSourceTitle: "Built in the open, documented as it goes.",
    openSourceBody:
      "Source code, release notes, and the decisions behind the tools live on GitHub. If something is useful, take it apart and make it your own.",
    browseGithub: "Browse GitHub ↗",
    aboutJohn: "About John",
    terminal: {
      title: "john@localhost",
      whoami: "john — software engineer",
      focus: ["local-first apps", "browser tools", "language experiments"],
    },
  },
  projectsPage: {
    eyebrow: "Projects",
    title: "Original work, built in the open.",
    lede: "A curated selection of apps, browser tools, and systems projects I created and maintain. Each project has its own source, release notes, and documentation on GitHub.",
    starredEyebrow: "Recently starred",
    starredTitle: "What I'm exploring right now.",
    starredLede: "Repositories I recently starred on GitHub, newest first. It is the quickest way to see what I am reading, testing, and learning from at the moment.",
    starredBrowse: "Browse all stars ↗",
  },
  toolsPage: {
    eyebrow: "Tools",
    title: "Small utilities that run in your browser.",
    lede: "No accounts, no uploads, and no server round-trips. These tools are built to do one job and keep your data on your device.",
    webEyebrow: "Web tools",
    webTitle: "Open and use, no install required.",
    downloadsCtaEyebrow: "Downloads",
    downloadsCtaTitle: "Looking for an app or extension to install?",
    downloadsCtaBody:
      "Apps, browser extensions, and native build artifacts have their own page, with the latest release files pulled from GitHub at build time.",
    downloadsCtaAction: "Open downloads",
    privacyEyebrow: "Privacy",
    privacyTitle: "Your input stays in the tab.",
    privacyBody:
      "The tools use browser APIs only. There is no backend, analytics, or third-party request involved in creating a QR code, a password, or compressing an image.",
  },
  downloadsPage: {
    eyebrow: "Downloads",
    title: "Installable tools and build artifacts.",
    lede: "Direct links to the latest GitHub Release for each app, browser extension, and native library. Release files are pulled from GitHub when this site is built, with the primary file and checksums where available.",
    installableEyebrow: "Installable tools",
    installableTitle: "Apps and browser extensions.",
    installableBody:
      "Download the release file for an Android app or a Chrome and Edge extension. If a project has no packaged release yet, build it from source on GitHub.",
    developerEyebrow: "Developer downloads",
    developerTitle: "Build artifacts for native projects.",
    developerBody:
      "Prebuilt libraries and toolchains that are meant to be linked into other projects, not installed as an app.",
    sourceEyebrow: "Source",
    sourceTitle: "Every download comes from an original repository.",
    sourceBody:
      "Release notes, checksums, and tagged source live on GitHub. Each project also has a detail page covering what it does and how it is built.",
    sourceAction: "Browse projects",
  },
  aboutPage: {
    eyebrow: "About",
    title: "Engineer with a bias for useful software.",
    lede: "I'm John, a software engineer who likes tools that are small enough to understand, private enough to trust, and documented well enough to change.",
    atAGlance: "At a glance",
    role: "Role",
    handle: "Handle",
    focus: "Focus",
    focusValue: "Local-first and developer tools",
    elsewhere: "Elsewhere",
    workTitle: "What I work on",
    workParagraphs: [
      "I build software across the stack: Android apps that keep data on the device, browser extensions that export information people already own, Python services with readable internals, and language experiments that make programming concepts concrete.",
      "My default stack is Python, React, FastAPI, Django, and MySQL, with Docker for deployment. I also work in Kotlin, Rust, and Zig when a project calls for it. Recently I have been spending more time on LLM tooling, retrieval, and agentic workflows.",
      "The common thread is not a language or framework. It is a preference for software that is honest about what it does, keeps user data under the user's control, and leaves a clear trail for the next person who has to maintain it.",
    ],
    principlesEyebrow: "Principles",
    principlesTitle: "How I like to build.",
    contactEyebrow: "Contact",
    contactTitle: "Find the work on GitHub.",
    contactBody:
      "Issues, pull requests, and release notes are the best way to follow what is changing. The site tools are free to use and run locally in your browser.",
  },
  notFound: {
    code: "404",
    title: "This page does not exist.",
    body: "The link may be old, or the page may have moved. Try the home page or the project and tool indexes.",
    backHome: "Back home",
    browseTools: "Browse tools",
  },
  error: {
    code: "Oops",
    title: "Something went wrong",
    body: "The page hit an unexpected error. Reload the page or head back home.",
    reload: "Reload",
    backHome: "Back home",
  },
  qr: {
    eyebrow: "Web tool",
    title: "QR Code Generator",
    lede: "Encode a URL or short message into a static QR code. Everything is generated in this browser tab, and you can download the result as an SVG or PNG.",
    widgetTitle: "Create a QR code",
    textLabel: "Text or URL",
    placeholder: "https://example.com or any text",
    bytesUsed:
      "{count} {unit} used. A static QR code keeps working without a redirect service.",
    byte: "byte",
    bytes: "bytes",
    levelLabel: "Error correction",
    sizeLabel: "Size: {size}px",
    sizeHint: "Larger sizes are easier to print and scan.",
    validation: {
      empty: "Enter a URL or some text to encode.",
      tooLong:
        "This text is {bytes} bytes, which is too long for {level} error correction ({max} bytes max). Shorten the text or choose a lower level.",
    },
    levels: {
      L: "Low (7%)",
      M: "Medium (15%)",
      Q: "Quartile (25%)",
      H: "High (30%)",
    },
    previewTitle: "QR code for the entered text",
    emptyPreview:
      "Enter text that fits the selected error-correction level to see a preview.",
    downloadSvg: "Download SVG",
    downloadPng: "Download PNG",
    statusSvg: "SVG downloaded.",
    statusPng: "PNG downloaded.",
    exportError:
      "Could not export a PNG in this browser. Try the SVG download.",
    howTitle: "How this works",
    howBody:
      "This page uses a local JavaScript QR encoder. Your text is never uploaded, logged, or sent to a third-party service. The generated code is static: the data is stored directly in the pattern, so it does not depend on this site staying online.",
    levelTitle: "Choosing an error-correction level",
    levelBody:
      "Higher levels keep the code readable when it is partially covered, dirty, or printed small, but they reduce how much text fits. Medium is a good default; high suits codes printed on packaging or used in less controlled conditions.",
    printTitle: "Tips for printing",
    printItems: [
      "Keep a clear quiet zone around the code.",
      "Prefer dark modules on a light background.",
      "Download the SVG when you need scalable print quality.",
      "Test the printed code with the phone you expect to use.",
    ],
    questionsTitle: "Questions",
  },
  password: {
    eyebrow: "Web tool",
    title: "Password Generator",
    lede: "Create a random password with the browser's cryptographic generator. Choose the length and characters, then copy it straight into your password manager. Nothing is stored or transmitted.",
    widgetTitle: "Generate a password",
    outputEmpty: "Select at least one character set.",
    copy: "Copy",
    copied: "Password copied to the clipboard.",
    copyError:
      "Could not copy automatically. Select the password and copy it.",
    regenerate: "Generate another",
    newPassword: "New password generated.",
    entropy: "{bits} bits of entropy",
    strengthLevels: {
      weak: "Weak",
      fair: "Fair",
      strong: "Strong",
      veryStrong: "Very strong",
    },
    lengthLabel: "Length: {length}",
    lengthHint:
      "Longer passwords are harder to guess. 16–24 characters is a strong default.",
    toggles: {
      lowercase: "Lowercase (a–z)",
      uppercase: "Uppercase (A–Z)",
      numbers: "Numbers (0–9)",
      symbols: "Symbols (!@#$…)",
    },
    excludeAmbiguous: "Exclude ambiguous characters (I, l, 1, O, 0, o)",
    errorNoSet: "Select at least one character set.",
    howTitle: "How this works",
    howBody:
      "Characters are chosen with crypto.getRandomValues, not Math.random. The generator makes sure at least one character from every selected set appears, then shuffles the result. The password never leaves this tab, and reloading the page discards it.",
    strengthTitle: "What the strength bar means",
    strengthBody:
      "The estimate is based on the number of possible characters raised to the password length, measured in bits. It is a guide, not a guarantee: a reused password or one exposed in a breach is weak no matter how long it is.",
    managerTitle: "Use a password manager",
    managerBody:
      "The safest workflow is to generate one unique password per account and let a password manager remember it. Reusing passwords means a single breach can unlock several accounts.",
    questionsTitle: "Questions",
  },
  projects: {
    "pocket-weibo": {
      tagline: "A local-first, Weibo-style notes app for Android.",
      summary:
        "Write short posts as historical personas, attach images, comment with text or voice, set reminders, and browse everything offline. No account, no backend, no network API.",
      description: [
        "PocketWeibo is a private note-taking app for Android that borrows the shape of a social feed without the network. Everything lives on the device: no account, no backend, and no network API.",
        "You can write posts as multiple historical identities, switch the active identity on a schedule, attach up to nine images, and comment with text or voice. Drafts are restored between sessions, posts can be pinned, and the interface ships in English, Simplified Chinese, and Traditional Chinese.",
        "It is a deliberately self-contained Android project: Kotlin, local storage, system reminders, and a UI that stays useful offline. The repository includes build scripts, release automation, and documentation for the local-first design.",
      ],
      highlights: [
        "Multiple identities with scheduled switching",
        "Fully offline notes, comments, and images",
        "Text and voice comments",
        "Up to nine images per post with optional compression",
        "English, Simplified Chinese, and Traditional Chinese",
      ],
    },
    "youtube-comments": {
      tagline: "Export YouTube comments and nested replies to CSV or HTML.",
      summary:
        "A Manifest V3 Chrome and Edge extension that crawls a video's comments, including deep reply threads, and exports a CSV file plus a print-ready HTML report.",
      description: [
        "YouTube Comments Downloader is a small browser extension that exports all comments and replies from a YouTube video page. It detects the video ID from the current URL, reads the page-reported comment count, and shows progress while it crawls.",
        "The extension switches to the newest-first sort so the export does not miss comments hidden by YouTube's top-comments ordering. It supports both the legacy comment schema and the current ViewModel payload, converts relative timestamps into absolute values, and records a snapshot time in both output formats.",
        "The injected control panel lives in a Shadow DOM, so it does not alter the page layout. Exports include sort options, an optional include-replies switch, pause and continue, rate limiting, a print-safe HTML report, and SHA-256 checksums in each release.",
      ],
      highlights: [
        "Top-level comments and replies at practical depth",
        "CSV and readable HTML exports",
        "Live progress, pause, and continue",
        "Automatic rate limiting",
        "Shadow DOM UI that leaves the page untouched",
        "Prebuilt ZIP and CRX releases with checksums",
      ],
    },
    "juejin-comments": {
      tagline: "Export Juejin article comments and replies to CSV and HTML.",
      summary:
        "A Manifest V3 extension that collects comments and second-level replies from Juejin articles using the site's public comment APIs, with pause, progress, and rate limiting.",
      description: [
        "Juejin Comment Exporter is a Chrome and Edge extension for exporting comments from Juejin article pages. It detects the article ID from the URL and crawls top-level comments plus their replies.",
        "The extension writes a UTF-8 CSV file with a byte-order mark so it opens cleanly in Excel and Numbers, and a self-contained HTML report with replies nested under their parent comment. Both files download automatically when the crawl finishes, stops, or hits an error.",
        "The control panel uses a Shadow DOM and only occupies a small floating button when collapsed. Rate limiting and pause and continue controls keep long exports manageable without changing the article page.",
      ],
      highlights: [
        "Top-level comments and second-level replies",
        "UTF-8 CSV that opens cleanly in spreadsheets",
        "Self-contained HTML report",
        "Pause, continue, and live progress",
        "Rate limiting and Shadow DOM UI",
      ],
    },
    "fastapi-notes": {
      tagline: "Annotated FastAPI 0.65.1 source code, in Chinese.",
      summary:
        "A guided source-code reading of FastAPI 0.65.1 with Chinese annotations, reading tips, and notes on how Starlette and Pydantic fit together.",
      description: [
        "FastAPI Notes is a reading edition of FastAPI 0.65.1. The repository keeps the original source and adds Chinese annotations that explain the framework's internals, from routing and dependency injection to request validation and OpenAPI generation.",
        "The README acts as an index: it explains the project layout, recommends a reading order, and points to the parts of Starlette and Pydantic that matter for understanding FastAPI. The notes are written for developers who learn best by stepping through real source code.",
        "The project has been useful to other readers and is the most-starred repository in this collection. It is a good example of documentation as a product rather than an afterthought.",
      ],
      highlights: [
        "Line-by-line Chinese annotations",
        "A reading guide for the FastAPI source tree",
        "Notes on routing, validation, dependency injection, and OpenAPI",
        "Original FastAPI 0.65.1 source included",
        "MIT licensed",
      ],
    },
    "tender-crawler": {
      tagline: "A Rust crawler and API with a Vue 3 dashboard for tender data.",
      summary:
        "A Rust crawler and axum API server backed by MySQL, plus a Vue 3 and Element Plus frontend for paging through crawled tender records.",
      description: [
        "Tender Crawler is an end-to-end data project: a Rust crawler fills a MySQL table, an axum server exposes health and paginated tender endpoints, and a Vue 3 frontend presents the records in a dashboard.",
        "The crawler accepts a page range, so imports can be run in small batches. The backend and frontend share one schema, and the development setup proxies API requests from the Vue dev server to the Rust service.",
        "The project is a compact example of combining a systems language for data collection with a modern frontend for exploration, without adding a separate backend framework.",
      ],
      highlights: [
        "Rust crawler with configurable page ranges",
        "axum API with health and paginated tender endpoints",
        "Shared MySQL schema for crawler and server",
        "Vue 3 dashboard with Element Plus",
        "Simple local development workflow",
      ],
    },
    zpython: {
      tagline: "A Python interpreter written from scratch in Zig.",
      summary:
        "An educational interpreter that turns Python source into tokens, an AST, and a tree-walking VM, with a REPL and a roadmap toward functions, collections, and classes.",
      description: [
        "zpython is a Python interpreter built from scratch in Zig. The pipeline is deliberately explicit: source becomes tokens, tokens become an arena-allocated AST, and a tree-walking VM evaluates the result.",
        "The current implementation covers integer arithmetic, variables, assignment, and print, with both a file runner and a REPL. The roadmap extends the language in phases: control flow, functions and closures, strings and collections, classes, exceptions, generators, and imports.",
        "It is a learning project in the best sense: each phase is small enough to understand, and the architecture document explains the design choices behind the lexer, parser, and VM.",
      ],
      highlights: [
        "Lexer, recursive-descent parser, AST, and tree-walking VM",
        "File runner and interactive REPL",
        "Arena-allocated AST",
        "A phased roadmap for language features",
        "Architecture notes in the repository",
      ],
    },
    "ffmpeg-shared-libs": {
      tagline: "Prebuilt FFmpeg shared libraries for Android via GitHub Actions.",
      summary:
        "A GitHub Actions pipeline that builds FFmpeg shared libraries for Android, with versioned build artifacts published on dedicated branches and releases.",
      description: [
        "FFmpeg Shared Libs is a build and release repository for Android. It uses GitHub Actions to compile FFmpeg shared libraries and publishes version-specific artifacts for native projects to link against.",
        "The project is based on the ffmpeg-android-maker scripts and focuses on repeatable builds rather than application code. Build outputs are organized by version so downstream Android projects can pin a known toolchain.",
        "It is the infrastructure side of the portfolio: less visible than an app, but the kind of automation that saves time every time a native dependency needs to be rebuilt.",
      ],
      highlights: [
        "Repeatable FFmpeg builds in GitHub Actions",
        "Android shared libraries ready to link",
        "Versioned build artifacts and release branches",
        "Apache-2.0 licensed",
      ],
    },
    "ai-vision-inspector": {
      tagline:
        "Edge AI defect inspection: PP-LCNetV2 vision model on Paddle Inference, owned on PLC.",
      summary:
        "Industrial production-line inspection: triggered cameras capture frames, PaddlePaddle inference runs locally on the edge, and a PLC owns the physical reject gate.",
      description: [
        "AI Vision Inspector is an edge AI defect inspection system for food and pharma production lines. Industrial cameras capture frames, an edge service runs Paddle Inference locally, and the PLC owns the reject decision. A Vue3 dashboard runs on LAN via nginx.",
        "Persisted decisions live in PostgreSQL, and the central control plane implements model registry, config bounds, audit trail, content-addressed archive, fleet monitoring, and an IQ/OQ/PQ validation lifecycle.",
      ],
      highlights: [
        "PP-LCNetV2 vision model with Paddle Inference",
        "Industrial camera input, PLC-owned reject gate",
        "Edge inference service with REST API",
        "Vue3 LAN dashboard served by nginx",
        "MIT licensed",
      ],
    },
    "pocket-gallery": {
      tagline:
        "A private, local-first Android gallery. Search text inside photos and find similar shots, all on-device.",
      summary:
        "Pocket Gallery keeps photos on your phone and makes them searchable by the words inside them and by how they look. OCR, image embeddings, and compression run entirely on the device, with no account, no cloud, and no INTERNET permission.",
      description: [
        "Pocket Gallery is a local-first Android photo manager. Offline OCR indexes screenshots, receipts, notes, and documents, while on-device image embeddings find visually similar shots. Combining text matches with semantic results ranks both side by side.",
        "Compression shrinks heavy photos while keeping full-quality originals in a separate library. The app switches between English, Simplified Chinese, and Traditional Chinese, and includes light and dark themes.",
      ],
      highlights: [
        "Offline OCR for text inside photos",
        "On-device image similarity search",
        "No INTERNET permission — nothing uploads",
        "Multilingual library: English, Simplified Chinese, Traditional Chinese",
        "Compression with recoverable originals",
      ],
    },
  },
  tools: {
    "qr-generator": {
      name: "QR Code Generator",
      seoTitle: "QR Code Generator — Free, Private, No Upload | John",
      tagline: "Turn a URL or short text into a static QR code.",
      description:
        "Create a QR code locally in your browser, choose the size and error-correction level, and download it as SVG or PNG.",
      features: [
        "Encode URLs, text, email addresses, or short messages",
        "Adjustable size and error-correction level",
        "Download a crisp SVG or a high-resolution PNG",
        "Generated entirely in the browser",
      ],
      faqs: [
        {
          question: "Do QR codes expire?",
          answer:
            "No. This tool creates a static QR code that contains your text directly. It does not point to a redirect service, so it keeps working as long as the encoded content is valid.",
        },
        {
          question: "Are my QR codes uploaded anywhere?",
          answer:
            "No. The QR code is generated in your browser with JavaScript. The text you enter is never sent to this site or to a third-party API.",
        },
        {
          question: "Can I print or use the QR code commercially?",
          answer:
            "Yes. You can download the SVG or PNG and use it in personal or commercial projects. The code encodes your content, so you are responsible for the content and any trademark or licensing requirements.",
        },
        {
          question: "Why does a long message fail?",
          answer:
            "QR codes have a finite data capacity that depends on the error-correction level. Higher correction levels survive more damage but hold less text. Shorten the message or choose a lower correction level.",
        },
      ],
    },
    "password-generator": {
      name: "Password Generator",
      seoTitle:
        "Password Generator — Secure, Local, Cryptographically Random | John",
      tagline: "Generate strong, random passwords without sending them anywhere.",
      description:
        "Create a password locally with the Web Crypto API, choose the character sets, and copy it when you are ready.",
      features: [
        "Cryptographically secure randomness",
        "Adjustable length and character sets",
        "Optional removal of ambiguous characters",
        "Entropy estimate and strength label",
        "No storage, history, or network requests",
      ],
      faqs: [
        {
          question: "Is this password generator safe?",
          answer:
            "The generator uses the browser's Web Crypto API and runs entirely on your device. Passwords are never stored, logged, or transmitted. Reloading the page discards the current password.",
        },
        {
          question: "How are the passwords generated?",
          answer:
            "Characters are selected with crypto.getRandomValues, which is designed for cryptographic use. The generator ensures at least one character from each selected set, then shuffles the result.",
        },
        {
          question: "How long should a password be?",
          answer:
            "For most accounts, 16 characters or more with a mix of character types is a strong default. Use a password manager so you do not need to remember every password.",
        },
        {
          question: "Should I reuse passwords?",
          answer:
            "No. A unique password for every account limits the damage if one service is breached. Store them in a reputable password manager.",
        },
      ],
    },
    "image-compressor": {
      name: "Image Compressor",
      seoTitle: "Image Compressor, Converter & Cropper — Free, Private | John",
      tagline: "Compress, convert, crop, and caption images without uploading.",
      description: "Resize and compress photos to WebP, JPEG, or PNG in your browser. Crop with a draggable box, add a text overlay, and download the optimized file.",
      features: [
        "Convert between WebP, JPEG, and PNG with a quality slider",
        "Cap the longest side to shrink large photos",
        "Crop with a free or fixed aspect ratio box",
        "Add a positioned text overlay with a contrasting outline",
        "Runs entirely in the browser with no uploads",
      ],
      faqs: [
        {
          question: "Are my images uploaded anywhere?",
          answer: "No. Decoding, cropping, drawing, and encoding all run in this browser tab. No image or metadata leaves your device.",
        },
        {
          question: "Which format should I choose?",
          answer: "WebP usually gives the smallest file at good quality and works in all current browsers. JPEG is widely compatible for photos. PNG is best for screenshots, text, or graphics that need lossless transparency.",
        },
        {
          question: "Why is the output sometimes larger than the input?",
          answer: "Re-encoding an already compressed image or saving a photo as PNG can produce a larger file. Try WebP or JPEG at a lower quality, or resize the image. The comparison under Output shows the difference before you download.",
        },
        {
          question: "Can I remove the crop or text later?",
          answer: "Yes. Change the crop box or turn off the crop and text options; the preview and output update immediately. The original file on your device is never modified.",
        },
      ],
    },
  },
  image: {
    eyebrow: "Web tool",
    lede: "Compress, convert, crop, and caption images right in this tab. Pick an output format and quality, crop with a draggable box, add a text overlay, and download the result. Nothing is uploaded.",
    widgetTitle: "Compress an image",
    chooseFile: "Choose an image",
    replaceFile: "Choose another image",
    dropHint: "PNG, JPEG, WebP, GIF, or AVIF, up to 30 MB. You can also drop a file here.",
    previewAlt: "Preview of the selected image",
    emptyPreview: "Choose an image to see a preview and output settings.",
    sourceMeta: "{width}×{height} · {size}",
    outputTitle: "Output",
    formatLabel: "Output format",
    formats: {
      webp: "WebP",
      jpeg: "JPEG",
      png: "PNG",
    },
    resizeLabel: "Maximum size",
    resizeOriginal: "Keep original dimensions",
    resizeOption: "Longest side {size}px",
    resizeHint: "Images are only scaled down, never enlarged.",
    qualityLabel: "Quality: {quality}",
    qualityHint: "Higher quality keeps more detail and produces a larger file. PNG ignores this setting.",
    cropHeading: "Crop",
    cropToggle: "Crop the image",
    cropAspectLabel: "Aspect ratio",
    aspects: {
      free: "Free",
      square: "Square (1:1)",
      fourThree: "Landscape (4:3)",
      wide: "Wide (16:9)",
    },
    cropReset: "Reset crop",
    cropLabel: "Crop box covering {width}% by {height}% at {x}%, {y}%. Drag to move; use the arrow keys to nudge, or Shift with an arrow key to resize.",
    cropHint: "Drag inside the box to move it, drag the corner handles to resize, or use the arrow keys.",
    textHeading: "Text overlay",
    textToggle: "Add text to the image",
    textLabel: "Text",
    textPlaceholder: "e.g. Summer 2026",
    textSizeLabel: "Text size: {size}%",
    textColorLabel: "Text color",
    textOutline: "Outline for contrast",
    textPositionLabel: "Position",
    positions: {
      topLeft: "Top left",
      topCenter: "Top center",
      topRight: "Top right",
      middleLeft: "Middle left",
      center: "Center",
      middleRight: "Middle right",
      bottomLeft: "Bottom left",
      bottomCenter: "Bottom center",
      bottomRight: "Bottom right",
    },
    result: "{width}×{height} · {size}",
    smaller: "{percent}% smaller than the original.",
    larger: "{percent}% larger than the original.",
    download: "Download image",
    statusDownloaded: "Image downloaded.",
    rendering: "Rendering preview…",
    errors: {
      unsupported: "Choose a PNG, JPEG, WebP, GIF, or AVIF image.",
      tooLarge: "This file is larger than {limit} MB. Choose a smaller image.",
      decode: "This image could not be read. Try another file.",
      encode: "This browser could not encode a {format} image. Try a different output format.",
    },
    howTitle: "How this works",
    howBody: "The image is decoded, drawn to an off-screen canvas, and re-encoded with the browser's own image encoder. The preview and download are the actual output file, so what you see is what you get.",
    cropTitle: "Crop and resize",
    cropBody: "The crop box is stored relative to the image, so it stays exact when the image is resized. Pick an aspect ratio to snap it, drag to move it, and drag any corner to resize. The longest side can also be capped so large photos stay manageable.",
    textTitle: "Text overlay",
    textBody: "Text is drawn on top of the final image using a system sans-serif font. Size is a percentage of the image height, so the same setting looks consistent at any resolution. The optional outline picks a dark or light stroke based on the text color.",
    privacyTitle: "Privacy",
    privacyBody: "Everything happens in this tab. Your image is never uploaded, stored, or sent to a server or third-party service, and there is no tracking script on this page.",
    questionsTitle: "Questions",
  },
  seo: {
    home: {
      title: "John — Software Engineer, Open-Source Tools & Projects",
      description:
        "Software engineer building local-first apps, browser extensions, and developer tools. Explore original open-source projects, downloads, and free browser-based utilities.",
    },
    projects: {
      title: "Projects — Open-Source Apps & Developer Tools | John",
      description:
        "A curated showcase of original open-source projects: Android apps, browser extensions, web services, and systems experiments.",
    },
    tools: {
      title: "Web Tools — Free Browser Utilities That Run Locally | John",
      description: "Free browser tools that run locally in your tab: a QR code generator, a password generator, and an image compressor, with no uploads, accounts, or server round-trips.",
    },
    downloads: {
      title: "Downloads — Android Apps, Browser Extensions & Libraries | John",
      description:
        "Direct downloads from the latest GitHub Releases: the PocketWeibo Android app, Chrome and Edge extensions, and prebuilt FFmpeg shared libraries.",
    },
    about: {
      title: "About John — Software Engineer | John",
      description:
        "John is a software engineer building local-first apps, browser extensions, and developer tools with Python, React, Kotlin, Rust, and Zig.",
    },
    notFound: {
      title: "Page not found | John",
      description:
        "This page does not exist. Browse the project showcase or the free browser tools instead.",
    },
  },
};

export default en;
