
# Human-made web design

Pages look AI-made when nobody made the decisions. The model fills every gap with the most common choice from its training data, and the average of every website is instantly recognizable. A tell is a default nobody chose. A banned color is not the problem: purple picked on purpose for a grape farm is fine.

The work has three parts: decide before you build, build with restraint, then audit with fresh eyes.

## The trap to avoid

Banning the old tells just creates new ones. Once "no purple gradients, no Inter" became common advice, models converged on a second default: a cream or oatmeal background, a big serif headline, monospace labels, and muted terracotta, sage, or forest-green accents. Two of those together read as AI just as fast as a purple gradient does.

So never swap one stock look for another. Every choice needs a reason that comes from this subject, this person, or this use.

## 1. Decide before you build

Write these down in a few lines before any code, so later choices can point back at them.

1. **A real-world anchor.** Name a physical or specific thing the page should feel like: a train timetable, a seed packet, a pharmacy label, a paperback, a hardware-store receipt, a field notebook. A concrete anchor beats any adjective like "modern" or "clean".
2. **Color.** One dominant, one support, one accent, with actual values. Tie each to something real in the subject (the color of the product, the place, the material). The accent marks only the thing you most want noticed.
3. **Type.** One or two families, each with a reason: the subject's own lettering, its era, its signage. Pick a size scale and stick to it.
4. **Layout.** What the page is for decides the structure. A tool opens mid-use. A story leads with the story. A shop leads with the product. Decide content width and density.
5. **Tone.** Corner radius, shadow depth, how dense, how much motion, and one word for the feeling. Keep these the same on every page.

If the person gave a brand, design system, screenshots, or examples, those come first. Real references beat any written rule.

## 2. Build with restraint

- **Content first.** Write the real words before styling. Real content is too long, too short, and awkward, and that's what makes a layout look made for it. Never ship placeholder copy that looks plausible.
- **Containers only where they help.** Default is no card. Group by spacing and alignment. Never put cards inside cards.
- **Vary the rhythm.** Different content gets different shapes. Not every section is centered, and not every row is three equal boxes.
- **One picture from the subject.** Draw or show the actual thing: the product, the place, a working version of the tool. Skip generic 3D blobs, abstract shapes, and stock illustrations.
- **Motion only when it explains something.** No fade-in on every section, no hover-scale on every card, no pulsing dots on things that never change.
- **Icons need labels.** Use an icon only where it helps someone find something, never emoji as icons, and not a rounded icon tile above every heading.
- **Finish the edges.** Empty states, error messages, loading, long names, and narrow screens are where hand-made work shows its care and generated work falls apart.
- **Consistency.** Same spacing, radius, and voice on every screen. A page that looks like it came from a different project reads as careless.

## 3. Write like a person

Generic copy is one of the strongest signs of AI.

- **Be specific.** Real names, real numbers, real places: "Maya Tahan" and "$847.20", not "John Doe" and "$99.99". Label sample data as samples.
- **No startup verbs.** Avoid unlock, elevate, empower, supercharge, unleash, transform, seamless, effortless, and "your all-in-one".
- **Buttons say what happens.** "Save changes", "Send to Priya", "Delete 3 photos", not "Submit" or "Get started" everywhere.
- **Errors say what to do.** Never make someone guess what "invalid" means.
- **Sentence case** for headings, labels, and buttons.
- **No context leakage.** Notes meant for the builder never reach the user, such as "100% client-side", "This uses localStorage", or a sentence explaining how a checkbox works.
- **No fake signals.** Skip invented stats banners ("99.9% uptime"), testimonials, user counts, "verified" pills, and live-status dots that mean nothing.
- **A point of view.** One line that sounds like the people behind it is worth more than a paragraph of polish. Casual tone usually builds warmth. Humor builds warmth but can cost credibility in serious contexts like money, health, or law, so match it to the stakes.

## The tells

One study of 500 Show HN sites found that about a fifth of them had five or more of the patterns below. One or two can be fine if they were chosen on purpose. Five or more means start the design over from the decisions in step 1.

| Tell | Do instead |
|---|---|
| Purple, indigo, or blue-to-pink gradients, glowing background blobs | Flat fields in colors taken from the subject |
| Gradient-filled headline text | One solid text color |
| Untouched component-library look (stock slate cards, default radius, shadow, accent) | Change the theme tokens to your own decisions |
| Centered hero with a pill badge above the headline, then three icon cards and a CTA | Structure from the content. Lead with the actual thing |
| Grid of identical cards with an icon on top | A list, a table, varied sizes, or no containers |
| Colored stripe on the top or left edge of cards | Nothing, or a real status color with a meaning |
| Cards inside cards | Spacing and dividers |
| Frosted glass panels and blur everywhere | Solid surfaces |
| Dark mode with neon glow as the default look | A light or dark theme chosen for the subject. Glow only on real light sources |
| Colored drop shadows and glowing buttons | Plain or no shadows |
| The same large radius on everything | A radius chosen for the tone, varied by element size |
| Inter, Geist, Space Grotesk, Syne, or the system font by default | A typeface with a reason |
| Small all-caps or monospace "eyebrow" labels above every heading | Let the heading do the work |
| Arrows in every button | Arrows only where something goes somewhere |
| "01 / 02 / 03" numbered steps on a landing page | Steps only when order really matters |
| Big-number "hero metric" rows with tiny labels | The finding as a sentence, with one chart that shows it |
| Emoji in headings, navigation, or feature slots | Text, or a drawn icon with a label |
| Fade-in on scroll, hover-scale on everything | Still pages with motion only where it explains |
| Cream background, serif display face, and sage or terracotta accent together | Any of these only with a subject-based reason, never as a safe default |
| "Elevate your workflow" copy | Say what it does, for whom, in plain words |

Some patterns get flagged that the data doesn't support as strong tells: bento grids, mesh or aurora backgrounds, and glass are weak signals by themselves. Don't spend effort chasing them.

## Signs of a human hand

Aim for a few of these, not all:

- Something drawn or made just for this page: an illustration of the real thing, a hand-adjusted wordmark, a custom divider.
- An unusual but well-reasoned layout, like asymmetry or content breaking the grid on purpose.
- Real photos or screenshots of the actual product, people, or place, not generic stock.
- Texture from the subject: paper grain on a recipe site, ruled lines on a ledger, a map on a travel page.
- Microcopy with a voice: a funny empty state, an honest note about a limitation, a sign-off from a person.
- Details that only someone who cares would add: good print styles, a keyboard shortcut, a thoughtful 404, a working dark mode.

Distinctive isn't the same as weird. Strangeness without a reason is just another kind of noise.

## Audit pass

After building, look at the page again as if someone else made it. If you can, take a screenshot and look at it.

1. Count the tells from the table. Fix or justify each one. At five or more, go back to step 1.
2. Read every word of copy out loud. Rewrite anything that could appear on any other site.
3. Check for context leakage, fake badges, placeholder text, and motion with no purpose.
4. Check the edges: empty, error, loading, very long text, 360px wide, light and dark.
5. Ask: could someone guess what this page is about from the colors and type alone, with the words hidden? If not, the look isn't coming from the subject yet.

When you keep a common pattern on purpose, say so in a short comment in the code so a later audit doesn't remove it.