# FakeFix

**If a web page asks you to fix something, close the page.**

**Live:** https://indocanadian416.github.io/FakeFix/

A free, very simple page that teaches fake "fix" tricks: web pages, emails and calls that show a made-up problem, then give you "easy steps" that let a thief into your computer. You practise on pretend screens, where nothing can go wrong.

**Who it is for:** everyone who does not work in cyber security. Families, students, office staff, small businesses and anyone else who uses a computer. Anyone can be tricked.

There is a 4-lesson short course, 17 tricks grouped by how they make you feel, a quiz, a safety card to copy, and a page for people who already followed the steps. Progress is saved only in your own browser. "Read this to me" uses only voices stored on your device.

## The 17 tricks

| Trick | In plain words | Source |
|---|---|---|
| ClickFix | The fake "I am not a robot" check | [University of Florida](https://it.ufl.edu/security/learn-security/social-engineering/clickfix) |
| FileFix | The fake shared file | [PolySwarm][poly] |
| DocFix | The attachment that will not open | [ANY.RUN][any] |
| ConsentFix | The "paste your web address" trick, or a permission screen that asks you to press Accept | [PolySwarm][poly], [revel8][rev] |
| TerminalFix | The black window trick | [PolySwarm][poly] |
| GlitchFix | The page with scrambled letters | [PolySwarm][poly] |
| CrashFix | The browser that crashes on purpose | [PolySwarm][poly], [CyberDesserts][des] |
| DownloadFix | The download that "failed" (a researchers' demonstration) | [PolySwarm][poly] |
| MeetFix | The video call with no sound | [ANY.RUN][any] |
| PrintFix | The printer problem with a QR code (exact steps can differ) | [revel8][rev] |
| JackFix | The fake update that fills your screen | [PolySwarm][poly] |
| Tech support scam | The scary warning with a phone number | [US Federal Trade Commission](https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams) |
| ClickFix-Compliance | The training you must finish today (exact steps can differ) | [revel8][rev] |
| AI-fix | The AI chat with bad advice | [Huntress](https://www.huntress.com/blog/ai-attack-surface) |
| InstallFix | The copycat install page | [PolySwarm][poly] |
| Mac Script Editor trick | The Mac cleaner with one button | [CyberDesserts][des] |
| ClickFake Interview | The job interview with a broken camera | [CyberDesserts][des] |

New versions appear often, so this list is not complete. PromptFix ([PolySwarm][poly]) and PleaseFix ([Zenity](https://zenity.io/research/pleasefix-vulnerabilities)) target AI assistants, not people, so they get only a short note.

Free reading from SANS: [How criminals use your emotions](https://www.sans.org/newsletters/ouch/cybercriminals-exploit-your-emotions) and the [OUCH! newsletter](https://www.sans.org/newsletters/ouch).

[poly]: https://blog.polyswarm.io/the-evolution-of-clickfix-mapping-the-growing-fix-family
[any]: https://any.run/cybersecurity-blog/click-fix-attacks-eric-parker-analysis/
[des]: https://blog.cyberdesserts.com/what-is-clickfix-social-engineering-attack/
[rev]: https://www.revel8.ai/blog/threat-research-clickfix-attacks-2026

## Use it with a class or team

1. Open the live page on a big screen and read the one rule together.
2. Do the 4-lesson short course. Before each answer, ask: "What would you do? How does this screen make you feel?"
3. Take the quiz as a group.
4. Copy the safety card into a message, or print it. At work, add your own IT contact to it.

It is free to use, with no sign-up. Nobody's answers are sent anywhere.

## Fork and run it

1. Fork this repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In the **Actions** tab, enable workflows, open **Deploy** and choose **Run workflow**.

Your copy is then at `https://<you>.github.io/<repository>/`. There is no build step: to try it on your computer, open `site/index.html`.

## Add a trick

All lesson text is in [`site/assets/content.js`](site/assets/content.js). Copy an existing trick, paste it into the group that matches the feeling it uses, and change the words. The notes at the top of the file explain each field. The page counts the tricks by itself. Then add a row and a source to the table above.

Never include a working command, a real scam address or a real brand's logo.

## Translate it

1. Fork the repository and translate the text in `site/assets/content.js`. Keep the field names, each trick's `name`, and words in braces such as `{n}`.
2. In `site/index.html`, translate the title, description, header, rule and footer, and change `lang="en"` to your language code. "Read this to me" uses it to pick a voice.

## Licence

MIT © 2026 Pratik. The Barlow Semi Condensed font is under the [SIL Open Font License](site/assets/fonts/OFL.txt). Linked articles belong to their publishers.

Created by [Pratik](https://github.com/indocanadian416). Independent, and not connected to or approved by SANS or any other source.
