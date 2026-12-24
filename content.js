/* ============================================================================
   CONTENT.JS  -  THE ONLY FILE YOU NEED TO EDIT TO UPDATE YOUR SITE
   ============================================================================

   Everything the site says lives here. Change it once and it updates on every
   screen (Home, Projects, Art, and each project's own page).

   HOW TO EDIT
   - Only change the text between the `backticks`.
   - Keep the comma at the end of each line.
   - Anything marked  PLACEHOLDER  still needs your real content.
     (Tip: press Cmd+F and search "PLACEHOLDER" to see what's left.)

   HOW TO ADD IMAGES AND VIDEOS
   - Easiest way: save your file into the folder shown, using the same name
     as below (for example images/market-map/cover.jpg). It appears by itself.
   - If your file has a different name or ending (.png, .webp...), change the
     name below to match it EXACTLY, including capital letters.
   - Until a file exists, the site shows a grey box telling you which file
     it is waiting for.
   ========================================================================== */


/* ----------------------------------------------------------------------------
   1. ABOUT YOU  -  used in the sidebar, homepage and footer
   -------------------------------------------------------------------------- */
const SITE = {
  name: `Emma Li`,

  homeSubtitle: `Featured Work`,

  // PLACEHOLDER: your email address
  email: `emmali@usc.edu`,

  // What the Email button does:
  //   `gmail`    = opens a new tab with a Gmail draft addressed to you
  //   `mail-app` = opens the visitor's own mail app (usually no new tab)
  emailOpensIn: `gmail`,

  // PLACEHOLDER: your LinkedIn profile link
  linkedin: `https://www.linkedin.com/in/emma-li-a23328422/`,

  // PLACEHOLDER: replace the file files/resume.pdf with your real resume
  // (keep the same name), OR paste a link here, such as a Google Drive link.
  resume: `https://docs.google.com/document/d/18IP4Dv7jGD1XlpIZram-2M2yEm9jw6Qul1DLCv1IhcI/edit?usp=sharing`,

  aboutHeading: `About Me`,

  // PLACEHOLDER: your bio. Leave a blank line to start a new paragraph.
  aboutText: `Dolor sit amet, consectetur adipiscing elit. Suspendisse purus velit, pretium et vulputate id, consequat dignissim eros.`,

  // PLACEHOLDER: your portrait (a square photo works best, it's cropped to a circle)
  aboutPhoto: `images/about/heaadshot.JPG`,
};


/* ----------------------------------------------------------------------------
   2. YOUR WORK  -  every project AND art piece, all in this one list
   ----------------------------------------------------------------------------
   Works appear on the site in the same order as this list.

   id         The project's web address. Lowercase, dashes, no spaces.
              Every id must be different.
   section    `projects` = listed on the Projects page
              `art`      = listed on the Art page
   featured   true  = also shown on the homepage
              false = not shown on the homepage

   TO ADD A WORK:     copy one whole block, from { to }, paste it below the
                      last one, then change its id and content.
   TO REMOVE A WORK:  delete its whole block, from { to },
   -------------------------------------------------------------------------- */
const WORKS = [

  /* ===== WORK 1 ========================================================== */
  {
    id: `market-map`,
    section: `projects`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Market Map | Food Access LA`,
    // PLACEHOLDER: short summary
    summary: `Crafts dreamy floral visuals via soft hues, blending brand strategy and poetic visual storytelling to evoke deep heartfelt emotional resonance.`,
    tags: [`Brand strategy`, `Graphic design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/market-map/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Sep 2026 - Current`,
    organization: `Code the Change | Food Access LA`,

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/market-map.mp4`,

    // PLACEHOLDER: mid-fi pictures. Add or remove lines; the arrow moves 3 at a time.
    midFiImages: [
      `images/market-map/midfi-1.jpg`,
      `images/market-map/midfi-2.jpg`,
      `images/market-map/midfi-3.jpg`,
      `images/market-map/midfi-4.jpg`,
      `images/market-map/midfi-5.jpg`,
      `images/market-map/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Placeholder text. Describe your mid-fi stage here: what you explored, what you tested, what feedback you received, and what you decided to change because of it.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/market-map/final-1.jpg`,
      `images/market-map/final-2.jpg`,
      `images/market-map/final-3.jpg`,
      `images/market-map/final-4.jpg`,
      `images/market-map/final-5.jpg`,
      `images/market-map/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Placeholder text. Describe the final result here: how the design solved the problem, what impact it had, and what you learned along the way.`,
  },

  /* ===== WORK 2 ========================================================== */
  {
    id: `remi-case-comp`,
    section: `projects`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Remi App Prototype (AI Assisted)`,
    // PLACEHOLDER: short summary
    summary: `A voice-based study companion that helps college students remember what they learn by explaining it out loud. Winner, ProductSC Compass.`,
    tags: [`Graphic design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/remi-case-comp/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Month Year - Month Year`,          // PLACEHOLDER
    organization: `ProductSC Compass | UX direction and branding | Prototype made with AI tools (Claude, Replit)`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/remi-case-comp.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/remi-case-comp/midfi-1.jpg`,
      `images/remi-case-comp/midfi-2.jpg`,
      `images/remi-case-comp/midfi-3.jpg`,
      `images/remi-case-comp/midfi-4.jpg`,
      `images/remi-case-comp/midfi-5.jpg`,
      `images/remi-case-comp/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Placeholder text. Describe your mid-fi stage here: what you explored, what you tested, what feedback you received, and what you decided to change because of it.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/remi-case-comp/final-1.jpg`,
      `images/remi-case-comp/final-2.jpg`,
      `images/remi-case-comp/final-3.jpg`,
      `images/remi-case-comp/final-4.jpg`,
      `images/remi-case-comp/final-5.jpg`,
      `images/remi-case-comp/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Placeholder text. Describe the final result here: how the design solved the problem, what impact it had, and what you learned along the way.`,
  },
  
   /* ===== WORK 3 ========================================================== */
  {
    id: `hyperpop`,
    section: `projects`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `About Hyperpop`,
    // PLACEHOLDER: short summary
    summary: `Redefines flowers with bold black-and-white minimalism, delivering striking graphic artistry that instantly captures the eye.`,
    tags: [`Graphic design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/remi-case-comp/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Month Year - Month Year`,          // PLACEHOLDER
    organization: `Organization | Client name`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/hyperpop.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/remi-case-comp/midfi-1.jpg`,
      `images/remi-case-comp/midfi-2.jpg`,
      `images/remi-case-comp/midfi-3.jpg`,
      `images/remi-case-comp/midfi-4.jpg`,
      `images/remi-case-comp/midfi-5.jpg`,
      `images/remi-case-comp/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Placeholder text. Describe your mid-fi stage here: what you explored, what you tested, what feedback you received, and what you decided to change because of it.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/remi-case-comp/final-1.jpg`,
      `images/remi-case-comp/final-2.jpg`,
      `images/remi-case-comp/final-3.jpg`,
      `images/remi-case-comp/final-4.jpg`,
      `images/remi-case-comp/final-5.jpg`,
      `images/remi-case-comp/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Placeholder text. Describe the final result here: how the design solved the problem, what impact it had, and what you learned along the way.`,
  },
  
   /* ===== WORK 4 ========================================================== */
  {
    id: `friendship-simulator`,
    section: `projects`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Friendship Simulator`,
    // PLACEHOLDER: short summary
    summary: `Redefines flowers with bold black-and-white minimalism, delivering striking graphic artistry that instantly captures the eye.`,
    tags: [`Graphic design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/remi-case-comp/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Month Year - Month Year`,          // PLACEHOLDER
    organization: `Organization | Client name`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/friendship-simulator.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/remi-case-comp/midfi-1.jpg`,
      `images/remi-case-comp/midfi-2.jpg`,
      `images/remi-case-comp/midfi-3.jpg`,
      `images/remi-case-comp/midfi-4.jpg`,
      `images/remi-case-comp/midfi-5.jpg`,
      `images/remi-case-comp/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Placeholder text. Describe your mid-fi stage here: what you explored, what you tested, what feedback you received, and what you decided to change because of it.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/remi-case-comp/final-1.jpg`,
      `images/remi-case-comp/final-2.jpg`,
      `images/remi-case-comp/final-3.jpg`,
      `images/remi-case-comp/final-4.jpg`,
      `images/remi-case-comp/final-5.jpg`,
      `images/remi-case-comp/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Placeholder text. Describe the final result here: how the design solved the problem, what impact it had, and what you learned along the way.`,
  },
  
  /* ===== WORK 5 ========================================================== */
  {
    id: `immersive-exhibit`,
    section: `art`,       // <- change to `projects` if it belongs there instead
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Immersive Exhibit`,
    // PLACEHOLDER: short summary
    summary: `Focuses on graphic design for whimsical animal art, turning wildlife into whimsical digital illustrations where colours blend in fantastic, dreamlike harmony.`,
    tags: [`Graphic design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/immersive-exhibit/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Month Year - Month Year`,          // PLACEHOLDER
    organization: `Organization | Client name`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/immersive-exhibit.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/immersive-exhibit/midfi-1.jpg`,
      `images/immersive-exhibit/midfi-2.jpg`,
      `images/immersive-exhibit/midfi-3.jpg`,
      `images/immersive-exhibit/midfi-4.jpg`,
      `images/immersive-exhibit/midfi-5.jpg`,
      `images/immersive-exhibit/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Placeholder text. Describe your mid-fi stage here: what you explored, what you tested, what feedback you received, and what you decided to change because of it.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/immersive-exhibit/final-1.jpg`,
      `images/immersive-exhibit/final-2.jpg`,
      `images/immersive-exhibit/final-3.jpg`,
      `images/immersive-exhibit/final-4.jpg`,
      `images/immersive-exhibit/final-5.jpg`,
      `images/immersive-exhibit/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Placeholder text. Describe the final result here: how the design solved the problem, what impact it had, and what you learned along the way.`,
  },

  /* ===== PASTE NEW WORKS ABOVE THIS LINE ================================= */
];
