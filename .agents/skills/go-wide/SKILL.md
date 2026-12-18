---
name: go-wide
description: Turns one screen, component or moment of your app into many different answers to the same problem, so you choose a direction before you polish one. First names what's ordinary about yours, then lists 5 to 10 ideas in words, each one a moment you can picture, and recommends five. Then sketches the ones you choose (an HTML page, Claude Design, or a native prototype), checks they work, and compares each with yours in a Before / After / Why table. Ideas can differ in look, motion, sound, haptics, words, voice or the rules for when things happen, and borrow one move at a time from your bookmarks or real life, never copying a reference. Works from a screenshot or the screen in code, on iOS, Android or the web, and saves your pick for /go-deep, which is coming next. Use when you want options before you choose, like starting a main screen, stuck on one idea, or ready to rethink a screen that feels ordinary. Once a direction is chosen, use /go-deep instead. From lesson 2.2 of The Weekend Project.
---

# go-wide

Before you commit to how something looks and feels, see several answers to the same problem. Some can be a radical rethink. Others can keep the same idea in a different layout.

Made alongside The Weekend Project (https://theweekendproject.club), my course on designing and shipping a delightful app with AI. It's the skill for lesson 2.2. Raufan learned going wide and going deep from Josh Puckett's Interface Craft course (https://www.interfacecraft.dev/). The ideas table follows the style of Emil Kowalski's skills (https://aiforui.dev). It pairs with /go-deep, which is coming next: go wide to find the concept, then go deep to make it delightful.

## What it does

- Names the job of your screen, what you love about your version, what it already does, what's ordinary about it, and how it should feel, giving its best read instead of stopping to ask
- Turns your bookmarks, real life, home and the moment around the screen into one move each to borrow
- Lists 5 to 10 ideas in words, each a moment you can picture, across four kinds: same idea in a new layout, a different answer, a borrowed move, and a radical rethink
- Recommends five, each with the question its sketch will answer, and lets you choose which to sketch
- Asks how to sketch them (HTML, Claude Design or native), with the pros and cons of each
- Checks each sketch works, then explains it against yours, in a Before / After / Why table
- Suggests one combination, waits for your pick, carries over what survives from the rest, and hands off to /go-deep

Ideas in words come first because they're fast and cheap. You only spend time and tokens on the ones you want to see.

## When to use it

- Your main screen runs (lesson 2.1), and you haven't locked in how it looks yet (lesson 2.2)
- A screen works, and still feels ordinary
- One moment deserves more thought: a win, an empty state, an unboxing, an error
- You're stuck on your first idea

## Example prompts

- /go-wide the home screen (with a screenshot attached)
- /go-wide HomeView.swift, with these three bookmarks
- /go-wide the moment you finish a habit
- /go-wide the app icon, ideas only
- /go-wide review my four sketches (with your sketches attached)

## Ground rules

1. **It recommends, you decide.** The skill lists ideas, recommends some, and explains why. You choose what gets sketched and which one wins.
2. **Yours stays on the table.** Your design is shown as "Yours" next to every sketch, and graded by the same bar. Parts of it often survive into the pick.
3. **Same problem, different answers.** Four colourways of one layout aren't going wide. Each idea answers the screen's one job in its own way.
4. **Wider than the UI.** An idea can differ in how it moves, how it sounds, how it feels in the hand, what it says, who's speaking, or when things happen. Horizon's scrubber and the sun arc were different answers because of how you touch them.
5. **Borrow one thing.** From any reference, take one move: a motion, a button style, how a small layout fits together, a sound. Never its layout and look together, its colours, its illustration or its signature moment. Every borrowed move names where it came from.
6. **Sketches, on purpose.** Real content, your own type and colours, and the one interaction or sound the idea depends on. No polish, and no changes to the app's own screens. The real build and the polish are /go-deep's job.
7. **Read first.** `context.md`, `voiceandtone.md`, and `design/<screen>.md` if they exist. If they don't, read the project's `CLAUDE.md`, `AGENTS.md` or `README`. A brand, colour, font or copy rule named there stays.
8. **Work out the platform** from the code (SwiftUI or UIKit, Jetpack Compose, HTML/CSS, React, Flutter) and use that platform's own patterns.
9. **No new facts or words slip in.** Sketches often need copy the person never wrote. List every new line for them to approve, and flag any fact to check: a number, a date, an app that may not be live yet.

## How to run

### 1. Understand

Read the screen's code or screenshot and the files above. In code, read what it does too, not only how it looks: its gestures, animations, sounds and hidden details. Then write six short lines:

- **The job:** what someone comes to this screen to do, and when. Horizon's main screen: see the weather and the day's prayer times together.
- **What you love about yours:** the part to protect. If they haven't said, give your best read and ask them to correct it.
- **It already does:** what happens when you touch, hover or wait: a gesture, a sound, an easter egg. So no idea repeats what's already there. From a screenshot you can't see this, so write your read and ask them to correct it.
- **What's ordinary about it:** the parts it shares with most screens of its kind. The layout everyone uses, the look that's in fashion right now, the line every competitor writes. Name two or three plainly. The ideas aim away from these. In the example below: a clock over a list of five times, like most prayer apps.
- **Who it's for:** the people who use this screen, not the person asking. Design it for how they think and behave (lesson 2.1).
- **How it should feel:** one or two words, in the person's terms: playful, trustworthy, like a paper notebook. Take them from what they said or from `context.md`. If neither says, give your read. Every idea is checked against these words, so the list follows their taste, not yours.

Don't stop to ask. Where you had to guess (what it does from a screenshot, what they love, how it should feel), say "My read" on that line and carry on. The person corrects you in their reply, and the ideas still arrive this turn. Only when the job itself is unclear, ask that one question and wait.

### 2. Feed

Gather the moves the ideas can borrow, from these sources:

- **Their bookmarks.** Use any they've shared, three to five from their bank (lesson 0.3). For each, write the one thing worth borrowing as a specific note, like "the card tilts toward your thumb as you scroll". "Nice animation" is too vague to reuse.
- **Real life** (lesson 2.4). An object or moment people already know that does the same job. A fogged train window became Horizon's wipe-the-glass. A robot vacuum that scans a room and gets stuck became RoboDust. A parcel at the door became Clacky's unboxing.
- **Home.** Their own culture. The batik on Arsip's membership card is from Indonesia.
- **Other categories.** A weather app's hour scrubber became the way you drag Horizon's sun.
- **The moment around it.** Where people come from just before this screen, where they go next, and when they meet it: on the train at 7:00, half asleep, or on a Saturday with time to spare. Horizon's sky changes with the real hour because people open it at every prayer time, day and night.

With no bookmarks, feed from real life, the moment around it and other categories, described in words. Never pull up a specific app's screen as the thing to rebuild. Don't stop to ask for bookmarks: say they can share some for a second round.

### 3. Ideas, in words

List 5 to 10 ideas: up to 10 for a main screen, about 5 for a small part like a button or one moment. Every idea gets a short name of two or three words, and a one-line **moment**: a scene someone could picture, told from the person using it. "You open it at Maghrib and the sky outside the window is the sky on screen" inspires more than "a sky background that matches the time".

Cover all four kinds:

| Kind | What it is | Like Horizon's sketches (2.2) |
|---|---|---|
| **Same idea, new layout** | Keeps the core idea of yours, arranged differently | The rail: every prayer on one vertical line, with the current time marked on it |
| **A different answer** | Solves the same job another way | The sentence: the day written out, “Maghrib now. Isha at 18:08” |
| **Borrowed** | Built around one move from the feed | The scrubber: drag through the day and the sky follows |
| **Radical** | Rethinks what the screen is | The sun arc: the sun itself is the handle |

Then spread them, so the list is wide and not just long:

- **At least one of each kind.**
- **One main layer each.** Every idea changes mainly one of /go-deep's layers: look (layout, type, colour), motion (including how it answers touch), sound, haptics, words (including voice: who's speaking, like a friend, a past user or your future self) or rules (when it happens, how often). Use at least four different layers across the list, and give at least a third of the ideas a main layer other than look.
- **One idea drops the signature.** At least one idea leaves out the screen's signature element entirely: the mascot, the hero image, the brand motif. Otherwise every idea is a new arrangement of the same parts. It's always among the five you recommend, even when you'd rather not: seeing the screen without its signature shows how much the signature is doing.
- **Aim away from ordinary.** Every item named under "What's ordinary about it" is changed by at least one idea.

Before listing an idea, check it. Drop it or rework it if it fails:

- Could it pass for another kind of app? Horizon's First Light icon looked like Earth from orbit, so it could pass for a space or weather app.
- Is it the category's cliché? The Medallion icon used the generic eight-point star.
- Is it an AI-default look: cream and terracotta, indigo and slate, purple-to-blue gradients, everything in rounded white cards, the unstyled component kit? The free tidy-ui skill lists more (`npx skills@latest add muhraufan/skills --skill tidy-ui`).
- Does it still work small and at a glance? The Medallion's sun disappeared at small sizes.
- Did it take more than one thing from a single reference?
- Does it just repeat what the screen already does?

Show the list as a short table (number, idea, kind, main layer, the moment), so it reads on a phone. Then **recommend five**, at least one of each kind (fewer when you listed five or six). Under each recommended idea, three short lines:

- **Why:** what it could do for the screen, with the delight items it would move.
- **The sketch answers:** the one question seeing it will settle. "Does drawing on a phone feel good, or does it get in the way of scrolling?" The pick is then a verdict, and /go-deep starts from a finding.
- **Watch out:** the honest risk, and what it borrowed and from where.
- **Needs words:** add this line when the idea only works with a lot of new copy or content (nine new lines, a quote per row). Say so, because the sketch will then be judged on your writing as much as on the idea.

Use the ideas template below. End with: "Which ones should I sketch? Pick any, or say 'your five'." Then wait.

### 4. Choose how to sketch

On the web, HTML is the native medium: say you'll sketch in HTML, and only ask if they'd rather use Claude Design to share. On iOS and Android, ask with this table, and recommend one:

| | HTML sketch page | Claude Design | Native prototype |
|---|---|---|---|
| **What it is** | One page with a phone frame per idea, plus Yours, side by side | The ideas as designs on a Claude Design canvas | Each idea as a SwiftUI `#Preview`, a Compose `@Preview`, or a build on the phone |
| **Good** | Fastest and cheapest. Works with any AI tool and any platform. Taps, drags, motion and sound all work. Opens on your phone from a local address | Everything in view on one canvas. A link you can open anywhere and share for feedback | The truest feel: real fonts, materials, gestures and haptics |
| **Watch out** | Native parts (Liquid Glass, system sheets) are drawn stand-ins. No haptics on an iPhone. Needs a local server to open on the phone | Only if you use Claude and have Claude Design. Not in Codex or Cursor. Check how much motion and sound it runs before you rely on it | Slowest, and costs the most. Needs Xcode or Android Studio, and can break the build. Best for one or two ideas, never all |

How to recommend:
- **HTML** by default.
- **Native** for the one or two ideas whose whole point is a native feel (a material, a real haptic, the camera). The rest can stay HTML.
- **Claude Design** when the person already uses it and wants to share the ideas with someone.

Say how long it takes: sketching takes several times longer than the ideas did, so they know it isn't stuck. Then wait for their answer.

### 5. Sketch the chosen ones

For every option:
- **Close to the real app:** the real content and the app's own colours, fonts, spacing and corner radii, read from its code or screenshot. Yours sits first, as it is.
- **The idea works, the rest doesn't need to:** the one interaction, motion or sound the idea depends on is real. Everything else can be static.
- **Show the idea, not your copywriting:** when an idea needs new words for every row, write two or three properly and mark the rest as stand-ins (a lighter, striped label is enough). The person judges the idea, then writes the rest in their own voice.
- Handle reduced motion, even in a sketch.
- **Leave the app alone:** never change the app's own screens. The pick gets built for real in /go-deep, as A.

**HTML sketch page:**
- Start from `sketch-page.html` in this skill's folder, so every run looks and works the same. Copy it to `design/<screen>/go-wide.html`, then fill in three parts and leave the page shell alone:
  - **The manifest** (`script#go-wide-data`): the app, the screen, the platform, and one entry per sketch, Yours first, with the fields from the ideas table (number, name, kind, main layer, a one-line note, what to try, the question it answers). Use a screenshot for Yours (`"image"`), or rebuild it as a sketch when the person gave code.
  - **`template#shared`:** the app's fonts, colour tokens and base styles, in light and dark, plus anything every sketch uses (a nav bar, icons, sounds), written once. A script that builds parts of the page runs on `DOMContentLoaded`. If the app has its own dark-mode switch, drive it from `gw.theme`.
  - **One `<template id="sketch-<id>">` per sketch**, with its own markup, `<style>` and `<script>`. Replace the example sketches.
- The shell already handles the rest: a phone, browser or canvas frame per sketch, side by side on a computer and swiped on a phone, open big on tap, Light and Dark, a Phone / Desktop width switch for web screens, a sound switch, a reduce-motion switch, errors and missing files, and a pick bar that copies the person's pick and their one line back to you.
- Each sketch runs in its own frame. Style both themes from `html[data-theme]`, and shorten or skip motion when `html[data-motion="reduced"]`.
- **Live mode, for small changes to a web screen that already runs.** When every idea is a tweak to the real screen (a header, a button, the order of a few parts), add `"live": "/path"` to the manifest. Yours becomes the real page as it is today ("Now"), and each sketch with `"base": "live"` adds only its own `<style>` and `<script>` to it, so nothing is redrawn and nothing in the app changes. The page must be served from the app's own server, so put it in a folder the app serves but never deploys, and tell the person where it is. Radical ideas still get drawn sketches; one page can mix both.
- On the web, the page shows a Desktop row and a Phone row at once, each frame at true size and scaled down, so the ideas compare at the same width.
- For an iOS app, use the system font stack (`-apple-system`), so Safari shows SF Pro. Match a native component with a drawn stand-in, and note where the real one will differ. For a web screen, use its own fonts and styles, with `"frame": "browser"` (the default on the web). For a section of a page, like a hero, set `"height": "auto"` so the frame fits the section.
- Sound through `gw.tone()` or `gw.audio()`, only after a tap. Mark the sketch `"sound": true` so the sound switch shows.
- For an app, a web page can't play haptics on an iPhone, so call `gw.haptic("light")` where a haptic would go: the frame pulses and names what it would feel like. A web screen has no haptics to show.
- Words marked as stand-ins ("Needs words") get the `standin` class, and the sketch gets `"standIns": true`.
- Give the command to serve the folder and the address to open on a phone on the same Wi-Fi, plus the file path for the computer.

**Claude Design:** one design per chosen idea, plus Yours, named the same as in the table, with the one-line note on each. Share the link.

**Native prototype:** each idea as its own preview, in its own file next to the screen, kept out of the app's flow. Build to the phone only when the person asks. Never wire them into the app.

**Check before you show them.** Try every sketch yourself before the report: open it at phone and desktop width (or on the simulator), in light and dark, and do the one interaction each idea depends on. Look for errors in the console or build log, and for sound that should play. On the HTML page, `goWide.status()` in the console lists every sketch, whether it loaded, and its errors, including a missing template or screenshot. Fix what you find. In the report, say what you checked and what you couldn't.

Then tell them to try them on their phone: you'll feel what a still frame can't show (lesson 2.1).

### 6. Explain

Keep it short: the person reads this on a phone, between trying the sketches. Use the sketch report template below. Each sketch gets four things:

- **The idea** in one line, with what it borrowed in brackets if anything;
- **Gets right / falls short,** one line each;
- **a Before / After / Why table** against Yours, at most three rows;
- **the delight check,** items 1 to 4 and 8, plus "My read": your guess at the answer to its sketch question. You can't feel a sketch in the hand, so it's a guess, and the person's pick is the verdict.

Yours gets its own delight check, by the same bar, and one line on what it does better than all the sketches. Give the evidence behind each delight mark only if they ask.

Then:
- **New words and facts.** List every line of copy the sketches added, and any fact to check.
- **One combination.** Suggest the one pairing you'd try, like "the rail's layout with the sun arc's drag", and why. People rarely think to combine, and the pick often comes from it.

### 7. Pick

Ask: "Which one? Write one line on why." Then wait.

They can combine, like "the rail's layout with the sun arc's drag". That becomes the pick. If they ask for your view, give it with reasons.

### 8. Carry over and hand off

1. **None of them lost completely.** List what from the others can live on in the pick, including ideas that were listed but never sketched. In Horizon, the sun arc grew out of the scrubber, the rail came back as the forecast rail, and the sentence came back as the line under the clock.
2. **Keep the sketches.** They're the record of what you tried. If a native prototype was made, ask before removing the ones that weren't picked.
3. **Write it down** in `design/<screen>.md`, with the template below.
4. **Hand off:** "Your pick and notes are saved in `design/<screen>.md`. Next: /go-deep, which builds the version you picked in your app. It's coming soon, so keep this file."

### Options

- `ideas only`: stop after the ideas table. Nothing gets sketched.
- `html`, `design` or `native`: choose how to sketch up front, and skip that question.
- `review my sketches`: the person attaches their own sketches. Check the spread: are they really different answers, across different layers, and is one radical? Give each its note, then list ideas only for the kinds and layers that are missing.
- A number, like `/go-wide the home screen, 6 ideas`: list that many.

---

## The delight check

Mark each item **yes**, **almost** or **not yet**, with the evidence. /go-deep uses the same eight.

1. **It does its job first.** The screen's one job gets easier, and nothing gets in its way.
2. **It has a real idea.** You can say it in one line, and it comes from what the app is about. Horizon's Plaque icon was the only draft with one: looking out of a window, which is the whole product.
3. **Only your app could have it.** No category cliché, no AI-default look, and it couldn't pass for another kind of app.
4. **People already know how it feels.** It borrows from real life or home, so the delight is instant.
5. **It answers the hand.** It follows the finger, can be caught mid-motion, and its sounds and haptics land at the right moment.
6. **It rewards a close look.** A detail people find later, like the single evening star in Horizon's icon.
7. **It holds up everywhere.** Small sizes, light and dark, every state, reduced motion, sound off, and the real phone.
8. **Someone would tell a friend.** It has, or could grow, a signature detail (lesson 4.6).

go-wide marks items 1 to 4 and 8 on sketches, because a sketch can't be judged on finish yet. In the ideas, "Why" names the items an idea would move.

Grade honestly, and grade Yours too, by the same bar:
- Yours gets a delight check like every sketch. The person's own work is never left ungraded next to yours.
- A sketch can't earn a yes on item 8. Nobody has told a friend about a sketch, so the best it gets is "almost".
- You made the ideas, so you'll want to like them. If every sketch beats Yours on every item, look again, and say what Yours does better.

---

## Ideas template

A made-up example on Horizon's main screen. The first four ideas are Raufan's sketches from lesson 2.2; the rest are invented for the example.

```
**Going wide: Home screen** (SwiftUI)

The job: see today's prayer times and the weather together, at a glance.
What you love about yours: the big clock. (My read. Correct me if it's something else.)
It already does: the clock rolls its digits each minute; nothing else moves.
What's ordinary about it: a clock over a list of five times, like most prayer apps; a stock weather icon.
Who it's for: people checking the next prayer between other things, often for two seconds.
How it should feel: like looking out of a window. (My read.)
Fed by: your bookmark of a weather app's hour scrubber; the sky itself; opening it at every prayer time, day and night.

| # | Idea | Kind | Main layer | The moment |
|---|---|---|---|---|
| 1 | The rail | Same idea, new layout | Look | You glance down and see the whole day as one line, with now marked on it |
| 2 | The sentence | A different answer | Words | You open it and it tells you, like a friend would: "Maghrib now. Isha at 18:08" |
| 3 | The scrubber | Borrowed | Motion | You drag through the day and the sky follows your thumb |
| 4 | The sun arc | Radical | Motion | You hold the sun itself and move it along its arc to see when Asr comes |
| 5 | Bare times | Radical | Look | No sky at all: five times in big type on plain paper, and the next one is the only thing in ink |
| 6 | … | … | … | … |

My five: 4, 3, 2, 1 and 5 (5 drops the sky, Horizon's signature).

**4, the sun arc**
- Why: the most "only this app" of the list (2, 3, 8).
- The sketch answers: can people read exact times when the sun is the handle?
- Watch out: needs a fallback for exact times. Borrowed from the sky itself.

**3, the scrubber**
- Why: time you can touch (4, 5).
- The sketch answers: …
- Watch out: could pass for a weather app. Borrowed from your weather-app bookmark.

…

Which ones should I sketch? Pick any, or say "your five".
```

## Sketch report template

```
**Going wide: Home screen** · 3 sketches (HTML)
Checked: phone and desktop width, light and dark, each sketch's interaction. Not checked: sound on a real iPhone.

### Yours
Big clock, a list of the five prayers below it. Clear, and a timetable.
Delight check: 1 yes · 2 not yet · 3 not yet · 4 not yet · 8 not yet
Does better than all three: you read the next prayer in under a second.

### The rail · Same idea, new layout
The idea: every prayer on one vertical line, with now marked on it.
Gets right: the whole day at a glance. Falls short: it's still a timetable, just drawn.

| Yours | The rail | Why |
|---|---|---|
| Prayers as a list of rows | Prayers as stops on one line | Shows the gaps between prayers, so the day has a shape |
| Next prayer in bold | A marker for now on the line | You see how far away it is, without reading |

Delight check: 1 yes · 2 almost · 3 almost · 4 not yet · 8 not yet
My read, before you try it: the gaps between prayers read at a glance. Your thumb decides.

### … (same shape for each)

---
New words to approve: "…" (stand-ins marked on the page). Facts to check: …
One combination I'd try: the rail's layout with the sun arc's drag, because …

Try them on your phone: <the local address>. On this computer: design/home/go-wide.html
Which one? Write one line on why.
```

## Notes file template

`design/<screen>.md`. /go-deep adds its own section below this one.

```
# Home screen

## Going wide (25 Nov)
The job: …
What was ordinary: …
Ideas: 1 The rail · 2 The sentence · 3 The scrubber · 4 The sun arc · 5 …
Sketched: Yours · 4 · 3 · 1 (HTML)
What the person found on the phone: the sun arc reads exact times only with a label under it; …
Picked: The sun arc. Why, in your words: "…"
Carried over: the rail → the forecast rail; the sentence → the line under the clock
Borrowed: drag through the day, from a weather app's hour scrubber (my bookmark)
```

## Credits

Going wide and going deep come from Josh Puckett's Interface Craft course (https://www.interfacecraft.dev/), as Raufan teaches them in The Weekend Project, lessons 2.2 and 2.3. The ideas table follows Emil Kowalski's skills (https://aiforui.dev). The examples are Raufan's own apps: Horizon, Arsip, Clacky and RoboDust.
