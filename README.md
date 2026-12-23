# Pinfo Brand Watch

Product name: Pinfo
Main headline: 你在意的品牌，消息都在這！
Subheading: AI 持續替你留意品牌消息，特價、新品、快閃店，一有消息就寄信給你。

Build four different landing page designs for the product above, so I can compare them and pick one. It is a website for people in Taiwan. Users follow any brand they like, from Taiwan, Europe, the US, Japan or Korea, and get an email when that brand has a sale, new product, pop-up store, limited edition, anniversary sale or discontinued item. It covers every category, not only beauty.

This is a visual prototype only. All visible text must be in Traditional Chinese as used in Taiwan. Use the product name, headline and subheading exactly as written.

ROUTES
- / : a simple comparison page with four large preview cards linking to the designs
- /style-a, /style-b, /style-c, /style-d : one complete landing page each
- /login : a login and sign-up screen, visual only
Add a small floating switcher (A / B / C / D) on every style page so I can jump between them.

THE FOUR DIRECTIONS
They must differ in layout, typography, color and imagery, not only in color.

Style A, warm editorial: warm beige and cream on near-white, near-black accent buttons, large serif display headline, clean sans-serif body, generous whitespace, soft rounded cards. The hero is split: text on the left, a composed still-life illustration on the right.

Style B, open sky: airy and calm, with pale blue fading into warm white. The headline is centered with a lot of space around it. Small floating cards for sale, new product and pop-up store drift gently around it. It should feel like a calm personal space where news from your favorite brands comes to you.

Style C, modern bento: crisp white background, one strong accent color, bold sans-serif headline. The hero is a grid of tiles in different sizes, and each tile shows one kind of brand news. Precise and product-focused.

Style D, city magazine: bold and youthful, with oversized Chinese type, an asymmetric layout, strong color blocks and poster-like illustrations inspired by shopping streets and pop-up stores in Taipei.

EVERY LANDING PAGE INCLUDES
1. Navbar: the product name as a text wordmark, links to 怎麼運作 and 常見問題 that scroll to those sections, and a 登入 button that goes to /login.
2. Hero: the headline as the clear focus, the subheading, a large search field with the placeholder 輸入你想追的品牌, and a button 免費試用一個月. Both the search and the button go to /login.
3. News types: 特價, 新品, 快閃店, 期間限定, 週年慶, 停產, each with a custom icon.
4. 怎麼運作: three steps: 選品牌, 選想收到的消息, 收到通知信.
5. Email preview: a sample notification email using the made-up brand 範例品牌, clearly labeled 示意畫面.
6. 常見問題: four short questions in an accordion, about which brands can be followed, how often emails are sent, where the news comes from, and the free first month.
7. A closing call to action and a simple footer.

QUALITY
- The headline and main button must be visible without scrolling on desktop and mobile.
- Fully responsive at 375px, 768px and 1440px.
- Use fonts with full Traditional Chinese support, such as Noto Serif TC and Noto Sans TC. Avoid awkward line breaks in Chinese headlines.
- Good color contrast, visible keyboard focus and descriptive alt text.
- Subtle fade-in motion only, and respect prefers-reduced-motion.
- Every link and button must work. No dead links.
- Keep each style in its own folder, with small reusable components in PascalCase and colors and fonts defined as CSS variables.

DO NOT INCLUDE
- Real brand names, logos, product photos, user counts, reviews, testimonials or press logos
- Prices for the paid plan
- Real authentication, a database, a backend, payments or email sending
- Lovable Cloud or Supabase
- Extra pages that are not listed above

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6caaf9a0-be43-47be-878a-76e88b85211d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
