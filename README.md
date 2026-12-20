# yqni13 | $\texttt{\color{blueviolet}{PORTFOLIO}}$
### $\textsf{\color{brown}{v2.7.6}}$

<br>

### $\textsf{\color{teal}Hosting}$
My portfolio is live <a href="https://yqni13.com">(visit here)</a>. Hosted by Netlify.<br>

<br>

## 🪄 $\textsf{\color{salmon}Getting started}$

### $\textsf{\color{teal}Prerequisites}$

- node: v22+
- Angular v22

<br>

### $\textsf{\color{teal}Local setup}$


Download or clone project

```sh
git clone https://github.com/yqni13/portfolio
```

Create new environment file and fill in your credentials/other env data [(see docs)](./docs/CONFIGURATION.md).
<br>Navigate/cd into the root path /frontend and install dependencies via npm:
```sh
npm install
```
Start the application in local environment:
```sh
npm run start:dev
```
which will open automatically on `http://localhost:4200/`.

<br>

## 🧩 $\textsf{\color{salmon}Features}$

### $\textsf{\color{teal}Angular Signal-Form}$

With the update to Angular v22, Angular's new Signal Forms have been integrated into the custom form components: text-input, select-input, textarea and validation [(see form components)](./frontend/src/app/components/common/form).<br>The form on the 'contact' page allows visitors to write and send a text message [(see contact)](./frontend/src/app/components/pages/contact).

<br>

### $\textsf{\color{teal}Theme Switch Transition}$

Inspired by an Instagram post, I updated my light-mode colors and sought a more soothing and engaging transition for the theme switch. Using the View Transition API and some calculation logic (sponsored by AI), a snapshot creates the effect of the newly selected theme gliding over the old one [(see transition service)](./frontend/src/app/services/transition.service.ts).

<div align="center">
    <img src="frontend/public/assets/doc-videos/theme_transition.gif" alt="&nbsp;theme transition transition">
    Figure 1 - Theme switch transition, v2.3.8
</div>

<br>

### $\textsf{\color{teal}Contribution Chart}$

Combining a custom contribution chart component with GitHub data fetched by 3rd party Api. Scope is set to last 12 months for default and can be selected to each year the users account exist. Details are shown on hover as a tooltip, including date and count of contributions [(see contribution component)](./frontend/src/app/components/common/contribution/contribution.component.ts). Additionally, the longest streak (all years) and current streak are calculated by total contribution data and displayed at the bottom.

<div align="center">
    <img src="frontend/public/assets/doc-images/contribution_chart.webp" alt="&nbsp;contribution chart">
    Figure 2 - GitHub contribution chart, v2.6.3
</div>

<br>

### $\textsf{\color{teal}Skeleton loading}$

Loading external data (images, contribution history) calls for smooth placeholder animations. At high connection speeds, they are rarely seen, but Figure 3 displays the effect under specific test conditions. For the placeholder, an SVG is used in the "mask" property to apply the animation to the figure without affecting the background [(see skeleton styling)](./frontend/src/app/components/pages/about/about.component.scss).

<div align="center">
    <img src="frontend/public/assets/doc-videos/skeleton_loading.gif" alt="&nbsp;skeleton loading">
    Figure 3 - Skeleton loading, v2.6.14
</div>

<br>

### $\textsf{\color{teal}Angular ESLint}$

Using Angular ESLint to test for keeping rulesets and guidelines within the code for easier maintenance and first bug prevention.<br>
Install basic dependencies:
```sh
ng add @angular-eslint/schematics
```
Run command for linting the project:
```sh
ng lint
```

<br>

### $\textsf{\color{teal}Cross-browser testing}$

<img src="frontend/public/assets/doc-icons/brave_logo50.ico"> | <img src="frontend/public/assets/doc-icons/edge_logo50.ico"> | <img src="frontend/public/assets/doc-icons/opera_logo50.ico"> | <img src="frontend/public/assets/doc-icons/aloha_logo50.ico"> | <img src="frontend/public/assets/doc-icons/firefox_logo50.ico">
|:----:|:----:|:------:|:------:|:-------:|
|Brave | Edge | Opera  | Aloha  | Firefox |
|Yes   | Yes  | Yes    | Yes    | Yes*    |

<br>

*This browser has problems with some animations.

<br>

## 📈 $\textsf{\color{salmon}Updates}$
[see changelog for all updates](./docs/CHANGELOG.md)

$\textsf{[v2.7.2\ =>\ {\textbf{\color{brown}v2.7.6}]}}$ app
- $\textsf{\color{orange}Patch:}$ Updated
  + email validation to customized validator(s) in length and syntax (base version only)
  + styling for consistent white colors on primary buttons and border-radius for main components
  + documentation for agentic code-review skill
- $\textsf{\color{red}Bugfix:}$ Validation messages are fully readable on supported devices. [Before: Blur filter on small devices disturbed contrast on validation message. Further, overflow of messages with multiple lines blocked other visual elements.]
