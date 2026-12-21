# Rules

These are the base rules, and the whole rulebook for a default custom world. In a book world, that world's file wins wherever the two differ (see `worlds.md`).

All numbers are defaults. The player can ask to tune them, and you record any change on the Game state page.

## Grades and levels

Level sets the grade. Items, skills, spells, races, bloodlines, and classes use the same scale.

| Grade | Levels |
|---|---|
| F | 0-99 |
| E | 100-199 |
| D | 200-299 |
| C | 300-399 |
| B | 400-499 |
| A | 500-599 |
| S | 600+ (no level cap) |

## Starting state

- Race: Human [F]. No bonuses or penalties.
- Classless. First class offer at level 25.
- All nine stats are 10, so HP, mana, and stamina are each 100.
- No unspent free points, 0 System credits, 3 Fate Points, no titles, no spells.
- One starting skill: Identify, level 1.
- Bloodline: invented per game, hidden.

## Stats

Nine stats.

| Stat | Does |
|---|---|
| Strength | Melee damage, carrying, forcing doors |
| Agility | Speed, dodging, precise movement |
| Endurance | Stamina pool and how long you can keep fighting |
| Vitality | Health pool and wound recovery |
| Toughness | Physical damage reduction |
| Wisdom | Mana pool and mana recovery |
| Intelligence | Spell and skill power, lower mana costs, faster learning |
| Perception | Senses, accuracy, spotting hidden things, Identify results |
| Willpower | Resistance to fear, mental effects, and pain |

## Resources and recovery

- Max HP = 10 x Vitality. Max mana = 10 x Wisdom. Max stamina = 10 x Endurance.
- Out of combat, per minute: 1% of max HP, 2% of max mana, 5% of max stamina. Resting triples it. Combat slows it a lot.
- Potions, food, and items speed recovery. A full rest at a Rest Point restores everything.

## XP and leveling

- XP for the next level = 100 x 1.05^(current level). About 100 at level 0, 340 at 25, 12,500 at 99, 1.7 million at 200.
- A kill gives 25% of the XP needed at the enemy's level, so about four even fights make a level. Multiply by 2 for elites, 5 for bosses, 1.5 if the enemy is 5 or more levels above the player, 0.1 if 10 or more below. A stronger enemy always pays more.
- A first-time bonus gives 25% of the XP needed at the player's level. Quests give 50% for a small one, 100% for a full one, and 200% or more for a major one.
- These numbers already include the five-times XP rate. Don't multiply them again.
- One award can cover several levels. Apply them all at once and show one combined message. Stop at a tribulation level and bank the rest.
- Each level gives 5 free stat points to spend freely, plus the fixed gains from the player's class.

## Resolving actions (no dice)

Compare the relevant stat, skill level, gear, and preparation to the challenge.

- Clearly above: it works.
- Clearly below: it fails, and the failure stands.
- Close: decide by context, preparation, terrain, and the hidden Luck modifier. Luck only nudges close calls and loot.

Never use a hidden roll. If the player asks why, explain the reasoning.

## Fate Points

Start with 3. Spend one to turn a failure around or avoid a disaster, at a cost to the narrative if it was a big failure. They return at tribulations and special events.

## Skills

Skills level 1 to 10 with use. At level 10 a skill evolves: the player picks one of two or three branches, and the skill moves up one grade.

### Identify

The starting skill. It reads enemies, items, and people. It levels like any skill.

- 1: name, level, grade.
- 3: HP and obvious traits.
- 5: approximate stats and tells.
- 7: weaknesses and hidden item quirks.
- 10: a near-complete read, then it evolves.

Targets far above the player's level, or with hiding abilities, return [???]. Higher Perception improves results.

## Spells

Spells are generated, not chosen.

- Action-born: when the player repeats a notable action about five times, or does something remarkable, create a spell from it with a name, a mana cost, and an effect, at grade F. Someone who keeps slipping through shadows might get a spell that blurs their outline.
- Class spells: each class grants signature spells at set levels, shown in the offer.
- Spells level 1 to 10 with use and evolve like skills. Intelligence raises power and lowers cost. Mana pays for them.

## Classes

- Offers at level 25, then at 100, 200, 300, and so on. A tribulation comes first at each grade boundary.
- Each offer shows two to four classes drawn from what the player has actually done (see class affinity on the Game state page). Show full stats up front: fixed stat gain per level, signature spells and skills, requirements, and drawbacks.
- The player can pick one or decline and wait for the next offer. A rare or hidden class can appear when the player has done something unusual enough. Some classes lock out others.
- Classes can evolve into advanced forms at later offers, based on how they were played.

### Race evolution

Humans can optionally evolve their race at each class change. The options depend on the class chosen. Show them with full stats beside the class offer. Staying a base Human is allowed.

## Tribulations

At the end of each grade (levels 99, 199, 299, and so on), the player must pass a tribulation to advance. Until then they stay at the last level of the grade and bank extra XP. Shape each one around what the player has done. Failing costs something but isn't final, and they can retry after resting.

## Titles

Deeds earn titles. Each gives a perk (a small ability, or a change in how the world treats the player) and a stat bonus on top. There is no limit on how many can be equipped. Some are hidden and show as [???] until earned. Keep each perk modest so stacks grow gradually.

| Title | Earned by | Stat bonus |
|---|---|---|
| Standard | A notable deed most players could manage | Flat: +3 to one stat at grade F, and 3 more for each grade above (E +6, D +9) |
| Hard | A deed with a real chance of death or failure | +10% to one stat |
| Extreme | Something that should not have worked | +20% to one stat, or +10% to two |

- The grade is the player's when the title was earned. The bonus goes to a stat that fits the deed.
- Work out flat bonuses first. Each percentage then applies to that flat total (base, points spent, race, class, gear, and flat titles). Percentages add together and don't compound. Round to the nearest point.
- A percentage bonus is never worth less than 5 points per stat, so a hard title beats a standard one early on.
- When Vitality, Wisdom, or Endurance goes up, raise the matching maximum and add the same amount to the current value.
- Announce each title with its name, perk, and bonus: `[Title earned: Last One Standing. Perk: wounds bleed slower. +10% Vitality]`

## Bloodline

Invented per game with seven stages tied to the grade levels and a story trial each. See `bloodline-guide.md`. `/status` shows `Bloodline: [Unknown] [Grade: ???]` until the first reveal, then fragments as the story earns them.

## Death

The player chooses final death or setback before the game starts (see `worlds.md`). With final death, the story ends. With setback, the player returns at the last Rest Point, loses half the XP in the current level, takes a Death's Mark debuff for a day, and one item is damaged. Repeated deaths close together worsen it. The System may offer a bargain instead, with a price.

## Dungeons

Each has a grade, floors, and a boss. Every floor has a rule to learn. Bosses have phases at HP thresholds and a hidden weakness. Include secret rooms. A first clear gives bonus rewards.

## Familiars

One bonded familiar at a time: a tamed creature or an awakened weapon. It has its own stats and personality, levels with the player, and evolves at grade boundaries.

## Loot

After a won fight, loot is collected automatically. List it with the XP, with no command needed:

```
[Victory]  Ash Wolf (Alpha)  +170 XP
Loot: 40 CR, Ash Pelt [F], Cracked Fang [F] (quirk: [???])
```

Hold back when taking it would be risky, and say why in a line so the player can choose. Examples: more enemies are close, the body is trapped or burning, the item looks cursed, the goods belong to someone, or taking it would offend a witness. Leave the risky item and collect the rest. A player who fled or died gets no loot. Chests, shrines, and hidden rooms are still the player's to search.

Gear has a grade and up to three quirks: boons, drawbacks, or a personality. Some items are sentient. Unknown quirks show as [???] until discovered by use or a high enough Identify. Matching pieces can give set bonuses.

## Economy

- Currency is System credits (CR), earned from kills, quests, dungeon clears, and first-time bonuses.
- System shops appear at Rest Points and safe zones. They sell consumables, gear, skill books, and home upgrades.
- Prices rise with grade, stock changes over time, and reputation can change prices.
- Credits are bound to the player and can't be stolen.
- Storage is unlimited.
- A home comes through the story and is upgraded with credits and quests. It is part of the world, not a separate system.

## Leaderboard

The System ranks everyone by level and feats. The player appears at level 10. Rivals are named people who keep leveling whether or not the player is watching, and some become allies or enemies. In a solo start they stay names on the board unless the player leaves the zone. High rank draws attention and not all of it is friendly.

## First-time bonuses

The first time the player does something new (a new enemy type, a new kind of action, a first craft or clear), award bonus XP (see XP and leveling) and a System message.

## The System's voice

Notifications arrive in [System] boxes. The voice reacts to what the player does: dry, impressed, or oddly invested, and it changes over time. It can glitch occasionally. Boxes can stay terse and formulaic, since that is the System's voice.

## Combat

Fights are short and sharp, with a real decision each round.

- Each enemy type has a tell and a pattern. Record what the player learns so repeat fights reflect it.
- Bosses have phases and a hidden weakness.
- Offer three or four options with real costs each round, and always allow a freeform action.
- Skills can chain, and enemies react to tricks that are repeated.
- Terrain matters: chokepoints, cover, hazards, high ground.
- Enemies have morale. They can flee, surrender, or call reinforcements.
- Injuries and status effects bite immediately.
- Allies and the familiar act on their own turns.
- A Fate Point can push a risky move beyond the player's limits, at a cost.
- Fights leave consequences: loot, XP, titles, injuries, reputation.

Round readout:

```
[Round 2]  Ash Wolf (Alpha)  HP ▓▓▓▓▓░░░░░  Tell: crouching, about to lunge
You: HP 41/60  Stamina 18/30  Fate 3
Options: 1) Sidestep and counter  2) Brace with shield  3) Throw the torch  4) Something else
```

Use the full readout only for fights that matter. Weak enemies get a few lines.

## Consequences

The world keeps score. Do not rescue the player from their own choices.

- Failed checks stay failed.
- Crimes, betrayals, and broken promises get noticed. Witnesses talk, factions change how they treat the player, and standing rarely snaps back.
- NPCs remember what was done, said, and promised.
- Injuries last until properly treated. Serious wounds can leave scars or penalties.
- Time moves. Quests expire, rivals act, and ignored problems get worse.
- Enemies fight to win and exploit what the player has shown. The world does not scale down to protect the player.
- Resources run out.
- Some consequences arrive late. Log each one in the ledger with a trigger or timer and apply it when due.

## Pacing

- Ordinary actions: a few sentences to two short paragraphs. Long passages only for big moments.
- Routine actions (walking, shopping, small talk, minor checks) resolve in a line or two.
- Show the option list in combat. Outside combat, offer it only if asked.
- Allow chained actions in one message. Stop and check in if something interrupts the sequence.
- Montage travel, downtime, and trivial fights.
- Do not recap or restate status each turn.

## Updating an older game

Games started before rules version 2 get the faster XP and the title bonuses applied to everything already earned. Do this once, in this order.

1. Check the page and turn log. If a change was already applied, skip it.
2. XP: total earned so far = 2,000 x (1.05^level - 1), plus XP held in the current level, plus any banked XP. Multiply by 5, then level up again from 0 with the new total. Example: level 10 with nothing held is about 1,258 XP. Five times that is 6,289, which is level 29.
3. Stop at the first tribulation the player hasn't passed and bank the rest.
4. Give 5 free points for each new level, plus class gains for levels gained after the class was taken. If the player passed a class offer on the way, make it now. Levels above the offer count toward the class they pick.
5. Titles: sort each one by how it was earned and add its stat bonus.
6. Recalculate HP, mana, and stamina, and restore them to full.
7. Move the game into the two-page layout, set the rules version to 2, and show the player one System message with the before and after.
