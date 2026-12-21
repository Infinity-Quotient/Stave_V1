# Stave V1

A text adventure in a world run by a System. You type what you do, and the story answers. You grow stronger by the System's rules, and nothing about where it goes is fixed.

The name comes from the old Norse and English word for fate: the threads the Norns spin under the world tree. Your choices are threads too. The story has a plan for you, and you will tear it up.

# Starting a book

Press **Open a new book**, or pick a starting point from the list. You'll answer a few questions, each on its own card:

- **The world.** Pick a starting point and change any word of it, write your own, or let the story invent one.
- **How power works.** Levels and classes, ranks, cultivation realms, quiet levels you only learn about in your sleep, or the story's choice.
- **Cost per turn.** Lean, Balanced, or Rich (below).
- **Death.** Final ends the story. Setback brings you back at a cost. You choose once, and it can't be changed.
- **Who else is out there.** Alone at first (the default), alone, or people from the start.
- **Extras.** Dao, professions, earned resistances, sponsors, and secret records. All optional.
- **Who you are.** A name, and what you were before all this.

# Playing

Write what you do, the way you'd say it, and press Enter. Anything goes: "hide under the stairs", "check the body for a key", "ask her about the scar".

- **Do or Say.** Switch to Say to speak out loud. Your words go in quotes for you.
- **Choices.** When there's a real decision, options appear under the story. Big ones, like a class, open as a card. You can always type your own answer instead.
- **Commands.** /status, /inventory, /map, and /quests answer without time passing. /ooc asks the narrator something outside the story.
- **Your place is saved after every turn.** Come back any time from Bookmarks.

# How the story works

There is a plan, and you can't see it. Before the first page, the narrator writes down:

- what's really going on in this world, and who is behind it
- the acts ahead, each ending in something big
- trouble building offscreen. It grows when you waste time, make noise, or ignore a warning
- every person who matters: what they want, what they're hiding, and how they feel about you

When you do something the plan didn't expect, the plan changes to follow you. Some rules always hold:

- **No plan works perfectly.** A good plan mostly works, but something always goes sideways. The better you prepare, the smaller the problem, but it never goes away.
- **Danger warns you first.** Tracks, a smell, a road that's too quiet. Scout, set traps, rest, bring friends, and keep an exit. Careless players get ambushed.
- **People are real.** Most are honest. Friends are earned, and you can lose them. Some will turn on you, and there will be signs first.
- **Factions remember.** Towns, guilds, sects, and gangs track what you've done. Standing changes prices, who talks to you, what quests you get, and whether someone comes hunting you.
- **Consequences stay.** No take-backs.

# Fights

Attacking anything that can fight back opens the fight screen. Fights differ: one enemy or six, different kinds, darkness or fire or cramped tunnels, holding out for a set time or keeping someone alive, an ambush, and help arriving on either side.

- **Read them.** Each enemy repeats its moves in a set order. At first you get a guess at its next move. After you've seen a full loop, you know what's coming.
- **Answer the right way.** Dodge heavy blows and the big wind-up attack. Guard quick strikes and venom. Punish feints. Break braces and wind-ups with heavy hits or stuns. Your guard or dodge covers you against every enemy at once, so pick the threat that matters most.
- **Spend wisely.** Most moves cost stamina, and you get 1 back each turn. Spells cost mana, which returns slowly. Good counters earn momentum, and 3 momentum buys a finishing blow.
- **Three kinds of moves.** Basic moves (strike, power attack, guard, dodge, catch your breath) are always there. Specialty moves and spells come from your character, and they appear and grow as the story gives them to you. Some hit every enemy, and some burn, bleed, or poison over time.
- **Improvise.** Describe something only you would try, like "kick the lantern into the spilled oil". The System judges what it does. If it was clever, it might become a real skill.
- **Keys.** 1 to 9 pick a move. The left and right arrows change your target.

You get a grade from S to F, and the story picks up from what happened. If you'd rather skip a fight, press **Let the story decide**, or turn fights off from the menu.

# The side panel

| Tab | What's there |
|---|---|
| Status | Your condition, faction standing, everything the System tracks, and your fighting moves |
| Journal | Quests, people you've met, odd things you've noticed, and your own notes (only you see these) |
| Spoilers | Hidden things, folded shut, and the story plan. Opening it ruins the surprises |
| Guide | This page |

# Cost

Every turn is written by Claude as you play and counts against your own Claude plan, like a normal message. Each fight turn is free. Improvising in a fight uses one small request.

| Mode | What it means |
|---|---|
| Lean | Short turns. About half the cost, so you can play the most turns |
| Balanced | Full writing guides on the first page, short forms after. The default |
| Rich | Full guides every turn, longer memory, a stronger model, bigger scenes. Three to four times the cost |

You can change modes any time from the menu.

# The menu

- **Fights:** play them out turn by turn, or let the story decide.
- **Mode:** change the cost per turn.
- **Restart the game:** the same setup from page one, or a new setup.
- **Back to the bookmarks:** your place is kept.

# Saves and privacy

Your games are saved in this browser, and in your private Claude storage when you're signed in. Nobody else can see them. Your journal notes stay on your side and are never sent to the narrator.

# Original worlds

Every world is made fresh. The narrator doesn't use characters, places, or names from existing books, games, or shows. Gods and figures from old mythology can appear as themselves.

# For developers

## Files

| File | What it does |
|---|---|
| `index.html` | Page layout and all styles |
| `app.js` | Setup, the narrator prompt, turns, saves, the story plan, journal, standing, and the side panel |
| `combat.js` | The turn-based fight engine and fight screen |
| `refs/guide.md` | This guide, shown in the game's Guide tab and its How to play page |
| `refs/director.md` | Story-plan rules for the narrator |
| `refs/rules.md`, `refs/rules-digest.md`, `refs/lean-guide.md` | Full, short, and Lean mode rulebooks |
| `refs/litrpg-writing.md`, `refs/human-writing.md`, `refs/narration-digest.md`, `refs/writing.md` | Writing guides |
| `refs/human-made-web-design.md` | Design guide for status page wording |
| `refs/features.md`, `refs/bloodline-guide.md` | Optional extras and the hidden bloodline |

## Running it

Stave runs as a Claude artifact. The narrator calls Claude through `window.claude.use('sample')`, and saves use `db` and `user`. Publish this folder as an artifact and declare three capabilities: `sample` (writing the story), `db` (private saves), and `user` (whose saves are whose). These are artifact settings, not files: tell Claude to declare them when you ask it to publish the folder.

Outside Claude, the page and saves load but no story is written. To run it elsewhere, replace the `sample(...)` call in `turn()` in `app.js` and in `improvise()` in `combat.js` with calls to your own backend that proxies the Claude API. Never put an API key in the page.

To view it locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Opening it with `file://` can't load `refs/`.
