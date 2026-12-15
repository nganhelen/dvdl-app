# Code review: dvdl-app

Reviewed at commit `fefe8fd` (feat: add scroll-trigger animations).

This review doesn't list every place a problem shows up. Each section is one principle, with one or two examples from your code and how to fix them. Once you know the principle, look for the other places yourself.

## What you did well

- **Splitting the page into components.** `HomePage.jsx` went from 350 lines to a short list of sections, and each section is easy to find.
- **CSS modules.** Each component's styles are scoped to that component, so a class in one file can't break another.
- **Building repeated UI from data.** The service cards, fleet cards, gallery and benefits are now arrays rendered with `.map()`.
- **Color variables.** The colors now live in `:root` in `globals.css`, and the modules use `var(--...)` everywhere. Tip: name variables by their role (`--color-primary`, `--color-text-muted`) rather than by how they look (`--dark-red`). Then a rebrand only changes the values, not the names. The last two hard-coded colors are the inline styles in `components/Navbar.jsx:66` and `:72`. Use a class like `.isActive` there.
- **`ScrollReveal`.** It uses `IntersectionObserver`, cleans up in the effect, and respects `prefers-reduced-motion`. That's exactly the right way to build it.

## 1. A refactor must not change what the page does

"Refactor" means the same behavior with better structure. If something stops working, it's a bug, not a refactor. When you move code, check that everything connected to it moved too.

- **The "Sending…" overlay never shows anymore.** The form moved to `components/Contact.jsx` and got its own `isSending`. The overlay stayed in `components/pages/HomePage.jsx:50`, and its `isSending` (line 18) is never set to true by anything. Move the overlay into `Contact.jsx` next to the state it depends on.
- **The mobile menu is gone.** `components/Navbar.jsx` still has `isMenuOpen` (line 9) and the Escape, click-outside and resize listeners, but nothing renders a menu anymore. On a phone, all 6 links plus the language switch sit in one row that scrolls sideways with a hidden scrollbar, so users may never find the links past the edge of the screen.
- **Some styles stopped applying.** `app/globals.css:185` and `:196` style `.navbar`, but the navbar now uses `styles.navbar`, which CSS modules rename to something like `Navbar_navbar__x8f2`. In the same way, `components/Route.module.css:23` styles `.eyebrow`, while `components/Route.jsx:19` passes the plain string `"eyebrow"`. In a CSS module, always write `className={styles.eyebrow}`.

**How to avoid this:** before and after a refactor, click through the whole page at phone and desktop width and compare.

## 2. Keep each fact in one place

When the same fact is typed in several places, the copies drift apart, and the customer sees the wrong one.

- **The email link and the email text disagree.** `components/Footer.jsx:36` links to `mailto:nganhelen2@gmail.com` but shows `thuyhangtravel@gmail.com`. Customers who click it email a different address than the one they see.
- **The founding year disagrees.** `components/About.jsx:19` says "SINCE 2001", but the translations say "Kinh nghiệm từ năm 2006".

**Fix:** create one file such as `data/siteConfig.js` with the phone, email, address, founding year and tax ID, and import it wherever they're shown:

```js
export const siteConfig = {
  phone: "+84913779549",
  phoneDisplay: "0913 779 549",
  email: "thuyhangtravel@gmail.com",
  foundedYear: 2006,
};
```

## 3. Handle errors and tell the user what happened

Every network call can fail. The user must always learn whether their action worked.

- **The contact form shows no result.** `handleSubmit` in `components/Contact.jsx:12` has `try`/`finally` but no `catch`, and shows no success or error message. If sending fails, the user doesn't know and the request is lost.
- **The form never clears after a successful send.** Line 25 calls `e.currentTarget.reset()` after an `await`. React sets `e.currentTarget` to `null` once the handler's synchronous part has finished, so this line throws an error.

**Fix:**

```js
const handleSubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget; // save it before any await
  setStatus("sending");
  try {
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    form.reset();
    setStatus("sent");
  } catch {
    setStatus("error");
  }
};
```

Then show a message for `"sent"` and `"error"` below the button.

## 4. Use HTML for its meaning, not its looks

Pick the tag for what the element *is*, then style it with CSS. Screen readers, Google and the browser's built-in behavior all depend on this.

- **Buttons that do nothing.** "Gọi ngay" and "Khám phá dịch vụ" (`components/Hero.jsx:22`, `:26`) and "Liên hệ báo giá" (`components/Route.jsx:39`) have no click handler. Anything that takes the user somewhere is a link:

  ```jsx
  <a href={`tel:${siteConfig.phone}`} className={styles.callAction}>Gọi ngay</a>
  <a href="#service" className={styles.exploreAction}>Khám phá dịch vụ</a>
  ```

- **`<h1>` used for small labels.** "DỊCH VỤ CỦA CHÚNG TÔI" and the other section labels are `<h1>` in 7 components (for example `components/Service.jsx:24`). A page has one `<h1>`, the company name in the hero. The small label above a title is a `<p>` with a class, and the section title is the `<h2>`.
- **"Hotline" in the navbar is plain text** (`components/Navbar.jsx:74`). It should be a `tel:` link so phone users can tap to call.

## 5. Delete dead code before committing

Code that isn't used still has to be read, and it misleads the next person into thinking it does something.

- `isSending` in `HomePage.jsx` and `isMenuOpen` in `Navbar.jsx`. The linter already flags both.
- `index.html` in the repo root is an HTML practice file that isn't part of the app.
- `assets/` is 61 MB, but the page uses only 15 of its 59 files. Some are exact duplicates (`service3.jpg` and `noithat2.jpg` are the same file), and some have names like `hii.jpg`, `okkk.jpg` and `hỏi mẹ luôn - thiếu 045.04.png`. Git keeps every committed file in the history forever, so the repo stays large even after you delete them. Commit only the images the page uses, with names that say what they show (`fleet-16-seat.jpg`).

## 6. Responsive CSS: pick one direction and let rules build on each other

- **Use one direction for media queries.** Use only `max-width` (start from desktop and override for smaller screens) or only `min-width` (start from mobile and add for bigger screens). Your modules now do this well. `app/globals.css` still mixes `max-width`, a range (`min-width: 820px and max-width: 1023px`) and `min-width: 1440px`.
- **With `max-width`, the larger breakpoint must come first.** In `app/globals.css`, `max-width: 767px` (line 158) comes before `max-width: 1023px` (line 178). On a phone both match, so the later one wins: paragraphs get `1.2rem` (19.2px) instead of the intended `0.925rem` (14.8px).

  ```css
  @media (max-width: 1023px) { p { font-size: 1.2rem; } }   /* tablet and phone */
  @media (max-width: 767px)  { p { font-size: 0.925rem; } } /* phone only, overrides the one above */
  ```

- **Size fonts with `clamp()` or with breakpoints, not both.** `clamp(min, 0.35vw + 0.85rem, max)` is a good way to size fonts: it grows smoothly with the screen. Breakpoints that then force fixed sizes on top make text jump: 14.8px on phones, 19.2px on tablets, then smaller again (17.2px) on desktop. Choose one method for each element.
- **Use a small set of sizes.** There are about 28 different `clamp()` formulas with slightly different numbers. Define 5–6 size variables once (`--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-2xl`) and use only those, the same way you did for colors.

## 7. Use what the framework gives you

Next.js solves common problems for you, and using its tools is less work than solving them yourself.

- **Use `next/image` instead of `<img>`.** Most of your photos are 1–2 MB, and with `<img src={x.src}>` a phone downloads the full-size original. `next/image` resizes and compresses them automatically and lazy-loads images below the fold:

  ```jsx
  import Image from "next/image";
  <Image src={aboutImg} alt="Xe Thúy Hằng đón khách tại sân bay" />
  ```

- **Write a real `alt` for photos that carry content.** `alt=""` is only for decorative images.

## 8. Check your work before committing

- **Run `pnpm lint` before every commit.** It currently fails with 1 error and 10 warnings, and most of section 5 shows up there.
- **Look at what you just built.** In `components/WhyUs.jsx:26`, `map(({ title, text, index }) => ...)` reads `index` from each benefit object. The objects have no `index`, so it is `undefined` and the delay becomes `NaN` milliseconds. The browser ignores that, so all 5 benefits appear at once instead of one after another. The index is `.map`'s second argument: `map(({ title, text }, index) => ...)`.
- **Write commit messages that say what changed.** "responsive UI v2" doesn't tell the next reader anything. Something like "Stack service cards in one column on phones" does.
