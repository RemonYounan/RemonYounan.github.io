// =============================================================================
//  PORTFOLIO CONFIG
//  Edit this file to update every piece of content on the site.
//  No HTML knowledge required — all fields are labeled below.
//  Leave any text field as "" (or an array as []) to hide it from the site.
//
//  WRITING RULE: plain English, written for a founder, not a developer.
//  Say what a thing does, not what it's built with. No jargon in any sentence
//  a visitor reads (tool names in the tag lists are the one exception).
// =============================================================================

window.SITE_CONFIG = {
  // ---------------------------------------------------------------------------
  // PERSONAL INFO
  // ---------------------------------------------------------------------------
  name: "Remon Younan",
  title: "Mobile Engineer",

  // Hero SUB-HEADLINE (shown under the big H1). Two short sentences max.
  // Job: add NEW info the headline doesn't — who it's for + proof.
  tagline:
    "Turning ideas into production apps in the App Store and Google Play. 4+ years building iPhone and Android apps in Flutter, Swift and Kotlin, with flagship apps scaled past 100k+ downloads at a 4.6 rating.",

  location: "Cairo, Egypt · EMEA & Gulf Remote",

  // Availability status — surfaced as a live marker in the hero + nav + About.
  // Set to "" to hide the marker entirely.
  availability: "Open to full-time & remote",

  // Dual-path hiring banner shown under the hero CTAs so engineering teams
  // immediately see full-time availability alongside freelance work.
  hiringBanner:
    "Available for full-time mobile roles (Cairo, Gulf & EMEA Remote) · Reply within 24h",

  // One short phrase for the "FOCUS" row of the About status panel.
  // Leave "" to fall back to your first listed strength.
  focus: "Mobile Engineer · Flutter, Swift, Kotlin",

  // ---------------------------------------------------------------------------
  // PITCH  —  "What you get" bullets on the About card. Keep each to one line.
  // Founder-facing benefits, not a skills list. Set to [] to hide the card.
  // ---------------------------------------------------------------------------
  // A plain string is a normal bullet. Use { text, lead: true } to pull one line
  // out as the headline of the card (bigger type, solid gold check). One lead
  // line only — two competing headlines read as none.
  pitch: [
    {
      text: "4+ years delivering production-grade mobile platforms that run smoothly on iPhone and Android.",
      lead: true,
    },
    "One build for both stores, engineered with Clean Architecture so nothing gets lost between design and backend.",
    "Track record scaling mobile applications past 100k+ downloads and 4.6★ ratings in both stores.",
  ],

  // ---------------------------------------------------------------------------
  // PROCESS  —  "How we work" steps on the landing page. 3 steps is ideal.
  //   title  the phase
  //   text   one line on what happens
  // Set to [] to hide the section.
  // ---------------------------------------------------------------------------
  process: [
    {
      title: "Plan",
      text: "Send me the idea. Within 24 hours you get what it will take and the first big call I'd make.",
    },
    {
      title: "Build",
      text: "I build it. Every week you get a version you can open and use for yourself.",
    },
    {
      title: "Launch",
      text: "Your app goes live in both stores. Then we watch how people really use it and improve it.",
    },
  ],

  // Short bio for the About section. Keep it direct and specific — recruiters
  // skip fluff. Two or three sentences is enough.
  bio: "Mobile engineer with 4+ years building iOS and Android apps in Flutter, plus native Swift and Kotlin code for calling, ads and platform integrations. Led Flutter development of Aklne to 100k+ downloads and a 4.6★ rating, and now work on rqwire at farapi. Experienced in real-time voice, payments, React/Next.js web and Django APIs, for clients in Egypt, Saudi Arabia, the UAE and Austria.",

  // ---------------------------------------------------------------------------
  // LINKS  —  leave "" to hide
  // ---------------------------------------------------------------------------
  email: "remon.younan.dev@gmail.com",
  github: "https://github.com/remonyounan",
  linkedin: "https://www.linkedin.com/in/remon-younan/",
  // WhatsApp — digits only, incl. country code (no +, spaces, or dashes).
  // Surfaced as a click-to-chat button in the contact section + footer.
  whatsapp: "201011548343",
  twitter: "", // e.g. "https://twitter.com/yourhandle"
  resumeUrl: "assets/Remon-Younan-Mobile-Engineer-CV.pdf", // e.g. "assets/resume.pdf" or a hosted link

  // Where the popup form sends its messages. Paste a form-service URL
  // (Formspree, Getform, Basin, or your own handler) and the form posts
  // there in the background. Leave "" and the form hands the finished
  // message to the visitor's mail app instead. The WhatsApp button in the
  // popup works either way.
  formEndpoint: "",

  // ---------------------------------------------------------------------------
  // CONTACT SECTION
  // ---------------------------------------------------------------------------
  contactHeading: "Let's build something real.",
  contactText:
    "Tell me what you're making. I'll come back with what it will take and the first big decision I'd settle, usually within 24 hours.",

  // ---------------------------------------------------------------------------
  // HERO STRENGTHS  —  small pills under the tagline + the scrolling marquee.
  // Keep these factual and specific, in plain words.
  // ---------------------------------------------------------------------------
  strengths: [
    "Instant messaging",
    "Voice & video calls",
    "Phone alerts",
    "Local caching (Hive / SQLite)",
    "Custom animations",
    "Live updates",
    "Cloud storage",
    "CI/CD store releases",
  ],

  // ---------------------------------------------------------------------------
  // STATS  —  animated count-up strip. Keep every number TRUE.
  //   value  the number to count up to
  //   suffix appended after the number, e.g. "+", "%", "k"
  //   label  short description under the number
  //   icon   optional glyph shown beside the number:
  //          "apps" | "download" | "star" | "users". Leave it off for none.
  // Set to [] to hide the whole band.
  // ---------------------------------------------------------------------------
  stats: [
    { value: 4, suffix: "+", label: "Years experience" },
    { value: 12, suffix: "", label: "Apps built", icon: "apps" },
    { value: 100, suffix: "k+", label: "Downloads" },
    { value: 4.6, suffix: "★", label: "Average rating" },
  ],

  // ---------------------------------------------------------------------------
  // EXPERTISE  —  "What I build" cards. This is your strengths made concrete:
  // name the hard thing and say what you actually deliver.
  //   icon   one of: "signal" | "call" | "sync" | "bell" | "code" | "gauge"
  //                 | "link" | "lock" | "wrench"
  //   title  the capability
  //   text   1-2 sentences on what you deliver / how deep you go
  // Set to [] to hide the section.
  // ---------------------------------------------------------------------------
  capabilities: [
    {
      icon: "gauge",
      title: "An app that opens fast",
      text: "People delete apps that make them wait. I go screen by screen and cut the lag, so the app opens straight into content and images are already there when you scroll to them.",
    },
    {
      icon: "link",
      title: "Nobody gets stuck getting in",
      text: "One tap to sign in with Google or Apple, and sessions renew in the background so people aren't thrown back to the login screen halfway through something. Notifications and links land on the exact screen inside the app, never in a browser.",
    },
    {
      icon: "signal",
      title: "The parts that usually break",
      text: "Messages that arrive in the right order, calls that hold when the phone switches from Wi-Fi to mobile data, and screens that load from a local cache instead of a blank spinner when the connection is slow.",
    },
    {
      icon: "wrench",
      title: "Still handled after launch",
      text: "Every crash reports itself to me with the exact line it happened on. I find the cause and push the fix while the problem is still small, before it turns into a one-star review.",
    },
  ],

  // ---------------------------------------------------------------------------
  // SKILLS  —  grouped tag blocks in About. Keys become the group labels.
  // The tags themselves are tool names (proper nouns), so they stay as they are.
  // ---------------------------------------------------------------------------
  skills: {
    core: ["Flutter", "Dart", "Swift", "Kotlin", "Firebase", "REST APIs", "WebSockets"],
    "app structure": ["BLoC", "Provider", "Riverpod"],
    tools: ["Git", "Figma", "Postman", "Android Studio", "VS Code"],
    platforms: ["Android", "iOS"],
  },

  // ---------------------------------------------------------------------------
  // Master switch for the Experience section. Set to false to drop it from the
  // page without touching the entries below — they stay here, ready to switch
  // back on. Leaving the entries in place and setting this to false is the way
  // to hide the section temporarily; emptying `experience` hides it too, but
  // then the content is gone.
  showExperience: true,

  // EXPERIENCE  —  the roster in the Experience section. One entry per ROLE,
  // newest first; the page groups them by `company`, so two stints at the same
  // employer fold into one block and concurrent roles no longer read as a
  // mistake. Set to [] to hide the whole section.
  // NOTE: this block is kept word-for-word identical to the CV and the LinkedIn
  // profile on purpose, so the three never drift apart. That makes it the one
  // exception to the plain-English writing rule at the top of this file — do not
  // rewrite it here alone; change all three together.
  //   role     your title
  //   company  where (or "Freelance")
  //   period   e.g. "2023 - Present"
  //   text     the CV bullets, one string each (a single string also works)
  //   projects slugs from `projects` below, shown as links to their case studies
  // ---------------------------------------------------------------------------
  experience: [
    {
      role: "Mobile Engineer",
      company: "farapi",
      period: "06/2026 — Present",
      text: [
        "Delivered rqwire, a live Austrian staffing marketplace, across Flutter mobile, React/Next.js web, the admin dashboard and Django REST APIs.",
        "Built Stripe 3DS payments and saved cards for pay-to-chat, and contributed to Google Play and App Store subscription billing with server-side receipt validation.",
        "Established Codemagic and GitHub Actions release pipelines to both stores, with unit, widget and Patrol E2E tests and Crashlytics/Sentry crash monitoring.",
      ],
      projects: ["rqwire"],
    },
    {
      role: "Mobile Engineer",
      company: "MB Group Corporation",
      period: "06/2024 — 02/2026 (Part-time)",
      text: [
        "Led Flutter development of Aklne, a recipe and restaurant discovery app, scaling it to 100K+ downloads and a 4.6 rating on Google Play and the App Store.",
        "Optimized the reels feed with a bounded 3-player preload pool, disk caching and Hive local caching that recovers on reconnect.",
        "Wrote native Kotlin and Swift ad views for the reels, plus deep links from in-video dishes to restaurant pages.",
        "Integrated Apple/Google Sign-In, FCM push and Shorebird OTA updates, so fixes reach users without a store review.",
      ],
      projects: ["aklne"],
    },
    {
      role: "Freelance Mobile Engineer",
      company: "Upwork (Top Rated)",
      period: "06/2022 — 05/2026",
      text: [
        "Achieved Top Rated status (2024) delivering Flutter apps for regional and international clients, including Seen, Sehatak, AC Zurex, Launderland, INSRC 2024 and FollowOn Sports.",
        "Owned delivery end to end, from architecture to App Store and Google Play release, integrating Django, FastAPI, Firebase and Supabase backends.",
        "Automated builds and store releases with GitHub Actions, Codemagic and Fastlane.",
      ],
      projects: ["seen", "sehatak", "ac-zurex", "launderland", "insrc", "followon"],
    },
  ],

  // ---------------------------------------------------------------------------
  // TESTIMONIALS  —  client quotes for the "What clients say" carousel.
  // ⚠️  REAL QUOTES ONLY. Every quote below is a real Upwork review, tidied for
  //     grammar only, with no claim added, removed, or strengthened. Never add
  //     an invented quote here: publishing a made-up testimonial as genuine
  //     misleads visitors and is regulated (FTC & similar consumer-protection
  //     rules). To add more, copy the client's own words from the job feedback
  //     and edit no further than that.
  //   quote   the testimonial text
  //   name    the client who said it
  //   role    the client's company or product ("" to hide the line)
  //   myRole  what YOU did on that job — shown as a small tag on the card, so a
  //           reader can't mistake it for the client's own job title. "" hides it.
  // Set to [] to hide the whole section.
  // ---------------------------------------------------------------------------
  testimonials: [
    {
      quote:
        "Remon is an amazing developer, and the whole experience of working with him was great. I'd recommend him to anyone, and I'm looking forward to the next project together.",
      name: "Upwork Client",
      role: "",
      myRole: "Full-stack Flutter developer",
    },
    {
      quote:
        "A professional and genuinely friendly Flutter developer. He made sure everything was handled properly and always came back quickly. Thanks a lot, and I'd hire him again without hesitation.",
      name: "Upwork Client",
      role: "",
      myRole: "Mobile developer",
    },
    {
      quote:
        "Great person to work with, and he finished the job ahead of schedule.",
      name: "Upwork Client",
      role: "",
      myRole: "Mobile developer",
    },
    {
      quote: "An experienced developer. I'd happily work with him again.",
      name: "Upwork Client",
      role: "",
      myRole: "Mobile developer",
    },
  ],

  // ---------------------------------------------------------------------------
  // UPCOMING  —  an "in development" studio card shown under the Work slider
  // and at the end of the projects page, for a product currently in the works.
  // No detail page, no images. Set to null to hide it.
  // ---------------------------------------------------------------------------
  upcoming: {
    label: "In development",
    title: "Next app in the workshop.",
    text: "A new mobile product is actively being built right now. Architecture and core flows are underway, with details kept private until launch.",
    stage: "Active build",
    platforms: "iOS & Android",
    release: "Pre-release",
  },

  // ---------------------------------------------------------------------------
  // PROJECTS
  // Every card is clickable and opens
  // its own detail page (project-<slug>.html) with the full write-up + gallery.
  // After adding, removing or editing a project, run: python tools/seo/build.py
  // It writes those pages, their share-preview images and the sitemap.
  //
  //   name         Project name (heading)
  //   slug         URL id for the detail page, e.g. "seen" → project-seen.html
  //                Must be unique. Lowercase, no spaces.
  //   tagline      One-line descriptor, shown in accent color
  //   role         What you did on the project, in plain words
  //   year         Year it went live, e.g. "2024" — leave "" to hide
  //   description  1-2 sentences: what the app does and who uses it
  //   story        Why someone would want this app. Marketing copy about the
  //                product, 2-3 sentences. No code talk, no "I built".
  //   features     What people get from the app, six of { title, text }. The
  //                first two sit under the pitch, the rest in the list.
  //   tech         Array of technology names shown as mono tags
  //   cover        Hero image shown on the card + detail page. Portrait or
  //                landscape both work. Leave "" to fall back to `mockup`.
  //   gallery      Array of screenshot paths shown in the detail-page gallery.
  //   captions     One short line per gallery shot, in the same order. Shown in
  //                the full-size viewer and used as its alt text.
  //   galleryFrame How those gallery shots are presented:
  //                  "iphone" (default) — full iPhone mockup: bezel, Dynamic
  //                                       Island, side buttons. For raw
  //                                       device screenshots.
  //                  "plain"            — flat rounded phone frame, no chrome.
  //                  false              — no frame: the asset runs at its own
  //                                       aspect ratio. Use for shots that are
  //                                       already mockup'd, tablet, or web.
  //   mockup       Designed in-phone scene when `cover` is "".
  //                One of: "chat" | "call" | "tasks" | "feed".
  //   github       GitHub repo URL — leave "" to hide
  //   website      Live product/website URL — leave "" to hide
  //   webApp       Set true when `website` is the product itself, not a page about
  //                it. Adds "Web" to the "Live on" line.
  //   playStore    Play Store URL — leave "" to hide
  //   appStore     App Store URL — leave "" to hide
  //   metrics      Social-proof stats. Array of { icon, value, label } —
  //                icon is "download" | "star" | "users". Rendered as highlighted
  //                pills on the card + a stat strip on the case study, and a
  //                compact badge on the hero wall. Leave [] to hide.
  //   heroLead     Set true to float this app to the front (top-left) of the
  //                hero app wall. Does not affect Work grid / featured order.
  //   heroWall     Set false to keep this app out of the hero wall entirely.
  //                Defaults to true. The app still appears in the Work grid.
  //   status       Optional label shown on the card, e.g. "Case study". Also
  //                lists the project under "Older work" on the projects page.
  //   archived     Set true to list it there without any label.
  // ---------------------------------------------------------------------------
  projects: [
    {
      name: "Aklne",
      slug: "aklne",
      tagline: "Smart food app for recipes and restaurant discovery",
      role: "Built the features, made it fast, and took it to both stores",
      year: "2024",
      description:
        "What should we eat today? Aklne answers it. Watch a short food video, then cook the dish at home or find the restaurant in Egypt that makes it.",
      story:
        "Food ideas, recipes, restaurants and delivery usually mean four different apps. Aklne brings them together. Spot a dish you like, and the recipe or a nearby restaurant that serves it is one tap away.",
      features: [
        {
          title: "Recipes you can follow",
          text: "Clear steps, with calories and nutrition facts for every dish.",
        },
        {
          title: "Short food videos",
          text: "Recipes, restaurant reviews, and kitchen tricks, one swipe after another.",
        },
        {
          title: "Food that fits you",
          text: "Filter by diet, calories, or type of cuisine.",
        },
        {
          title: "Restaurants nearby",
          text: "The menu, every branch, reviews, and directions on one page.",
        },
        {
          title: "Order your way",
          text: "Call the restaurant, or use the delivery app you already have.",
        },
        {
          title: "Shopping list, sorted",
          text: "Pick a recipe's ingredients and send the list to WhatsApp.",
        },
      ],
      tech: [
        "Flutter",
        "Firebase",
        "REST APIs",
        "Video playback",
        "Maps & directions",
        "Deep Linking",
        "Analytics",
      ],
      cover: "assets/projects/Aklne/cover.png",
      gallery: [
        "assets/projects/Aklne/2.png",
        "assets/projects/Aklne/3.png",
        "assets/projects/Aklne/5.png",
        "assets/projects/Aklne/4.png",
        "assets/projects/Aklne/1.png",
      ],
      captions: [
        "Swipe through dishes, then cook it or order it",
        "Find a restaurant by budget, popularity, or style",
        "Every recipe comes with its nutrition facts",
        "Filter by diet, calories, and cuisine",
        "Not sure what to eat? Start here",
      ],
      galleryFrame: false,
      mockup: "feed",
      github: "",
      website: "",
      playStore: "https://play.google.com/store/apps/details?id=com.aklne.app",
      appStore: "https://apps.apple.com/us/app/id6612032423",
      metrics: [
        { icon: "download", value: "100k+", label: "Downloads" },
        { icon: "star", value: "4.6", label: "Rating" },
      ],
      heroLead: true,
    },
    {
      name: "rqwire",
      slug: "rqwire",
      tagline: "Companies post the job, agencies bid",
      role: "Mobile app, web app and admin dashboard, as part of the team",
      year: "2026",
      description:
        "A staffing marketplace for Austria. Companies say who they need, where, and for how long. Verified agencies reply with a price, and the company picks who to talk to. On iPhone, Android, and the web.",
      story:
        "Finding staff usually means calling agencies one by one and waiting to hear back. With rqwire, one request reaches verified agencies, their offers come back side by side, and the company chooses who to talk to.",
      features: [
        {
          title: "Post once",
          text: "Say what the job is, where, when, and how many people.",
        },
        {
          title: "Verified agencies",
          text: "Agencies are checked first, then see the requests that match them.",
        },
        {
          title: "Direct chat",
          text: "Pick an offer and talk to the agency inside the app.",
        },
        {
          title: "Clear prices",
          text: "Every offer shows its rate up front, so comparing is easy.",
        },
        {
          title: "Everything on track",
          text: "Requests, offers, and deadlines together in one view.",
        },
        {
          title: "German and English",
          text: "Use the app in the language you work in.",
        },
      ],
      tech: [
        "Flutter",
        "Next.js",
        "React",
        "Django",
        "Stripe",
        "Push Notifications",
        "Sentry",
      ],
      cover: "assets/projects/Rqwire/cover.png",
      gallery: [
        "assets/projects/Rqwire/1.png",
        "assets/projects/Rqwire/2.png",
        "assets/projects/Rqwire/3.png",
        "assets/projects/Rqwire/4.png",
        "assets/projects/Rqwire/5.png",
      ],
      captions: [
        "Agencies see new requests that match what they offer",
        "Companies follow every open request at a glance",
        "Browse the marketplace and send an offer",
        "Compare offers with the hourly rate up front",
        "Every request, offer, and deadline in one view",
      ],
      galleryFrame: false,
      mockup: "feed",
      github: "",
      website: "https://www.rqwire-talents.at/",
      webApp: true,
      playStore:
        "https://play.google.com/store/apps/details?id=org.SOfCO.rqwire.Talents",
      appStore: "https://apps.apple.com/at/app/rqwire-talents/id6846435543",
      metrics: [],
    },
    {
      name: "Seen: A Safe Space to Talk",
      slug: "seen",
      tagline: "Anonymous voice support, any time",
      role: "App developer",
      year: "2024",
      description:
        "A safe place to say it out loud. Pick a trained listener, stay anonymous, and start talking in seconds. Arabic first, on iPhone and Android.",
      story:
        "Some things are easier to tell someone who doesn't know you. Seen connects you with a real person who speaks your dialect and relates to what you're going through. No camera, no real name, no booking.",
      features: [
        {
          title: "Fully anonymous",
          text: "Voice only, with a nickname. Nobody sees your face or your name.",
        },
        {
          title: "Trained listeners",
          text: "Real people who learned how to listen without judging.",
        },
        {
          title: "No booking",
          text: "Open the app and start a session in seconds.",
        },
        {
          title: "Someone who gets it",
          text: "Choose by language, dialect, age, or topic.",
        },
        {
          title: "Rings like a real call",
          text: "Listeners get a normal incoming call, even with the app closed.",
        },
        {
          title: "Safe by design",
          text: "Simple reporting keeps the space kind for everyone.",
        },
      ],
      tech: [
        "Flutter",
        "Agora SDK",
        "Firebase",
        "Push Notifications",
        "Clean Architecture",
      ],
      cover: "assets/projects/Seen/cover.png",
      gallery: [
        "assets/projects/Seen/2.png",
        "assets/projects/Seen/3.png",
        "assets/projects/Seen/4.png",
        "assets/projects/Seen/5.png",
        "assets/projects/Seen/6.png",
        "assets/projects/Seen/1.png",
      ],
      captions: [
        "Browse trained listeners and call one right away",
        "A nickname is all you need",
        "Join to talk, or join to listen",
        "Find a listener by language, age, or topic",
        "Listeners accept calls and take short courses",
        "A safe space to be heard, anytime",
      ],
      galleryFrame: false,
      mockup: "call",
      github: "",
      website: "https://weseen.framer.website/",
      playStore:
        "https://play.google.com/store/apps/details?id=com.werseen.app",
      appStore:
        "https://apps.apple.com/eg/app/seen-a-safe-space-to-talk/id6752343513",
    },
    {
      name: "Sehatak",
      slug: "sehatak",
      tagline: "Health services, all in one place",
      role: "App developer",
      year: "",
      description:
        "Clinics, offers, and medical services in Saudi Arabia, gathered in one app. Compare prices, read reviews, and buy what you need in a few taps.",
      story:
        "Choosing a clinic often means guessing the price. Sehatak shows it up front, next to ratings, reviews and current offers, so people can choose care with confidence.",
      features: [
        {
          title: "Offers near you",
          text: "Current deals close by, with the saving shown clearly.",
        },
        {
          title: "Trusted providers",
          text: "Clinics and hospitals from a checked network.",
        },
        {
          title: "Compare first",
          text: "Put offers side by side and pick the one that fits your budget.",
        },
        {
          title: "Real reviews",
          text: "Clinic pages with ratings from other patients.",
        },
        {
          title: "Pay in the app",
          text: "Buy a voucher, then show its code at the clinic.",
        },
        {
          title: "Orders in one place",
          text: "See what is active, what is used, and when it expires.",
        },
      ],
      tech: ["Flutter", "REST APIs", "Payments", "Push Notifications"],
      cover: "assets/projects/Sehatak/cover.png",
      gallery: [
        "assets/projects/Sehatak/NEW HOMEPAGE.png",
        "assets/projects/Sehatak/New - Clinic Profile - Ratings.png",
        "assets/projects/Sehatak/New - Detailed Voucher.png",
        "assets/projects/Sehatak/New - Active Orders Page.png",
      ],
      captions: [
        "Clinics, specialties, and nearby offers on one screen",
        "Clinic profiles with ratings and reviews",
        "See the price and the discount before you buy",
        "Your vouchers, ready to show at the clinic",
      ],
      galleryFrame: "iphone",
      mockup: "feed",
      github: "",
      website: "https://sehatak.com.sa/",
      playStore:
        "https://play.google.com/store/apps/details?id=com.sehatakclient",
      appStore:
        "https://apps.apple.com/eg/app/%D8%B5%D8%AD%D8%AA%D9%83-sehatak/id6746445350",
      metrics: [],
    },
    {
      name: "AC Zurex",
      slug: "ac-zurex",
      tagline: "Car parts fitted at your door",
      role: "App developer",
      year: "2024",
      description:
        "Tyres, batteries, oils, and filters, ordered from your phone and fitted wherever the car is parked. Type in the plate and the app shows what fits. On iPhone and Android.",
      story:
        "A flat battery or a worn tyre can cost you half a day at the workshop. Zurex brings the workshop to the car: the right part, a clear price, and someone to fit it.",
      features: [
        {
          title: "Parts you can trust",
          text: "Tyres, batteries, oils, and filters, all under warranty.",
        },
        {
          title: "Fitted where you are",
          text: "A technician comes to the car, around the clock.",
        },
        {
          title: "Just type the plate",
          text: "The app shows only the parts that fit your car.",
        },
        {
          title: "Your garage",
          text: "Keep every car you own saved in one place.",
        },
        {
          title: "Pay in instalments",
          text: "Pay now, or split the price over a few months.",
        },
        {
          title: "Marketing that adds up",
          text: "The business sees which ad brought each sale.",
        },
      ],
      tech: [
        "Flutter",
        "Firebase Analytics",
        "Facebook Events",
        "Kochava",
        "TikTok SDK",
        "Snapchat SDK",
        "Twitter SDK",
        "Payments",
      ],
      cover: "assets/projects/Zurex/cover.png",
      gallery: [
        "assets/projects/Zurex/1.png",
        "assets/projects/Zurex/2.png",
        "assets/projects/Zurex/3.png",
        "assets/projects/Zurex/4.png",
        "assets/projects/Zurex/5.png",
        "assets/projects/Zurex/6.png",
      ],
      captions: [
        "Tyres, batteries, and oils, around the clock",
        "Browse parts by type, with clear prices",
        "Full product details, with monthly instalments",
        "Save every car you own",
        "Wallet, language, and support in one place",
        "Sign in with a phone number, or look around as a guest",
      ],
      galleryFrame: "plain",
      mockup: "feed",
      github: "",
      website: "https://zurex.sa",
      playStore:
        "https://play.google.com/store/apps/details?id=com.aczurex.app",
      appStore: "https://apps.apple.com/sa/app/zurex/id6642669628",
      metrics: [{ icon: "download", value: "10k+", label: "Downloads" }],
    },
    {
      name: "Launderland",
      slug: "launderland",
      tagline: "Laundry, picked up and delivered",
      role: "App developer",
      year: "",
      description:
        "Laundry day, handled. A driver collects your clothes in Cairo and brings them back clean, while you get on with your day.",
      story:
        "Nobody looks forward to laundry day. Launderland takes it off the list: book from the sofa, hand the bag to the driver, and get everything back clean, in as little as three hours.",
      features: [
        {
          title: "As fast as you need",
          text: "Next day, same day, or within three hours.",
        },
        {
          title: "Pickup on your time",
          text: "Choose when the driver comes to the door.",
        },
        {
          title: "No surprises",
          text: "See the full price before you confirm.",
        },
        {
          title: "By piece or by basket",
          text: "Pay for a single shirt or a whole load.",
        },
        {
          title: "Follow the order",
          text: "Know where it is, from pickup to delivery.",
        },
        {
          title: "More than laundry",
          text: "Carpets, furniture, ironing, and car washing too.",
        },
      ],
      tech: ["Flutter", "REST APIs", "Push Notifications", "Maps"],
      cover: "assets/projects/Launderland/cover.png",
      gallery: [
        "assets/projects/Launderland/01.png",
        "assets/projects/Launderland/02.png",
        "assets/projects/Launderland/03.png",
        "assets/projects/Launderland/04.png",
      ],
      captions: [
        "Pickup and delivery across Cairo",
        "From laundry to carpets, furniture, and cars",
        "Next day, same day, or within three hours",
        "Pay by basket size",
      ],
      galleryFrame: false,
      mockup: "tasks",
      github: "",
      website: "https://launderlandeg.com/",
      playStore:
        "https://play.google.com/store/apps/details?id=com.kenrys.launder_land",
      appStore: "https://apps.apple.com/eg/app/launderland/id1638614661",
      metrics: [],
    },
    {
      name: "FollowOn",
      slug: "followon",
      tagline: "Everything for your sports team",
      role: "Sole developer — first design to launch",
      year: "2024",
      archived: true,
      description:
        "One place for clubs, teams, and families to chat, plan matches, and turn up at the right place on time.",
      story:
        "Club life tends to run on scattered group chats and someone asking what time the game starts. FollowOn puts the chat, the schedule and the directions together, so players, parents and coaches share one plan.",
      features: [
        {
          title: "One schedule",
          text: "Matches, training, and social events, all together.",
        },
        {
          title: "Team chat",
          text: "Text, photos, video, and voice notes in one thread.",
        },
        {
          title: "Directions included",
          text: "Open any event and get a map to the ground.",
        },
        {
          title: "The whole family",
          text: "Every team your kids play for, in one app.",
        },
        {
          title: "Local clubs",
          text: "Follow the clubs and communities around you.",
        },
        {
          title: "Quick setup",
          text: "Add a whole squad at once from a single file.",
        },
      ],
      tech: [
        "Flutter",
        "Firebase",
        "REST APIs",
        "Media Messaging",
        "Push Notifications",
      ],
      cover: "assets/projects/FollowOn/Mockup.jpg",
      gallery: [
        "assets/projects/FollowOn/iPhone 6.7 inches/1.jpg",
        "assets/projects/FollowOn/iPhone 6.7 inches/2.jpg",
        "assets/projects/FollowOn/iPhone 6.7 inches/3.jpg",
        "assets/projects/FollowOn/iPhone 6.7 inches/4.jpg",
        "assets/projects/FollowOn/iPhone 6.7 inches/5.jpg",
        "assets/projects/FollowOn/iPhone 6.7 inches/6.jpg",
      ],
      captions: [
        "Your teams and next events on the home screen",
        "Every team your family plays for, in one list",
        "Follow local clubs and communities",
        "Directions to every game and training session",
        "All upcoming events in one schedule",
        "Team chat that keeps everyone in the loop",
      ],
      galleryFrame: false,
      mockup: "chat",
      github: "",
      playStore: "",
      appStore: "",
    },
    {
      name: "INSRC 2024",
      slug: "insrc",
      tagline: "The official conference app",
      role: "App developer",
      year: "2024",
      archived: true,
      description:
        "The official app of the 2024 International Search and Rescue Conference and Exhibition in Abu Dhabi: the agenda, the speakers, the exhibitors, and the floor plan.",
      story:
        "A big event is easy to get lost in. This app puts the whole conference in a visitor's hand: what's on next, who to meet, and where to find them.",
      features: [
        {
          title: "Who's there",
          text: "Exhibitors, speakers, and sponsors in one directory.",
        },
        {
          title: "The full agenda",
          text: "Every session, so visitors can plan their day.",
        },
        {
          title: "Floor plan",
          text: "A map of the exhibition to find any stand.",
        },
        {
          title: "Getting there",
          text: "Hotels, parking, and the way to the venue.",
        },
        {
          title: "Register in the app",
          text: "Sign up without leaving your phone.",
        },
        {
          title: "Take it with you",
          text: "Photos, media, and downloads from the event.",
        },
      ],
      tech: [
        "Flutter",
        "Firebase",
        "REST APIs",
        "Interactive Maps",
        "Push Notifications",
      ],
      cover: "assets/projects/INSRC/cover.png",
      gallery: [
        "assets/projects/INSRC/01.png",
        "assets/projects/INSRC/02.png",
        "assets/projects/INSRC/03.png",
        "assets/projects/INSRC/04.png",
        "assets/projects/INSRC/05.png",
      ],
      captions: [
        "The dates and the venue, front and centre",
        "Highlights from the 2022 edition",
        "What was planned for 2024",
        "What the conference is about",
        "Speakers, exhibitors, hotels, and parking in one menu",
      ],
      galleryFrame: false,
      mockup: "feed",
      github: "",
      playStore: "",
      appStore: "",
    },
    {
      name: "Flutter Commerce",
      slug: "flutter-commerce",
      heroWall: false,
      tagline: "A complete shop in your pocket",
      role: "App developer",
      year: "2023",
      status: "Case study",
      description:
        "A full shopping app for an existing online store. Browse the collections, pick a size and colour, save favourites, pay, and follow the order, all from the phone.",
      story:
        "A shop in a browser tab is easy to close and forget. An app keeps the store on the home screen, remembers what shoppers love, and brings them back when their order moves. It runs on the store's existing catalogue, so there is no second shop to look after.",
      features: [
        {
          title: "Easy to browse",
          text: "Shop by category, then search, filter, and sort.",
        },
        {
          title: "A home screen that sells",
          text: "New collections, sales, and popular items up front.",
        },
        {
          title: "Rich product pages",
          text: "Photos, sizes, colours, and a clear price.",
        },
        {
          title: "Favourites",
          text: "Save it for later and add it to the bag in one tap.",
        },
        {
          title: "Smooth checkout",
          text: "From bag to payment in one simple flow.",
        },
        {
          title: "Orders and updates",
          text: "Every order by status, with a notification when it moves.",
        },
      ],
      tech: [
        "Flutter",
        "WooCommerce",
        "REST APIs",
        "Firebase Cloud Messaging",
        "Analytics",
      ],
      cover: "assets/projects/E-commerce/cover.png",
      gallery: [
        "assets/projects/E-commerce/1.png",
        "assets/projects/E-commerce/2.png",
        "assets/projects/E-commerce/3.png",
      ],
      captions: [
        "New collections and offers on the home screen",
        "Favourites, one tap from the bag",
        "Browse a category, then filter and sort",
      ],
      galleryFrame: "plain",
      mockup: "feed",
      github: "",
      playStore: "",
      appStore: "",
    },
  ],
};
