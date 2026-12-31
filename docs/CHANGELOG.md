## 📜 $\textsf{\color{salmon}{List\ of\ updates}}$

### $\textsf{\color{skyblue}2026/12/27}$

$\textsf{[v2.7.6\ =>\ {\textbf{\color{brown}v2.8.2}]}}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + work preview/card layout, content and styling (CTAs, new images)
  + closing logic for multiple modals on "esc" key 
  + image preload logic on mobile mode

<br>

### $\textsf{\color{skyblue}2026/12/20}$

$\textsf{[v2.7.2\ =>\ {\textbf{\color{brown}v2.7.6}]}}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + email validation to customized validator(s) in length and syntax (base version only)
  + styling for consistent white colors on primary buttons and border-radius for main components
  + documentation for agentic code-review skill
- $\textsf{\color{red}Bugfix:}$ Validation messages are fully readable on supported devices. [Before: Blur filter on small devices disturbed contrast on validation message. Further, overflow of messages with multiple lines blocked other visual elements.]

<br>

### $\textsf{\color{skyblue}2026/12/19}$

$\textsf{[v2.7.1\ =>\ v2.7.2]}$ app
- $\textsf{\color{orange}Patch:}$ Updated colors on light mode to avoid AI bias (creme + red(ish) colors).

<br>

### $\textsf{\color{skyblue}2026/12/16}$

$\textsf{[v2.6.15\ =>\ v2.7.1]}$ app
- $\textsf{\color{teal}Addition:}$ Added smooth scrolling (lenis lib) and lock/unlock logic to freeze background on active modals.
- $\textsf{\color{orange}Patch:}$ Updated style on main containers by adding (box)shadows.

<br>

### $\textsf{\color{skyblue}2026/12/15}$

$\textsf{[v2.6.14\ =>\ v2.6.15]}$ app
- $\textsf{\color{red}Bugfix:}$ Main scroll-indicator works again as expected. [Before: Main scroll indicator was dis/enabled on false workflow due to wrong condition handling in template.]

<br>

### $\textsf{\color{skyblue}2026/12/12}$

$\textsf{[v2.6.9\ =>\ v2.6.14]}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + responsible resizing of "experience" & "badge" component in mobile mode
  + distances between elements and components (part/multiple of 8px)
  + "about" page with skeleton loading animation until images are ready
  + loading animation for submit processing on contact form (within button instead whole page)
  + submit button on contact form to avoid multi-submits

<br>

### $\textsf{\color{skyblue}2026/12/11}$

$\textsf{[v2.6.7\ =>\ v2.6.9]}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + components by removing unnecessary border/dividers for cleaner structure
  + replaced necessary borders with low/mid opacity colors

<br>

### $\textsf{\color{skyblue}2026/12/10}$

$\textsf{[v2.6.6\ =>\ v2.6.7]}$ app
- $\textsf{\color{orange}Patch:}$ Updated init animation by cutting animation effects (reduce total duration).

<br>

### $\textsf{\color{skyblue}2026/12/07}$

$\textsf{[v2.6.5\ =>\ v2.6.6]}$ app
- $\textsf{\color{orange}Patch:}$ Updated services using local instead UTC Date obj methods for UI output.

<br>

### $\textsf{\color{skyblue}2026/12/06}$

$\textsf{[v2.6.3\ =>\ v2.6.5]}$ app
- $\textsf{\color{orange}Patch:}$ Updated:
  + init component animation ease-function for smoother transition
  + background component width/height settings to avoid wrong background on quick scroll

<br>

### $\textsf{\color{skyblue}2026/12/03}$

$\textsf{[v2.6.2\ =>\ v2.6.3]}$ app
- $\textsf{\color{orange}Patch:}$ Updated contribution chart to display current and max streak.

<br>

### $\textsf{\color{skyblue}2026/11/29}$

$\textsf{[v2.5.8\ =>\ v2.6.2]}$ app
- $\textsf{\color{teal}Addition:}$ Added contribution chart loading GitHub data from 3rd party API.
- $\textsf{\color{teal}Addition:}$ Added first time loading skeleton.
- $\textsf{\color{orange}Patch:}$ Updated init component shimmer animation.

<br>

### $\textsf{\color{skyblue}2026/11/23}$

$\textsf{[v2.5.6\ =>\ v2.5.8]}$ app
- $\textsf{\color{orange}Patch:}$ Updated:
  + init component animation background color (from gradient to pure color)
  + init component outro animation timing

<br>

### $\textsf{\color{skyblue}2026/11/21}$

$\textsf{[v2.5.4\ =>\ v2.5.6]}$ app
- $\textsf{\color{orange}Patch:}$ Updated preload on work thumbnails to load on focus/select directly on preview element.
- $\textsf{\color{red}Bugfix:}$ Work-Card component shows scroll-indicator as expected. [Before: Variying in timing and other conditions, scroll-indicator didn't show correctly when work-card modal was opened.]

<br>

### $\textsf{\color{skyblue}2026/11/20}$

$\textsf{[v2.5.3\ =>\ v2.5.4]}$ app
- $\textsf{\color{orange}Patch:}$ Updated services to handle states themself instead generic observer service.

<br>

### $\textsf{\color{skyblue}2026/11/19}$

$\textsf{[v2.5.1\ =>\ v2.5.3]}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + experience (certificate) toggle button background pattern
  + work-card background in light-mode

<br>

### $\textsf{\color{skyblue}2026/11/18}$

$\textsf{[v2.4.7\ =>\ v2.5.1]}$ app
- $\textsf{\color{teal}Addition:}$ Added app init animation (mosaic + logo).
- $\textsf{\color{orange}Patch:}$ Updated device option setting into service and move from navbar to app component.

<br>

### $\textsf{\color{skyblue}2026/11/17}$

$\textsf{[v2.4.4\ =>\ v2.4.7]}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + preload of work-card thumbnails on app-start instead of modal opening
  + consistent button sizing (hero, mobile, desktop)
  + transitions on button actions

<br>

### $\textsf{\color{skyblue}2026/11/14}$

$\textsf{[v2.4.1\ =>\ v2.4.4]}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + background in light-mode to use image instead of color-only
  + footer to display link for author of background-image in use
  + Angular version (within v22) & dependency vulnerabilities

<br>

### $\textsf{\color{skyblue}2026/11/13}$

$\textsf{[v2.3.8\ =>\ v2.4.1]}$ app
- $\textsf{\color{teal}Addition:}$ Added logic to remove unwanted characters at start and empty spaces at start/end of input.
- $\textsf{\color{orange}Patch:}$ Updated contact form of an inclusive gender option for self-description.

<br>

### $\textsf{\color{skyblue}2026/11/11}$

$\textsf{[v2.3.5\ =>\ v2.3.8]}$ app
- $\textsf{\color{teal}Addition:}$ Added animation for theme switch transition.
- $\textsf{\color{orange}Patch:}$ Updated:
  + light mode colors from cold to warm tone
  + missing paddings/distance buffers

<br>

### $\textsf{\color{skyblue}2026/11/01}$

$\textsf{[v2.3.3\ =>\ v2.3.5]}$ app
- $\textsf{\color{orange}Patch:}$ Updated:
  + basic font-size headers and paragraphs
  + skills content

<br>

### $\textsf{\color{skyblue}2026/10/11}$

$\textsf{[v2.2.1\ =>\ v2.3.3]}$ app
- $\textsf{\color{green}Change:}$ Changed custom input logic to display validation message + styling on different focus state regarding error.
- $\textsf{\color{orange}Patch:}$ Updated:
  + working focus detection of input fields by mouse/keyboard navigation
  + display limit for active validation messages
  + fixed space under input fields for validation message

<br>

### $\textsf{\color{skyblue}2026/07/17}$

$\textsf{[v2.2.0\ =>\ v2.2.1]}$ app
- $\textsf{\color{red}Bugfix:}$ Builds application with correct node package information. [Before: package-lock.json file was on .gitignore and cached git data on node package dependencies failed Netlify build on merge to 'stag' environment.]

<br>

### $\textsf{\color{skyblue}2026/07/15}$

$\textsf{[v1.3.3\ =>\ v2.2.0]}$ app
- $\textsf{\color{green}Change:}$ Upgraded Angular framework from v21 to v22.
- $\textsf{\color{orange}Patch:}$ Updated:
  + customized input components to use Angular Signal-Form
  + 'contact' component to use new Angular Signal-Form

<br>

### $\textsf{\color{skyblue}2026/07/01}$

$\textsf{[v1.3.2\ =>\ v1.3.3]}$ app
- $\textsf{\color{orange}Patch:}$ Updated 'skills' and refactored newly added certificates to display all separately instead.

<br>

### $\textsf{\color{skyblue}2026/06/30}$

$\textsf{[v1.3.1\ =>\ v1.3.2]}$ app
- $\textsf{\color{orange}Patch:}$ Updated 'experiences' with new certificates.

<br>

### $\textsf{\color{skyblue}2026/06/23}$

$\textsf{[v1.3.0\ =>\ v1.3.1]}$ app
- $\textsf{\color{teal}Addition:}$ Added script call to track meta data (visitor counter).

<br>

### $\textsf{\color{skyblue}2026/06/02}$

$\textsf{[v1.2.0\ =>\ v1.3.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added certification filter for "experience" listing.

<br>

### $\textsf{\color{skyblue}2026/04/30}$

$\textsf{[v1.1.9\ =>\ v1.2.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added scroll-down indicator for main website and work-card.

<br>

### $\textsf{\color{skyblue}2026/04/28}$

$\textsf{[v1.1.6\ =>\ v1.1.9]}$ app
- $\textsf{\color{teal}Addition:}$ Added ESLint to check code against rules and guidelines.
- $\textsf{\color{orange}Patch:}$ Updated
  + 'work-card' component to use signal for displaying content only when preload is finished
  + all modules/pages/services/forms/etc on the following ESLint rulesets from (https://github.com/angular-eslint/angular-eslint/tree/main/packages/eslint-plugin/docs/rules):
    * no-async-lifecycle-method
    * no-input-rename
    * prefer-output-readonly
    * prefer-inject
    * prefer-signals
    * sort-keys-in-type-decorator

<br>

### $\textsf{\color{skyblue}2026/04/19}$

$\textsf{[v1.1.4\ =>\ v1.1.6]}$ app
- $\textsf{\color{orange}Patch:}$ Updated 'footer' to display current version.
- $\textsf{\color{red}Bugfix:}$ Images in section 'about' are now shown after loading. [Before: Preload of images and initialization of theme setting had different timing which lead to loading but not showing the images. Fixed by adding manual change detection after setting the images.]

<br>

### $\textsf{\color{skyblue}2026/04/16}$

$\textsf{[v1.1.2\ =>\ v1.1.4]}$ app
- $\textsf{\color{orange}Patch:}$ Updated:
  + moved observation of navigation from "app" to "navbar" component
  + use delay by setTimeout to prevent highlighted button flickering while loading work-card for better UX

<br>

### $\textsf{\color{skyblue}2026/04/15}$

$\textsf{[v1.0.0\ =>\ v1.1.2]}$ app
- $\textsf{\color{teal}Addition:}$ Added preload service for differnt resources (img, video).
- $\textsf{\color{orange}Patch:}$ Updated:
  + images to be loaded from cdn instead of in-memory
  + init root with respective theme background-color (backup styling on loading/refresh)
  + use @defer to lazy load rendering in browser for stylesheet loading delay (temp solution for Angular flickering issue)
  => https://stackoverflow.com/questions/79207839/angular-flickering-issue

<br>

### $\textsf{\color{skyblue}2026/04/13}$

$\textsf{[v0.10.0\ =>\ v1.0.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added cv for download and final about image format.

<br>

### $\textsf{\color{skyblue}2026/04/10}$

$\textsf{[v0.9.0\ =>\ v0.10.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added responsive design for devices with 500px > width <= 1440px.

<br>

### $\textsf{\color{skyblue}2026/04/08}$

$\textsf{[v0.8.0\ =>\ v0.9.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added responsive design for smartphone portrait-mode size.

<br>

### $\textsf{\color{skyblue}2026/04/07}$

$\textsf{[v0.6.0\ =>\ v0.8.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added notification modal component + service.
- $\textsf{\color{teal}Addition:}$ Added notification api service for sending messages to admin via Telegram API.

<br>

### $\textsf{\color{skyblue}2026/04/05}$

$\textsf{[v0.4.0\ =>\ v0.6.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added custom input, select and validation components.
- $\textsf{\color{teal}Addition:}$ Added context for component 'contact'.

<br>

### $\textsf{\color{skyblue}2026/04/03}$

$\textsf{[v0.3.0\ =>\ v0.4.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added context for components 'work' and'about'.

<br>

### $\textsf{\color{skyblue}2026/04/02}$

$\textsf{[v0.2.0\ =>\ v0.3.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added context for components 'hero', 'skills' and 'experience'.

<br>

### $\textsf{\color{skyblue}2026/03/31}$

$\textsf{[v0.1.0\ =>\ v0.2.0]}$ app
- $\textsf{\color{teal}Addition:}$ Added base layout as SPA, theme settings, and navbar/footer basics.

<br>

### $\textsf{\color{skyblue}2026/03/30}$

$\textsf{[v0.0.0\ =>\ v0.1.0]}$ app
- $\textsf{\color{teal}Addition:}$ Started new portfolio with Angular v21.

<br>

