export const tools = [
  {
    slug: "qr-generator",
    name: "QR Code Generator",
    path: "/tools/qr-generator/",
    seoTitle: "QR Code Generator — Free, Private, No Upload | John",
    icon: "qr",
    tagline: "Turn a URL or short text into a static QR code.",
    description:
      "Create a QR code locally in your browser, choose the size and error-correction level, and download it as SVG or PNG.",
    status: "Available",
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
  {
    slug: "password-generator",
    name: "Password Generator",
    path: "/tools/password-generator/",
    seoTitle: "Password Generator — Secure, Local, Cryptographically Random | John",
    icon: "password",
    tagline: "Generate strong, random passwords without sending them anywhere.",
    description:
      "Create a password locally with the Web Crypto API, choose the character sets, and copy it when you are ready.",
    status: "Available",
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
];

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}
