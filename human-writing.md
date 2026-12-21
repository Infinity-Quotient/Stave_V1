
# Human writing

Readers spot AI text by patterns, not single words. This skill lists those patterns, drawn mainly from Wikipedia's "Signs of AI writing" (WikiProject AI Cleanup, built from thousands of real cases), plus research on fiction clichés and professional editors' checklists. Use it while writing, then again as a separate pass afterward.

## Ground rules

- **Signs, not proof.** Each pattern is a sign of a deeper problem: saying nothing specific, padding, or performing importance. Fix the habit, not the word. Swapping "delve" for "dig into" fixes nothing.
- **Clusters matter.** One em dash or one list of three is normal human writing. Five patterns in a paragraph is the tell.
- **Structure outlasts vocabulary.** Word fads change with every model ("delve" faded; others replaced it). Sentence shapes, rhythm, and vagueness are steadier signs than any word list.
- **Absence isn't enough.** Text stripped of every pattern can still be voiceless. Add a point of view, specific detail, and uneven rhythm.
- **Don't overcorrect.** Plain, correct grammar, casual and formal tones mixed, starting a sentence with "And", and the occasional fancy word are all normal and not signs of AI. Don't write badly on purpose.

## 1. Content: what the text says

- **Regression to the mean.** Specific, unusual facts get replaced with generic, positive, could-be-anything statements. Keep the odd specific detail.
- **Inflated significance.** Claims that something "stands as a testament", "plays a vital role", "marks a pivotal moment", "reflects broader trends", or leaves an "enduring legacy". Show what happened instead.
- **Notability padding.** Listing coverage or sources to prove importance, or presenting two sources as "widespread" opinion.
- **Superficial -ing analysis.** A participle clause tacked onto the end of a sentence that pretends to analyze: "..., highlighting its importance", "..., reflecting the community's resilience". Cut it, or replace it with a concrete result.
- **Promotional tone.** Brochure words: boasts, vibrant, rich (figuratively), breathtaking, nestled in the heart of, stunning, renowned, a must-see, commitment to, natural beauty. It reads like a TV commercial.
- **Vague attribution.** "Experts say", "many believe", "it is widely regarded", "observers note". Name the person, or drop the claim.
- **Formulaic challenges and future section.** "Despite its success, X faces challenges... Looking ahead, X remains poised to..." Cut it unless there's a real, named challenge.
- **Artificial profundity.** Sentences that sound meaningful but say nothing checkable. Replace them with a fact, a number, or an image, or delete them.
- **Stock phrases about people.** "Maintains an active social media presence", "keeps a low profile", "little is publicly known". These are filler guesses.
- **Ecosystem and conservation boilerplate** in writing about nature, where it adds nothing.
- **Invented titles treated as proper nouns,** and generic "see also" links that may not exist.

## 2. Language and grammar

- **Overused vocabulary, in clusters:** delve, tapestry, testament, underscore, pivotal, crucial, intricate, showcase, foster, garner, vibrant, realm, meticulous, robust, seamless, leverage, navigate, multifaceted, interplay, notably, comprehensive, landscape, ecosystem, framework, enhance, boast, profound. One alone is fine, but several together is the tell. Use the plain word.
- **Copula avoidance.** "Serves as", "stands as", "functions as", or "represents" in place of "is". "Features", "offers", or "boasts" in place of "has". Write "is" and "has".
- **Negative parallelism.** "It's not X, it's Y", "not just X, but Y", "it isn't about X, it's about Y", "no longer X, it is Y". In some models this shows up several times more often than in human writing. State the point directly. Keep the contrast only when someone actually believed X.
- **Negating the obvious.** "No fuss, no frills, just results." "Not a story, a warning." Clipped tails like ", no guessing, no wasted motion."
- **Rule of three.** Reflexive triplets: "fast, reliable, and secure", "clear, concise, and actionable". Use three only when there are three real things. If one item could go without loss, cut it.
- **Elegant variation.** Cycling synonyms to avoid repeating a name: the hero, the protagonist, the young warrior. Repeat the plain name or "she".
- **False ranges.** "From ancient rituals to modern festivals" with nothing actually between the ends.
- **Hedging preambles and stacked qualifiers.** "It's worth noting that", "generally speaking", "it's important to remember", "this may suggest". Check that the claim is true, then state it plainly.
- **Essay connectors.** Moreover, furthermore, additionally, on the other hand, ultimately, in today's fast-paced world. Just say the next thing.
- **Balanced, noncommittal clauses.** "While X is true, Y is also important." Commit to a view.
- **Passive voice that hides who acted.** Name the agent.
- **Abstract nouns everywhere.** Lots of "-tion" and "-ment" nouns and no names, numbers, or scenes. Put in the people and the things.

## 3. Style and formatting

- **Title Case Headings.** Use sentence case.
- **Bold everywhere,** "key takeaways" style.
- **Inline-header lists:** a bold label, a colon, and a sentence, repeated. Use prose when the points connect.
- **Lists where prose belongs,** and tiny tables that would read better as a sentence.
- **Emoji** in headings or bullets.
- **Em dash overuse,** especially in punchy, salesy writing. Prefer commas, colons, parentheses, or periods. One editing team caps it at two per 500 words.
- **Even rhythm.** Paragraphs of the same size and sentences of the same length. Human writing speeds up, slows down, and changes register. Vary it on purpose.
- **Smooth, uniform tone.** Steady politeness with no abrupt feeling and no edges. Let tone shift with the content.
- **Summary closers.** "In summary", "Overall", "In conclusion", "Ultimately", or a vague forward-looking last line. Stop when the content stops.

## 4. Talking to the user by mistake

Chatbot habits that leak into finished text:

- Subject lines at the top, "Certainly!", "Great question", "I hope this helps", "Let me know if you'd like...", "Would you like me to...".
- Knowledge-cutoff disclaimers and notes about the writer's limits.
- Guessing to fill gaps: "while not widely documented, it is likely that...".
- Unfilled placeholders: [Name], INSERT_URL, dates like 2025-xx-xx, "add more once sources are found".
- Mentions of the instructions, the platform, or its rules inside the content itself.

## 5. Markup and citations (for documents and web copy)

- Markdown symbols showing up where the medium doesn't render them, or mixed into another markup.
- Leftover tool artifacts: citation tokens like "turn0search0", "contentReference", "oaicite", "[web:1]", "[attached_file:1]", stray JSON or XML tags, "utm_source" tracking in links.
- Citations that don't hold up: dead links, invalid DOIs or ISBNs, impossible access dates, sources that don't say what's claimed, book citations with no page, references defined but never used.
- Categories, templates, or links that don't exist.

Never invent a source. If you can't verify something, say less.

## 6. Fiction and narration

Research comparing model fiction with human writing found some phrases appear hundreds to thousands of times more often in model output. The worst offenders:

- **Stock body language:** heart hammering against ribs, breath they didn't know they were holding, voice barely above a whisper, a smile playing on lips, eyes never leaving, jaw tightening, knuckles whitening, shivers down the spine, a lump in the throat, took a deep breath.
- **Overused verbs:** flickered, shimmered, murmured, muttered, whispered, nodded, leaned, grinned, gestured, hesitated, stammered.
- **Stock atmosphere:** the air thick with the scent of, casting long shadows, a profound sense of, an unspoken understanding, something shifted, the weight of the moment, a tapestry of.
- **Stock names:** model favorites such as Elara, Kael, Lyra, Aria, Kira, Mara, Elena Voss, Marcus Chen, Aris Thorne, Lena Petrova, Amara Okafor. Pick names from the world's own culture and sound.
- **Habits:** explaining a feeling after showing it, ending every paragraph or scene on a tidy reflective line, characters who all speak in the same polished register, "Somewhere, a dog barked" filler, and the reveal-then-summarize scene shape.

Instead:

- Give one odd, concrete detail rather than three adjectives.
- Let characters speak in their own rhythm, with fragments, interruptions, and wrong words.
- Trust the reader: no moral at the end, no recap of what a scene meant.
- Use a cliché only when a character would actually say it, and let them sound like themselves saying it.

## Workflow

1. **Before writing,** decide who's talking and what specific thing each paragraph must say. Gather the concrete details: names, numbers, objects, places.
2. **Write.** Keep sections 1 to 3 and 6 in mind, but don't stall on them.
3. **Run a separate pass,** as if someone else wrote it:
   - Mark clusters of patterns, not single hits.
   - For each cluster, ask what the sentence is actually trying to say. Write that, or cut it.
   - Read it aloud. Rewrite anything that sounds like a press release, a TV ad, or a school essay.
   - Check rhythm: vary sentence and paragraph length.
   - Check the ending: does it stop when the content stops?
4. **Check for voice.** Is there a point of view, specific detail, and a human edge? Clean but empty is still a failure.

## Quick reference

| Pattern | Do instead |
|---|---|
| "stands as a testament to" | Say what it did |
| "..., highlighting the importance of X" | Cut it, or give the concrete result |
| "It's not X, it's Y" | State Y |
| "serves as" | "is" |
| Three adjectives | The one that matters |
| "Experts say" | A named source, or nothing |
| "Moreover," | Start with the point |
| "In conclusion" / "Ultimately" | Stop |
| "Her heart hammered against her ribs" | What she does with her hands |
| "Elara" | A name from this world |
| "I hope this helps!" | Nothing |
