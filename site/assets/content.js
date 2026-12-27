/* Every word of the lessons, quiz and card. Edit or translate this file; app.js only draws it.
   Plain text only: HTML is shown as typed. Never add a working command. Use only .example addresses.
   {n}, {done}, {name} and {score} are filled in by the page: keep them in a translation.
   Trick fields:
   name     expert name (also used to save progress, so do not translate it)
   icon     one of the icons in app.js
   course   true if it is part of the short course
   title    plain name            story    what happens to the person
   address  shown in the pretend address bar
   screen   "blue" or "scrambled" for a different look (optional)
   heading, lead, steps, button   the words on the pretend screen
   happens  what the steps really do
   like     an everyday comparison     clue     how to spot it
   instead  what to do instead         note     anything not certain (optional) */
const CONTENT = {
rule: "If a web page asks you to fix something, close the page.",
intro: "Thieves show a fake problem and give you easy steps to “fix” it. The steps let them into your computer. Practise here, where nothing can go wrong.",

groups: [
{title: "It says “prove it” or “sign in”", feeling: "You just want to get past it.", tricks: [
{name: "ClickFix", icon: "click", course: true, title: "The fake “I am not a robot” check",
 story: "Rosa wants a recipe for Sunday lunch. This appears first.", address: "tasty-recipes.example",
 heading: "Prove you are human", steps: ["Hold the Windows key and press R", "Hold Ctrl and press V", "Press Enter"], button: "Do the 3 steps",
 happens: ["The page secretly copies a hidden instruction for you.", "The key presses paste it into your computer and run it.", "A password thief is installed. You see nothing unusual."],
 like: "A stranger says, “Prove you live here. Unlock your own front door for me.”",
 clue: "A real robot check stays on the page. You tick a box or pick pictures. It never needs your keyboard shortcuts.",
 instead: "Close the page and find the recipe somewhere else."},
{name: "FileFix", icon: "file", title: "The fake shared file",
 story: "Tom gets an email saying a neighbour shared a document.", address: "shared-papers.example",
 heading: "Your document is ready", lead: "To open it:", steps: ["Copy the file location below", "Open your folders window", "Paste it in the bar at the top and press Enter"], button: "Copy and paste it",
 happens: ["What you copied is not a file location at all.", "The bar at the top of your folders can also run instructions.", "It runs the thief's instruction."],
 like: "Someone hands you a sealed note and says, “Just put this in your filing cabinet.” The note is an order to open the safe.",
 clue: "A real shared file opens when you click it. You never need to paste its location into your folders.",
 instead: "Phone or message the person and ask if they really sent it."},
{name: "DocFix", icon: "doc", title: "The attachment that will not open",
 story: "Arthur gets an email with an invoice attached. He opens it.", address: "invoice (email attachment)",
 heading: "This document cannot be displayed", lead: "To see it:", steps: ["Press the “How to fix” button", "Hold the Windows key and press R", "Paste, then press Enter"], button: "How to fix",
 happens: ["The attachment is really a web page dressed up as a document.", "The error is painted on. There is no document.", "The steps run the thief's instruction."],
 like: "A letter arrives that is blank, except for a note: “To read this, leave your back door open tonight.”",
 clue: "A real document opens, or it does not. It never teaches you a repair.",
 instead: "Delete the email. If you were expecting an invoice, phone the company using a number you already have."},
{name: "ConsentFix", icon: "consent", title: "The “paste your web address” trick",
 story: "Helen signs in to her email on a page, then it asks for one more thing.", address: "secure-viewer.example",
 heading: "Almost done", lead: "To finish signing in:", steps: ["Copy the long web address from the next page", "Paste it in this box"], button: "Paste the web address",
 happens: ["After you sign in, that long address holds a secret pass.", "Pasting it hands over the pass.", "The thief is in your account, without needing your password."],
 like: "You show your ticket at the theatre, then hand it to a stranger who asks to “check” it.",
 clue: "No real sign-in asks you to copy a web address and paste it back.",
 instead: "Close the page. Then change your password and choose “sign out everywhere”.",
 note: "Another version only shows a permission screen and asks you to press Accept. If you did not ask for it, press Cancel."}
]},
{title: "It says something is broken", feeling: "You feel worried, and want it working again.", tricks: [
{name: "TerminalFix", icon: "terminal", course: true, title: "The black window trick",
 story: "Grace has no sound on her computer, so she searches for help.", address: "fix-my-sound.example",
 heading: "Sound problem found", lead: "To repair it:", steps: ["Open the program called Terminal", "Paste the repair code", "Press Enter"], button: "Paste the repair code",
 happens: ["Terminal is a window where typed words control the whole computer.", "The “repair code” is the thief's order.", "The computer obeys, because it thinks the order came from you."],
 like: "You sign a blank cheque because a stranger promised to fill in the right amount.",
 clue: "The words Terminal, PowerShell or Command Prompt on a web page mean stop. This happens on Apple Macs too.",
 instead: "Ask someone you trust, or call the shop where you bought the computer."},
{name: "GlitchFix", icon: "glitch", title: "The page with scrambled letters",
 story: "George opens a news page, but the words look broken.", address: "daily-news.example", screen: "scrambled",
 heading: "T#e p@ge c%n n0t b3 sh*wn", lead: "Your browser is missing an update.", steps: ["Download the update", "Open it and say yes to everything"], button: "Get the update",
 happens: ["The page was scrambled on purpose.", "Nothing is wrong with your computer.", "The “update” is the thief's program."],
 like: "Someone smears your glasses, then tries to sell you a new pair.",
 clue: "If only one page looks broken, the problem is that page, not your computer.",
 instead: "Close the page and open a different website. If that looks fine, your computer is fine."},
{name: "CrashFix", icon: "crash", title: "The browser that crashes on purpose",
 story: "Anita added a free ad blocker last week. Now her browser keeps freezing.", address: "browser message",
 heading: "Your browser stopped working", lead: "To repair it:", steps: ["Hold the Windows key and press R", "Hold Ctrl and press V", "Press Enter"], button: "Repair my browser",
 happens: ["The free add-on was fake. It froze the browser on purpose.", "Then it offered the “repair”.", "The repair is the real attack."],
 like: "A man lets the air out of your tyre, then kindly offers to fix your car.",
 clue: "A real browser that crashes only offers to open again. It never gives you keys to press.",
 instead: "Close the browser. Ask for help removing any add-on you added recently."},
{name: "DownloadFix", icon: "download", title: "The download that “failed”",
 story: "Mei tries to download a form. It stops halfway.", address: "free-forms.example",
 heading: "Download failed", lead: "Use our repair tool to finish it.", steps: ["Download the repair tool", "Open it"], button: "Open the repair tool",
 happens: ["The download did not fail. The page only pretended.", "The “repair tool” is a program made by the thief.", "Opening it starts the program."],
 like: "The delivery driver says your parcel is stuck, and he needs your house key to free it.",
 clue: "A failed download only needs you to try again. It never needs a repair tool.",
 instead: "Close the page. Get the form from the official website.",
 note: "Researchers built this one to warn people. It may not be in common use yet."},
{name: "MeetFix", icon: "meet", title: "The video call with no sound",
 story: "Leena clicks a link to join a video call with her family.", address: "join-family-call.example",
 heading: "Microphone problem", lead: "Others cannot hear you. To repair it:", steps: ["Copy the repair code", "Open Terminal or the Run box", "Paste it and press Enter"], button: "Repair my microphone",
 happens: ["The call page is a copy. There is no call.", "Your microphone is fine.", "The “repair” installs the thief's program."],
 like: "The bus driver says the doors are stuck and asks for your wallet to get them open.",
 clue: "A real video call only asks “Allow microphone?” with Yes and No buttons.",
 instead: "Close the page. Open your usual video call app yourself, or ring your family."},
{name: "PrintFix", icon: "print", title: "The printer problem with a QR code",
 story: "Omar finds a sheet of paper in the office printer. It has a QR code on it.", address: "office-printer-help.example",
 heading: "Printer connection lost", lead: "To print again:", steps: ["Copy the repair code", "Hold the Windows key and press R", "Paste it and press Enter"], button: "Repair the printer",
 happens: ["A thief made the page and the printed sheet.", "Nothing is wrong with the printer.", "The “repair” runs the thief's instruction."],
 like: "A note taped to a parking meter says, “Out of order, pay at this address instead.”",
 clue: "Real printer help comes from your own office or the printer's own screen, not from a loose sheet of paper.",
 instead: "Do not scan the code. Ask the person who looks after the printer.",
 note: "Reports describe the disguise. The exact steps can differ."}
]},
{title: "It scares you or rushes you", feeling: "You feel you must act right now.", tricks: [
{name: "JackFix", icon: "update", course: true, title: "The fake update that fills your screen",
 story: "Bill clicks on a page and his whole screen turns blue.", address: "Full screen", screen: "blue",
 heading: "Critical security update", lead: "Do not turn off your computer. To finish:", steps: ["Hold the Windows key and press R", "Hold Ctrl and press V", "Press Enter"], button: "Finish the update",
 happens: ["It is only a web page, stretched to fill the screen.", "Real updates finish by themselves.", "The three steps let the thief in."],
 like: "Someone in a fake uniform knocks and shouts, “Emergency! Let me in now!”",
 clue: "A real update never asks you to press keys or paste anything to finish it.",
 instead: "Press the Esc key, or F11, to leave the full screen. Then close the page. If you are stuck, restart the computer."},
{name: "a tech support scam", icon: "call", title: "The scary warning with a phone number",
 story: "Frank is reading the news when his computer starts beeping.", address: "warning-center.example", screen: "blue",
 heading: "Your computer is infected!", lead: "Your bank details are at risk.", steps: ["Do not close this page", "Call our support line right now"], button: "Call the number",
 happens: ["The warning is only a web page with a loud noise.", "The person who answers is the thief.", "They ask to control your computer, or to be paid."],
 like: "A stranger rings a fire alarm in your house, then offers to come in and look for the fire.",
 clue: "Real virus warnings never show a phone number to call.",
 instead: "Close the page, or restart the computer. Never call a number from a pop-up."},
{name: "ClickFix-Compliance", icon: "training", title: "The training you must finish today",
 story: "Nina gets reminder emails for days: finish your safety training or lose access.", address: "staff-training.example",
 heading: "Final reminder: due today", lead: "The lesson could not load. To continue:", steps: ["Copy the lesson code", "Paste it in the Run box", "Press Enter"], button: "Finish my training",
 happens: ["The emails and the training page are both fake.", "The deadline is there to rush you.", "The “lesson code” is the thief's instruction."],
 like: "A caller says, “Pay in the next hour or we cut your power,” and you never get to check.",
 clue: "Real training opens like any other web page. It never needs code from you.",
 instead: "Go to your training site the way you normally do, or ask your manager.",
 note: "Reports describe the disguise. The exact steps can differ."}
]},
{title: "It looks helpful", feeling: "You trust it, so you do not question it.", tricks: [
{name: "AI-fix", icon: "chat", course: true, title: "The AI chat with bad advice",
 story: "Joan searches “how to free up space”. The top result is a shared AI chat.", address: "shared AI conversation",
 heading: "How to free up space", lead: "Here is an easy fix:", steps: ["Open the program called Terminal", "Copy and paste this line", "Press Enter and type your password"], button: "Follow the advice",
 happens: ["The chat was written by a thief, then shared publicly.", "The website is real, but the advice is not.", "The line installs a password thief."],
 like: "Someone slips their own page into a library book. The library is real, but that page is not.",
 clue: "A trusted website can still show something a stranger wrote.",
 instead: "Do not paste it. Ask someone you trust, or use the storage settings on your own computer."},
{name: "InstallFix", icon: "box", title: "The copycat install page",
 story: "David searches for a popular AI program and clicks the first result, which is an advert.", address: "get-ai-helper.example",
 heading: "Install in one step", lead: "Easy setup:", steps: ["Copy this line", "Paste it in Terminal", "Press Enter"], button: "Copy and install",
 happens: ["The page is a copy of the real one.", "Only the install line was changed.", "You get the thief's program instead."],
 like: "A shop looks just like your bank, with the same sign and colours, but it is on the wrong street.",
 clue: "Adverts at the top of a search can lead to copies. Look closely at the website name.",
 instead: "Use the app store on your device, or ask someone to help you find the official site."},
{name: "the Script Editor trick", icon: "play", title: "The Mac cleaner with one button",
 story: "Peter's Mac is slow. A page offers to clean it with one click.", address: "clean-my-computer.example",
 heading: "Get your disk space back", lead: "No typing needed:", steps: ["Press Start", "Choose Open when your computer asks", "Press the Run button"], button: "Start",
 happens: ["The page opens a real Mac program, already filled in.", "Pressing Run obeys whatever the thief wrote there.", "Nothing is cleaned. Your passwords are taken."],
 like: "A form is already filled in for you. All it needs is your signature, and you did not read it.",
 clue: "There is nothing to paste here, so it feels safer. But a web page should not open other programs and ask you to press Run.",
 instead: "Choose Cancel. Close the page."},
{name: "ClickFake Interview", icon: "job", title: "The job interview with a broken camera",
 story: "Sam is asked to record a short video for a job application.", address: "career-interview.example",
 heading: "Camera not found", lead: "To continue your interview:", steps: ["Copy the camera update", "Paste it in Terminal or the Run box", "Press Enter"], button: "Update my camera",
 happens: ["There is no job. The company page is made up.", "Your camera is working.", "The “update” gives the thief a way in."],
 like: "A new employer asks for your house keys before you have even met.",
 clue: "No real employer needs you to repair your computer with code they give you.",
 instead: "Stop. Look up the company yourself, and call them on their main number."}
]}
],

/* trick: true if it is fake, false if it is normal */
quiz: [
{ask: "A page asks you to tick a box that says “I am not a robot”. Then it lets you in.", trick: false, why: "This is normal. Everything stayed on the page."},
{ask: "A page says “Press the Windows key and R to prove you are human”.", trick: true, why: "Fake. No real check needs those keys."},
{ask: "Your computer's own Settings screen says an update is ready, and offers a Restart button.", trick: false, why: "This is normal. You opened Settings yourself, and it asks for no pasting."},
{ask: "A web page says your computer has a virus and gives you code to paste.", trick: true, why: "Fake. A web page cannot check your computer for viruses."},
{ask: "Your browser closed by itself. When you open it, it offers to restore your pages.", trick: false, why: "This is normal. It only offers to open your pages again."},
{ask: "A video call page asks “Allow microphone?” with Yes and No buttons.", trick: false, why: "This is normal. It is a simple yes or no, with nothing to paste."},
{ask: "Someone on the phone asks you to paste a line into a black window to “help” you.", trick: true, why: "Fake. The same trick works by phone. Hang up."}
],

card: {title: "Keep this by the computer", intro: "Copy it into a message for someone you care about, or write it on a card.", heading: "Before I fix anything", lines: [
"If a web page asks me to fix something, I close it.",
"I never paste anything into my computer because a page or a caller told me to.",
"I never call a number from a pop-up.",
"If I feel rushed or scared, I stop and ask someone I trust.",
"If I already did it: internet off, then change passwords on my phone."]},

/* [part in bold, the rest] */
help: {title: "Already followed the steps? Do this now.", intro: "It is not your fault. These tricks are made by professionals. Acting quickly helps.", steps: [
["Disconnect the computer from the internet.", "Turn off Wi-Fi or pull out the network cable."],
["Stop using that computer.", "Do not sign in to anything on it."],
["Use a different device,", "such as your phone, to change your passwords. Start with email, then your bank."],
["Call your bank.", "Use the number on the back of your card. Ask them to watch your account."],
["Get the computer checked", "by someone you know and trust, or a local repair shop. If it is a work computer, tell your IT team right away."]],
 second: ["Watch for a second trick", "If someone calls and offers to “recover” your computer or money, hang up. You should be the one who makes the call."]},

/* [keys, what it does, the rest] */
keys: {title: "The three keys thieves love", intro: "Many of these tricks ask for the same key presses. Here is what they really do.", list: [
[["Windows", "R"], "Opens a small box.", "Whatever goes in this box, your computer obeys."],
[["Ctrl", "V"], "Pastes hidden text.", "The page copied it for you, without telling you."],
[["Enter"], "Says “yes, do it”.", "Now the thief's instruction runs."]]},

want: {title: "What do the thieves want?", list: [
["Your saved passwords", "The ones your browser remembers for you."],
["Your open accounts", "Email or shopping sites you are already signed in to."],
["Your bank and card details", "Anything saved on the computer."]]},

helpers: {title: "For helpers and trainers", text: [
"The people and screens are made up, and nothing here downloads or runs anything. The only thing it can copy is the safety card. New versions appear often, so no list is ever complete. The rule at the top works for all of them.",
"Two more names, PromptFix and PleaseFix, target AI assistants that browse for you, not people. Do not let an AI assistant use your bank or email without watching it."],
 links: [
["Free reading from SANS:", [["How criminals use your emotions", "https://www.sans.org/newsletters/ouch/cybercriminals-exploit-your-emotions"], ["The monthly OUCH! newsletter", "https://www.sans.org/newsletters/ouch"], ["A real case on Macs (technical)", "https://isc.sans.edu/diary/33360"]], "FakeFix is not connected to or approved by SANS."],
["Other sources:", [["PolySwarm", "https://blog.polyswarm.io/the-evolution-of-clickfix-mapping-the-growing-fix-family"], ["ANY.RUN", "https://any.run/cybersecurity-blog/click-fix-attacks-eric-parker-analysis/"], ["CyberDesserts", "https://blog.cyberdesserts.com/what-is-clickfix-social-engineering-attack/"], ["Huntress", "https://www.huntress.com/blog/ai-attack-surface"], ["revel8", "https://www.revel8.ai/blog/threat-research-clickfix-attacks-2026"], ["University of Florida", "https://it.ufl.edu/security/learn-security/social-engineering/clickfix"]], ""]]},

/* Buttons and short labels */
words: {
start: "Start the short course: {n} lessons", all: "All {n} tricks, by how they make you feel", any: "Look at any you like. You do not need to do them all.", learned: "You have learned {done} of {n}.",
done: "✓ Learned", experts: "Experts call it {name}", expertsLong: "Experts call this {name}.",
pretend: "Pretend screen. Nothing here is real.", close: "Close the page", follow: "Follow the steps", what: "What would you do?", lesson: "Lesson {done} of {n}",
goodTitle: "Well done. You closed it.", goodText: "Closing the page is always safe.", badTitle: "This is how they catch people.", badText: "Many careful people have done the same. You are safe here, because this is only practice.",
happens: "What the steps really do", like: "It is like this", feeling: "The feeling they use", signal: "That feeling is your signal to stop.", clue: "How to spot it", instead: "What to do instead",
nextLesson: "Next lesson", nextTrick: "Next trick", test: "Test yourself", testLong: "Test yourself: real or fake?", card: "A card to keep by the computer",
question: "Question {done} of {n}", real: "Real or fake?", normal: "It is normal", trick: "It is a trick", right: "Correct", wrong: "Not quite", nextQuestion: "Next question", score: "See my score",
result: "You got {score} of {n} right.", remember: "Whatever your score, remember one thing: if a web page asks you to fix something, close the page.",
again: "Try again", getCard: "Get the card", backTricks: "Back to the tricks", back: "Back to the start",
copy: "Copy the words", copied: "Copied", noCopy: "Could not copy. Please write it down.",
read: "Read this to me", stop: "Stop reading", noVoice: "No voice found on this device", bigger: "Bigger text", normalText: "Normal text"}
};
