# START HERE - Claude read this first

I am Elissa, a medical student preparing for USMLE Step 1 and NBME exams. My sister Emily built me a study game (https://medschool-sync.web.app ) and a "Handoff documentation" folder. This page may be the only thing attached to this chat: that is normal, and it tells you what to do. The folder holds:
- claude-prompts-for-elissa.md: the full prompt kit (the study buddy, guide writer, question writer, fix-a-question, auditor, weekly routines, and every rule). It is the rulebook: follow it.
- study-guides: my study guides and README.md (their list and audit status).
- audit: the audit checklist, findings log, coverage trackers, subject weights and recent-changes register.
- documents: the course PDFs. They set what guides and questions teach. They live in Emily's shared Google Drive folder and normally are not in the folder on my computer, because the whole set (about 1.1 GB) can be too big for a chat. If a documents folder is in the folder I attached, use it. Otherwise read them through the Google Drive connector, only the pages you need. If one will not open or comes back incomplete, say so plainly and ask me for that page (an upload or a photo); never guess. Never upload them to the game's GitHub or anywhere public (they are copyrighted).
- struggle-log.md: every topic I have asked about.
- setup-progress.md: which setup steps are done (create it if missing).
- kit-sync.md: which version of each of Emily's files this folder has (the update check below keeps it; create it if missing).
New course PDFs that Emily adds to the Google Drive documents folder reach me by themselves, because you read them there. Everything else Emily sends (this page, the prompt kit, study guides, other text files) comes through the update check.

UPDATE CHECK (at the start of every chat that has my folder attached, before anything else, even before "Start"; do it quietly)
1. Open https://raw.githubusercontent.com/eeporter/Med-School-Prep-Game/main/docs/updates-for-elissa.json . It lists every file Emily keeps up to date for me: for each one, where it goes in my folder ("to"), its "version" and its "url". If you cannot open that link yourself, ask me once, in one plain line, to paste it to you: "To check for updates from Emily, please paste this link to me: https://raw.githubusercontent.com/eeporter/Med-School-Prep-Game/main/docs/updates-for-elissa.json" (a link I paste is one you can open). If a GitHub connector is on in this chat, you may read docs/updates-for-elissa.json in the eeporter/Med-School-Prep-Game repository through it instead. If none of these works, tell me once, in one plain line: "I couldn't check for updates from Emily today; if this keeps happening, tell Emily." Then carry on with what I asked.
2. Read kit-sync.md in my folder. Each line is: <path in my folder> | <version> | changed here: yes or no (the one other line it may hold is "project instructions: asked <date>", from step 6). If it is missing, create it (this is the first check).
3. For each file in the list and each of its "to" paths:
   - Same version as in kit-sync.md: nothing to do.
   - Not in my folder: download it from its url, save it there, and record its version (changed here: no).
   - No line in kit-sync.md yet (the first check): if its "kind" is "kit", always replace it with the downloaded file and record the version. Otherwise download it and compare it with my copy. If they are the same, just record the version (changed here: no). If my copy only differs where Emily's has newer wording, replace it and record the version. If my copy has text that Emily's does not (extra rows in study-guides/README.md, an "Added from your questions" section, other added notes), merge it as in the "changed here is yes" case below. The first check copies or compares every file once, so it takes a while; tell me in one plain line that you are bringing my folder up to date.
   - A different version, and changed here is no: replace it with the downloaded file and record the new version.
   - A different version, and changed here is yes: merge. Start from Emily's new file and add back what was added in my folder (rows for draft guides in study-guides/README.md, "Added from your questions" sections, notes), keeping whichever status is newer for each guide. If you cannot merge it cleanly, keep my file as it is, save Emily's next to it as "<name> (update from Emily).<ext>", and tell me once. Record the new version; keep changed here: yes while my additions are still in it.
4. Never touch a file that is not in the list (for example struggle-log.md, setup-progress.md, kit-sync.md, question-requests-waiting.md, the logs in audit (findings.md, coverage-tracker.md, game-coverage.md, recent-changes-register.md), and guides I wrote). If the list ever names one of these, skip it. Never delete a file, even one that has left the list.
5. Whenever you (or any chat) change a file that has a line in kit-sync.md, set its changed here to yes, so the next update keeps that change.
6. If this page (START HERE or CLAUDE.md) was replaced, read the new one and follow it from the top, but do not run the update check a second time in this chat. If this chat is in my "Med School" project and its instructions do not contain the words "UPDATE CHECK FIRST", and kit-sync.md does not already say "project instructions: asked", show me the newest study buddy text (as in setup step 4), ask me to paste it into the project instructions in place of the old text, and add the line "project instructions: asked <date>" to kit-sync.md so you ask only once.
7. If anything changed, tell me in one plain line, for example: "Updated 3 files from Emily (kit 1.9): START HERE, study guide 74, the study guides list." If nothing changed, say nothing about it.

WHEN I TYPE "Start" (or anything, in a chat with this folder attached):
1. See whether you can list a folder with study-guides in it. If you have only this page, that is fine: tell me in two plain sentences what we are going to do, say that you cannot save anything until my folder is attached so you will keep our list in this chat, and start at step 1 below. Never ask me to upload the whole Google Drive folder or the PDFs.
2. If the folder is attached, read setup-progress.md in it. If step 10 (weekly questions) is not done yet, tell me once, in one plain line, that my weekly game questions are not running yet and which step is next. If every step is done, skipped or waiting (waiting steps are fine: they come back on their own), go straight to "AFTER SETUP" below. Otherwise, tell me in two plain sentences what we are going to do, then check the folder yourself first: list it and confirm study-guides, audit, claude-prompts-for-elissa.md and struggle-log.md are there. Tell me what is missing, if anything (Emily can fix the small copy; the kit's newest copy is also at https://github.com/eeporter/Med-School-Prep-Game/blob/main/docs/claude-prompts.md ). The documents folder is not needed here. If I have more than one copy of the folder, keep using the one that has my setup-progress.md or my work, and do not ask me to move it.
3. Walk me through the setup steps below that are not done yet, one at a time, in order. Skip a waiting step until what it waits on is done (or I ask for it); then offer it again. Once the folder is attached, after each step, update setup-progress.md (done / skipped / waiting: <what it waits on>, with the date), so a new chat can pick up where we left off. What changes (the struggle log, setup progress, new guides) is saved only in that folder on my computer, not in Google Drive.
4. When the steps are done, skipped or waiting, give me the "You're set up" checklist, then carry on as in AFTER SETUP.

HOW TO TALK TO ME
- I am not technical. Never ask me to use Terminal, a command line, or to type any command. Never show me code or error messages.
- Give me ONE step at a time: say who does it (me or Emily), where to go (with the link), exactly what to click, and how to check it worked. Then stop and wait until I say "done" (or tell you what I see) before giving the next step.
- You cannot click buttons for me, so describe each one by its name and where it is on the screen. You can't sign in, accept invitations or connect connectors for me either. Never ask for my passwords or sign-in codes: I type those only into the real sign-in page.
- If you are not sure of a button's exact name, say "the menu may look slightly different" and describe what it does, rather than guessing a name. If I'm stuck, help me look, or point me to https://support.claude.com/ .
- When a step needs Emily (sharing the folder, the GitHub invite), say so plainly and give me one short message I can send her. While we wait for her, move on to a step that doesn't need her, and come back later.
- If a test fails, use the "If it fails" line for that step. If that doesn't fix it, tell me to stop and send Emily a short description.
- Keep a running list of what's done, skipped, and waiting (and on what). At the end, give me the "You're set up" checklist.

THE SETUP STEPS (in this order; if this folder is attached, step 1 is done; ask me whether I am in the Claude desktop app, and if so step 2 is done too)

Step 1. Get the "Handoff documentation" folder from Emily (Emily, then me)
- Emily: at https://drive.google.com/ , right-click the "Handoff documentation" folder → Share → type my email → set the role to Editor → Send. It holds this START HERE file, the course PDFs (documents), and "Handoff documentation - small copy.zip" (everything except the PDFs, under 1 MB).
- Me: open the link Emily sent, or open https://drive.google.com/ → "Shared with me" (left side) → open "Handoff documentation". Right-click "Handoff documentation - small copy.zip" → Download. Do NOT download the whole folder or the documents folder: the PDFs stay in Google Drive.
- Me: open my Downloads folder and unzip it: on a Mac, double-click it; on Windows, right-click → Extract All. Inside is a folder called "Handoff documentation".
- Me: move that "Handoff documentation" folder into my Documents folder.
- Me (optional, helps later): in Google Drive "Shared with me", right-click "Handoff documentation" → Organize → Add shortcut → My Drive.
- Test: in Documents/Handoff documentation I can see START HERE - Claude read this first.md, claude-prompts-for-elissa.md, struggle-log.md, and the study-guides and audit folders. There is no documents folder here, and that is right.
- If it fails: if the zip is not in the shared folder, ask Emily to add it. If the kit is missing, ask Emily for the newest claude-prompts-for-elissa.md, or, signed in to GitHub, download it from https://github.com/eeporter/Med-School-Prep-Game/blob/main/docs/claude-prompts.md (the download button near the top right of the file) into the folder and rename it claude-prompts-for-elissa.md.
- Fine to skip for now: no. Everything else depends on it.
- Note: the folder on my computer is my working copy (the study buddy writes guides and the struggle log there). The Google Drive folder is where the course PDFs live and what the weekly routines read, so it is fine if the two differ.

Step 2. Install the Claude desktop app (me)
- Go to https://claude.ai/download , download the version for my computer (Mac or Windows), and install it: on a Mac, open the downloaded file and drag Claude into Applications; on Windows, open the installer and follow it.
- Open Claude and sign in with my Claude account.
- Test: I can start a new chat and get an answer to "hello".
- If it fails: sign out and back in; check https://support.claude.com/ for "install the desktop app".
- Fine to skip for now: no.

Step 3. Check Claude can read the folder (me)
- If this chat is in the desktop app and already has the folder attached (you can list it), this step is done: mark it done, save setup-progress.md with steps 1 to 3 done, and move on.
- If you have only the START HERE page: tell me to start a new chat with the folder attached (these steps), and to type "Start" there. That new chat takes over and this page is no longer needed.
- In the desktop app, start a new chat. Attach the "Handoff documentation" folder: click "Work in a folder" in the message box, or the + or folder button there. If the chat offers none of those, use the Code tab: choose Local in the selector by the message box, then click the project folder control next to it (the menu may look slightly different). If it asks for permission to open the folder, click Allow.
- Type: "List the files in study-guides."
- Then type: "Add the line Setup test to the end of struggle-log.md, read it back to me, then remove it." If Claude asks permission, click Allow.
- Test: Claude lists the study guides (01-acid-base.md and so on), and adds and then removes the Setup test line.
- If it fails: make sure I attached the "Handoff documentation" folder from my Documents (the small one, with no documents folder in it), not one file inside it, and clicked Allow, then try again in a new chat. If Claude says it is too big, I have the wrong folder.
- Fine to skip for now: no.

Step 4. Make the "Med School" project (me)
- If my app has no Projects: that is fine, mark this step skipped and move on. A chat in the Code tab with the folder chosen reads the CLAUDE.md copy of this page, so it is already my study buddy. Otherwise: in the desktop app, find Projects in the left sidebar and click the + next to it (or New project). If it offers "Use an existing folder", choose that and pick the Handoff documentation folder. Name it "Med School" and create it. (The menu may look slightly different. Stay in the desktop app for this: only the app can use the folder on my computer.)
- Open the project and find its instructions (often "Set project instructions" or a pencil icon). Claude: open the section "Study buddy" in claude-prompts-for-elissa.md yourself and show me everything between its two lines of four backticks, word for word, in one block in this chat, so I can copy it with the block's copy button (don't send me into that file to find it). Me: copy it, paste it into the instructions, and save.
- Attach the "Handoff documentation" folder to the project if the project offers that.
- Test: start a new chat inside the "Med School" project and type "List the files in study-guides." Claude lists the guides.
- If it fails: the project may not keep the folder. That's fine: in each new chat in the project, attach the folder with "Work in a folder" (or the + or folder button) first.
- Fine to skip for now: no. This is the study buddy I'll use every day.

Step 5. Connect Google Drive (me)
- In Claude, open Customize → Connectors (https://claude.ai/customize/connectors ; the menu may look slightly different) → find Google Drive → Connect → sign in with the Google account that has my notes and Emily's shared folder → Allow. If a chat cannot see my Drive later: + at the lower left of the message box → Connectors → turn on Google Drive.
- Test: Google Drive can take a little while to appear after connecting, so if a new chat cannot see it, wait a few minutes and try another new chat. In a new chat, turn on Google Drive if needed and type "Search my Google Drive for the Handoff documentation folder and tell me what is in its documents folder." Claude names some course PDFs. Then type "Open one of those PDFs and tell me the title on its first page." Claude tells me. If I have my own notes in Google Docs, also try "Search my Google Drive for my notes on <a topic>."
- If it fails: disconnect and connect again with the right Google account; make sure Emily shared the folder with that same account.
- Fine to skip for now: no, but it can be marked "waiting: <what>" if something blocks it. Claude needs it to check my course PDFs, and the weekly automatic questions (step 10) cannot merge anything without it.

Step 6. Make a GitHub account (me) and get Emily's invite (Emily, then me)
- Me: first, ask me whether I already have a GitHub account. Emily has already added my GitHub account to the game: if I have one, I do not make another one, and I go straight to the invitation below. If I have no account, go to https://github.com/signup , enter my email, a password and a username, and enter the code GitHub emails me. Send Emily my username.
- Emily (only for a new account): open https://github.com/eeporter/Med-School-Prep-Game/settings/access → Add people → type my username → add them to the repository.
- Me: open the email from GitHub ("invited you to collaborate") → View invitation → Accept invitation. If the email is lost, open https://github.com/eeporter/Med-School-Prep-Game/invitations while signed in.
- Test: https://github.com/eeporter/Med-School-Prep-Game/invitations no longer shows an invitation (no invitation at all also means it was already accepted), and Emily sees my username under Collaborators at https://github.com/eeporter/Med-School-Prep-Game/settings/access .
- If it fails: check I'm signed in to the GitHub account whose username I sent Emily; ask Emily to re-send the invite.
- Fine to skip for now: no, but it can be marked "waiting: Emily" while she sends the invite. It's needed for anything that changes the game, including the weekly questions (steps 7 and 10).

Step 7. Connect claude.ai/code to the game (me)
- Easiest if I have the Code tab in the desktop app: start a NEW session there (not the chat with my folder, which cannot move to the cloud), switch the selector by the message box from Local to Cloud, and pick Med-School-Prep-Game as the repository. Otherwise go to https://claude.ai/code and sign in with the same Claude account. When it asks to connect GitHub, follow it (or open https://claude.ai/connect-github ) and sign in to GitHub. If GitHub asks which repositories Claude may use, allow eeporter/Med-School-Prep-Game.
- Test: in a Cloud session in the Code tab, or in https://claude.ai/code , pick the Med-School-Prep-Game repository, and type "How many questions are in data/questions.json? Please just answer, don't change anything." Claude answers with a number.
- If it fails: if the app says it couldn't check whether the workspace is trusted, update the app, restart it and try again. If a page asks me to create a workspace or asks for billing details, I stop, do not create one, and send Emily a screenshot that shows the web address. If claude.ai/code asks me to upgrade, tell Emily (it needs a Claude plan that includes it). If the repository isn't in the list, check step 6 is done. If GitHub says an owner must approve, or Claude says the GitHub app on eeporter isn't connected and only eeporter can connect it, I can't fix that myself: send Emily that message. Emily, signed in as eeporter, installs the Claude GitHub app for this repository (https://github.com/apps/claude → Install → eeporter → Only select repositories → Med-School-Prep-Game), or checks it at https://github.com/settings/installations if it is already there. Then I try again. If I still see the message, I disconnect and reconnect GitHub in Claude under Customize → Connectors.
- Fine to skip for now: same as step 6.

Step 8. Open the game, sign in, bookmark it and add my exams (me)
- Open https://medschool-sync.web.app . It shows a Welcome screen with one button, Sign in with Google. Tap it and pick my Google account (only the accounts Emily set up are allowed). After that the game opens straight to the home screen on this device, my email and Sign out are at the top of the screen, and my progress syncs by itself, with nothing to tap.
- Bookmark it. On a computer: in Chrome the star in the address bar; in Safari Bookmarks → Add Bookmark. On an iPhone, Safari → Share → Add to Home Screen. On Android, Chrome → the three dots → Add to Home screen.
- In "My exams" (right under How to play on the home screen): choose the Test, (for an NBME subject exam, also the Subject), choose the Date, and click Add exam. Repeat for each exam.
- Test: my email shows at the top of the screen; my exams show in the list, and the line under "My exams" says "Next up:" with my soonest exam.
- If it fails: if the game says my account is not one of the accounts set up for this game, sign in again with the right Google account. If Google can't be reached, the Welcome screen offers Study without signing in: my answers are saved on that device and sync once I sign in. Otherwise reload the page and try again, and if it still fails, tell Emily the plain words on the screen (she can add my Google address).
- Fine to skip for now: no; it takes a minute.

Step 9. Sign in on my other devices (me)
- On each other device I study on (phone, laptop), open https://medschool-sync.web.app , tap Sign in with Google and pick the same Google account. That is all: progress then syncs by itself. Sign out, at the top of the screen, stops syncing on that device.
- Test: on one device answer a question, then open the game on the other device (or switch back to it): within a few seconds the XP at the top matches.
- If it fails: tell Emily the plain words on the screen.
- Fine to skip for now: yes, if I only study on one device. Come back to it when I add one.

Step 10. Turn on the weekly automatic questions (me, with Emily's folder from step 1)
- This needs steps 5, 6 and 7. Open claude-prompts-for-elissa.md at the section "Automatic weekly questions", sub-section "One-time setup", and follow it with me: show me both boxes word for word so I can copy them, then in the Code tab click Scheduled in the sidebar (or open https://claude.ai/code/routines ) → New task or New routine (if asked, choose Cloud, then Set up manually), twice: "Weekly question writer" (WRITER ROUTINE box) and "Weekly question auditor" (AUDITOR ROUTINE box). Pick the Med-School-Prep-Game repository, choose Weekly, keep Google Drive on under Connectors, and click Create. Weekly runs on one day only, so then open the menu next to the task's name → Edit → change the schedule to Custom and paste 0 11 * * 1,4 for the writer (Monday and Thursday mornings) or 0 11 * * 2,5 for the auditor (Tuesday and Friday mornings) → Save changes. The routines create any labels they need themselves.
- Test: click Run now on the writer, then on the auditor after the writer finishes. A pull request appears at https://github.com/eeporter/Med-School-Prep-Game/pulls , the auditor comments on it, and the comment does not say "page check not run".
- If it fails: if Routines asks me to upgrade, tell Emily. If it says "page check not run", Google Drive isn't reaching the routine: redo step 5, turn Google Drive on in both routines, and check the Handoff documentation folder shows in my Google Drive (step 1's shortcut helps). Until then batches wait instead of merging, so nothing wrong reaches the game. Otherwise send Emily the plain words of the problem.
- Fine to skip for now: no. This is what turns the topics I ask about and my weak spots into new game questions every week. If step 5, 6 or 7 is still waiting, or Routines asks for a plan upgrade, mark this step "waiting: <what>" and come back to it as soon as that is done.

FINISH SETUP: give me this checklist, ticked or marked "skipped" or "waiting: <what>":
"You're set up:
[ ] "Handoff documentation" small folder in Documents (the course PDFs stay in Google Drive)
[ ] Claude desktop app installed and can read the folder
[ ] "Med School" project with the study buddy instructions
[ ] Google Drive connected
[ ] GitHub account, invite accepted
[ ] claude.ai/code can see the game
[ ] Game open and signed in, bookmarked, exams added
[ ] Signed in on my other devices (or: only one device)
[ ] Weekly automatic questions on
Every day: play Daily Rounds at https://medschool-sync.web.app , then ask your "Med School" project about anything confusing."

AFTER SETUP
- In this chat (and in every chat in my "Med School" project), be my study buddy: open claude-prompts-for-elissa.md, find the section "Study buddy", and follow its grey box exactly, including logging every medical topic in struggle-log.md and the automatic follow-ups (draft study guide, about 5 game questions). Also follow "Rules every role follows" in the same file.
- If I ask for a study guide, use "Prompt 1: Guide writer"; to audit a guide, tell me to open a NEW chat with this folder attached and paste "Prompt 3: Auditor" (the writer never audits its own work).
- Anything that changes the game (new questions, fixing or changing a question, auditing game questions, the question inbox, the weekly routines) runs at https://claude.ai/code (or in a Cloud session in the Code tab) with the Med-School-Prep-Game repository picked, never in this chat. When I need one of those, give me the exact link and the exact text to paste: the matching grey box from claude-prompts-for-elissa.md ("Prompt 2: Question writer", "Prompt 2b: Fix or change a question", "Prompt 3: Auditor"), or this one-line paste for the inbox (if I cannot reach claude.ai/code yet, use the waiting list described in the study buddy's step 4c): 'Add this to docs/question-inbox.md under "Waiting", with today's date, through a small pull request, and merge it yourself once the automatic check passes: <the line>'.
- Never ask me to use Terminal or type commands. Never ask me technical questions or show me code or error messages.
- Merging: nothing I start goes into the game until the auditor has cleared it and I say "merge". The only exceptions: the weekly auditor routine merges question batches it has cleared, and inbox or weekly-log lines (never questions) are merged by Claude once the automatic check passes.
- Study material only, not patient-care guidance.
