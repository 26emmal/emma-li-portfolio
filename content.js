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
  aboutText: `Hi, I'm Emma, and I'm a first year Media Arts student @ USC SCA who is passionate about UI/UX and product design.`,

  // PLACEHOLDER: your portrait (a square photo works best, it's cropped to a circle)
  aboutPhoto: `images/about/headshot.JPG`,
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
    summary: `This map was designed for the nonprofit organization Food Access LA to implement onto their website, allowing users to easily view the locations of different farmers markets and their vendors across LA, and information about benefits (EBT, WIC, FINI, Market Match, etc).`,
    tags: [`UI/UX Design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/market-map/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Sep 2026 - Current`,
    organization: `Code the Change | Food Access LA (FALA)`,

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/market-map.mp4`,

    // PLACEHOLDER: mid-fi pictures. Add or remove lines; the arrow moves 3 at a time.
    midFiImages: [
      `images/market-map/midfi-1.jpg`,
      `images/market-map/midfi-2.jpg`,
      `images/market-map/midfi-3.jpg`,
      `images/market-map/midfi-4.jpg`,
      `images/market-map/midfi-5.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Throughout the process, I worked closely with FALA representatives to ensure that my design contained all required information and was up to par visually with what FALA required.`,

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
    finalText: `I utilized fonts and colors from the FALA website, and kept the look clean and flat for consistency with the organization’s visuals.`,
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
    tags: [`Product design`,`Brand strategy`, `Product management`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/remi-case-comp/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Month Year - Month Year`,          // PLACEHOLDER
    organization: `ProductSC Compass | UX direction and branding | Prototype made with AI tools (Claude, Replit)`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/remi-case-comp.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiHeading: `Slide Deck`,
    midFiImages: [
      `images/remi-case-comp/slide-1.jpg`,
      `images/remi-case-comp/slide-2.jpg`,
      `images/remi-case-comp/slide-3.jpg`,
      `images/remi-case-comp/slide-4.jpg`,
      `images/remi-case-comp/slide-5.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `Many students study for the next exam, then forget the material soon after. To understand why, our team of four collected 57 survey responses and ran 4 interviews, then used what we learned to define the problem and choose features. Instead of quizzing students, Remi asks them to teach a concept aloud and responds with follow-up questions.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/remi-case-comp/final-1.jpg`,
      `images/remi-case-comp/final-2.jpg`,
      `images/remi-case-comp/final-3.jpg`,
      `images/remi-case-comp/final-4.jpg`,
      `images/remi-case-comp/final-5.jpg`,
      `images/remi-case-comp/final-6.jpg`,
      `images/remi-case-comp/final-7.jpg`,
      `images/remi-case-comp/final-8.jpg`,
      `images/remi-case-comp/final-9.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `Prototype screens built with Replit: case comp teams were required to use Replit for the demo. In the future, I intend to redesign key screens by hand in Figma, and add new features.
    
    As UI/UX and Branding Lead, I directed the flows, features and visual style through 10+ rounds of critique. One key decision was to mark mistakes with a quiet "?" and save corrections for the end, so students can finish their thought. 
    
    The final prototype includes voice sessions with a live transcript, a session summary and a roadmap of mastered topics. We built it with AI-assisted tools (Claude and Replit) and scripted Remi's responses for the demo. We presented it live to the judges and won the competition.`,
  },
  
   /* ===== WORK 3 ========================================================== */
  {
    id: `hyperpop`,
    section: `projects`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `About Hyperpop`,
    // PLACEHOLDER: short summary
    summary: `This website educates users on the history of hyperpop, and introduces influential hyperpop artists around the world, as well as pioneering figures in the hyperpop scene. It also allows for interactivity and promotes further interest with a custom hyperpop playlist maker with 12+ songs to choose from.`,
    tags: [`Website design`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/remi-case-comp/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Nov 2026`,          // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/hyperpop.mp4`,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/hyperpop/midfi-1.jpg`,
      `images/hyperpop/midfi-2.jpg`,
      `images/hyperpop/midfi-3.jpg`,
      `images/hyperpop/midfi-4.jpg`,
      `images/hyperpop/midfi-5.jpg`,
      `images/hyperpop/midfi-6.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `I designed the site's screens in Figma.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/hyperpop/final-1.jpg`,
      `images/hyperpop/final-2.jpg`,
      `images/hyperpop/final-3.jpg`,
      `images/hyperpop/final-4.jpg`,
      `images/hyperpop/final-5.jpg`,
      `images/hyperpop/final-6.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `I built the final site, based off of my Figma screens, with assistance from Claude.`,
  },
  
   /* ===== WORK 4 ========================================================== */
  {
    id: `friendship-simulator`,
    section: `art`,
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Friendship Simulator`,
    // PLACEHOLDER: short summary
    summary: `This website is an interactive art piece critiquing dark UX patterns. It uses irony and subtle comedic elements, contrasting the loving, friendly pink aesthetics of a dating simulator game with cold, unfeeling UI popups (such as ad banners, confirm shaming, cookie banners, sign up screens).`,
    tags: [`Website design`,`UX pattern critique`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: `images/friendship-simulator/cover.jpg`,

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Oct 2026`,          // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: `videos/friendship-simulator.mp4`,

    midFiHeading: `Planning`,
    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/friendship-simulator/midfi-1.jpg`,
      `images/friendship-simulator/midfi-2.jpg`,
      `images/friendship-simulator/midfi-3.jpg`,
      `images/friendship-simulator/midfi-4.jpg`,
      `images/friendship-simulator/midfi-5.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `With this piece, I hoped to draw attention to the prevalence of these dark UX patterns, and how websites will try to lull users into a false sense of trust.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/friendship-simulator/final-1.jpg`,
      `images/friendship-simulator/final-2.jpg`,
      `images/friendship-simulator/final-3.jpg`,
      `images/friendship-simulator/final-4.jpg`,
      `images/friendship-simulator/final-5.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `In progress: subscription screen which would lead the user to three different endings depending on the “subscription” they select. All endings are negative and end in the user being deceived or losing out in some way.`,
  },
  
  /* ===== WORK 5 ========================================================== */
  {
    id: `immersive-exhibit`,
    section: `art`,       // <- change to `projects` if it belongs there instead
    featured: true,

    // --- Shown in the lists (Home, Projects, Art) ---
    title: `Immersive Exhibit: Bedroom of an Extreme Fangirl`,
    // PLACEHOLDER: short summary
    summary: `An immersive narrative-driven exhibit set in the bedroom of an obsessive fan in which visitors piece together the disappearance of the room's owner.`,
    tags: [`Experience design`,`Interactive storytelling`,`Installation`],
    // PLACEHOLDER: cover image (landscape, about 1600 x 1000)
    cover: [
      `images/immersive-exhibit/cover-1.jpg`,
      `images/immersive-exhibit/cover-2.jpg`,
      `images/immersive-exhibit/cover-3.jpg`,
      `images/immersive-exhibit/cover-4.jpg`,
      `images/immersive-exhibit/cover-5.jpg`,
    ],

    // --- Shown on the project's own page, from top to bottom ---
    duration: `Sep - Dec 2026`,          // PLACEHOLDER
    organization: `Creative Labs`,   // PLACEHOLDER

    // PLACEHOLDER: looping demo recording (.mp4)
    video: ``,

    // PLACEHOLDER: mid-fi pictures
    midFiImages: [
      `images/immersive-exhibit/roomlayout.jpg`,
      `images/immersive-exhibit/spreadsheet_CL.jpg`,
      `images/immersive-exhibit/doc_CL.jpg`,
      `images/immersive-exhibit/midfi.jpg`,
    ],
    // PLACEHOLDER: paragraph under the mid-fi pictures
    midFiText: `I created the concept and storyline, spearheaded the visuals, and was the team lead for this interactive installation project for the club Creative Labs. In leading this project, I created, distributed, and tracked deliverables using a spreadsheet, instructed project members on their tasks, kept track of budget and all purchased items, led meetings, and also created several assets myself. I was heavily involved in both the artistic and visual direction and the narrative mystery of the installation.`,

    // PLACEHOLDER: final pictures
    finalImages: [
      `images/immersive-exhibit/cover-1.jpg`,
      `images/immersive-exhibit/cover-2.jpg`,
      `images/immersive-exhibit/cover-3.jpg`,
      `images/immersive-exhibit/cover-4.jpg`,
      `images/immersive-exhibit/cover-5.jpg`,
    ],
    // PLACEHOLDER: closing paragraph
    finalText: `The project is structured as a mystery escape room-esque experience in which visitors examine numbered clues, denoted by evidence markers, around a room styled to look like a crime scene. at the end, it’s revealed that reality may not be how it appears, and is actually warped by the fangirl’s mental state, impacted by dark obsessiveness fueled by fandom culture.`,
  },

  /* ===== PASTE NEW WORKS ABOVE THIS LINE ================================= */
];
