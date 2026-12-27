# -*- coding: utf-8 -*-
# Twenty more captionsgen.com guides. Imported by genblog.py. Each entry: title, desc, h1, body, rel (3 related slugs).
from guidekit import quick, stats, steps, more, tip, note
P = {}

P["subtitles-vs-captions-premiere-pro"] = dict(
modified='2026-12-08',
title="Subtitles vs Captions in Premiere Pro: What's the Difference?",
desc="Choose Subtitle, CEA-608 or CEA-708 in Premiere Pro, then deliver burn-in, SRT or embedded captions. Learn which settings and files actually matter.",
h1="Subtitles vs captions in Premiere Pro",
rel=["how-to-add-captions-in-premiere-pro","closed-captions-premiere-pro","how-to-add-subtitles-in-premiere-pro"],
body=quick(
    "Subtitles show what people say, often in another language. Captions also describe sounds and who's speaking, for viewers who can't hear the audio. In Premiere Pro, both start the same way: you pick a <strong>format</strong> when you create them (Subtitle, CEA-608 or CEA-708), and later choose how to <strong>export</strong> them (burned in, a separate file, or inside the video).",
    "For YouTube, TikTok and most online video: use the <strong>Subtitle</strong> format.",
    "For TV: use what the station asks for, usually <a href=\"closed-captions-premiere-pro.html\">CEA-608 or CEA-708</a>.",
) + """
<h2 id="two-decisions">Two questions to answer first</h2>
""" + steps(
    "<strong>What should the text say?</strong> Just the dialogue, a translation, or also speakers and sounds like [laughs]?",
    "<strong>What file does the viewer or client need?</strong> Words in the picture, an SRT file, or a TV caption stream?",
) + """
<p>The format doesn't fix the words for you. Always read the captions through.</p>
<figure class="caption-example"><img src="/img/guides/native-caption-delivery.svg" width="960" height="1000" loading="lazy" alt="Choose a caption format first, then choose visible burn-in, a sidecar subtitle file or a supported embedded stream"/><figcaption>First the format, then how it leaves Premiere.</figcaption></figure>

<h2 id="subtitle-format">The Subtitle format (most videos)</h2>
<p>Choose <strong>Subtitle</strong> in Create captions. You can style it freely in Properties and save the look as a <a href="premiere-pro-caption-presets.html">Track Style</a>. Then:</p>
<ul>
<li><strong>Burn it in</strong> if the look must stay (social media).</li>
<li><strong>Export an SRT</strong> if viewers should turn it on and off (YouTube). An SRT doesn't keep your font or colors.</li>
</ul>

<h2 id="closed-caption-format">CEA-608 and CEA-708 (TV)</h2>
<p>These are TV closed-caption standards, with stricter rules for fonts and characters. Ask the station which one, and which file type, they accept. Steps in the <a href="closed-captions-premiere-pro.html">closed captions guide</a>.</p>
""" + more("Which file types go with which format?", """<p>Adobe lists different tracks per file type: SCC holds 608, MCC holds 608 and 708, XML and STL have their own sets. A video with words burned in is not the same as a separate caption stream a TV station asked for.</p>""") + """

<h2 id="choose-output">How to export each one</h2>
<ul>
<li><strong>Words in the picture:</strong> Export &gt; Captions &gt; <strong>Burn Captions Into Video</strong>. See <a href="burn-in-captions-premiere-pro.html">burn in captions</a>.</li>
<li><strong>Separate file:</strong> Export &gt; Captions &gt; <strong>Create Sidecar File</strong>. See <a href="import-srt-premiere-pro.html">SRT files</a>.</li>
<li><strong>Inside the video:</strong> only with some formats and file types. Test in a player with captions turned on.</li>
</ul>
<p>Always open the exported file to check. Premiere's preview alone doesn't prove the export worked.</p>

<h2 id="switching-format">Picked the wrong format?</h2>
<p>Save the project, then create a new track from your checked transcript in the right format. Compare it with the old one before deleting anything. Need another language? Premiere's <strong>Translate captions</strong> makes a new track. See <a href="premiere-pro-captions-language.html">caption language</a>.</p>

<h2 id="animated-graphics">Where animated captions fit</h2>
<p>Animated captions, like word highlights, are graphics in the picture, not subtitles or closed captions. Premiere's <a href="word-by-word-captions-premiere-pro.html">Single Word layout</a> does one word at a time. For a moving highlight, see <a href="highlight-words-in-captions-premiere-pro.html">highlight words</a>. <a href="/product.html">Captions Gen</a> makes these automatically and can also export them as an SRT file.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption formats and creation settings</a>, <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">export choices</a>, <a href="https://support.google.com/youtube/answer/2734698?hl=en">YouTube caption-file support</a>, and <a href="/product.html">Captions Gen product facts</a>.</p>
""")

P["how-to-add-subtitles-in-premiere-pro"] = dict(
modified="2026-12-27",
title="How to Add Subtitles in Premiere Pro From SRT or Text",
desc="Add subtitles to Premiere Pro from an existing SRT or manually prepared text, check their timing, apply a style and export the matching video and subtitle file.",
h1="How to add subtitles in Premiere Pro",
rel=["how-to-add-captions-in-premiere-pro","import-srt-premiere-pro","change-caption-font-premiere-pro"],
body=quick(
    "There are two ways to add subtitles in Premiere Pro. <strong>No subtitles yet?</strong> Let Premiere transcribe the speech and click <strong>Create captions</strong>. <strong>Already have an SRT file?</strong> Choose <kbd>File &gt; Import</kbd> and drag it onto your timeline. Either way you get a subtitle track you can style and export.",
    "Starting from audio only? Follow <a href=\"how-to-add-captions-in-premiere-pro.html\">how to add captions</a>. It's the same steps.",
    "Got a file from a translator? This guide is for you: <a href=\"#import-subtitles\">import it</a>, check the timing, export.",
) + """
<h2 id="prepare-file">Before you import: check the file</h2>
<p>An SRT is a plain text file with numbered lines, start and end times, and the words. Make sure it was made for <strong>this exact edit</strong>. A translator who worked on an older cut, or a version with a countdown at the start, will give you timings that don't line up.</p>
<p>Renaming a Word document to <code>.srt</code> doesn't make it an SRT. It has to have the right structure inside.</p>
<figure class="caption-example"><img src="/img/guides/native-subtitle-import.svg" width="960" height="1000" loading="lazy" alt="Prepared subtitle text and timecodes go into an SRT, then a Premiere caption track, then video and subtitle delivery"/><figcaption>From a subtitle file to a caption track to the final video.</figcaption></figure>

<h2 id="import-subtitles">How to add subtitles from an SRT</h2>
""" + steps(
    "Open the sequence and choose <kbd>File &gt; Import</kbd>. Pick the <code>.srt</code> file.",
    "Find it in the Project panel and <strong>drag it onto your timeline</strong>. Premiere makes a subtitle track.",
    "Turn on the track's eye icon. Play the start, the middle and the end, and check the words match the voice.",
    "All subtitles late or early by the same amount? Select them all and move them together. Getting worse over time? See <a href=\"fix-caption-timing-premiere-pro.html\">fix caption timing</a>.",
) + """

<h2 id="manual-subtitles">Write a short SRT yourself</h2>
<p>For a few lines, you can type an SRT in any plain text editor. It looks like this:</p>
<pre><code>1
00:00:01,000 --&gt; 00:00:03,200
Welcome to the workshop.

2
00:00:03,400 --&gt; 00:00:05,800
Let's set up the first shot.</code></pre>
<p>Leave a blank line between subtitles and save as UTF-8. For anything longer than a minute, let Premiere transcribe instead. Typing every time by hand takes forever.</p>

<h2 id="style-subtitles">Make the subtitles look good</h2>
<p>Select a subtitle and open <kbd>Window &gt; Properties</kbd>. Pick the font, size and background, then save it as a <a href="premiere-pro-caption-presets.html">Track Style</a> so every line matches. Check a long line afterwards: a new font can change where lines break.</p>
<p>Need a second language? Current Premiere has <strong>Translate captions</strong> (it uses Adobe's cloud). Or import the translator's SRT as its own track. See <a href="premiere-pro-captions-language.html">caption language</a>.</p>

<h2 id="export-subtitles">Export the video with subtitles</h2>
<p>Open Export and expand <strong>Captions</strong>:</p>
<ul>
<li><strong>Burn Captions Into Video:</strong> the words become part of the picture. Best for social media.</li>
<li><strong>Create Sidecar File (SRT):</strong> a separate subtitle file viewers can turn on or off. Upload it next to the video on YouTube.</li>
</ul>
<p>More on this in <a href="import-srt-premiere-pro.html">import and export SRT files</a>.</p>

<h2 id="subtitle-problems">Something looks wrong?</h2>
<ul>
<li><strong>No subtitle track appears:</strong> the file probably isn't a real SRT. Open it in a text editor and check.</li>
<li><strong>Track is there, but no text:</strong> see <a href="premiere-pro-captions-not-showing.html">captions not showing</a>.</li>
<li><strong>Font is gone after export:</strong> an SRT file doesn't carry fonts. The player picks its own look. Burn the subtitles in if the look matters.</li>
</ul>
<p>Want animated, word-by-word subtitles instead? <a href="/product.html">Captions Gen</a> makes them from the audio. It can also <a href="srt-to-animated-captions-premiere-pro.html">turn your SRT file into animated captions</a>. An SRT has no word timing, so the word highlights are estimated. You can export the captions as an SRT again with Export SRT.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/import-caption-file-from-third-party-service.html">caption-file import</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/supported-file-formats-for-captions.html">supported formats</a>, <a href="https://support.google.com/youtube/answer/2734698?hl=en">basic SRT structure and UTF-8 support</a>, and <a href="/product.html">plugin output limits</a>.</p>
""")

P["change-caption-font-premiere-pro"] = dict(
modified='2026-12-08',
title='How to Change Caption Font in Premiere Pro (All at Once)',
desc='Select a caption, open Window > Properties and pick a font. Use a Track Style to change every caption at once, and fix missing or substituted fonts.',
h1="How to change the caption font in Premiere Pro",
rel=["best-fonts-for-captions","premiere-pro-caption-presets","how-to-add-captions-in-premiere-pro"],
body=quick(
    "Select a caption on the timeline, open <kbd>Window &gt; Properties</kbd> and pick a new font. To change every caption at once, save that look as a <strong>Track Style</strong> and apply it to the caption track.",
    "Font missing from the list? Install it or turn it on in Adobe Fonts, then restart Premiere.",
    "Only one caption changed? You edited that caption alone. Update the Track Style instead.",
) + """
<h2 id="identify-text">First: is it a caption or a graphic?</h2>
<p>Premiere has different kinds of text, and each has its own font settings. Click the text on your timeline and check where it sits:</p>
<ul>
<li><strong>On a caption track</strong> (the track above your video): a normal caption. This guide is for you.</li>
<li><strong>On a video track</strong>: a graphic, such as text from the Type tool, converted captions or captions from a plugin like Captions Gen. Change its font in that graphic's own controls. For Captions Gen, see <a href="#plugin-fonts">fonts in Captions Gen</a>.</li>
</ul>
<p>No captions yet? Start with <a href="how-to-add-captions-in-premiere-pro.html">how to add captions</a> or <a href="how-to-add-subtitles-in-premiere-pro.html">how to add subtitles</a>, then come back.</p>
<figure class="caption-example"><img src="/img/guides/native-caption-font.svg" width="960" height="1000" loading="lazy" alt="Identify a caption track or graphic, change its text appearance, then review long lines and the exported result"/><figcaption>What you select on the timeline decides which font controls you get. <a href="/img/guides/native-caption-font.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="change-font">Change the font of one caption</h2>
""" + steps(
    "Move the playhead onto a caption and click that caption clip on the timeline.",
    "Open <kbd>Window &gt; Properties</kbd> and pick a font and weight (for example Bold).",
    "Adjust the size, color, outline, shadow or background so it reads well on your footage.",
    "Play a long caption and a bright shot. Wide fonts can wrap onto extra lines or run off the screen.",
) + tip("Making a vertical video (1080 x 1920)? Try a size between 55 and 75 pixels as a starting point, then check it on your phone. Every font looks a bit different at the same size.") + """
<p>Writing in another language? Test a line with its accents or special characters. Not every font has them.</p>

<h2 id="whole-track">Change every caption at once</h2>
<p>Changing captions one by one takes forever. A <strong>Track Style</strong> saves your look and applies it to the whole track.</p>
""" + steps(
    "Style one caption the way you like it.",
    "In Properties, click the <strong>+</strong> next to <strong>Track style</strong> and give the style a name.",
    "Save it to your project (or locally, to reuse it in other projects).",
    "Pick that style for the caption track. All captions on the track update.",
) + """
<p>Want to tweak a style you already use? Edit one caption, then choose <strong>Redefine Style</strong>. Read the dialog before you confirm: it can update the whole track or overwrite the saved style. The <a href="premiere-pro-caption-presets.html">caption presets guide</a> explains saving and reusing styles in more detail.</p>

<h2 id="missing-font">The font is missing or looks wrong</h2>
<ul>
<li>Check the font is installed on your computer, or turned on in Adobe Fonts. Wait until it's fully activated.</li>
<li>Reopen the font menu. Still not there? Restart Premiere.</li>
<li>Need the bold or black version? Make sure that exact weight is installed, not only the regular one.</li>
</ul>
""" + more("Replacing a font across the whole project",
"""<p>Premiere also has <strong>Graphics and Titles &gt; Replace Fonts in Project</strong>. It swaps a font everywhere in the project, including titles, not only captions. Save a copy of your project first, and don't use it if your titles and subtitles should keep different fonts.</p>""") + """

<h2 id="font-changed-one">Only one caption changed</h2>
<p>You probably changed that single caption instead of the Track Style. Apply your style to the track again, or use <strong>Redefine Style</strong> so the change covers every caption.</p>
<p>Nothing changed at all? Check that the caption you edited is the one you see in the preview. A second caption track, or a copy of the same text, can make it look like your edit did nothing.</p>

<h2 id="plugin-fonts">Fonts in Captions Gen</h2>
<p>In the Captions Gen panel, pick a preset, open <strong>Customize</strong> and choose your font before you click Generate. Already made captions? Use <strong>Apply style</strong> to change the font of the whole batch at once.</p>
<p>Sharing a custom look with someone? A saved <code>.cgpreset</code> file stores the font name and settings, but not the font itself. They need the same font installed. Using After Effects instead? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-styles-for-captions.html">caption appearance controls</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/redefine-linked-and-track-styles.html">Redefine Style</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/replace-fonts.html">Replace Fonts in Project</a>, and <a href="/product.html">Captions Gen features</a>.</p>
""")

P["premiere-pro-caption-presets"] = dict(
modified='2026-12-08',
title="Premiere Pro Caption Presets: Save, Apply and Share Styles",
desc="Save and apply Premiere Pro Track Styles, reuse caption creation settings, and share Captions Gen designs as .cgpreset files. Illustrated steps and checks.",
h1="Save, apply and share Premiere Pro caption presets",
rel=["change-caption-font-premiere-pro","animated-captions-premiere-pro","best-fonts-for-captions"],
body=quick(
    "To save a caption style in Premiere Pro, select a caption, open <kbd>Window &gt; Properties</kbd>, set the look, then click the <strong>plus (+)</strong> next to <strong>Track style</strong> and choose <strong>Create style</strong>. That saved Track Style is your caption preset: apply it to any caption track.",
    "Save it to <strong>Local styles</strong> to reuse it in other projects on your computer.",
    "Change the style later with <strong>Redefine Style</strong>, and every linked caption updates.",
    "Track Styles don't animate. For word highlights, use an <a href=\"#animated-presets\">animated caption preset</a>.",
) + """
<h2 id="preset-types">Three things called "caption presets"</h2>
<p>Premiere uses the word preset for different things. Pick the one you mean:</p>
<table>
<thead><tr><th>What</th><th>What it saves</th><th>Where</th></tr></thead>
<tbody>
<tr><td><strong>Track Style</strong></td><td>The look: font, color, outline, background</td><td>Properties panel</td></tr>
<tr><td><strong>Create captions preset</strong></td><td>How captions are cut: line length, lines, duration</td><td>The Create captions window</td></tr>
<tr><td><strong>Captions Gen preset</strong></td><td>A full animated design, with the word highlight</td><td>The Captions Gen panel</td></tr>
</tbody>
</table>
<p>Most people searching "save caption style" want the first one. That's next.</p>
<figure class="caption-example"><img src="/img/guides/presets-workflow.svg" width="960" height="1080" loading="lazy" alt="Three preset workflows: caption creation settings, Adobe Track Styles for native caption appearance, and Captions Gen presets for animated graphics"><figcaption>Three kinds of preset, three places in Premiere.</figcaption></figure>

<h2 id="save-track-style">How to save a caption style (Track Style)</h2>
""" + steps(
    "Select one caption on the timeline and open <kbd>Window &gt; Properties</kbd>.",
    "Set the font, size, color, outline and background. Need help with fonts? See the <a href=\"change-caption-font-premiere-pro.html\">caption font guide</a>.",
    "Click the <strong>plus (+)</strong> next to the <strong>Track style</strong> menu and choose <strong>Create style</strong>. Give it a name you'll recognize later.",
    "Pick where to save it: <strong>Project</strong> (this project only) or <strong>Local styles</strong> (every project on this computer).",
    "Choose the style in the <strong>Track style</strong> menu to apply it to the whole caption track.",
) + """
<p>Older tutorials show the Essential Graphics panel. In current Premiere, these controls are in Properties.</p>

<h2 id="update-track-style">Change the style for every caption</h2>
<p>Edit one caption and only that caption changes. To change them all:</p>
""" + steps(
    "Select a caption that uses the style and make your change.",
    "Click <strong>Redefine Style</strong> next to the style menu.",
    "Read the window: you can apply the change to the track or overwrite the saved style. Pick the one you want.",
) + """

<h2 id="creation-preset">Set line length and caption length</h2>
<p>How long each caption is gets decided when you create the captions, not in the style.</p>
""" + steps(
    "In the Text panel, choose <strong>Captions &gt; Create captions from transcript</strong>. New to this? Start with <a href=\"how-to-add-captions-in-premiere-pro.html\">how to add captions</a>.",
    "Pick a <strong>Caption preset</strong>, then check line length, duration, gap and number of lines.",
    "In the <strong>Style</strong> field, choose your saved Track Style so new captions get your look right away.",
) + tip("Vertical video for TikTok or Reels? Use shorter lines and check them on a phone.") + """

<h2 id="share-native-style">Copy or export a caption style</h2>
<ul>
<li><strong>Another project on your computer:</strong> save the style to Local styles and pick it from the style browser.</li>
<li><strong>Another editor:</strong> save the style to the Project and send the project. They also need the same font installed.</li>
<li><strong>An SRT file is not a style.</strong> It only holds text and timing, not your look. See <a href=\"import-srt-premiere-pro.html\">SRT files in Premiere</a>.</li>
</ul>

<h2 id="animated-presets">Animated caption presets</h2>
<p>Track Styles can't animate words. For captions where each word lights up as it's spoken, I make <a href="/product.html">Captions Gen</a>, a free Premiere panel for Windows with 18 animated presets. You can save your own:</p>
""" + steps(
    "Pick a look and change it in <strong>Customize</strong>.",
    "Click <strong>Save preset</strong> and give it a name. It shows under <strong>Your presets</strong>.",
    "To share it, open the preset's <strong>⋯</strong> menu and choose <strong>Export</strong>. You get a <code>.cgpreset</code> file.",
    "The other person clicks <strong>Import</strong> under Your presets and picks the file.",
) + more("What's inside a .cgpreset file?", """<p>The design settings and the font's name. Not the transcript and not the font file itself, so the other computer needs the same font installed. It only works in Captions Gen: Premiere can't open it as a Track Style or SRT.</p><p>To change captions the panel already placed, use <strong>Apply style</strong>. Already have normal Premiere captions you want to animate by hand? See <a href="premiere-pro-captions-to-graphics.html">converting captions to graphics</a>.</p>""") + """

<h2 id="preset-problems">The saved style doesn't show up</h2>
<ul>
<li><strong>Only one caption changed:</strong> you edited that caption alone. Use Redefine Style.</li>
<li><strong>Style missing in a new project:</strong> you saved it to the old Project only. Save it to Local styles.</li>
<li><strong>Font looks different on another computer:</strong> that computer doesn't have the font, or the same weight.</li>
<li><strong>No moving highlight:</strong> Track Styles don't animate. Use <a href="word-by-word-captions-premiere-pro.html">Single Word captions</a> or an animated preset.</li>
</ul>
<p>Want to see the animated looks first? Try the <a href="/#custom">caption designer</a> in your browser.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-styles-for-captions.html">caption styles</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/redefine-linked-and-track-styles.html">Redefine Style</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">Create captions settings</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/apply-linked-and-track-styles.html">applying Track Styles</a>, and <a href="/product.html">Captions Gen features</a>.</p>
""")

P["premiere-pro-captions-to-graphics"] = dict(
modified="2026-12-27",
title='How to Convert Captions to Graphics in Premiere Pro',
desc='Select captions and choose Graphics and Titles > Upgrade Caption to Graphic. What changes, what to do if it is unavailable, and how to keep an SRT copy.',
h1="Convert captions to graphics in Premiere Pro",
rel=["animated-captions-premiere-pro","word-by-word-captions-premiere-pro","how-to-add-captions-in-premiere-pro"],
body=quick(
    "To turn captions (or subtitles) into graphics, select the caption clips on the timeline and choose <strong>Graphics and Titles &gt; Upgrade Caption to Graphic</strong>. Premiere turns them into graphics on a video track, with the same text and timing. Now you can animate them.",
    "Need an SRT file too? <strong>Duplicate the sequence first.</strong> Graphics can't be exported as a subtitle file.",
    "Upgrading doesn't add a word-by-word highlight. You still animate that yourself, or use a plugin.",
) + """
<h2 id="before-converting">Do you need to convert at all?</h2>
<p>Often you don't. Normal captions can already do a lot:</p>
<ul>
<li><strong>Fix words or timing, change the font, keep one look:</strong> stay with normal captions and use a <a href="premiere-pro-caption-presets.html">Track Style</a>.</li>
<li><strong>Show one word at a time:</strong> newer Premiere versions have a <a href="word-by-word-captions-premiere-pro.html">Single Word layout</a>.</li>
<li><strong>Add motion, effects or keyframes:</strong> now converting makes sense.</li>
</ul>

<h2 id="convert-captions">How to convert captions to graphics</h2>
""" + steps(
    "<strong>Fix the captions first.</strong> Correct names, numbers, line breaks and timing while they're still normal captions. Only have a transcript? <a href=\"how-to-add-captions-in-premiere-pro.html\">Create captions</a> first.",
    "<strong>Save and duplicate your sequence.</strong> Keep one copy with normal captions in case you need an SRT file later. Work in the other copy.",
    "<strong>Select the caption clips</strong> on the caption track. Select clips on the timeline, not words in the Text panel.",
    "Choose <strong>Graphics and Titles &gt; Upgrade Caption to Graphic</strong>.",
    "<strong>Play a few of the new graphics.</strong> Check the text, timing and position, and that nothing on a higher track covers them.",
    "Select a graphic and open <strong>Properties</strong> to style or animate it. Try your animation on one caption before you do the whole video.",
) + """
<figure class="caption-example"><img src="/img/guides/captions-to-graphics-workflow.svg" width="960" height="900" loading="lazy" alt="Save a native-caption copy, upgrade selected captions, then animate and render the resulting video-track graphics"><figcaption>Keep a copy with normal captions if you'll need subtitles later. <a href="/img/guides/captions-to-graphics-workflow.svg">Open full-size diagram</a>.</figcaption></figure>
""" + note("Keeping both the normal captions and the graphics in the same sequence? Turn one of them off, or the words show up twice in your video.") + """

<h2 id="after-conversion">What changes after converting</h2>
<table>
<thead><tr><th scope="col">You want to</th><th scope="col">Normal captions</th><th scope="col">Graphics</th></tr></thead>
<tbody>
<tr><th scope="row">Keep one look everywhere</th><td>Use a Track Style</td><td>Style each graphic</td></tr>
<tr><th scope="row">Add motion or effects</th><td>Limited</td><td>Yes, with keyframes and effects</td></tr>
<tr><th scope="row">Export an SRT file</th><td>Yes</td><td>No</td></tr>
<tr><th scope="row">Show text in the video</th><td>Burn in when you export</td><td>Yes, keep the video track on</td></tr>
</tbody></table>
<p>Graphics keep each caption's text and timing, but they don't know when each single word is spoken. For a karaoke-style highlight, you'd add the word changes by hand, or use a tool that knows the word timing.</p>

<h2 id="command-unavailable">The menu item is greyed out</h2>
<p>Check what you selected. The command only works on <strong>caption clips</strong> on a caption track. It doesn't work on:</p>
<ul>
<li>words in the Text panel (that's a transcript; <a href="how-to-add-captions-in-premiere-pro.html">create captions</a> first),</li>
<li>text from the Type tool or plugin graphics (those are already graphics).</li>
</ul>
<p>Captions exist but don't show in the preview? Use the <a href="premiere-pro-captions-not-showing.html">captions not showing guide</a> first. Older tutorials may show different menu names, so check your Premiere version and test on one caption in a copy.</p>

<h2 id="export-graphics">Exporting graphics and subtitle files</h2>
<p><strong>For the animated video:</strong> keep the graphics' video track turned on and export. The Captions export settings don't affect graphics. Export a short test and watch it.</p>
<p><strong>For an SRT file:</strong> use your saved copy with normal captions. If you change any words, change them in both versions. See <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a> and the <a href="import-srt-premiere-pro.html">SRT guide</a>.</p>

<h2 id="generate-animated-graphics">Skip the conversion with Captions Gen</h2>
<p>I make Captions Gen. It listens to your clip, transcribes it on your own computer, and puts animated captions with word-by-word timing straight onto your timeline. So there's nothing to convert. It doesn't import or convert Premiere's own caption track.</p>
<p>It's free for Premiere Pro 25.6 or newer on Windows, with no watermark and no time limit. Pick a preset, click Generate, then check the words and highlights. See the <a href="free-caption-plugin-premiere-pro.html">free plugin guide</a> for setup, or the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a> if you work there.</p>
""" + more("Which one should you use?",
"""<p>Use Premiere's normal captions when you need an SRT file or captions viewers can switch on and off. Use graphics, from converting or from Captions Gen, when the words should be animated and part of the picture. Captions Gen can also <a href="srt-to-animated-captions-premiere-pro.html#export">export its captions as an SRT file</a>. Either way, check the text and timing before you deliver.</p>""") + """
<p class="sources">References checked 9 November 2026: Adobe documents the <a href="https://helpx.adobe.com/premiere/desktop/troubleshooting/limitations-and-known-issues/known-and-fixed-issues.html">Upgrade Caption to Graphic command</a> in its caption-related export guidance; see also <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">creating native captions</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-images-and-graphics/animate-layers-using-the-effect-controls-panel.html">animating graphics with Effect Controls</a> and <a href="/product.html">Captions Gen's output and limitations</a>.</p>
""")

P["premiere-pro-captions-not-exporting"] = dict(
modified='2026-12-08',
title="Premiere Pro Captions Not Exporting: Settings to Check",
desc="Diagnose missing Premiere captions by output type: burned-in text, SRT sidecar, embedded captions or graphics. Check tracks, export range and the actual file.",
h1="Premiere Pro captions not exporting",
rel=["premiere-pro-captions-not-showing","burn-in-captions-premiere-pro","closed-captions-premiere-pro"],
body=quick(
    "Captions not exporting? In the Export window, open <strong>Captions</strong> and set <strong>Export Options</strong> to <strong>Burn Captions Into Video</strong>. That puts the words into the picture, so every player shows them.",
    "Exported an SRT or \"sidecar\" file? The MP4 alone shows no text. Load the SRT in your player or upload it with the video.",
    "Captions missing in the preview too? Fix that first: <a href=\"premiere-pro-captions-not-showing.html\">captions not showing</a>.",
    "Animated captions on a video track (like Captions Gen)? The Captions setting doesn't touch them. <a href=\"#graphics-missing\">Check the video track</a>.",
) + """
<h2 id="identify-delivery">First: how should the captions come out?</h2>
<p>Premiere can export captions three ways. Each one fails differently:</p>
<ul>
<li><strong>Burned in:</strong> the words are part of the picture. Everyone sees them. Best for social media.</li>
<li><strong>Separate file (SRT):</strong> a small text file next to your video. Viewers can turn it on or off. YouTube and many players use this.</li>
<li><strong>Embedded:</strong> captions stored inside the video file. Only some formats and players support this.</li>
</ul>
<p>An MP4 with an SRT next to it can be exactly right, even though opening the MP4 alone shows no words.</p>
<figure class="caption-example"><img src="/img/guides/native-caption-export-check.svg" width="960" height="1000" loading="lazy" alt="Check native burn-in settings, a separate sidecar or supported embedded stream, and video-track output for graphics"/><figcaption>Find out which way your captions should leave Premiere, then check that one.</figcaption></figure>

<h2 id="burn-in-missing">Subtitles not showing in the exported video</h2>
""" + steps(
    "Open the sequence with the captions. Put the playhead on a caption and check you can see it in the Program Monitor.",
    "Make sure the caption track is turned on (eye icon) and the captions are inside the part you export.",
    "In Export, open <strong>Captions</strong> and choose <strong>Burn Captions Into Video</strong>.",
    "Export a short 10-second test to a <strong>new file name</strong>, and open that new file.",
) + tip("Opening an old file by mistake is a common cause. A new name rules it out.") + """

<h2 id="sidecar-missing">The SRT exported, but the player shows nothing</h2>
<p>An SRT file doesn't change the video. Your player has to load it:</p>
<ul>
<li>In a video player, open the subtitle menu and pick the SRT file.</li>
<li>On YouTube or another site, upload the SRT in its captions or subtitles section.</li>
<li>Want the words always visible? Export a second, burned-in version.</li>
</ul>
<p>Timing off or strange characters? See <a href="import-srt-premiere-pro.html">SRT files in Premiere</a>.</p>

<h2 id="embedded-missing">Embedded captions are missing</h2>
<p>Which embedded options you see depends on the caption format and the video format. Not every MP4 export supports every caption type. Check what the client or TV station asked for, then test in a player that shows embedded captions and turn captions on there.</p>
""" + more("Broadcast captions (CEA-608, CEA-708)", """<p>Broadcast captions need specific formats, containers, channels and services. Follow the <a href="closed-captions-premiere-pro.html">closed captions checklist</a> and the recipient's spec sheet.</p>""") + """

<h2 id="graphics-missing">Animated captions are missing</h2>
<p>Captions from Captions Gen, text from the Type tool and converted captions live on <strong>video tracks</strong>. The Captions export setting doesn't control them. Check that:</p>
<ul>
<li>the video track is turned on,</li>
<li>the captions are inside the export range,</li>
<li>no other video or graphic covers them on a track above.</li>
</ul>
<p>A new transcript won't fix a hidden video track, so check these first.</p>

<h2 id="queue-range">Using Media Encoder?</h2>
<p>A job you queued earlier keeps its old settings. After changing captions or export options, queue a <strong>new</strong> short test. When it works, check the start, the middle and the end of the full export.</p>

<h2 id="still-images">Exporting a still frame</h2>
<p>Exporting one frame from the Program Monitor is a different feature. Premiere 25.6.1 has a known issue where captions don't show in Export Frame. Adobe's workaround is to upgrade that caption to a graphic. Keep a copy of your normal captions before you do.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">caption export options</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/supported-file-formats-for-captions.html">supported caption formats</a>, <a href="https://helpx.adobe.com/premiere/desktop/troubleshooting/limitations-and-known-issues/known-and-fixed-issues.html">known issues</a>, and <a href="/product.html">Captions Gen output</a>.</p>
""")

P["premiere-pro-captions-language"] = dict(
modified='2026-12-08',
title='How to Change Caption Language in Premiere Pro',
desc='Set the spoken language before transcribing, install its language pack, and fix captions that came out in the wrong language. Translation is covered too.',
h1="Setting the caption language in Premiere Pro",
rel=["auto-captions-premiere-pro","premiere-pro-speech-to-text-not-working","how-to-add-captions-in-premiere-pro"],
body=quick(
    "Pick the language people <strong>speak</strong> in the video before you transcribe. Turn off auto-detect in <strong>Preferences &gt; Media Analysis &amp; Transcription</strong> if Premiere guesses wrong, choose the language in the transcription options, and install its language pack if it shows a download icon.",
    "Want subtitles in <strong>another</strong> language? Transcribe in the spoken language first, then use <a href=\"#translate-captions\">Translate captions</a>.",
    "Already transcribed in the wrong language? Fix the setting and <a href=\"#wrong-language\">transcribe again</a>.",
) + """
<h2 id="language-or-translation">Spoken language vs. subtitle language</h2>
<p>English video with French subtitles is two jobs. First Premiere has to hear the English. Then the text gets translated. Setting the language to French for English audio doesn't translate anything. It just gives you a bad transcript.</p>
<figure class="caption-example"><img src="/img/guides/native-caption-language.svg" width="960" height="1000" loading="lazy" alt="Identify the spoken language, create and review its transcript, then translate a separate caption track if needed"/><figcaption>Transcribe in the spoken language, then translate.</figcaption></figure>

<h2 id="set-language">How to change the caption language</h2>
""" + steps(
    "Open <kbd>Window &gt; Text</kbd>.",
    "Go to <strong>Preferences &gt; Media Analysis &amp; Transcription</strong>. Turn off auto-detect if you want to choose the language yourself.",
    "Start a transcript and pick the spoken language and the audio track with the voice.",
    "Test on a short part first: set In and Out points and choose <strong>In to Out</strong>. Read the words. If they're right, do the whole video.",
) + more("What does Default language do?", """<p>With auto-detect on, Default language is only the fallback when Premiere can't tell which language it hears. It doesn't force every clip into that language.</p>""") + """

<h2 id="language-pack">Install the language pack</h2>
<p>English comes with Premiere. Other languages need a free download:</p>
""" + steps(
    "In <strong>Text &gt; Transcript &gt; Create transcript</strong>, open <strong>Language</strong>.",
    "Click the download icon next to your language and wait until it's done.",
    "Transcribe again.",
) + """
<p>Still not working? See <a href="premiere-pro-speech-to-text-not-working.html">transcription not working</a>.</p>

<h2 id="wrong-language">Captions came out in the wrong language</h2>
<p>Save a copy of the project first, especially if someone already corrected the text. Fix the language setting, make a new transcript and new captions, and compare them with the old track before you delete it. Names and numbers still need a manual check.</p>
<p>Imported subtitles in the wrong language? Get the right file or translate them. Changing the font won't help.</p>

<h2 id="mixed-language">Two languages in one video</h2>
<p>Transcribe each part separately with its own language. Short switches between languages in one sentence often go wrong, so read those parts carefully. Check <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/languages-supported-by-speech-to-text.html">Adobe's list of supported languages</a> first.</p>

<h2 id="translate-captions">Translate captions to another language</h2>
""" + steps(
    "Fix the captions in the original language first.",
    "In the Captions tab, choose <strong>Translate captions</strong> and pick the target language.",
    "Read the new track: meaning, names, line length and timing.",
    "Show only one language track at a time when you preview and export.",
) + note("Translate captions uses Adobe's cloud and outside translation services. Check your client is OK with that.") + """

<h2 id="captions-gen-language">Languages in Captions Gen</h2>
<p><a href="/product.html">Captions Gen</a> has a searchable language list and Auto-detect. It transcribes on your own computer. Which languages work depends on the speech model you pick. It doesn't translate. Using After Effects? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/get-started/preferences-and-settings/transcription-preferences.html">transcription preferences</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/download-language-packs-from-within-premiere.html">language-pack downloads</a>, and <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/translate-captions.html">cloud caption translation</a>.</p>
""")

P["highlight-words-in-captions-premiere-pro"] = dict(
modified="2026-12-27",
title="How to Highlight Words in Captions in Premiere Pro",
desc="Make a karaoke-style moving word highlight in Premiere Pro with timed graphics, or generate it with Captions Gen. Manual steps, edit checks and output limits.",
h1="How to highlight words in captions in Premiere Pro",
rel=["word-by-word-captions-premiere-pro","animated-captions-premiere-pro","premiere-pro-captions-to-graphics"],
body=quick(
    "To highlight the word being spoken in Premiere Pro captions (the karaoke or CapCut look), you need timed graphics. Premiere's normal captions can't do it. Either <a href=\"#manual-highlight\">build it by hand</a> by converting captions to graphics and coloring each word in turn, or let a plugin like <a href=\"#plugin-highlight\">Captions Gen</a> do it for you.",
    "Want one word on screen at a time instead? That's built in: <a href=\"word-by-word-captions-premiere-pro.html\">Single Word captions</a>.",
    "Just one word always yellow? Select it and change its color. No timing needed.",
) + """
<h2 id="choose-highlight">Which highlight do you want?</h2>
<ul>
<li><strong>One word always colored</strong> (a keyword): select it in the caption and change the color.</li>
<li><strong>One word on screen at a time:</strong> Premiere's <a href="word-by-word-captions-premiere-pro.html">Single Word layout</a>.</li>
<li><strong>Whole line visible, the spoken word lights up:</strong> that's this guide.</li>
</ul>
<figure class="caption-example"><img src="/img/guides/native-word-highlight.svg" width="960" height="1000" loading="lazy" alt="The same phrase stays visible across three timed states while its active highlighted word moves with speech"/><figcaption>The line stays put. Only the highlight moves with the voice.</figcaption></figure>

<h2 id="manual-highlight">Highlight words by hand</h2>
""" + steps(
    "Create and fix your captions first. Need an SRT too? Duplicate the sequence before the next step.",
    "Select one caption and choose <strong>Graphics and Titles &gt; Upgrade Caption to Graphic</strong>. More in <a href=\"premiere-pro-captions-to-graphics.html\">convert captions to graphics</a>.",
    "Select the first word in the graphic and give it a highlight color.",
    "Find where the next word starts (listen and scrub), cut the graphic there, and move the color to the next word.",
    "Repeat for the line. Keep the font and position the same so nothing jumps.",
    "Play it with sound. Fix any word that changes too early or late.",
) + """
<p>It works, but it's slow: every word is a cut. And when you change the edit, you redo the timing. Fine for one hook line, painful for a whole video.</p>

<h2 id="plugin-highlight">Highlight words automatically with Captions Gen</h2>
<p>I make <a href="/product.html">Captions Gen</a>, a free Premiere panel for Windows. It listens to the audio and makes captions where the spoken word lights up: color swaps, bigger active words or pill backgrounds.</p>
""" + steps(
    "Install it with the <a href=\"free-caption-plugin-premiere-pro.html\">setup guide</a> and wait until the speech model is ready.",
    "Select a clip with speech and pick a preset. Change colors and fonts in <strong>Customize</strong>.",
    "Click <strong>Generate</strong>.",
    "Read through the <strong>Captions</strong> tab: fix names and numbers, then click <strong>Update captions</strong>.",
) + more("How accurate is the word timing?", """<p>The timing comes from the speech recognition, done on your own computer. It's usually close, but always play it back, especially after you change words. Edited words keep their timing where possible; new words are lined up with the audio where possible, otherwise estimated.</p>""") + """

<h2 id="highlight-problems">The highlight looks off</h2>
<ul>
<li><strong>Always a bit early or late:</strong> check for a constant delay. See <a href="fix-caption-timing-premiere-pro.html">fix caption timing</a>.</li>
<li><strong>Off after an edit:</strong> fix only that section.</li>
<li><strong>The line jumps when a word grows:</strong> use a smaller size change, or color only.</li>
<li><strong>Too many words:</strong> use shorter lines so the highlight is easy to follow.</li>
</ul>

<h2 id="highlight-delivery">Exporting highlighted captions</h2>
<p>Highlighted captions are part of the picture, so they export with the video. Hand-made highlights don't give you an SRT file, but Captions Gen can <a href="srt-to-animated-captions-premiere-pro.html#export">export one with Export SRT</a>. Otherwise, if a client needs subtitles too, keep a normal caption track. Using After Effects? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">native Single Word layout</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-images-and-graphics/animate-layers-using-the-effect-controls-panel.html">graphics animation controls</a>, and <a href="/product.html">Captions Gen features and limits</a>.</p>
""")

P["closed-captions-premiere-pro"] = dict(
modified='2026-12-08',
title="Closed Captions in Premiere Pro: 608, 708 and Broadcast",
desc="Prepare CEA-608 or CEA-708 captions in Premiere Pro from a delivery brief, choose compatible sidecar or embedded output and verify the exported stream.",
h1="Closed captions in Premiere Pro",
rel=["subtitles-vs-captions-premiere-pro","premiere-pro-captions-not-exporting","how-to-add-captions-in-premiere-pro"],
body=quick(
    "For closed captions in Premiere Pro, first ask the TV station or client which format they need: <strong>CEA-608</strong>, <strong>CEA-708</strong>, an SRT file, or captions burned into the picture. These are not the same. Then pick that format in <strong>Create captions</strong> and the matching option in <strong>Export &gt; Captions</strong>.",
    "<strong>608</strong> is the older TV caption standard. <strong>708</strong> is the digital one. Your spec sheet decides which.",
    "For YouTube or social media you don't need 608/708. Use <a href=\"how-to-add-captions-in-premiere-pro.html\">normal captions</a>.",
) + """
<h2 id="delivery-brief">Get the delivery details first</h2>
<p>Ask for, or write down:</p>
<ul>
<li>the exact video version and frame rate,</li>
<li>the start timecode,</li>
<li>the caption language,</li>
<li>the format (608, 708, SCC, MCC…) and whether captions go <strong>inside</strong> the video file or in a <strong>separate file</strong>.</li>
</ul>
<figure class="caption-example"><img src="/img/guides/native-closed-caption-delivery.svg" width="960" height="1000" loading="lazy" alt="A broadcast delivery brief determines caption format, stream and container, followed by a supported export and receiver-side verification"/><figcaption>The client's spec sheet decides the settings. This guide is not a compliance check.</figcaption></figure>

<h2 id="create-closed-track">How to make closed captions</h2>
""" + steps(
    "Open the final sequence and save a copy.",
    "Transcribe it, or import the caption file you were given. Fix names and mistakes first.",
    "In <strong>Create captions</strong>, set <strong>Format</strong> to what the spec asks for (for example CEA-608 or CEA-708).",
    "Read through the captions: words, timing, who's speaking, and important sounds like [music] or [door slams].",
    "Make sure only the right caption track is turned on.",
) + """
<p>608 and 708 allow fewer styles and characters than normal subtitles. Test the real format instead of designing a fancy look first. The difference is explained in <a href="subtitles-vs-captions-premiere-pro.html">subtitles vs. captions</a>.</p>

<h2 id="sidecar-format">Captions in a separate file</h2>
""" + more("Which file type holds which captions?", """<ul><li><strong>SCC</strong>: CEA-608.</li><li><strong>MCC</strong>: CEA-608 and CEA-708.</li><li><strong>XML</strong> and <strong>STL</strong>: their own combinations, see Adobe's list.</li></ul><p>Renaming an SRT to .scc or .mcc doesn't convert it.</p>""") + """
<p>Option missing in Export? Check the caption track's format first. Premiere only offers the file types that match it.</p>

<h2 id="embedded-stream">Captions inside the video file</h2>
<p>Embedded captions only work in some video formats. Adobe lists MOV and certain MXF types. Open Export, check the caption options and the channel from your spec, and export a short test first. Not every preset in those formats meets every broadcaster's rules.</p>

<h2 id="verify-delivery">Check the exported file</h2>
<p>Play the exported video in a player that supports that caption type and turn captions on. Check the start, a few speaker changes and the end. Seeing captions in Premiere only proves the preview works. For a real delivery, get the recipient's confirmation or quality check.</p>

<h2 id="burn-in-review">Burned-in review copies</h2>
<p>A version with captions burned into the picture is handy for a reviewer, but it doesn't replace closed captions. Name it clearly ("REVIEW") so nobody sends it as the master. Captions missing? See <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a>.</p>

<h2 id="graphics-limit">Animated captions are separate</h2>
<p><a href="/product.html">Captions Gen</a> makes animated captions on your video, not 608/708 caption streams. It can export an SRT file, but an SRT isn't a broadcast caption format. If a broadcaster needs closed captions too, keep a normal Premiere caption track and copy any text fixes to both.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption creation settings</a>, <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">track-specific sidecar and embedded options</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/supported-file-formats-for-captions.html">supported containers</a>, and <a href="/product.html">Captions Gen output limits</a>.</p>
""")

P["how-to-add-text-in-premiere-pro"] = dict(
modified='2026-12-08',
title="How to Add Text in Premiere Pro (Titles and Lower Thirds)",
desc="Add titles and lower thirds with the Premiere Pro Type tool, style them in Properties, animate a simple fade and fix missing or covered text.",
h1="How to add text in Premiere Pro",
rel=["how-to-add-captions-in-premiere-pro","best-fonts-for-captions","premiere-pro-captions-to-graphics"],
body=quick(
    "To add text in Premiere Pro, pick the <strong>Type tool</strong> (press <kbd>T</kbd>), click in the Program Monitor and type. Premiere adds it to the timeline as a graphic. Change the font, size and color in <kbd>Window &gt; Properties</kbd>, and drag its edges on the timeline to set how long it shows.",
    "Adding text for what people say? Use <a href=\"how-to-add-captions-in-premiere-pro.html\">captions</a> instead. Premiere writes and times them for you.",
    "Text not showing? Check the playhead is on the graphic and nothing covers it. <a href=\"#text-problems\">More fixes</a>.",
) + """
<h2 id="title-or-caption">Title or caption?</h2>
<ul>
<li><strong>Titles, name labels (lower thirds), chapter headings:</strong> use the Type tool. That's this guide.</li>
<li><strong>What people say:</strong> use <a href="how-to-add-captions-in-premiere-pro.html">captions</a>. Typing every line by hand takes forever.</li>
<li><strong>Animated speech captions</strong> (word highlights): see <a href="animated-captions-premiere-pro.html">animated captions</a>.</li>
</ul>
<figure class="caption-example"><img src="/img/guides/native-title-workflow.svg" width="960" height="1000" loading="lazy" alt="Create title text in the Program Monitor, style the selected graphic, then set its timing and review the export"/><figcaption>Type it, style it, time it, check it.</figcaption></figure>

<h2 id="create-title">How to add a title</h2>
""" + steps(
    "Put the playhead where the text should start.",
    "Pick the <strong>Type tool</strong> in the toolbar (shortcut <kbd>T</kbd>).",
    "Click in the Program Monitor and type. Check the spelling now, before you copy it around.",
    "On the timeline, drag the graphic's edges to set how long it stays.",
    "Play it with the footage and sound.",
) + """
<p>Older tutorials say Essential Graphics. In current Premiere, the same controls are in <strong>Properties</strong>.</p>

<h2 id="style-title">Style a title or lower third</h2>
<p>Select the text and pick the font, weight, size and color in Properties. Footage too busy? Add an outline or a background box. Test the longest name you'll use.</p>
<p>Keep text off faces and away from where YouTube or TikTok put their buttons. Reuse a design by saving a text style, or copy a finished title and change the words.</p>

<h2 id="animate-title">Make text fade in</h2>
""" + steps(
    "Select the graphic and open <strong>Effect Controls</strong>.",
    "Put the playhead at the start, click the stopwatch next to <strong>Opacity</strong> and set it to 0%.",
    "Move a few frames forward and set Opacity to 100%.",
    "Play it back. Add a fade-out at the end the same way.",
) + """
<p>The same works for position and scale. Keep it quick, but leave enough time to read.</p>

<h2 id="text-problems">Text not showing or can't edit it</h2>
<ul>
<li>Is the playhead inside the graphic, and is its video track on?</li>
<li>Is another clip covering it on a track above?</li>
<li>Is it outside the frame, or is Opacity at 0%?</li>
<li>Typing makes a new title? Select the existing graphic and its text layer first.</li>
<li>Font looks wrong? Install or turn on the font, then check line breaks. See <a href="change-caption-font-premiere-pro.html">change caption font</a>.</li>
</ul>

<h2 id="speech-text">Text that follows speech</h2>
<p>Premiere's <a href="word-by-word-captions-premiere-pro.html">Single Word captions</a> show one word at a time. For a line where the spoken word lights up, use timed graphics or <a href="/product.html">Captions Gen</a>, a free Windows panel that makes them from the audio. Using After Effects? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/create-titles.html">Type tool title workflow</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-images-and-graphics/animate-layers-using-the-effect-controls-panel.html">Effect Controls animation</a>, and <a href="/product.html">Captions Gen product facts</a>.</p>
""")

P["free-caption-plugin-premiere-pro"] = dict(
modified="2026-12-27",
title="Free Caption Plugin for Premiere Pro: Auto Captions, No Watermark",
desc="Yes: Captions Gen is free for Premiere Pro 25.6+ on Windows. Check no-watermark limits, local transcription, direct download and setup steps.",
h1="Free caption plugins for Premiere Pro",
rel=["best-caption-plugin-premiere-pro","free-caption-templates-premiere-pro","hormozi-style-captions-premiere-pro"],
faq=[('Is there a free animated caption plugin for Premiere Pro?', 'Yes. Captions Gen is free for Premiere Pro 25.6 or newer on 64-bit Windows supported by your Premiere version. It creates editable animated captions with local transcription, no watermark and no transcription time cap. Adobe Premiere Pro is a separate paid subscription.'), ('Does Captions Gen import and export SRT files?', 'Yes. It exports your captions as a standard SRT file, in Premiere Pro and After Effects. In Premiere Pro it can also import an SRT file and turn it into animated captions. See <a href="srt-to-animated-captions-premiere-pro.html">how SRT import and export work</a>.'), ('Is Captions Gen a 15-minute trial?', 'No. The 15-minute limit was removed in <a href="/news/captions-gen-1-1-0.html">version 1.1.0 on 21 October 2026</a>. The current release has no transcription time cap, watermark or subscription. Paid features are planned for the future.'), ('Do I need a card to download Captions Gen?', 'No. The current installer downloads directly, without an email address or payment card. Newsletter signup is optional. See <a href="/product.html">current product facts and download details</a>.'), ('Does Captions Gen upload my footage for transcription?', 'No. Transcription processes your audio locally on your CPU. Initial speech-model downloads and update checks use the internet. Local transcription does not mean the plugin makes no network requests.'), ('Does Captions Gen work on Mac or older Premiere versions?', "The current public release supports Windows and Premiere Pro 25.6 or newer. Mac and Premiere versions before 25.6 are not supported. Your computer must also meet Adobe's requirements for its installed Premiere version."), ('Does the free release also support After Effects?', 'Yes. The <a href="/product.html">current Windows setup</a> offers Premiere Pro, After Effects, or Both. The panel has been tested with After Effects 2026 on Windows 11; earlier After Effects versions are not certified. Both panels share the engine and Models folder.'), ('Can Captions Gen export SRT or translate captions?', "Yes for SRT, no for translation. Export SRT saves your corrected captions, with their line breaks and timing, as a standard .srt file. Import SRT turns an .srt file into animated captions. The SRT carries only text and timing, not the animated look. Captions Gen doesn't convert native caption tracks or translate. Use Premiere's native caption workflow when you need embedded subtitles or broadcast closed captions.")],
body="""
""" + quick(
"Yes. <a href=\"/product.html\">Captions Gen</a> is a free caption plugin for Premiere Pro 25.6 or newer on Windows. It listens to your audio, writes the captions and animates them (the spoken word lights up). No watermark, no time limit, and no email or card to download.",
"Need an SRT file too? Captions Gen can <a href=\"srt-to-animated-captions-premiere-pro.html\">export your captions as SRT, or turn an SRT into animated captions</a>.",
"Only want normal subtitles? Premiere's own <a href=\"how-to-add-captions-in-premiere-pro.html\">Speech to Text</a> already does that, included with Premiere.",
"On a Mac? Look at <a href=\"#free-plugin-shortlist\">Cueline or Sylba</a> below.",
) + """
<p>I make Captions Gen. Transcription runs on your own computer, and the captions land on your timeline as light video clips (Smooth playback, the default) or as editable Motion Graphics. The basics, transcription and captioning, always stay free; paid extras are planned for later.</p>
<h2 id="free-options">Choose a free workflow by output</h2>
<p>Premiere's built-in Speech to Text is included with a paid Premiere plan and can make native caption tracks. Current versions offer Track Styles and a Single Word layout. That is the starting point when you need native subtitles, SRT or specified closed-caption delivery.</p>
<p>Captions Gen is the graphics route for a moving highlight, pill background or animated caption design. Its 18 built-in presets and saved custom designs do not turn into a native subtitle track. Use the <a href="best-caption-plugin-premiere-pro.html">ten-option comparison</a> if you also want to compare other plugins, trials and paid plans.</p>
<h2 id="free-plugin-shortlist">Three free plugins, different outputs</h2>
<p>Cueline, Sylba and Captions Gen all document a free caption workflow. Choose by the output and computer you use. I make Captions Gen; this is a comparison of published capabilities, not a hands-on accuracy or speed ranking.</p>
<table class="spec"><thead><tr><th>Plugin</th><th>Documented free workflow</th><th>Compatibility and download</th></tr></thead><tbody>
<tr><td><a href="https://conformlabs.co/cueline/">Cueline Captions</a></td><td>Local transcription to native Premiere caption tracks; free and MIT open source</td><td>Premiere 2022+; macOS and Windows; direct GitHub installers</td></tr>
<tr><td><a href="https://sylba.app/en/premiere-pro-auto-captions/">Sylba</a></td><td>Free Captions section with animated graphics and SRT; no time cap or watermark; other sections have an optional Pro plan</td><td>Premiere 2022+; macOS and Windows; free sections require sign-in</td></tr>
<tr><td><a href="/product.html">Captions Gen</a></td><td>Local CPU transcription to animated captions (smooth video clips or editable graphics); SRT export and import; no time cap or watermark</td><td>Premiere 25.6+ on supported Windows; direct download, no email or card; no public Mac installer</td></tr>
</tbody></table>
<p>For native subtitle tracks, compare Cueline with Premiere's included tools. For animated captions on a Mac, check Sylba's current installer and terms. For Windows editors who also need composition layers, Captions Gen's same free setup includes an <a href="/after-effects.html">After Effects captions panel</a>. The Cueline and Sylba caption pages linked here describe Premiere workflows; they do not establish After Effects caption support.</p>
<p class="sources">Competitor documentation checked 9 November 2026: <a href="https://conformlabs.co/cueline/">Cueline output, platforms and MIT licence</a>; <a href="https://sylba.app/en/premiere-pro-auto-captions/">Sylba captions, free limits and SRT</a>; <a href="https://sylba.app/en/">Sylba sign-in and Free/Pro sections</a>. Check those sources before installing; published capabilities are not test results.</p>
<figure class="caption-example"><img src="/img/guides/native-free-plugin-setup.svg" width="960" height="1000" loading="lazy" alt="Check supported Windows and Premiere versions, download the free installer directly, then wait for the model and generate a reviewed sample"/><figcaption>Setup illustration for the current Windows release. It is not an installer screenshot. <a href="/img/guides/native-free-plugin-setup.svg">Open full-size diagram</a>.</figcaption></figure>
<h2 id="free-limits">The old 15-minute limit has been removed</h2>
<p>The previous 15-minute trial cap ended with <a href="/news/captions-gen-1-1-0.html">version 1.1.0 on 21 October 2026</a>. The current release has no transcription time cap, watermark or subscription. An older installed panel or an old description can still refer to the previous limit; use the current product and release pages for the public offer.</p>
<p>No time cap does not mean instantaneous processing. Speed depends on the CPU, chosen model, memory and audio length. Generated graphics also add work during playback and export.</p>
<h2 id="check-compatibility">Check compatibility and model storage</h2>
<p>Premiere requires 25.6 or newer on supported 64-bit Windows 10 or 11. Meet Adobe's requirements for the installed Premiere version, with memory available for the speech model. Older Premiere versions and a public Mac installer are not supported by this release.</p>
<p>Transcription runs on the CPU without GPU acceleration. A dedicated GPU is not required for transcription itself, but Premiere's own graphics requirements still apply. Base is the lightest built-in model, Small offers another balance, and Turbo is the default and largest built-in choice.</p>
<p>Allow at least 3 GB free for built-in models, plus space for the plugin, Adobe apps and projects. Missing models download and are cached for reuse. Internet is used for those downloads and update checks; audio and video are not uploaded for transcription.</p>
<h2 id="install-premiere">Install the Premiere panel</h2>
<ol>
<li><a href="__FREE__">Download the free Windows installer</a> directly. No email address or payment card is required.</li>
<li>Save your projects and close the Adobe apps. Run the current full Windows setup and choose Premiere Pro, or Both if you also need After Effects.</li>
<li>Keep Creative Cloud Desktop installed and complete the required Adobe installation prompts. Setup installs the selected panels, shared engine and bundled preset fonts.</li>
<li>Reopen Premiere and choose Window &gt; UXP Plugins &gt; Captions Gen.</li>
<li>Wait for the selected speech model to show ready before generating. A panel being open does not mean its model download is complete.</li>
</ol>
<p>The Windows setup is signed by Kris Heeren Management since <a href="/news/captions-gen-1-1-19.html">version 1.1.19</a>. If Windows still blocks it, contact <a href="mailto:business@captionsgen.com">support</a>; do not disable protection just to run the download.</p>
<h2 id="first-captions">Try automatic word highlights in Premiere Pro</h2>
<p><a href="/samples/spoken-highlight.mp4" download>Download the six-second practice clip (MP4, 58 KB)</a>. The blue screen has a voice but no captions. It says, “Watch the yellow highlight follow each word. Now play that line again.”</p>
<ol>
<li>Import the clip into Premiere Pro, drag it onto an empty timeline and select the clip.</li>
<li>Open Captions Gen, choose <strong>Bold Impact</strong> in Presets and press <strong>Generate Captions</strong>. If the panel opens a transcript review, check the words and continue.</li>
<li>Play the sequence. Each word should turn yellow as you hear it. The preset supplies the highlights automatically.</li>
</ol>
<h3 id="edit-generated-words">Change one word after the captions are on the timeline</h3>
<p>Open the panel's <strong>Captions</strong> tab. It lists every caption with its time. Click the line with “yellow,” change it to “gold” and click <strong>Update captions</strong>. Play the line again: “gold” lights up when the voice says “yellow.” Change it back the same way.</p>
<p>A one-word swap keeps the existing highlight times. If you add or remove words, play the line back to check the timing. To change the look of all captions, use <strong>Apply style</strong>.</p>
<p>Prefer to watch someone use it? Maradesa Oluwatobi Joel walks through Captions Gen in this <a href="https://www.youtube.com/watch?v=XloRduAn7oo">Premiere Pro video tutorial</a>.</p>
<p>The <a href="/#custom">browser caption designer</a> lets you explore prepared sample text and designs. It does not transcribe files or place graphics into an Adobe project.</p>
<h2 id="after-effects-free">The same free setup also offers After Effects</h2>
<p>The Windows installer offers Premiere Pro, After Effects or Both. Both panels share the speech engine and Models folder. After Effects receives native editable caption layers and has been tested with After Effects 2026 on Windows 11; earlier versions are not certified for this release.</p>
<p>See the <a href="/after-effects.html">free After Effects captions plugin and output examples</a> before choosing it. After Effects uses Window &gt; Extensions &gt; Captions Gen. Follow the <a href="how-to-add-captions-in-after-effects.html">After Effects setup and first-caption guide</a> for supported source layers and composition-specific steps.</p>
<h2 id="free-output-limit">Keep subtitle delivery separate</h2>
<p>The plugin can <a href="srt-to-animated-captions-premiere-pro.html">export your captions as an SRT file and turn an SRT file into animated captions</a>. It does not convert native subtitle tracks, translate speech or add automatic B-roll. If the client needs embedded subtitles or broadcast closed captions, keep the <a href="how-to-add-captions-in-premiere-pro.html">native Premiere caption workflow</a> alongside the animated picture.</p>
<p class="sources">Product references: <a href="/product.html">current facts and compatibility</a>, <a href="/news/captions-gen-1-1-0.html">removal of the trial cap</a>, <a href="/news/captions-gen-1-1-17.html">1.1.17 release notes (Smooth playback)</a>, and <a href="https://www.adobe.com/products/premiere/speech-to-text.html">Adobe's native Speech to Text</a>.</p>
""")


P["best-caption-plugin-premiere-pro"] = dict(
modified="2026-12-27",
title='Best Caption Plugins for Premiere Pro (2026): 10 Compared',
desc="Compare ten Premiere Pro caption tools, including Cueline, Sylba and Captions Gen. Check free limits, platform support and how to edit the captions.",
h1="Best caption plugins for Premiere Pro in 2026, compared",
rel=["free-caption-plugin-premiere-pro","animated-captions-premiere-pro","capcut-vs-premiere-pro-captions"],
body="""
""" + quick(
"It depends on what you need. <strong>Normal subtitles:</strong> Premiere's built-in captions (free with Premiere). <strong>Free animated captions on Windows, with SRT import and export:</strong> Captions Gen. <strong>Free on a Mac:</strong> Cueline (subtitle tracks) or Sylba (animated). <strong>Already pay for AutoCut, FireCut or Premiere Assistant:</strong> try their captions first.",
"The table below compares 10 options on output, price and platform.",
"Test any of them on the same 30-second clip before you pay.",
) + """
<p>I make Captions Gen. This compares nine plugins and Premiere's native captions. I checked the vendor documentation on 9 November 2026 and revisited Smart Captions and Captions Gen on 25 November. I have not run a controlled accuracy or speed benchmark across them. Published features, pricing and trial terms are not proof that one engine will recognize your footage better.</p>
<h2 id="choose-output">Choose the output before the subscription</h2>
<p>A native caption track, editable title/MOGRT and rendered PNG animation support different correction steps. If a client changes a name after delivery, check whether you edit the timeline text, reopen the plugin's transcript or regenerate rendered media.</p>
<figure class="caption-example"><img src="/img/guides/comparison-caption-tool-choice.svg" width="960" height="1000" loading="lazy" alt="Choose native subtitle delivery, editable animated graphics or rendered caption media, then compare platform support, processing and billing"/><figcaption>Decision illustration, not a performance ranking. Test the output and correction workflow with your own short sample. <a href="/img/guides/comparison-caption-tool-choice.svg">Open full-size diagram</a>.</figcaption></figure>
<h2 id="compare">Ten caption options compared</h2>
<p>Quoted amounts below are vendor-listed US dollar prices before applicable tax, checked on the stated date. Annual monthly equivalents require annual billing. Where a current amount or mode is unclear, follow the source rather than treating a missing figure as free.</p>
<div class="ptable-wrap"><table class="ptable">
<thead><tr><th>Tool</th><th>Output or workflow</th><th>Price and free entry</th><th>Important check</th></tr></thead><tbody>
<tr class="pick"><td>Captions Gen<br>Made by me</td><td>Animated captions as smooth video clips or editable Motion Graphics; local CPU transcription; SRT export and import</td><td>Free; direct download without an email or card</td><td>Windows, Premiere 25.6+; no public Mac installer</td></tr>
<tr><td>Premiere Pro built-in</td><td>Native caption track, Track Styles and Single Word layout</td><td>Included with paid Premiere</td><td>Use supported sidecar/embedded options when delivery requires them</td></tr>
<tr><td>Cueline Captions</td><td>Native Premiere caption tracks; local whisper.cpp transcription</td><td>Free and MIT open source</td><td>Premiere 2022+ on macOS/Windows; choose it for subtitle tracks rather than assuming an animated-graphics output</td></tr>
<tr><td>Sylba</td><td>Animated graphics, SRT or Dynamic Text; local transcription</td><td>Captions section: no time cap or watermark; free sign-in; optional Pro for other sections</td><td>Premiere 2022+ on macOS/Windows; check the Free/Pro split for other editing features</td></tr>
<tr><td>Caption Plug</td><td>Animated PNG-sequence output, plus a separate native caption-track mode; local Whisper with optional cloud APIs</td><td>$14.99 one-time; 14-day refund policy</td><td>Windows/Mac downloads; refund requires a purchase and is not a free trial</td></tr>
<tr><td>Premiere Assistant by Cutback</td><td>Caption/editing suite with transcription, caption editing and animation features</td><td>Free Starter lists three transcriptions/month; paid tiers have different allowances</td><td>Check project length, feature limits and current billing on the pricing page</td></tr>
<tr><td>Smart Captions by PremiereCopilot</td><td>Animated clips for each phrase. Fix words in the plugin panel.</td><td>Two runs per day on Free, 20 per day on Pro+</td><td>Premiere 2022 or later on Windows and macOS. Can import an existing SRT.</td></tr>
<tr><td>SubMachine</td><td>MOGRT-based caption workflow</td><td>$8/month, $80/year or $150 perpetual</td><td>Check supported Premiere/OS versions and the transcript/template workflow</td></tr>
<tr><td>AutoCut AI plan</td><td>AutoCaptions within a wider editing suite; Advanced Mode beta adds design controls in Premiere</td><td>$14.90/month equivalent, $178.80 billed yearly; 14-day trial</td><td>Basic does not include AutoCaptions; check current trial and plan conditions</td></tr>
<tr><td>FireCut Pro</td><td>Caption PNGs edited through the plugin's caption workflow</td><td>$20/month equivalent billed yearly; 7-day trial</td><td>Pro lists 25 transcription hours/month; verify metered features and current plan</td></tr>
</tbody></table></div>
<p>Scroll the table sideways for every column. A daily free allowance, an expiring trial, a refund after purchase and a free release are different offers. Compare the actual checkout, renewal and cancellation terms before buying.</p>
<p class="sources">Free-plugin sources checked 9 November 2026: <a href="https://conformlabs.co/cueline/">Cueline caption tracks, free MIT release and compatibility</a>; <a href="https://sylba.app/en/premiere-pro-auto-captions/">Sylba caption output and free limits</a>; <a href="https://sylba.app/en/">Sylba sign-in and optional Pro sections</a>. These are vendor descriptions, not independent test results.</p>
<h2 id="which">Which one should you shortlist?</h2>
<ul>
<li>For a native caption file or selectable subtitles, test Premiere's built-in workflow first. You may not need an animation plugin.</li>
<li>For animated graphics on supported Windows without a current plugin subscription, try a short <a href="free-caption-plugin-premiere-pro.html">Captions Gen sample</a>.</li>
<li>Need animated captions and an SRT file from the same words? Captions Gen and Sylba both list SRT. Captions Gen can also <a href="srt-to-animated-captions-premiere-pro.html">turn an existing SRT into animated captions</a>.</li>
<li>For a free Mac workflow, compare Cueline's native caption tracks with Sylba's animated captions and SRT. Verify the supported OS and Premiere version before installation. Captions Gen currently has no public Mac installer.</li>
<li>If you already use AutoCut, FireCut or Premiere Assistant for other editing jobs, test its included caption route before adding another subscription.</li>
<li>For MOGRT-oriented editing, inspect SubMachine's templates and their text controls. A one-time license and a monthly subscription have different handoff and update considerations.</li>
</ul>
<h2 id="test">Run a useful trial on your own dialogue</h2>
<ol>
<li>Use the same short clip, language and final frame size in each candidate.</li>
<li>Count and correct actual transcript errors, including names and numbers. Keep these observations specific to the sample.</li>
<li>Change one name, insert a word and restyle the result. Check how each correction affects timing and rendered output.</li>
<li>Save, reopen and export a short final-size sample. Confirm the expected captions are present in the actual file.</li>
<li>Record the chosen mode, model, settings and machine if comparing processing time. Do not generalize a single run into an accuracy or speed claim for all users.</li>
</ol>
<p>Vendor statements about native editing and local processing should be checked for the selected mode. Caption Plug's animated media and its native caption-track mode, for example, are different outputs. FireCut documents returning to its panel to edit PNG captions.</p>
<p>In Smart Captions, the publisher says you can fix a word in its panel and render just the affected caption again. The footage stays in place. See the <a href="https://www.premierecopilot.com/en/smart-captions">publisher's editing steps</a>.</p>
<h2 id="privacy-billing">Check data processing and billing</h2>
<p>Local recognition processes audio on the computer; server recognition sends required data to the provider. A tool offering both can behave differently by mode. Read the current policy for client footage and check whether a model download, account or cloud API is needed.</p>
<p>Keep the billing term explicit. An annual monthly equivalent is not a monthly cancellable charge. Usage can be shared with other AI features, so a quoted allowance is not automatically that many complete captioned projects.</p>
<h2 id="captions-gen-fit">Captions Gen's scope</h2>
<p>Captions Gen has 18 built-in designs, your own saved presets and a live preview. Captions play back as light video clips by default (<a href="smooth-caption-playback-premiere-pro.html">Smooth playback</a>), or as editable Motion Graphics if you prefer. Fix words in its Captions tab and click Update captions; <a href="free-caption-plugin-premiere-pro.html#edit-generated-words">try it on a six-second sample</a>. No watermark or time limit.</p>
<p>One Windows setup offers Premiere Pro 25.6+ and an After Effects panel tested with After Effects 2026 on Windows 11, sharing the engine and Models folder. It does not include translation, native subtitle-track conversion or a public Mac installer. Paid features are planned. Check <a href="/product.html">current product facts</a> and the separate <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Sources for the comparison: <a href="https://www.captionplug.com/">Caption Plug</a>; <a href="https://cutback.video/premiere-assistant/pricing">Premiere Assistant plans</a>; <a href="https://www.premierecopilot.com/en/pricing">PremiereCopilot limits</a> and <a href="https://www.premierecopilot.com/en/smart-captions">output</a>; <a href="https://aescripts.com/submachine/">SubMachine</a>; <a href="https://www.autocut.com/en/pricing/">AutoCut plans</a> and <a href="https://www.autocut.com/en/updates/">Advanced Mode notes</a>; <a href="https://firecut.ai/pricing/premiere-pro/">FireCut plans</a> and <a href="https://learn.firecut.ai/overview-premiere-pro/faq">caption editing/Mac FAQ</a>; <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Adobe Single Word captions</a>.</p>
""")

P["word-by-word-captions-premiere-pro"] = dict(
modified='2026-12-08',
title="Word by Word Captions in Premiere Pro (One Word at a Time)",
desc="Create one-word-at-a-time captions with Premiere Single Word layout, or use timed graphics for karaoke highlights. Setup, timing, styling and export checks.",
h1="Word by word captions in Premiere Pro",
rel=["highlight-words-in-captions-premiere-pro","animated-captions-premiere-pro","captions-for-tiktok-reels-shorts-premiere-pro"],
body=quick(
    "For word by word captions in Premiere Pro (one word at a time), open the Text panel, click <strong>Create captions</strong>, expand <strong>Captioning Preferences</strong> and set <strong>Layout</strong> to <strong>Single Word</strong>. Premiere puts each word on screen by itself, timed to the voice.",
    "Want the whole line visible with each word lighting up as it's spoken? That's a different look: <a href=\"highlight-words-in-captions-premiere-pro.html\">highlight words</a>.",
    "No Single Word option? Update Premiere. Older versions don't have it.",
) + """
<h2 id="two-word-looks">Two kinds of word-by-word captions</h2>
<ul>
<li><strong>One word at a time:</strong> each word appears alone. Built into Premiere (Single Word).</li>
<li><strong>Karaoke style:</strong> the line stays, the spoken word changes color. Needs graphics or a plugin.</li>
</ul>
<figure class="caption-example"><img src="/img/guides/native-single-word-layout.svg" width="960" height="1000" loading="lazy" alt="Single Word displays one word per native caption, while karaoke graphics retain a phrase and highlight its active word"/><figcaption>Left: one word at a time. Right: karaoke-style highlight.</figcaption></figure>

<h2 id="native-single-word">How to make one-word-at-a-time captions</h2>
""" + steps(
    "Open the sequence. Choose <kbd>Window &gt; Text</kbd>.",
    "Transcribe the sequence and fix names and spelling.",
    "In the Captions tab, choose <strong>Create captions from transcript</strong>.",
    "Expand <strong>Captioning Preferences</strong> and set <strong>Layout</strong> to <strong>Single Word</strong>.",
    "Click Create. Play it back and check fast speech, pauses and names.",
) + """

<h2 id="style-single-word">Make them look good</h2>
<p>Select a caption and set the font, size and color in <kbd>Window &gt; Properties</kbd>. Save it as a <a href="premiere-pro-caption-presets.html">Track Style</a> so every word matches. Check a short word and a long one: the size has to work for both.</p>
<p>If fast talking feels like a strobe light, try short phrases instead of single words. Changed the edit later? Check the captions in that part again.</p>

<h2 id="karaoke-phrase">Karaoke style: the whole line with a moving highlight</h2>
<p>You can build it by hand by <a href="premiere-pro-captions-to-graphics.html">converting captions to graphics</a> and coloring each word in turn. Or use <a href="/product.html">Captions Gen</a>, a free Premiere panel for Windows: pick a preset, click Generate, and the spoken word lights up for you. Full steps in <a href="highlight-words-in-captions-premiere-pro.html">highlight words in captions</a>.</p>

<h2 id="after-word-edit">After you fix a word</h2>
<p><strong>Premiere captions:</strong> fix the text and check the timing of that caption. <strong>Captions Gen:</strong> fix the word in the Captions tab, click <strong>Update captions</strong> and play it back.</p>

<h2 id="word-delivery">Exporting word-by-word captions</h2>
<p>Premiere's own captions can be burned in or exported as an SRT. A single-word SRT has lots of tiny entries, so test it where you upload. Animated captions are part of the picture and export with the video. Hand-made ones don't make an SRT, but Captions Gen can export its captions as one. Problems? See <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a>. Using After Effects? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Single Word instructions</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-styles-for-captions.html">caption appearance controls</a>, and <a href="/product.html">Captions Gen output and limits</a>.</p>
""")

P["captions-for-tiktok-reels-shorts-premiere-pro"] = dict(
modified='2026-12-08',
title="Captions for TikTok, Reels and Shorts in Premiere Pro",
desc="Prepare Premiere captions for vertical video: frame size, interface-safe placement, readable line breaks, word timing and burn-in or subtitle-file delivery.",
h1="Captions for TikTok, Reels and Shorts in Premiere Pro",
rel=["word-by-word-captions-premiere-pro","best-fonts-for-captions","burn-in-captions-premiere-pro"],
body=quick(
    "For TikTok, Reels and Shorts captions in Premiere Pro, start with a vertical 1080 x 1920 sequence, use big, short lines (a few words each), keep them away from the app's buttons at the bottom and right side, and <a href=\"burn-in-captions-premiere-pro.html\">burn them into the video</a>.",
    "Want the TikTok-style look where each word lights up? See <a href=\"#vertical-plugin\">animated captions</a>.",
    "Always check an exported test on your phone, inside the app.",
) + """
<h2 id="vertical-sequence">Set up the vertical video first</h2>
""" + steps(
    "Make a 9:16 sequence (1080 x 1920 is the usual size). Keep a separate sequence for the landscape version.",
    "Reframe your shots so faces and important things stay visible.",
    "Finish the edit <strong>before</strong> you make captions. Re-check them after any later cut.",
    "Resized or cropped the sequence after styling? Check caption position again.",
) + """
<figure class="caption-example"><img src="/img/guides/native-vertical-safe-area.svg" width="960" height="1000" loading="lazy" alt="Vertical-video planning checks the frame, caption reading area and destination interface before final export"/><figcaption>Keep captions clear of faces and app buttons. The margins shown are examples, not official numbers.</figcaption></figure>

<h2 id="vertical-readability">Make captions easy to read on a phone</h2>
<ul>
<li><strong>Short lines.</strong> A few words per caption. Long lines get cut off or shrink.</li>
<li><strong>Big text.</strong> For 1080 x 1920, start around 55 to 75 pixels and test.</li>
<li><strong>Break at natural pauses.</strong> Don't split a name or leave "a" or "the" alone on a line.</li>
<li><strong>Contrast.</strong> Check the brightest and busiest shots. A thin outline or a box helps.</li>
</ul>
<p>Font ideas: <a href="best-fonts-for-captions.html">best fonts for captions</a>.</p>

<h2 id="vertical-timing">Phrases, single words or a highlight?</h2>
<ul>
<li><strong>Short phrases:</strong> easiest to read.</li>
<li><strong>One word at a time:</strong> Premiere's <a href="word-by-word-captions-premiere-pro.html">Single Word layout</a>.</li>
<li><strong>Whole line with the spoken word lit up:</strong> needs <a href="highlight-words-in-captions-premiere-pro.html">timed graphics</a>.</li>
</ul>
<p>Watch it once with sound and once muted. Lots of people watch muted. Timing off? See <a href="fix-caption-timing-premiere-pro.html">fix caption timing</a>.</p>

<h2 id="vertical-interface">Check where the app's buttons are</h2>
<p>TikTok, Instagram and YouTube put likes, comments, your name and the description over the video, mostly at the bottom and the right. Export a short test, upload it as private or a draft, and look on your phone. Every app is a bit different, so for the best result, make a version per app.</p>

<h2 id="vertical-export">Export with the captions burned in</h2>
<p>For Premiere's own captions: open Export, expand <strong>Captions</strong> and choose <strong>Burn Captions Into Video</strong>. Text graphics and animated captions are already part of the picture: just make sure their video track is on. More in <a href="burn-in-captions-premiere-pro.html">how to burn in captions</a>.</p>

<h2 id="vertical-plugin">Animated TikTok-style captions</h2>
<p><a href="/product.html">Captions Gen</a> is a free Premiere panel for Windows that makes animated captions from your audio: the spoken word lights up, pops or gets a pill background. 18 presets, all editable. In a vertical sequence it automatically puts <strong>fewer words in each caption</strong> so lines fit.</p>
<p>It can also export your captions as an SRT file. It doesn't translate. Setup and requirements: <a href="free-caption-plugin-premiere-pro.html">free caption plugin</a>. Using After Effects? See the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/set-the-aspect-ratio-of-a-sequence.html">sequence aspect-ratio controls</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Single Word captions</a>, <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">caption delivery</a>, and <a href="/product.html">Captions Gen facts</a>.</p>
""")

P["import-srt-premiere-pro"] = dict(
modified="2026-12-27",
title="Import and Export SRT Subtitle Files in Premiere Pro",
desc="Import SRT into Premiere, fix offsets and encoding, then export a matching subtitle file. Learn what transfers and why fonts or animation may not.",
h1="Import and export SRT files in Premiere Pro",
rel=["srt-to-animated-captions-premiere-pro","how-to-add-subtitles-in-premiere-pro","fix-caption-timing-premiere-pro","premiere-pro-captions-not-exporting"],
body=quick(
    "To import an SRT file in Premiere Pro, choose <kbd>File &gt; Import</kbd>, pick the <code>.srt</code>, then drag it from the Project panel onto your timeline. Premiere turns it into a caption track. To export an SRT, open Export &gt; <strong>Captions</strong> and choose <strong>Create Sidecar File</strong> with format SRT.",
    "An SRT holds only text and times. Fonts and animation don't come along.",
    "Want them animated? <a href=\"srt-to-animated-captions-premiere-pro.html\">Turn the SRT into animated captions</a> instead.",
    "Timing off? Check if it's the same delay everywhere or <a href=\"#srt-timing\">gets worse over time</a>.",
) + """
<h2 id="srt-contains">What's inside an SRT file</h2>
<p>Numbered lines, a start and end time for each, and the words. That's it. It's great for translators and for YouTube subtitles. It does <strong>not</strong> carry your font, colors, animation or plugin designs.</p>
<figure class="caption-example"><img src="/img/guides/native-srt-roundtrip.svg" width="960" height="1000" loading="lazy" alt="SRT text and timestamps become a native Premiere caption track, then a reviewed sidecar for the matching video"/><figcaption>The SRT file and the final edit must match.</figcaption></figure>

<h2 id="import-srt">How to import an SRT file</h2>
""" + steps(
    "Open the final sequence. Save your project first.",
    "Choose <kbd>File &gt; Import</kbd> and select the <code>.srt</code>. Got it by email or in a zip? Unzip it first and make sure it's the real file.",
    "Drag the SRT from the Project panel onto the timeline. A caption track appears.",
    "Turn the track on and check the first line, a line in the middle and the last line against the voice.",
) + """
<p>Premiere also reads some other subtitle formats. Renaming a file to <code>.srt</code> doesn't convert it, though.</p>

<h2 id="srt-timing">Subtitles out of sync?</h2>
<ul>
<li><strong>Same delay everywhere</strong> (say, 2 seconds late at the start, middle and end): select all captions and move them together.</li>
<li><strong>Fine at the start, worse at the end:</strong> the SRT was made for a different version of the video. Moving everything won't fix it.</li>
<li><strong>Wrong only after a certain cut:</strong> fix that part, or get a new SRT for the current edit.</li>
</ul>
<p>Step by step: <a href="fix-caption-timing-premiere-pro.html">fix caption timing</a>.</p>

<h2 id="srt-text">Strange characters (é, ü, 中)?</h2>
<p>The file was saved in the wrong text encoding. Open it in a plain text editor and save it as <strong>UTF-8</strong>, then import again. Also check the timestamps look right and each subtitle has a blank line after it. Keep a copy of the original first.</p>

<h2 id="srt-style">Change how imported subtitles look</h2>
<p>Select a caption, open <kbd>Window &gt; Properties</kbd> and save the look as a <a href="premiere-pro-caption-presets.html">Track Style</a>. This styling shows up in a burned-in video. In an SRT file it doesn't: YouTube and other players use their own look.</p>

<h2 id="export-srt">How to export an SRT file</h2>
""" + steps(
    "Open Export and expand <strong>Captions</strong>.",
    "Choose <strong>Create Sidecar File</strong> and pick <strong>SRT</strong>.",
    "Check which caption track is selected, especially with several languages.",
    "Export, then open the new SRT with the video (or upload it to YouTube) and check a few lines.",
) + tip("Need the words visible in the MP4 itself? Export a second, <a href=\"burn-in-captions-premiere-pro.html\">burned-in version</a>.") + """

<h2 id="srt-plugin-limit">Want animated captions from your SRT?</h2>
<p>Premiere's own import gives you normal subtitles. The free <a href="/product.html">Captions Gen</a> plugin can animate them: see <a href="srt-to-animated-captions-premiere-pro.html">how to turn an SRT into animated captions, or export one</a>.</p>
<p>Captions Gen also makes animated captions straight from the audio. In Premiere Pro, Import SRT shows the subtitles of an .srt file in the Captions tab, where you can fix them first. Add to timeline then turns them into animated captions in your current style, at the file's times. An SRT has no word timing, so the word highlights are estimated across each subtitle. Export SRT, in Premiere Pro and After Effects, saves the captions with their corrected text, line breaks and timing as a standard .srt file. The file still carries only text and timing, not the animated look. Captions Gen doesn't turn Premiere's native caption tracks into animations.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/import-caption-file-from-third-party-service.html">SRT import steps</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/supported-file-formats-for-captions.html">supported formats</a>, <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">sidecar export</a>, and <a href="https://support.google.com/youtube/answer/2734698?hl=en">YouTube's UTF-8/basic SRT requirements</a>.</p>
""")

P["premiere-pro-speech-to-text-not-working"] = dict(
modified='2026-12-08',
title='Premiere Pro Transcription Not Working? 7 Fixes to Try',
desc='Premiere Pro not transcribing your audio? Check the transcript type, language pack, the audio being analysed and your version, then run a short test.',
h1="Premiere Pro speech to text not working",
rel=["auto-captions-premiere-pro","premiere-pro-captions-language","premiere-pro-captions-not-showing"],
body=quick(
    "Premiere Pro not transcribing audio? Check three things first: that you're transcribing the right clip or sequence, that the language pack for your language is installed, and that the selected audio actually has speech in it. Then test a short 20-second part before you try the whole video.",
    "Words appear in the Text panel but not on the video? That's not a transcription problem. <a href=\"#context\">Create captions from the transcript</a>.",
    "Text panel blank or stuck loading? Check your Premiere version (<a href=\"#version-issues\">fix 6</a>).",
) + """
<p>Premiere's speech-to-text can fail at a few different points. Find the one that broke before you delete anything or switch tools.</p>
<figure class="caption-example"><img src="/img/guides/native-transcription-diagnosis.svg" width="960" height="1000" loading="lazy" alt="Check transcript context and speech source, then language/model readiness, then isolate a short test before broader troubleshooting"/><figcaption>Change one thing at a time, so you know what fixed it. <a href="/img/guides/native-transcription-diagnosis.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="context">1. Check what you're transcribing</h2>
<p>Open <kbd>Window &gt; Text</kbd>. Premiere can transcribe a single source clip or your whole sequence. These are different. A transcript of one clip doesn't cover the sequence you edited.</p>
<p>To transcribe what you hear in your edit, transcribe the <strong>sequence</strong>. Adobe calls this <strong>Generate static transcript</strong>.</p>
<p>Already see words in the Transcript tab? Then transcription worked. Those words just aren't captions yet. <a href="how-to-add-captions-in-premiere-pro.html">Turn the transcript into captions</a>.</p>

<h2 id="language-pack">2. Install the language pack</h2>
<p>Premiere needs a language pack for each spoken language. English comes with Premiere. Other languages need a download.</p>
""" + steps(
    "In the transcription options, open <strong>Language</strong>.",
    "If your language shows a download icon, click it and wait until the download finishes.",
    "Try transcribing again.",
) + """
<p>Premiere guessed the wrong language? Turn off automatic language detection in <strong>Preferences &gt; Media Analysis &amp; Transcription</strong> and pick the language yourself. The <a href="premiere-pro-captions-language.html">captions language guide</a> has more on this.</p>

<h2 id="audio-source">3. "No dialogue found"? Check the audio has speech</h2>
<p>Premiere can only transcribe what it hears. Make sure:</p>
<ul>
<li>The selected clip actually contains talking, not just music.</li>
<li>In the transcription options, the <strong>dialogue track</strong> is selected, not a music track.</li>
<li>The clip isn't disabled and the track isn't muted.</li>
</ul>

<h2 id="short-test">4. Test a short part first</h2>
<p>Set In and Out points around 20 seconds of clear speech. In the transcription options, choose <strong>In to Out</strong> and start. Give it time: the first run may download a speech model.</p>
<p>The short part works but the full video doesn't? Test another short part to find where it goes wrong. A long video simply takes a while, so don't start the job again while it's still running.</p>

<h2 id="recognition-quality">5. It finished, but the words are wrong</h2>
<p>That's a different problem from a job that fails. Wrong words usually come from:</p>
<ul>
<li>the wrong language setting,</li>
<li>names or brand words Premiere doesn't know,</li>
<li>mumbling, noise, or people talking over each other.</li>
</ul>
<p>Fix names and numbers by hand. Running the same settings again rarely gives better results.</p>
""" + more("Check whether the audio file itself is the problem",
"""<p>Export a short dialogue part as an audio file, import that file and transcribe it on its own. If that works, the problem is in the original file or your sequence setup, not in Premiere's speech engine. It narrows the cause down, but doesn't prove a single reason.</p>""") + """

<h2 id="version-issues">6. Check your Premiere version</h2>
<p>Is the Text panel empty or stuck loading? Adobe lists this as a known problem in Premiere 25.6.1, fixed in 26.0. Check that your version and your problem match first.</p>
<p>Save your project before updating through Creative Cloud. Updating helps with known bugs, but it won't fix a missing language pack or silent audio.</p>

<h2 id="cache-support">7. Still not working?</h2>
<p>Follow Adobe's cache and app troubleshooting for your Premiere version. Before you contact support, write down the exact error message, the kind of file and the step that failed. Don't delete random project or model folders.</p>
<p>Need captions today? Captions Gen uses its own speech engine that runs on your computer. It's free for Premiere Pro on Windows. It doesn't repair Premiere's transcript, but it's a separate way to get captions. Check its <a href="free-caption-plugin-premiere-pro.html">setup and limits</a> first.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/auto-transcribe-video-using-speech-to-text.html">static sequence-transcription options</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/download-language-packs-from-within-premiere.html">language-pack steps</a>, <a href="https://helpx.adobe.com/premiere/desktop/get-started/preferences-and-settings/transcription-preferences.html">detection preferences</a>, and <a href="https://helpx.adobe.com/premiere/desktop/troubleshooting/limitations-and-known-issues/known-and-fixed-issues.html">version-specific panel issue</a>.</p>
""")

P["fix-caption-timing-premiere-pro"] = dict(
modified='2026-12-08',
title="Fix Caption Timing in Premiere Pro: Early, Late, Overlapping",
desc="Fix early, late or drifting Premiere captions with cue-point checks, offset corrections and section repairs. Review highlights after changing words.",
h1="Fix caption timing in Premiere Pro",
rel=["premiere-pro-captions-not-showing","import-srt-premiere-pro","how-to-add-captions-in-premiere-pro"],
body=quick(
    "Check one clear word at the start, the middle and the end. <strong>Same delay everywhere?</strong> Select all captions and drag them together. <strong>Gets worse over time?</strong> The captions were made for a different edit, so fix them section by section or make new ones.",
    "Captions early or late after one cut? Only fix the part after that cut.",
    "Overlapping captions? Drag the end of one so it stops before the next starts.",
) + """
<h2 id="timing-pattern">First: find the pattern</h2>
<p>Pick three clear words in your final edit: one near the start, one in the middle, one near the end. For each, see how far off the caption is.</p>
<figure class="caption-example"><img src="/img/guides/native-caption-offset-drift.svg" width="960" height="1000" loading="lazy" alt="Equal timing error suggests an offset; increasing error suggests drift; a sudden change points to an edited section"/><figcaption>Same delay = offset. Growing delay = drift. Sudden jump = an edit.</figcaption></figure>

<h2 id="constant-offset">Captions all early or late by the same amount</h2>
""" + steps(
    "Save a copy of the project.",
    "Select the caption clips that are off. Leave correct ones out.",
    "Drag them earlier or later until a clear word lines up with the voice. Zoom in on the timeline to see it better.",
    "Check the start, middle and end again.",
) + """
<p>Common cause: the SRT was made for a version with a countdown or intro at the start.</p>

<h2 id="drifting-captions">Captions drift further out of sync</h2>
<p>Right at the start but late at the end? The captions were made for a different cut, or the clip speed changed. Dragging one end until it looks right won't help. Make new captions for the current edit, or fix them part by part, and check several spots afterwards.</p>

<h2 id="after-edit">Out of sync after a cut</h2>
<p>Find the first caption that's wrong and look at the edit just before it. Probably you trimmed the audio but not the captions. Move or redo only that part. Tip: finish the edit before you do your final caption pass.</p>

<h2 id="boundaries">Overlaps, gaps and captions that flash by</h2>
<ul>
<li>Drag a caption's start or end to where the speech starts or stops.</li>
<li>Make sure the fix doesn't overlap the next caption.</li>
<li>Seeing double text? You may have two caption tracks turned on.</li>
<li>A caption with lots of words and little time? Split it at a natural pause so people can read it.</li>
</ul>

<h2 id="graphic-word-timing">Timing in animated captions</h2>
<p>With animated captions, the caption can start on time while the <strong>word highlight</strong> inside is off. Moving the whole caption shifts every word, so check the start first, then watch the highlight with the voice.</p>
<p>In <a href="/product.html">Captions Gen</a>, open the <strong>Captions</strong> tab. It lists every caption with its times. Put the playhead where a caption should start or end and click <strong>Start here</strong> or <strong>End here</strong>. Then click <strong>Update captions</strong>. Always play it back afterwards. In After Effects, the steps are in the <a href="how-to-add-captions-in-after-effects.html">After Effects guide</a>.</p>

<h2 id="timing-export">Check the exported file too</h2>
<p>Export a short piece and watch it. Fine in Premiere but off in the export? Check you exported the right sequence and, for an SRT, that you opened the matching file. See <a href="import-srt-premiere-pro.html">SRT files</a> and <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a>.</p>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/import-caption-file-from-third-party-service.html">imported-caption workflow</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Single Word captions</a>, and <a href="/product.html">Captions Gen features</a>.</p>
""")

P["capcut-vs-premiere-pro-captions"] = dict(
modified="2026-12-27",
title="CapCut vs Premiere Pro Captions: Which Should You Use?",
desc="Choose CapCut or Premiere captions by editing workflow, export entitlement, subtitle handoff and correction steps. Compare SRT with burned-in animated video.",
h1="CapCut vs Premiere Pro captions",
rel=["animated-captions-premiere-pro","best-caption-plugin-premiere-pro","captions-for-tiktok-reels-shorts-premiere-pro"],
body="""
""" + quick(
"Caption where you edit. <strong>Editing in Premiere?</strong> Use Premiere's own captions (included) or a Premiere plugin, so you never export to CapCut and back. <strong>Editing in CapCut?</strong> Its Auto Captions are quick, but check that your plan lets you export the caption style you picked.",
"Moving captions from CapCut to Premiere? An SRT brings the words and timing, not the animated look.",
"Want CapCut-style animated captions inside Premiere? See <a href=\"#captions-gen-route\">the in-Premiere option</a>.",
) + """
<p>This is a workflow comparison, not a controlled test of recognition accuracy or speed. I make Captions Gen, the Premiere/After Effects plugin discussed below.</p>
<h2 id="capcut-or-premiere">Choose by what needs to stay editable</h2>
<p>Premiere native captions remain a caption track and support suitable subtitle-file delivery. An animated graphic is a designed picture treatment. A video exported with CapCut captions burned in brings the visible words back as pixels; editing those words later requires returning to the source project or replacing that rendered treatment.</p>
<figure class="caption-example"><img src="/img/guides/comparison-capcut-premiere.svg" width="960" height="1000" loading="lazy" alt="Keep a caption project editable, transfer text and timing with SRT where supported, or transfer a rendered captioned video with animation baked in"/><figcaption>Handoff illustration. SRT and rendered video preserve different parts of the work. <a href="/img/guides/comparison-capcut-premiere.svg">Open full-size diagram</a>.</figcaption></figure>
<h2 id="capcut-captions">Creating captions in CapCut</h2>
<p>CapCut's desktop help documents Captions &gt; Auto Captions, followed by the audio source, language and Generate. Mobile and web workflows differ. Review the recognised text and line breaks before choosing the final design.</p>
<p>Do not assume that a template you can preview is included in a free export. CapCut's current help lists auto captions among Pro capabilities and explains that using Pro assets or features can trigger a subscription requirement when exporting. Other individual tools can be marketed differently, so confirm the entitlement in your specific account and platform.</p>
<p>Before rebuilding a long edit there, generate and export a short real sample. Check whether the selected caption style, watermark behavior, resolution and destination are available under the actual plan. Pricing can vary by region, platform and offer.</p>
<h2 id="premiere-captions">Creating captions in Premiere</h2>
<p>Premiere's Speech to Text uses downloaded language packs for local transcription. Create a reviewed caption track, apply a Track Style and choose burn-in or supported caption-file export. Current versions also have Single Word layout for one word at a time.</p>
<p>A moving highlight across a phrase needs graphics or another timed animation workflow. The <a href="animated-captions-premiere-pro.html">Premiere animation guide</a> compares native captions, manual graphics and plugins without treating them as the same output.</p>
<h2 id="handoff">Choose the handoff deliberately</h2>
<ol>
<li>For a finished visual treatment, export the captioned video and inspect the actual file. Animation becomes part of that picture.</li>
<li>Where the CapCut version and plan support subtitle-file export, use SRT to transfer editable subtitle text and timing. Test availability rather than assuming every device has the same export controls.</li>
<li>Import the SRT into Premiere using the <a href="import-srt-premiere-pro.html">native subtitle-file workflow</a>. Recreate the appearance as needed; the animated template does not come with it.</li>
<li>After any later picture edit, compare the captions against the new speech timing. Keep a matching reference video with the subtitle file.</li>
</ol>
<h2 id="compare-real-sample">Compare a real sample, not a marketing number</h2>
<p>Use the same dialogue passage in each candidate. Check names, technical terms, mixed-language sections, pauses and line breaks. Correct a word after generation and see what happens to its timing and style. These practical checks are more informative for your job than an unverified universal accuracy percentage.</p>
<p>Inspect the final-size export on the intended screen. A bold animated template can still cover important footage or become uncomfortable during fast speech. Try a simpler native style if it communicates the passage better.</p>
<h2 id="processing-cost">Check processing and ongoing cost</h2>
<p>Adobe's local Speech to Text and its cloud Translate captions are separate processing choices. Check the current upload behavior for the other tool and selected feature before using client footage. The presence of a desktop app alone does not establish that every operation is local.</p>
<p>Premiere captions are included in a paid Adobe application. CapCut plans and export entitlements vary; use the price shown for the actual account rather than a general dollar figure from a different region. A plugin can have another billing model on top of its Adobe requirement.</p>
<h2 id="captions-gen-route">An in-Premiere graphics option</h2>
<p>Captions Gen is a free Premiere panel for Windows that makes word-timed animated captions from your audio, on your own computer. It has 18 built-in designs (bold highlights, pill backgrounds, bounce) and your own presets. It doesn't copy CapCut's templates, but gives you that kind of look without leaving Premiere.</p>
<p>It's free, with no watermark or time limit; Adobe Premiere is separate. It can <a href="srt-to-animated-captions-premiere-pro.html">export its captions as an SRT file and turn an SRT file into animated captions</a>. It doesn't translate. One installer also offers an <a href="how-to-add-captions-in-after-effects.html">After Effects panel</a>. Check <a href="/product.html">compatibility and output limits</a> before choosing the workflow.</p>
<p class="sources">Checked 9 November 2026: CapCut's <a href="https://www.capcut.com/help/how-to-recognise-subtitles">desktop Auto Captions help</a>, <a href="https://www.capcut.com/help/difference-between-standard-and-pro-subscription">Standard/Pro distinction</a>, <a href="https://www.capcut.com/help/join-capcut-pro-for-exporting">export entitlement</a>, and <a href="https://www.capcut.com/help/captions-fail-to-export">caption export help</a>; Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/import-caption-file-from-third-party-service.html">SRT handoff</a>.</p>
""")

P["best-fonts-for-captions"] = dict(
modified='2026-12-14',
title="Best Font for Subtitles and Captions: 6 Picks + Sizes",
desc="The best subtitle and caption fonts: 6 readable picks for YouTube, film, closed captions and TikTok, with font sizes and outline tips.",
h1="Best fonts for subtitles and captions",
rel=["change-caption-font-premiere-pro","captions-for-tiktok-reels-shorts-premiere-pro","premiere-pro-caption-presets"],
body=quick(
    "The best subtitle and caption fonts are plain, bold enough to read on a phone, and free. Try <strong>Inter</strong> or <strong>Arial</strong> for clean subtitles, <strong>Montserrat</strong> or <strong>Poppins</strong> for bold social-media captions, and <strong>Anton</strong> or <strong>Bebas Neue</strong> for short punchy words. Arial comes with Windows and macOS; the others are free Google Fonts. Then test your pick on your real footage.",
    "Size: on a vertical 1080 x 1920 video, start around 55 to 75 pixels.",
    "Hard to read? Add an outline, a shadow or a box before you make the text bigger.",
) + """
<h2 id="font-shortlist">The best subtitle fonts: a shortlist</h2>
<table>
<thead><tr><th>Font</th><th>Good for</th></tr></thead>
<tbody>
<tr><td><strong>Inter</strong>, <strong>Arial</strong></td><td>Clean, calm subtitles. Long videos, interviews.</td></tr>
<tr><td><strong>Montserrat</strong>, <strong>Poppins</strong></td><td>Bold captions for TikTok, Reels and Shorts.</td></tr>
<tr><td><strong>Anton</strong>, <strong>Bebas Neue</strong></td><td>Tall and narrow. One to three punchy words.</td></tr>
</tbody>
</table>
<p>These are starting points, not a scientific ranking. Check the font has the characters of your language (accents, other alphabets) and that its license lets you use it for clients.</p>
<figure class="caption-example"><img src="/img/guides/native-font-readability.svg" width="960" height="1000" loading="lazy" alt="Compare a font using the same caption, delivery size and bright or dark footage; inspect contrast and longest line"/><figcaption>Compare fonts on the same caption and the same footage.</figcaption></figure>

<h2 id="standard-subtitle-font">What font do YouTube, TV and movie subtitles use?</h2>
<p>Most professional subtitles use a plain sans-serif font, such as Arial, Helvetica or a streaming service's own house font. Big platforms publish subtitle guidelines that ask for simple, even letters over anything decorative. That is why Inter or Arial is a safe choice for film-style subtitles.</p>
<p><strong>YouTube and TV closed captions</strong> are different: the viewer's player picks the font, and on YouTube viewers can change it in the caption settings. You only control the font when the captions are <a href="burn-in-captions-premiere-pro.html">burned into the video</a>.</p>

<h2 id="font-test">Test fonts the right way</h2>
""" + steps(
    "Pick a real piece of your video with a long line, a number and a name.",
    "Keep everything the same except the font.",
    "Check it over the brightest and busiest shots.",
    "Export and watch at the real size. For phone videos, on a phone.",
    "Keep the winner and scan the rest for odd line breaks.",
) + """

<h2 id="font-size">How big should captions be?</h2>
<p>For a 1080 x 1920 vertical video, start at 55 to 75 pixels. Two fonts at the same size can look very different, so judge by eye. If the longest caption needs three lines, use fewer words per caption instead of shrinking the text.</p>

<h2 id="weight-contrast">Bold, outline and shadow</h2>
<p>Thin fonts disappear at small sizes. A bolder weight helps, but a too-thick outline fills in the letters. Add a dark outline, shadow or box when the background changes. Test on a bright shot, like a white shirt or the sky.</p>

<h2 id="case-language">Caps or normal case?</h2>
<p>ALL CAPS works for a few punchy words. Normal sentence case is easier for longer lines. Check accents, apostrophes and symbols in the export: a font can silently swap in another font for missing characters.</p>

<h2 id="save-font-style">Use your font in Premiere</h2>
<p>Select a caption, open <kbd>Window &gt; Properties</kbd> and set the font. Save it as a <a href="premiere-pro-caption-presets.html">Track Style</a> so every caption matches. Font missing? See <a href="change-caption-font-premiere-pro.html">change caption font</a>.</p>
<p>In <a href="/product.html">Captions Gen</a>, pick the font in Customize and save it as your own preset. Shared preset files store the font's name, not the font itself.</p>

<h2 id="font-delivery">Will the font survive export?</h2>
<p>Burned-in captions and animated captions keep your font, because they're part of the picture. An SRT file doesn't: the player uses its own font. Placement tips for vertical videos: <a href="captions-for-tiktok-reels-shorts-premiere-pro.html">captions for TikTok, Reels and Shorts</a>.</p>
<p class="sources">Checked 9 November 2026: <a href="https://fonts.google.com/specimen/Inter">Inter</a> and <a href="https://fonts.google.com/specimen/Montserrat">Montserrat</a> official family pages, Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/stylize-text/replace-fonts.html">font substitution controls</a>, and <a href="https://support.google.com/youtube/answer/2734698?hl=en">YouTube's basic SRT styling limits</a>. Font choices and sample sizes above are editorial starting points.</p>
""")

P["burn-in-captions-premiere-pro"] = dict(
modified='2026-12-08',
title="How to Burn In Captions in Premiere Pro (Export Settings)",
desc="Burn native captions into Premiere video through Export settings, verify the intended tracks and keep a clean master or separate subtitle file when needed.",
h1="How to burn in captions in Premiere Pro",
rel=["premiere-pro-captions-not-exporting","captions-for-tiktok-reels-shorts-premiere-pro","closed-captions-premiere-pro"],
body=quick(
    "To burn in captions in Premiere Pro, open <strong>Export</strong>, expand <strong>Captions</strong> and set <strong>Export Options</strong> to <strong>Burn Captions Into Video</strong>. The words become part of the picture, so they show everywhere, with no subtitle file needed.",
    "Burned-in captions can't be turned off by the viewer. Keep a clean copy if you might need changes later.",
    "Animated captions (graphics, Captions Gen) are already part of the picture. <a href=\"#burn-in-graphics\">Nothing to burn in</a>.",
) + """
<h2 id="burn-in-choice">Burn in, or a separate subtitle file?</h2>
<ul>
<li><strong>Burn in</strong> when the look must stay the same everywhere, like on TikTok, Reels or Shorts.</li>
<li><strong>Separate file (SRT)</strong> when viewers should be able to turn captions on and off, like on YouTube.</li>
<li><strong>Both</strong> is common: one captioned video plus a clean video with an SRT. Name them clearly.</li>
</ul>
<figure class="caption-example"><img src="/img/guides/native-caption-burn-in.svg" width="960" height="1000" loading="lazy" alt="Keep a clean master, burn the intended native caption track into a delivery copy, and export a separate subtitle file when required"/><figcaption>A clean master, a burned-in copy and an optional subtitle file.</figcaption></figure>

<h2 id="burn-in-steps">How to burn captions into the video</h2>
""" + steps(
    "Open the final sequence and save the project.",
    "Turn on only the caption track you want in this video. Turn off other languages so they don't show up together.",
    "Play through and check a long line and a bright shot in the Program Monitor.",
    "Open <strong>Export</strong>, expand <strong>Captions</strong> and choose <strong>Burn Captions Into Video</strong>.",
    "Pick the range, format and a new file name, then export a short test.",
    "Open the new file. The words should show without loading any subtitle file.",
) + """

<h2 id="burn-in-graphics">Animated captions and text graphics</h2>
<p>Text from the Type tool, converted captions and captions from <a href="/product.html">Captions Gen</a> sit on <strong>video tracks</strong>. They're exported like any other video, so the Captions setting doesn't apply. Just make sure the track is on, the captions are inside the export range and nothing covers them.</p>
<p>Type tool text and converted captions don't give you an SRT file. Captions Gen can export one with Export SRT. Otherwise, if a client needs one too, keep a <a href="how-to-add-captions-in-premiere-pro.html">normal caption track</a> as well.</p>

<h2 id="burn-in-quality">Make sure the text looks sharp</h2>
<p>Captions get compressed with the video. Thin outlines and small letters can turn blurry. Watch the actual export, especially the longest caption over busy footage. Making a vertical video? Check it on a phone. See <a href="captions-for-tiktok-reels-shorts-premiere-pro.html">captions for TikTok, Reels and Shorts</a> and <a href="best-fonts-for-captions.html">best fonts for captions</a>.</p>

<h2 id="clean-master">Keep a clean copy</h2>
<p>A typo that's burned in stays in. You can't fix it by swapping a subtitle file. Keep a version without burned-in captions, so you can fix the text in Premiere and export again. Need an SRT as well? See <a href="import-srt-premiere-pro.html">SRT files</a>. TV stations may need <a href="closed-captions-premiere-pro.html">closed captions</a> instead.</p>

<h2 id="burn-in-problems">Captions missing or showing twice</h2>
<ul>
<li><strong>Missing in Premiere too:</strong> turn on the track and check the captions are in range. See <a href="premiere-pro-captions-not-showing.html">captions not showing</a>.</li>
<li><strong>Missing only in the file:</strong> check the Captions setting and that you opened the new export. See <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a>.</li>
<li><strong>Showing twice:</strong> you may have graphics plus burned-in captions, two language tracks on, or an app adding its own subtitles.</li>
</ul>
<p class="sources">Checked 9 November 2026: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html">burn-in and Caption Tracks options</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/supported-file-formats-for-captions.html">supported caption formats</a>, and <a href="/product.html">Captions Gen output limits</a>.</p>
""")
