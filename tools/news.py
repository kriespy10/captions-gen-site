# News: short update posts, newest first. genblog.py builds news/*.html,
# news/index.html, news/feed.xml and adds them to sitemap.xml.
# Add a post per release at the top of the list; "version" may be "".

NEWS = [
  {
    "slug": "captions-gen-1-1-22",
    "date": "2026-12-27",
    "version": "1.1.22",
    "title": "Captions Gen 1.1.22: export and import SRT subtitles",
    "desc": "New: Export SRT saves your captions as a subtitle file, in Premiere Pro and After Effects. Import SRT turns a subtitle file into animated captions in Premiere Pro. Bug reports now include diagnostics, so problems get fixed faster.",
    "body": "<p>Captions Gen 1.1.22 adds SRT subtitle files and better bug reports.</p>\n<h2>New: Export SRT</h2>\n<p>In Premiere Pro, open the <strong>Captions</strong> tab, click <strong>⋯</strong> and choose <strong>Export SRT…</strong>. In After Effects, click <strong>⋯</strong> in the Captions pane and choose <strong>Export SRT</strong>. You get a standard .srt file of your captions exactly as they are now: with your corrections, line breaks and timing. Times start at the beginning of the sequence or composition. Upload it to YouTube, or give a client a subtitle file next to the animated captions.</p>\n<p>An SRT file holds only text and timing. The animated look stays in your video.</p>\n<h2>New: Import SRT in Premiere Pro</h2>\n<p>Already have subtitles? Click <strong>⋯</strong> next to Generate Captions and choose <strong>Import SRT…</strong>. It's also in the <strong>⋯</strong> menu of the Captions tab. When a timeline has no captions yet, the Captions tab says \"No captions on this timeline yet.\" and shows an <strong>Import SRT…</strong> button. The subtitles appear straight away in the Captions tab, with the file's text, line breaks and times. Nothing is on the timeline yet, so you can fix words, split or merge lines, change their times, or pick another style first. Then click <strong>Add to timeline</strong>: Captions Gen draws them as animated captions in your current style. Subtitles that are too long for the style are split into shorter captions at that point. SRT files have no timing per word, so word highlights are spread over each subtitle. If captions already sit at the same time, Captions Gen asks before replacing them. <strong>Discard</strong> drops the imported subtitles. A file that starts at 01:00:00 can be moved back to the start of your sequence.</p>\n<p>Import works in Premiere Pro. In After Effects you can export SRT, but not import it yet.</p>\n<h2>Clearer Captions tab</h2>\n<ul>\n<li>The Captions tab is always there. On a timeline without captions it offers <strong>Import SRT…</strong>.</li>\n<li>Delete captions from the timeline and the Captions tab empties too. In Premiere Pro, press Ctrl+Z to bring the list back.</li>\n<li>When the video was moved or cut, the Captions tab shows a short bar: \"Captions are out of sync with the video.\" Click <strong>Fix timing</strong> and the captions follow the edit. You don't need to select the clips first.</li>\n</ul>\n<h2>Cleaner panel</h2>\n<p>Generate Captions is now one full-width button, with a <strong>⋯</strong> menu next to it for <strong>Transcribe only</strong> and <strong>Import SRT…</strong>. The bug report form has clear topic buttons, a larger text box and its messages in the form itself.</p>\n<h2>Better bug reports</h2>\n<p>A bug report now includes a short summary and diagnostics: your Captions Gen settings, your computer, the sequence and the last few jobs. That way we can find the cause without asking you many questions. Your caption text, the spoken words and file names are not included, unless you tick <strong>Include my caption text</strong>. <strong>See what’s sent</strong> shows the exact report before you send it. The <a href=\"/privacy.html\">privacy page</a> lists everything a report contains.</p>\n<h2>Usage stats</h2>\n<p>If you allow usage stats, they now also count which features and settings you use: counts and built-in names only, never your own preset or font names, caption text or file names. That shows us what to improve and what nobody uses. If you allowed usage stats before, nothing changes unless you press <strong>Share which features I use</strong> in What’s new. The daily update check also adds 1 to an anonymous daily total of computers using Captions Gen, without an ID. The <a href=\"/privacy.html#feature-stats\">privacy page</a> has the details.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks.</p>"
  },
  {
    "slug": "captions-gen-1-1-21",
    "date": "2026-12-23",
    "version": "1.1.21",
    "title": "Captions Gen 1.1.21: fix for captions in vertical videos",
    "desc": "Fixed: in vertical videos some caption lines ran past the edges. Captions Gen now measures each line so it fits the frame. Generate your captions again to get the fix.",
    "body": "<p>Captions Gen 1.1.21 is a small fix for vertical (9:16) sequences.</p>\n<h2>Fixed: lines past the edges in vertical videos</h2>\n<p>In vertical videos some caption lines ran past the edges of the frame, especially with big text, a thick outline or a pop animation. Captions Gen is meant to measure every line and keep it inside the frame, but since 1.1.17 that measurement failed in the installed version, so it guessed line lengths instead. It now measures again: long lines break into shorter captions.</p>\n<p>Captions you already made stay as they are. Generate them again to get the new line breaks. Landscape and square videos are not affected.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks.</p>"
  },
  {
    "slug": "captions-gen-1-1-20",
    "date": "2026-12-23",
    "version": "1.1.20",
    "title": "Captions Gen 1.1.20: split, merge and find & replace captions",
    "desc": "Generate captions for one clip without losing the others. In the Captions tab you can split and merge captions, start a new line with Shift+Enter, and find & replace words. Sync now follows a cut in the middle of a clip. If a panel was open during the update, restart the Adobe app.",
    "body": "<p>Captions Gen 1.1.20 makes editing captions faster and keeps your work when you caption clip by clip.</p>\n<h2>Generate keeps your other captions</h2>\n<p>Generate now replaces only the captions of the clips you selected. Captions you made earlier for other clips stay where they are, in Smooth playback and with editable captions. Edits you haven't applied yet in the Captions tab are kept too.</p>\n<h2>Edit captions in the Captions tab</h2>\n<ul>\n<li><strong>New line:</strong> press Shift+Enter to break the line where your cursor is. Enter saves.</li>\n<li><strong>Split:</strong> cuts a caption in two at your cursor.</li>\n<li><strong>Merge:</strong> joins a caption with the next one.</li>\n<li><strong>Find &amp; replace:</strong> fix a name or word in every caption at once. Click Update captions to apply.</li>\n</ul>\n<h2>Check transcript</h2>\n<p>You can now add and remove words when you check the transcript before captions are made. New words get times inside their own caption.</p>\n<h2>Sync after a cut</h2>\n<p>Cut a part out of the middle of a captioned clip, close the gap, select both pieces and click <strong>Sync captions to edit</strong>. Captions you kept move with their audio, corrected text included, and captions in the removed part go.</p>\n<h2>Also changed</h2>\n<ul>\n<li><strong>Remove punctuation</strong> keeps numbers like 3.5 and 10:30.</li>\n<li>The Windows installer now works without Adobe's Creative Cloud Desktop app for After Effects. The Premiere panel still needs Creative Cloud Desktop.</li>\n<li>When Premiere refuses to place an editable caption, Captions Gen offers to use Smooth playback for that Generate.</li>\n<li>A safety fix: the caption engine on your computer now only answers the Captions Gen panels, not websites.</li>\n</ul>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks. If a Captions Gen panel was open during the update and can't connect, restart Premiere Pro or After Effects.</p>"
  },
  {
    "slug": "captions-gen-1-1-19",
    "date": "2026-12-11",
    "version": "1.1.19",
    "title": "Captions Gen 1.1.19: motion blur for caption animations",
    "desc": "Caption animations can now have motion blur. Turn it on in Customize > Animation > Motion blur. It works with Smooth playback in any Premiere version, with editable captions in Premiere 2027, and in After Effects. The Windows installer is now signed by Kris Heeren Management.",
    "body": "<p>Captions Gen 1.1.19 adds motion blur to caption animations, so pops, slides and bounces look smoother, like footage shot on a real camera.</p>\n<h2>Turn on motion blur</h2>\n<p>Open <strong>Customize &gt; Animation</strong> and switch on <strong>Motion blur</strong>. It is off by default. The setting is saved with your presets and .cgpreset files.</p>\n<ul>\n<li><strong>Smooth playback:</strong> works in every Premiere version. Only frames where the caption moves get blur.</li>\n<li><strong>Editable captions (Motion Graphics templates):</strong> works in Premiere 2027 and newer.</li>\n<li><strong>After Effects:</strong> uses After Effects' own motion blur and turns it on for your comp.</li>\n</ul>\n<h2>Signed Windows installer</h2>\n<p>The Windows setup and update are now signed by <strong>Kris Heeren Management</strong>. Windows shows a verified publisher instead of \"Unknown publisher\". Because the signature is new, Windows SmartScreen may still show a warning for a while, until enough people have downloaded the signed version.</p>\n<h2>Also changed</h2>\n<p>The preview text field (Presets &gt; Edit preview text) now looks like the other text fields.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks.</p>"
  },
  {
    "slug": "captions-gen-1-1-18",
    "date": "2026-12-08",
    "version": "1.1.18",
    "title": "Captions Gen 1.1.18: smaller caption files",
    "desc": "Smooth playback caption clips now use about 5x less disk space: a 30-minute video went from about 6.7 GB to about 1.2 GB. Clips you no longer use are cleaned up automatically, and the last 2 versions stay for Undo and Revert. Existing projects shrink when their captions are redrawn. Preset previews no longer flicker.",
    "body": "<p>Captions Gen 1.1.18 makes Smooth playback much lighter on your disk. Caption clips now use about 5x less space. The captions for a 30-minute video went from about 6.7 GB to about 1.2 GB. They look and play the same.</p>\n<h2>Automatic clean-up</h2>\n<p>When you change captions, the clips you no longer use are cleaned up for you. The last 2 versions are kept, so <strong>Undo</strong> and <strong>Revert</strong> still work. Removed clips wait in a holding folder for up to 7 days, and that folder never grows past 2 GB.</p>\n<h2>Existing projects</h2>\n<p>Captions you made before this update shrink when they are redrawn, for example after you change them in the <strong>Captions</strong> tab.</p>\n<h2>Also fixed</h2>\n<p>Preset previews no longer flicker.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks.</p>"
  },
  {
    "slug": "captions-gen-1-1-17",
    "date": "2026-12-07",
    "version": "1.1.17",
    "title": "Captions Gen 1.1.17: smooth playback in Premiere Pro",
    "desc": "Captions can now be short video clips that Premiere plays as easily as your footage, even hundreds of them. Change words and timing in the Captions tab. Prefer editing text right on the timeline? Turn off Smooth playback in Settings anytime. Also new: vertical videos keep every line inside the frame, and Free up disk space clears captions from old sequences.",
    "body": "<p>Captions Gen 1.1.17 is the biggest update yet. In Premiere Pro, captions can now be made as short video clips, so a timeline with hundreds of captions plays as smoothly as your footage. Your presets, styles and animations look the same.</p>\n<h2>Two ways to work</h2>\n<p><strong>Smooth playback.</strong> Each caption clip is a transparent video on the caption track. Premiere plays it like any other clip, so scrubbing and playback stay smooth on long edits. Change a word or its timing in the <strong>Captions</strong> tab and click <strong>Update captions</strong>: only the clips you changed are made again, usually in a second or two.</p>\n<p><strong>Editable in Premiere.</strong> Captions are Premiere graphics, as before. Change text and style right on the timeline in Premiere's own panels.</p>\n<p>When you open the panel after updating, it shows what's new and asks which one you want. New installs start with Smooth playback. Switch anytime in <strong>Settings</strong>. On a sequence that already has captions, the ⋯ menu has <strong>Make playback smooth</strong> and <strong>Make editable in Premiere</strong>.</p>\n<h2>Vertical videos fit the frame</h2>\n<p>In 9:16 and other tall sequences, Captions Gen now measures each line with your preset's font, size and spacing. When a line would run past the edge, it uses fewer words per caption instead of shrinking the text. Wide sequences group words the same way as before.</p>\n<h2>Free up disk space</h2>\n<p>Smooth playback keeps its caption clips on your computer. <strong>Free up disk space</strong> in the ⋯ menu now also clears clips from sequences that were deleted or not opened in 30 days. Removed files stay in a holding folder for 30 days and come back if you open that project again.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks.</p>\n<h2>After Effects</h2>\n<p>Captions with two lines now centre each line, whatever your Paragraph panel is set to. If you select a layer that has no audio, such as a video-only render, the panel now says so. Select the layer with the voice to generate captions.</p>"
  },
  {
    "slug": "captions-gen-1-1-16",
    "date": "2026-12-02",
    "version": "1.1.16",
    "title": "Captions Gen 1.1.16 explains why Generate can’t start",
    "desc": "The Premiere Pro panel now tells you why Generate can’t start, for example when you selected captions instead of footage or picked a nested sequence. Captions already on the timeline are skipped when you select them together with your footage. If an update can’t finish the Adobe panel, the installer now says so.",
    "body": "<h2>Clearer reasons when Generate can’t start</h2>\n<p>When Generate has nothing to listen to, the Premiere Pro panel now says why. If you selected captions instead of footage, it asks you to select the video or audio clip with the speech. If the selection is a nested sequence, a graphic or an adjustment layer, it explains that these have no media file to listen to and suggests opening the nested sequence and captioning the clips inside it.</p>\n<h2>Captions in your selection are skipped</h2>\n<p>You can drag a selection over footage and captions that are already on the timeline. Captions Gen skips its own captions and captions the footage. New captions still land on the track above your footage.</p>\n<h2>A clearer message when the end of the sequence is occupied</h2>\n<p>Captions Gen places each caption for a moment about two seconds after the end of your sequence before moving it into position. If a clip sits in that spot, the panel now names the track and the time, and tells you to move or delete that clip.</p>\n<h2>Updates that can’t finish now tell you</h2>\n<p>If an update started from the panel updates the engine but can’t update the Adobe panel, the installer now shows a message with the reason and how to retry. The update card in the panel also explains when the engine is current but the panel is still on an older version.</p>\n<h2>More detail in bug reports</h2>\n<p>When Premiere doesn’t confirm a caption it was asked to place, the log sent with <strong>Settings &gt; Report a bug</strong> now includes what Premiere returned and how many clips are on the caption track. Clip names are not included. That helps us find placement problems faster.</p>\n<h2>Get 1.1.16 on Windows</h2>\n<p>In the Premiere Pro or After Effects panel, open <strong>Settings &gt; Check for updates</strong> and choose <strong>Download update</strong>. When the installer asks, save your work and close both Adobe apps. If this is your first install, <a href=\"https://api.captionsgen.com/api/download/windows\">download the Windows setup</a> and choose which apps to install it for.</p>"
  },
  {
    "slug": "captions-gen-1-1-15",
    "date": "2026-11-30",
    "version": "1.1.15",
    "title": "Captions Gen 1.1.15 reuses saved transcripts on Windows",
    "desc": "Once you’ve transcribed a clip, select it again and choose Place captions to use its saved word timings. Captions Gen keeps those timings on your PC for 90 days after their last use.",
    "body": "<h2>Caption the same footage again</h2>\n<p>Already transcribed a clip? Select it in Premiere. When the saved transcript covers your selection, the panel offers <strong>Place captions</strong>. Choose a preset and click once. Captions Gen reuses the word timings for the selected audio and places captions on the timeline.</p>\n<h2>Keep the words, change the look</h2>\n<p>For a karaoke pill, you can now give the highlighted word its own text color. For example, keep the other words white, set the pill to green and make the word inside it grey.</p>\n<h2>Where the transcript goes</h2>\n<p>The word timings stay on your computer for 90 days after their last use. To remove them sooner, open <strong>Settings &gt; Clear transcription cache</strong>. Captions you’ve already placed and edited stay in your project.</p>\n<h2>Get 1.1.15 on Windows</h2>\n<p>In the Premiere Pro or After Effects panel, open <strong>Settings &gt; Check for updates</strong> and choose <strong>Download update</strong>. When the installer asks, save your work and close both Adobe apps. If this is your first install, <a href=\"https://api.captionsgen.com/api/download/windows\">download the Windows setup</a> and choose which apps to install it for.</p>"
  },
  {
    "slug": "captions-gen-1-1-14",
    "date": "2026-11-18",
    "modified": "2026-11-25",
    "version": "1.1.14",
    "title": "Captions Gen 1.1.14 brings faster multi-clip captions to Premiere Pro and After Effects",
    "desc": "Transcription ran over 50% faster across Base, Small and Turbo in our four-clip Windows test. Reusing the speech model used about 25% to 45% less CPU time, depending on the model. Switch from Plain to Karaoke Pill and keep your edited words. One Undo restores the previous style for every caption you switched.",
    "body": "<h2>Keep your edits when switching styles</h2>\n<p>Switch from Plain to Karaoke Pill, try another style, then press Undo twice. Each press restores one style across the whole batch. Your edited words stay in place in Premiere Pro and After Effects. Plain captions fit smaller frames, and new Premiere graphics have fewer controls.</p>\n<h3 id=\"premiere-edit-test\">What survived a Premiere style change?</h3>\n<p>In the November 18 Windows upgrade test, we generated five Plain captions and changed the first to “I TOO SOON” in Premiere’s Properties panel. We switched the batch to Karaoke Pill, then Subtitle Box. Two Undos and two Redos restored the expected styles. All five captions kept their wording, and the edited line was still there when we reopened the project.</p>\n<figure class=\"caption-example\"><img src=\"/img/guides/premiere-1-1-14-edited-caption.png\" width=\"960\" height=\"540\" loading=\"lazy\" alt=\"The words I TOO SOON NOW in a dark subtitle box over a Premiere test pattern at frame 15.\"><figcaption>From a separate 1.1.14 release-candidate test in Premiere Pro 26.5.2. We changed the line to “I TOO SOON NOW”, reopened the project and exported it. This is frame 15 of that export.</figcaption></figure>\n<p>To try a correction in the current panel, <a href=\"/blog/free-caption-plugin-premiere-pro.html#edit-generated-words\">change one word in the six-second practice clip</a>.</p>\n<h2>How much faster is transcription?</h2>\n<p>We timed four uncached clips with about 20 seconds of selected audio on one Windows PC. Reusing the speech model made transcription over 50% faster with each model we tested. Turbo took 16.98 seconds, down from 27.18. Small took 5.85 seconds, down from 11.88. Base took 3.54 seconds, down from 8.35.</p>\n<p>The engine used about 25% to 45% less CPU time, depending on the model (25.1% for Turbo, 36.5% for Small and 46.3% for Base). Results are medians of three runs before and after model reuse, from audio extraction through caption grouping. Timeline placement and playback are outside those timings.</p>\n<p>In a separate preview test, the engine and its helpers held 58 MiB less committed memory after 65 seconds idle. The next uncached preview took about a third of a second longer to open. Cached previews still opened in about 6 milliseconds.</p>\n<h2>Get the Windows update</h2><p>Open <strong>Settings &gt; Check for updates</strong> in Captions Gen. For a first install, <a href=\"https://api.captionsgen.com/api/download/windows\">download the Windows setup</a> and choose Premiere Pro, After Effects, or both.</p>"
  },
  {
    "slug": "captions-gen-1-1-13",
    "date": "2026-11-12",
    "version": "1.1.13",
    "title": "Captions Gen 1.1.13: edit captions in the Premiere panel",
    "desc": "Edit caption text in Premiere without leaving Captions Gen. Changes that keep the same word count preserve the existing highlight timing.",
    "body": "<p>Captions Gen 1.1.13 adds an editor for generated captions in Premiere Pro. The Windows plugin is still free and the setup includes both Premiere Pro and After Effects.</p>\n<h2>Edit a caption in the panel</h2>\n<p>Select a Captions Gen graphic in the Premiere timeline. Edit the words in the Captions Gen panel and click <strong>Apply caption</strong>. The editor stays in place as you move between captions. It is hidden while you are in Settings.</p>\n<p>If the word count stays the same, the edit keeps the existing highlight timestamps. If you add or remove a word, Captions Gen updates the timing and uses source audio when needed and available. Play the caption back to check the result.</p>\n<p>Older graphics may still need Premiere’s Properties panel. Generate fresh captions with 1.1.13 to try the in-panel editor.</p>\n<h2>Switch tabs with the keyboard</h2>\n<p>Press <strong>Tab</strong> to reach Presets, Customize, or Settings, then press <strong>Enter</strong> to open it. The panel also blocks more accidental text and image drags.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the free Windows setup</a> or open <strong>Settings &gt; Check for updates</strong> in Captions Gen. Save your work and close the Adobe apps when the installer asks. You can choose Premiere Pro, After Effects, or Both during setup.</p>"
  },
  {
    "slug": "captions-gen-1-1-11",
    "date": "2026-11-10",
    "version": "1.1.11",
    "title": "Captions Gen 1.1.11: Windows speech-model recovery and clearer diagnostics",
    "desc": "Recover built-in models when Windows blocks cached model links, with clearer diagnostics and support emails that retain the stored log excerpt.",
    "body": "<p>Captions Gen 1.1.11 improves speech-model loading on Windows and adds clearer diagnostics for model-access failures. The plugin remains free for Premiere Pro and After Effects on Windows.</p>\n<h2>Recovery when Windows blocks cached model links</h2>\n<p>When Windows reports error 448 while opening the linked files of a built-in speech model, Captions Gen can download an ordinary-file copy of that same model revision and use it instead. A completed copy is reused on later starts and can be used offline.</p>\n<p>The first recovery needs an internet connection and additional free disk space. It leaves the original model cache in place. This recovery applies to the built-in models; it does not automatically replace custom-model folders.</p>\n<h2>More useful model diagnostics</h2>\n<p>Model-access failures now include limited technical details about model files and runtime versions. If a problem continues, use <strong>Settings &gt; Report a bug</strong> and include the model name and exact error.</p>\n<p>A bug report includes a recent engine-log excerpt of up to 20,000 characters. The support email now keeps that same stored excerpt without a second, shorter cutoff, so diagnostic details near its beginning or middle are retained. It does not include the complete service log. Review your report and avoid including sensitive project information.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the free Windows installer</a> directly. No email address or payment card is required; newsletter signup is optional. Choose Premiere Pro, After Effects, or Both during setup.</p>\n<p>For an existing installation, open <strong>Settings &gt; Check for updates</strong> in your Adobe panel. Save your work, close Premiere Pro and After Effects when the installer asks, then reopen them. The full setup is available when adding another panel.</p>\n<p>Existing usage-statistics choices are preserved. Active sessions still require your explicit opt-in; the separate installation registration does not become a usage profile. Transcription continues to run locally. See the <a href=\"/privacy.html#plugin-stats\">plugin privacy details</a> and <a href=\"/product.html\">current requirements and release limits</a>.</p>"
  },
  {
    "slug": "captions-gen-1-1-10",
    "date": "2026-11-10",
    "version": "1.1.10",
    "title": "Captions Gen 1.1.10: separate installation counts and optional usage stats",
    "desc": "Installation registration is separate from optional usage statistics. Existing opt-outs are preserved, with active sessions only after you allow stats.",
    "body": "<p>Captions Gen 1.1.10 separates basic installation counting from optional usage statistics. The plugin remains free for Premiere Pro and After Effects on Windows.</p>\n<h2>One registration for a fresh installation</h2>\n<p>A new installation registers when its local engine first starts successfully. Reopening Captions Gen, updating it or reinstalling normally does not add another registration while its saved app data remains. Existing installations are not counted as new.</p>\n<p>This registration uses a one-off random receipt, separate from the optional usage ID. It does not include an email address, hardware identifier, project name, audio or video. Clearing the app's saved data or using another Windows account can register again, so installation counts are not verified people.</p>\n<h2>Usage statistics stay optional</h2>\n<p>Active sessions are reported only after you explicitly allow usage stats. Choosing <strong>No</strong> keeps optional usage reporting off and does not limit caption generation. Earlier opt-out choices are preserved when you update.</p>\n<p>If you turn usage stats off after allowing them, Captions Gen stops new optional activity reports and requests deletion of that usage history. If the connection is unavailable, it keeps the deletion request to retry. The separate installation registration does not become a usage profile.</p>\n<p>Read the <a href=\"/privacy.html#plugin-stats\">plugin privacy details</a> for the information involved, retention and deletion behavior.</p>\n<h2>Download or update</h2>\n<p><a href=\"https://api.captionsgen.com/api/download/windows\">Download the free Windows installer</a> directly. No email address or payment card is required; newsletter signup is optional. Choose Premiere Pro, After Effects, or Both during setup.</p>\n<p>If Captions Gen is already installed, open <strong>Settings &gt; Check for updates</strong> in your Adobe panel. Save your work and close the Adobe apps when the installer asks, then reopen them. The full setup is available when adding another panel.</p>\n<p>The <a href=\"/product.html\">current product facts</a> describe supported Adobe versions, Windows requirements and release limits. This release does not add a Mac installer or change the caption design workflow.</p>"
  },
  {
    "slug": "captions-gen-1-1-9",
    "date": "2026-11-08",
    "version": "1.1.9",
    "title": "Captions Gen 1.1.9: now in After Effects",
    "desc": "Install Captions Gen for Premiere Pro, After Effects, or both with one Windows setup. Shared speech models, editable captions and panel-aware updates.",
    "body": "<p>Captions Gen 1.1.9 brings the caption panel to After Effects. One Windows setup installs the Premiere Pro panel, the After Effects panel, or both.</p>\n<p>Follow the <a href=\"/blog/how-to-add-captions-in-after-effects.html\">After Effects installation and first-caption guide</a> for source-layer selection, generating captions, text corrections and rendering.</p>\n<video controls muted playsinline preload=\"metadata\" poster=\"https://captionsgen.com/update/media/1.1.8/poster.jpg\" style=\"display:block;width:100%;height:auto;border-radius:12px;margin:20px 0;\"><source src=\"https://captionsgen.com/update/media/1.1.8/whats-new.mp4\" type=\"video/mp4\"></video>\n<p>The video above shows the shared caption design and editing features.</p>\n<h2>Native caption layers in After Effects</h2>\n<p>Select an audio or video layer in your composition, choose a look and press Generate Captions. Captions appear as native, editable layers. Use the Captions tab to find and edit words, or use Apply style to change the look of the existing batch.</p>\n<h2>Choose your Adobe apps during setup</h2>\n<p>Download <strong>CaptionsGen-Setup-1.1.9.exe</strong> with a direct download, without an email address. Choose <strong>Premiere Pro</strong>, <strong>After Effects</strong>, or <strong>Both</strong>. You only need one setup, and both panels share the same transcription engine, downloaded models and Models folder.</p>\n<p>Keep Creative Cloud Desktop installed. Save your work and close Premiere Pro and After Effects when the installer asks. Complete Adobe's installation and permission prompts, then reopen your app. In Premiere, open <strong>Window &gt; UXP Plugins &gt; Captions Gen</strong>. In After Effects, open <strong>Window &gt; Extensions &gt; Captions Gen</strong>.</p>\n<h2>Custom models and edited captions in both panels</h2>\n<p>Copy a compatible Faster Whisper/CTranslate2 model folder into the shared Models folder, refresh the list and choose its spoken language. The panel can use that model automatically when you select the language. Search the language menu to find any supported spoken language quickly.</p>\n<p>After editing caption text, select the changed captions and use <strong>Update animation</strong>. Available word timings are retained, and added words can be aligned against the original audio. If timing has to be estimated, the panel tells you. Review playback after edits.</p>\n<p>Spoken language describes the audio being transcribed. This does not translate an English video into another language, and animated captions do not replace native subtitle tracks or SRT delivery.</p>\n<h2>Updates follow the panel you are using</h2>\n<p>Open <strong>Settings &gt; Check for updates</strong> in either panel. The updater checks that Adobe panel as well as the shared engine. If the engine updates while an old panel is still open, the panel asks you to restart the correct Adobe app instead of reporting that the old panel is current.</p>\n<p>If you are adding After Effects to an existing Premiere installation, use the full Windows setup and choose the apps you want installed.</p>\n<p>Premiere requires version 25.6 or newer on a supported 64-bit Windows system. After Effects has been tested with <strong>After Effects 2026 on Windows 11</strong>; earlier After Effects versions are not certified for this release. This public release does not include a Mac installer. Captions Gen remains free.</p>"
  },
  {
    "slug": "captions-gen-1-1-8",
    "date": "2026-11-08",
    "version": "1.1.8",
    "title": "Captions Gen 1.1.8: custom models and better caption edits",
    "desc": "Choose compatible custom speech models, search spoken languages, retime edited captions and apply styles to an existing caption batch.",
    "body": "<p>Captions Gen 1.1.8 adds compatible custom speech models, a searchable spoken-language menu and more reliable timing when you edit caption text.</p>\n<video controls muted playsinline preload=\"metadata\" poster=\"https://captionsgen.com/update/media/1.1.8/poster.jpg\" style=\"display:block;width:100%;height:auto;border-radius:12px;margin:20px 0;\"><source src=\"https://captionsgen.com/update/media/1.1.8/whats-new.mp4\" type=\"video/mp4\"></video>\n<h2>Choose the right speech model</h2>\n<p>Copy a compatible Faster Whisper model folder into the shared Models folder, refresh the list and assign the model to a spoken language. Captions Gen can select that model automatically when you choose its language. The panel includes links for finding models and converting supported Whisper models.</p>\n<p>The language menu now includes all supported spoken languages and a search field. Spoken language describes the audio you are transcribing; it does not translate an English video into another language.</p>\n<h2>Edit words and update their animation</h2>\n<p>After editing caption text in Premiere, select the graphic and use Update animation. The panel reads the current text automatically, retains available word timings and can align added words against the original audio.</p>\n<p>Newly saved timing references survive reopening the same project on this computer. Older, transferred or evicted references can still require audio alignment. If alignment is uncertain, the panel clearly marks the timing as estimated so you can check it against the audio.</p>\n<h2>Change the look of existing captions</h2>\n<p>Changing a caption design switches the main action to Apply style for the current batch. You can update its appearance without transcribing the speech again. Undo and Redo restore the style change in one step.</p>\n<h2>A more consistent panel</h2>\n<p>Buttons, preset saving, caption editing and model controls now share the same typography, spacing and focus treatment. Dropdown arrows make choices clearer, and dialogs stay usable in narrow panels. This update also includes speech-model loading fixes and restricted diagnostic details for support.</p>\n<p>Requires Windows 10/11 and Premiere Pro 25.6 or newer. After installing, restart Premiere to load the updated panel and signed text reader. Captions Gen remains free.</p>\n<p><strong>Windows installation:</strong> these installers are still Authenticode-unsigned. This update does not resolve Windows 11 Smart App Control blocking. Contact business@captionsgen.com if Windows blocks installation.</p>\n"
  },
  {
    "slug": "captions-gen-1-1-4",
    "date": "2026-11-05",
    "version": "1.1.4",
    "title": "Captions Gen 1.1.4: clearer model status and loading errors",
    "desc": "More accurate model readiness checks for custom caches, clearer model-loading errors, and improved handling of custom Python settings during updates.",
    "body": """
<p>Captions Gen 1.1.4 improves speech-model readiness checks and makes model-loading failures easier to understand.</p>
<h2>Model status follows your cache</h2>
<p>If you use a custom Hugging Face cache, the panel now checks that location when reporting which models are ready. It checks the required model files rather than relying on a cache folder name.</p>
<h2>Custom Python settings and clearer errors</h2>
<p>The updated updater preserves supported custom Python settings. If a model cannot be opened, Captions Gen now reports a model-loading error instead of a misleading audio or clip message.</p>
<p>If your setup relies on custom Python settings, run this update manually from the environment that already works. Your older updater still controls the first installation handoff.</p>
<p>Requires Windows 10/11 and Premiere Pro 25.6 or newer. Install the update and restart Premiere. Captions Gen remains free, with no transcription time limit.</p>
<p><strong>Windows 11 installation note:</strong> Windows installers remain unsigned. This release does not resolve Smart App Control blocking. Contact business@captionsgen.com if Windows blocks installation.</p>
""",
  },
  {
    "slug": "captions-gen-1-1-2",
    "date": "2026-10-29",
    "version": "1.1.2",
    "title": "Captions Gen 1.1.2: animate edited words, with cleaner controls",
    "desc": "Update word animation after editing caption text in Premiere, including added words. Plus a quieter panel and fixes for caption grouping, placement and installation.",
    "body": """
<p>Edited a caption after generating it? Captions Gen 1.1.2 can update its word animation to include the revised text and newly added words.</p>
<h2>Update animation after editing text</h2>
<p>Select an edited Captions Gen graphic on the timeline. When the panel detects the change, <strong>Caption text changed</strong> appears with <strong>Update animation</strong>. Click it to retime the selected edited graphics. Unchanged captions in the selection keep their existing timing, and the notice disappears after the update.</p>
<p>On Premiere Pro 26, the installer includes a signed local text reader, so the panel can read your current edits without copying or pasting text. Restart Premiere after installing the update. The CCX panel file alone does not include that reader.</p>
<p>Each graphic supports up to <strong>eight animated words</strong>. New timings are estimates: play the result against the audio and adjust if needed. This works with Captions Gen graphics, not Premiere's native subtitle tracks or arbitrary titles. An older same-count edit made before the panel first observes a caption cannot always be detected; subsequent edits in that session are detected.</p>
<h2>Fewer controls in the footer</h2>
<p><strong>Generate Captions</strong> stays the main action. <strong>Save preset…</strong> now sits beside the preset name, with options to save a new preset, update your own edited preset or revert changes. Saving a preset is optional: your design changes already apply to the next generation.</p>
<p><strong>Apply style</strong> appears near the preview when the current design differs from the last generated captions. Their ⋯ menu contains <strong>Remove generated captions</strong>. This is separate from Premiere's <strong>Edit &gt; Undo</strong>, which can undo an animation update.</p>
<h2>Grouping, placement and installation fixes</h2>
<p>This update also includes fixes for caption grouping and placement, including missing graphics reported on Spanish Premiere, and verifies that Adobe installed the actual new panel files. Local generation tests passed in English and Spanish Premiere. If replacing an earlier test build needs Windows administrator approval, the installer asks for Adobe removal and installation and preserves this panel's settings around the replacement.</p>
<p>Requires Windows 10/11 and Premiere Pro 25.6 or newer. Install the update, restart Premiere, then try an edit on a short caption.</p>
<p><strong>Windows 11 installation note:</strong> Smart App Control may still block the currently unsigned Windows installers on some PCs. Windows code-signing verification is in progress; 1.1.2 does not resolve that installation restriction. Please contact us if Windows blocks installation.</p>
""",
  },
  {
    "slug": "captions-gen-1-1-0",
    "date": "2026-10-21",
    "version": "1.1.0",
    "title": "Captions Gen 1.1: now free, with 18 new caption looks",
    "desc": "The 15-minute limit is gone: Captions Gen is now free. Plus 18 presets with the looks creators use, free fonts, instant previews and a simpler panel.",
    "body": """
<p>Captions Gen is free now. The 15-minute limit is gone, with no watermark and no subscription.</p>
<h2>Free, with no time limit</h2>
<p>Transcription, word-by-word karaoke captions, the built-in presets and the live preview are free to use, with no time limit, no watermark and no subscription. If you bought a license, it stays active. Thank you for the early support. To hear about new features, use <strong>Get updates by email</strong> in Settings.</p>
<h2>18 presets with the looks creators use</h2>
<p>New presets: Bold Impact, Beast Comic, Karaoke Pill, Karaoke, Punch, Gamer, Glow, Podcast, Minimal, Subtitle Box, Clean Fade and Serif Story, next to the classics Clean, Typewriter, Spring, Rise and Smooth. Each preset sets the font, case and how many words show at once. The installer adds the free fonts they use: Montserrat, Anton, Bangers, Luckiest Guy, Inter and DM Serif Display.</p>
<p><img src="https://captionsgen.com/img/styles/Bold-Impact.png" alt="Bold Impact caption preset" loading="lazy" style="max-width:100%;border-radius:12px"></p>
<h2>A simpler panel</h2>
<p>The panel now has three tabs. <strong>Presets</strong> is where you pick a look, <strong>Customize</strong> is where you change it, and Generate stays at the bottom of both. Edits apply right away; <strong>Update preset</strong> or <strong>Save as new</strong> keeps them. Star a preset as your main one and the panel opens on it every time. A preset's ⋯ menu can duplicate it or export it as a file to share, and <strong>Import</strong> adds one. Restyle is now called <strong>Apply style to placed captions</strong>.</p>
<h2>Instant previews</h2>
<p>Preset previews are saved on your computer and prepared in the background, so tapping a preset shows it right away instead of after several seconds.</p>
<h2>A short intro for new users</h2>
<p>New installs open with a four-step walkthrough of the basics. You can watch it again from Settings › Show the intro again.</p>
<h2>Optional usage stats</h2>
<p>The panel asks once whether you want to share anonymous usage stats to help me improve it. No means no: it stops sending anything. The <a href="https://captionsgen.com/privacy.html">privacy page</a> lists exactly what is sent.</p>
""",
  },
  {
    "slug": "captions-gen-1-0-9",
    "date": "2026-10-18",
    "version": "1.0.9",
    "title": "Captions Gen 1.0.9: cleaner outlines and timing that follows speech",
    "desc": "Outlines no longer cut through neighbouring letters, letter spacing is in real pixels, captions wait for the next word after a pause, and you can report a bug from Settings.",
    "body": """
<p>1.0.9 fixes the two things people noticed most on the timeline: outlines and timing.</p>
<h2>Outlines sit behind the letters</h2>
<p>With a thick outline and tight letters, the black outline of one letter used to cut into the letter before it. You saw it most with Impact. Every caption template now draws all outlines first and all letters on top, the same way Premiere's own text does.</p>
<h2>Letter spacing in pixels</h2>
<p>The Letter spacing slider now goes from 0 to 16 px in steps of 1, and the live preview follows it exactly. Before, one step on the slider was 10 px on the timeline.</p>
<h2>Timing that follows speech</h2>
<p>Word times are snapped to the sound, so pauses stay pauses. Captions and the karaoke highlight now wait for the next word instead of running ahead of it.</p>
<h2>Report a bug or request a feature</h2>
<p>Settings has two new buttons, <strong>Report a bug</strong> and <strong>Request a feature</strong>. Your message comes straight to me, with the version numbers and the engine log attached for bug reports. Help &amp; FAQ now opens captionsgen.com.</p>
""",
  },
  {
    "slug": "captions-gen-1-0-8",
    "date": "2026-10-07",
    "version": "1.0.8",
    "title": "Captions Gen 1.0.7 and 1.0.8: start the engine from the panel",
    "desc": "When the caption engine isn't running, the panel now has a Start engine button, so you no longer need the Start menu.",
    "body": """
<p>Captions Gen runs a small engine on your computer for transcription and previews. It starts with Windows, but Windows can switch that off (Task Manager › Startup apps). When that happened, the panel said <em>Caption engine is offline</em> and the only way back was the Start menu.</p>
<p>The offline card now has a <strong>Start engine</strong> button. Press it, allow it if Premiere asks, and the panel picks the engine up within a few seconds.</p>
<p>1.0.8 is the same change. It was republished with a new version number because Creative Cloud skips installing a panel whose version hasn't changed.</p>
""",
  },
  {
    "slug": "captions-gen-1-0-6",
    "date": "2026-09-05",
    "version": "1.0.6",
    "title": "Captions Gen 1.0.6: works in Premiere Pro in any language",
    "desc": "Fixes empty caption boxes in non-English Premiere Pro, makes Text case work on the timeline, and stops free minutes being counted twice for the same clip.",
    "body": """
<p>A customer running Premiere Pro in Spanish sent a report that led to three fixes.</p>
<h2>Captions in non-English Premiere Pro</h2>
<p>In a translated Adobe install every caption showed up as an empty box. The caption templates looked up their settings by English name, and After Effects translates those names. They now look settings up by position, which works in every language.</p>
<h2>Text case on the timeline</h2>
<p>The ABC / abc / Abc control changed the preview but not the captions in Premiere, because the templates had All Caps switched on. That's off now, so the case you pick is the case you get.</p>
<h2>Free minutes counted once per clip</h2>
<p>In the free version, the same clip could use up free minutes again after clearing the cache or switching the model. Each clip range is now counted once.</p>
""",
  },
  {
    "slug": "captions-gen-launch",
    "date": "2026-08-26",
    "version": "1.0.5",
    "title": "Captions Gen is out: animated captions inside Premiere Pro",
    "desc": "Captions Gen launches: local transcription, word-by-word karaoke captions as editable Motion Graphics, animation presets, and in-app updates.",
    "body": """
<p>Captions Gen is a Premiere Pro plugin for Windows that turns speech into animated, word-synced captions on your timeline.</p>
<h2>What it does</h2>
<ul>
<li><strong>Transcribes on your computer</strong> with Whisper. No upload, no account, no monthly minutes.</li>
<li><strong>Places editable Motion Graphics</strong> on the track above your clip, one per caption, timed to the words.</li>
<li><strong>Karaoke highlights</strong>: colour swap, pop or a pill behind the active word.</li>
<li><strong>Presets and a live preview</strong>: Beast, Hormozi, Clean, Neon, Bubble and more, or build your own look and save it.</li>
<li><strong>Restyle</strong> swaps the look of captions you already placed, and <strong>Undo</strong> removes them.</li>
</ul>
<h2>Fixed before launch</h2>
<p>The first week of testing brought a run of fixes: Out animations now play, captions stay inside the frame on 16:9, the background box grows with multi-line captions, and a new <strong>Box bounces with the highlight</strong> option is there for the bouncy look.</p>
<h2>Updates are built in</h2>
<p>When a new version is out, the panel shows an <strong>Update</strong> button. It downloads a small patch, checks it and installs it. Restart Premiere Pro afterwards to load the new panel.</p>
""",
  },
]
