# -*- coding: utf-8 -*-
# Core captionsgen.com guides. Imported by genblog.py.
from guidekit import quick, stats, steps, more, tip, note
POSTS = {}

POSTS['how-to-add-captions-in-premiere-pro'] = dict(
title='How to Add Captions in Premiere Pro: Create, Style, Export',
desc='Create native captions in Premiere Pro: transcribe the sequence, style a caption track, fix timing, then export burned-in text, SRT or supported embedded captions.',
h1='How to add captions in Premiere Pro, step by step',
modified='2026-12-08',
body=quick(
    "To add captions to a video in Premiere Pro, open <kbd>Window &gt; Text</kbd>, transcribe your sequence, then click <strong>Create captions from transcript</strong>. Style the captions in <kbd>Window &gt; Properties</kbd>, and when you export, choose <strong>Burn Captions Into Video</strong> so everyone sees them.",
    "Premiere does this on its own. You don't need a plugin for normal subtitles.",
    "Want words that light up as they're spoken? See <a href=\"animated-captions-premiere-pro.html\">animated captions</a>.",
) + """
<p>Five steps: transcribe, create, style, check, export. This guide uses the current Text and Properties panels. Older tutorials may show a panel called Essential Graphics instead.</p>
<figure class="caption-example"><img src="/img/guides/core-caption-workflow.svg" width="960" height="1080" loading="lazy" alt="A Premiere caption workflow moves from transcript text to timed caption clips, then to burned-in video, SRT sidecar or supported embedded captions"><figcaption>Transcript, captions and the exported file are three separate steps. <a href="/img/guides/core-caption-workflow.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="delivery">Before you start: where will the video go?</h2>
<p>That decides how you export the captions at the end.</p>
<table>
<thead><tr><th scope="col">You need</th><th scope="col">Use</th><th scope="col">Check at the end</th></tr></thead>
<tbody>
<tr><th scope="row">Captions always visible (TikTok, Reels, Shorts)</th><td>Burn the captions into the video, or use animated captions</td><td>Play the file with the player's subtitles off</td></tr>
<tr><th scope="row">A separate SRT file (YouTube, client)</th><td>Normal Premiere captions, exported as SRT</td><td>Upload the SRT with the matching video</td></tr>
<tr><th scope="row">TV / broadcast closed captions</th><td>The format in the delivery brief</td><td>Confirm the format with whoever receives it</td></tr>
</tbody></table>
<p>For TV specs, see <a href="closed-captions-premiere-pro.html">closed captions</a>. Already have a subtitle file? Skip ahead to <a href="import-srt-premiere-pro.html">importing an SRT</a>.</p>

<h2 id="transcribe">1. Transcribe the sequence</h2>
""" + steps(
    "Open your edited sequence and choose <kbd>Window &gt; Text</kbd>.",
    "In the <strong>Transcript</strong> tab, click <strong>Transcribe</strong> (skip this if a transcript already exists).",
    "Pick the spoken language and the audio track with the talking. Premiere may download a language pack first.",
    "Read through the transcript and fix names, numbers and special words.",
) + """
<p>Nothing happens, or the transcript is empty? See <a href="premiere-pro-speech-to-text-not-working.html">speech to text not working</a>.</p>

<h2 id="create">2. Create the captions</h2>
""" + steps(
    "In the Text panel, go to the <strong>Captions</strong> tab and click <strong>Create captions from transcript</strong>.",
    "Pick <strong>Subtitle</strong> for normal on-screen captions.",
    "Set how long a line can be, how long each caption stays, and how many lines. Vertical videos need shorter lines.",
    "Click <strong>Create</strong>. Premiere puts timed captions on a new track above your video.",
) + tip("Try the settings on a short part first. It's quicker to judge line length on 20 seconds than on a whole video. Replacing old captions? Save a copy of the sequence first.") + """
<p>Turn on the eye icon of the caption track and press play. Don't see anything? Check <a href="premiere-pro-captions-not-showing.html">captions not showing</a>.</p>

<h2 id="style">3. Style the captions</h2>
<p>Select a caption and open <kbd>Window &gt; Properties</kbd>. Change the font, size, color, outline, background and position. Make sure the text stands out from the footage and doesn't touch the edges of the frame.</p>
<p>To use the same look on every caption, save it as a <strong>Track Style</strong>. The <a href="change-caption-font-premiere-pro.html">caption font guide</a> shows how.</p>

<h2 id="review">4. Check the words and timing</h2>
<p>Play the video with sound. Fix spelling in the Captions tab. If a caption shows up too early or disappears too soon, drag its edges on the timeline. Try not to split a short phrase over two captions.</p>

<h2 id="export">5. Export</h2>
<p>In Export mode, open the <strong>Captions</strong> section and pick one:</p>
<ul>
<li><strong>Burn Captions Into Video:</strong> the text becomes part of the picture. Best for social media.</li>
<li><strong>Create Sidecar File:</strong> a separate caption file, such as SRT, to upload next to the video.</li>
<li><strong>Embed In Output File:</strong> captions viewers can turn on and off, in formats and players that support it.</li>
<li><strong>None:</strong> no captions.</li>
</ul>
<p>Export a short sample first and check it before you export the whole project. More on visible captions in the <a href="burn-in-captions-premiere-pro.html">burn-in guide</a>.</p>

<h2 id="delivery-check">Check the exported file</h2>
<p>Open the file you just exported and play a captioned part.</p>
<ul>
<li><strong>Burned in:</strong> turn the player's subtitles off. The text should still be there.</li>
<li><strong>SRT file:</strong> open it and check the words, then upload it with the matching video.</li>
<li><strong>Embedded:</strong> turn on captions in a player that supports them.</li>
</ul>
<p>Seeing the words twice? You probably have captions and a text graphic with the same words both turned on. Turn one off. Still wrong? See <a href="premiere-pro-captions-not-exporting.html">captions not exporting</a>.</p>

<h2>Can Premiere do word-by-word captions?</h2>
<p>Yes, partly. Newer versions have a <strong>Single Word</strong> layout that shows one word at a time. For a highlight that moves across a full line, see the <a href="animated-captions-premiere-pro.html">animated captions guide</a>.</p>
""" + more("Want animated captions without the manual work?",
"""<p>Captions Gen is a free plugin that writes and animates captions for you, with each word highlighted as it's spoken. It runs on your own computer (Windows, Premiere Pro 25.6 or newer), with no time limit and no watermark. No email or card needed to download. Check the <a href="/product.html">requirements</a> first.</p>""") + """
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption creation instructions</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-styles-for-captions.html">Properties and Track Styles</a>, and <a href="https://helpx.adobe.com/ca/premiere/desktop/render-and-export/export-files/overview-of-export-settings.html">export settings</a>.</p>
""",
image='/img/guides/core-caption-workflow.svg',
rel=['import-srt-premiere-pro', 'change-caption-font-premiere-pro', 'premiere-pro-captions-not-exporting', 'how-to-add-captions-in-after-effects'],
)

POSTS['auto-captions-premiere-pro'] = dict(
title='Premiere Pro Auto Captions: Generate and Check the Results',
desc='Use Speech to Text for Premiere Pro auto captions. Check the audio source, transcript, caption track and export, and fix recognition mistakes before delivery.',
h1='Generate auto captions in Premiere Pro, then check them',
modified='2026-12-27',
body=quick(
    "Yes, Premiere Pro has auto captions, made in two steps. First <strong>Speech to Text</strong> writes a transcript. Then <strong>Create captions from transcript</strong> turns it into timed captions on your video. Both are built into Premiere and free to use.",
    "A transcript alone shows nothing on the video. You have to create the captions too.",
    "Always read the result before you export. Names and numbers are often wrong.",
) + """
<figure class="caption-example"><img src="/img/guides/core-auto-caption-gates.svg" width="960" height="1080" loading="lazy" alt="Four checkpoints for automatic captions: audible speech, transcript text, timed caption clips and the exported result"><figcaption>Four checkpoints. If something goes wrong, stop at the first one that fails. <a href="/img/guides/core-auto-caption-gates.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="prepare">Before you start</h2>
<ul>
<li><strong>Finish your edit first.</strong> Cutting later means checking the captions around every cut again.</li>
<li><strong>Listen to the audio.</strong> Premiere can only caption speech it can hear in the track you pick.</li>
<li><strong>Test a short part</strong> with your speakers and names before you caption the whole video.</li>
</ul>
<p>First time making captions? The <a href="how-to-add-captions-in-premiere-pro.html">step-by-step captions guide</a> goes slower and covers styling and export choices.</p>

<h2 id="generate">How to auto generate captions in Premiere Pro</h2>
""" + steps(
    "<strong>Transcribe.</strong> Open <kbd>Window &gt; Text</kbd>, go to <strong>Transcript</strong> and click Transcribe. Pick the spoken language and the dialogue audio. Download the language pack if Premiere asks.",
    "<strong>Create the captions.</strong> In the <strong>Captions</strong> tab, click <strong>Create captions from transcript</strong>. Pick <strong>Subtitle</strong>, set line length and timing, and click Create.",
    "<strong>Proofread and style.</strong> Fix names, numbers and punctuation. Select a caption and use <kbd>Window &gt; Properties</kbd> to style it. Save a Track Style to use the same look everywhere.",
    "<strong>Export.</strong> In Export, open <strong>Captions</strong>. Burn them into the video, or save a separate caption file. If it says <strong>None</strong>, you get no captions.",
) + """

<h2 id="accuracy">Get more accurate captions</h2>
<ul>
<li>Use the cleanest dialogue you have. If speech and music are on separate tracks, pick the speech track.</li>
<li>Choose the right spoken language.</li>
<li>Fix the transcript <em>before</em> you create captions. Then you only fix each mistake once.</li>
<li>Watch out for names and brand words. The speech engine often gets those wrong.</li>
</ul>
<p>Even with perfect words, line breaks and timing can look off after an edit. See <a href="fix-caption-timing-premiere-pro.html">fix caption timing</a>.</p>

<h2 id="review-pass">Check in two passes</h2>
""" + steps(
    "<strong>Words:</strong> read the transcript while listening. Fix names, numbers and special terms.",
    "<strong>Timing:</strong> play the captions at normal speed. Does each one appear with the speech, stay long enough to read, and break at a sensible spot?",
    "<strong>Look:</strong> watch at the final size. Move or restyle text that covers a face or disappears on bright footage.",
    "<strong>Export:</strong> export a short sample with your chosen caption setting and play that file.",
) + """
<p>Changing the font won't fix a wrong word. Transcribing again won't fix an export set to None. Keep those problems apart.</p>

<h2 id="troubleshoot">Auto captions made, but no text on the video?</h2>
<ul>
<li><strong>Transcript is there, but no caption clips:</strong> click Create captions from transcript.</li>
<li><strong>Caption clips are there, but the preview is empty:</strong> turn on the caption track's eye icon and put the playhead on a caption.</li>
<li><strong>Preview works, but the export is empty:</strong> check Export &gt; Captions. Don't transcribe again.</li>
<li><strong>Transcription fails:</strong> check the audio, the language pack and <a href="premiere-pro-speech-to-text-not-working.html">speech to text not working</a>.</li>
</ul>
<p>More checks in <a href="premiere-pro-captions-not-showing.html">captions not showing</a>.</p>

<h2 id="single-word">One word at a time</h2>
<p>In newer versions, open <strong>Captioning Preferences</strong> in the Create Captions window and choose <strong>Layout &gt; Single Word</strong>. Don't see it? Your version may not have it yet. The <a href="word-by-word-captions-premiere-pro.html">word-by-word guide</a> explains showing one word versus highlighting a word inside a line.</p>

<h2 id="revisions">Changed the edit after captioning?</h2>
<p>Check the captions around every changed part, including the first line after it. If the spoken words changed, make those captions again. Then export a short sample and check it. Already delivered the video? Keep a copy of that version.</p>

<h2 id="graphics">When a caption plugin helps</h2>
<p>Premiere's own captions are great for subtitles and SRT files. For karaoke highlights, pill boxes and bouncy animations, try <a href="https://captionsgen.com/#styles">Captions Gen's animated styles</a>. It's a free plugin for Premiere Pro 25.6 or newer on Windows, with no watermark and no time limit, and the download needs no email or card.</p>
""" + more("How Captions Gen works, technically",
"""<p>It transcribes on your own computer's processor (CPU) with Faster Whisper. The first time, it downloads the speech models it needs and keeps them, so leave at least 3 GB free. Always check the words and timing it gives you. The <a href="/product.html">product page</a> lists the current requirements.</p>
<p>Animated captions are part of the picture. If you also need an SRT file, Captions Gen can <a href="srt-to-animated-captions-premiere-pro.html#export">export one with Export SRT</a>. Compare animated and normal captions in the <a href="animated-captions-premiere-pro.html">animated captions guide</a>.</p>""") + """
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption workflow</a> and <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Single Word layout</a>.</p>
""",
image='/img/guides/core-auto-caption-gates.svg',
rel=['how-to-add-captions-in-premiere-pro', 'premiere-pro-speech-to-text-not-working', 'fix-caption-timing-premiere-pro', 'word-by-word-captions-premiere-pro'],
)

POSTS['animated-captions-premiere-pro'] = dict(
title='How to Make Animated Captions in Premiere Pro (3 Ways)',
desc='Three ways to make animated captions in Premiere Pro: native Single Word captions, keyframed graphics, or a free plugin for CapCut-style word highlights.',
h1='How to make animated captions in Premiere Pro: 3 ways',
modified='2026-12-27',
faq=[('Can Premiere Pro make animated captions automatically?', "Partly. Premiere transcribes speech and creates caption clips for you, and its Single Word layout shows one word at a time. A highlight that moves through a multi-word line is built with graphics: by hand with keyframes, or generated by a plugin such as Captions Gen."),
('How do I get CapCut-style or TikTok-style captions in Premiere Pro?', 'That look is usually a short line of bold text where the spoken word changes color, grows or gets a pill background. In Premiere it is a graphics workflow. Build it by hand from upgraded captions, or generate it with <a href="/product.html">Captions Gen</a>, which places editable word-timed graphics on your timeline so you do not have to export to another editor and back.'),
('Do I need After Effects for animated captions?', 'No. Premiere can show one word at a time natively, and caption graphics can be animated in Premiere with keyframes. Captions Gen also works inside Premiere without After Effects. If you do work in After Effects, the same setup can install a separate After Effects panel.'),
('Is there a free way to make animated captions in Premiere Pro?', "Yes. The native Single Word layout and manual keyframes are included with Premiere. Captions Gen is free for Premiere Pro 25.6 or newer on supported 64-bit Windows, with no watermark and no transcription time cap. Adobe Premiere Pro is a separate paid application."),
('Are animated captions the same as animated subtitles?', "People use both names for the same look. In Premiere the difference that matters is the output: a native caption track can be exported as a subtitle file such as SRT, while animated graphics are rendered into the picture.")],
body=quick(
    "There are three ways to make animated captions (or animated subtitles) in Premiere Pro, no After Effects needed: Premiere's own <strong>Single Word</strong> captions, animating text graphics <strong>by hand</strong> with keyframes, or a free plugin like <strong>Captions Gen</strong> that highlights each word as it's spoken.",
    "<a href=\"#native\">Single Word captions</a>: one word at a time. Built into Premiere.",
    "<a href=\"#manual\">By hand</a>: full control, but a lot of clicking.",
    "<a href=\"#plugin\">Captions Gen</a>: CapCut-style word highlights, made for you. Free, Windows.",
) + """
<p>This look goes by many names: animated captions, animated subtitles, word-by-word, karaoke, CapCut-style or TikTok-style captions. They all mean words that move or light up in time with the speech.</p>
<figure class="caption-example"><img src="/img/guides/core-caption-motion-options.svg" width="960" height="1080" loading="lazy" alt="Three caption treatments: one native word at a time, manually keyframed text graphics and a highlighted spoken word within a phrase"><figcaption>Three looks: one word at a time, hand-animated text, or a highlighted word inside a line. <a href="/img/guides/core-caption-motion-options.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="delivery">First: do you also need a subtitle file?</h2>
<p>If a client or platform wants an SRT file, use Premiere's normal captions, or let Captions Gen <a href="srt-to-animated-captions-premiere-pro.html#export">export its animated captions as an SRT</a>. Text you animate by hand is part of the picture and can't be exported as SRT. Need both? Keep a copy of the normal captions before you animate anything.</p>
<p>Also note: <strong>showing one word at a time</strong> and <strong>highlighting the spoken word inside a full line</strong> look similar, but they're made differently.</p>

<h2 id="native">1. Premiere's Single Word captions</h2>
""" + steps(
    "Transcribe your sequence in <kbd>Window &gt; Text</kbd>.",
    "Click <strong>Create captions from transcript</strong>.",
    "Open <strong>Captioning Preferences</strong> and choose <strong>Layout &gt; Single Word</strong>.",
    "Create the captions and style them in <kbd>Window &gt; Properties</kbd>.",
) + """
<p>Simple, free, and you keep a normal caption track. Full setup in the <a href="word-by-word-captions-premiere-pro.html">word-by-word captions guide</a>.</p>

<h2 id="manual">2. Animate text graphics by hand</h2>
""" + steps(
    "Make normal captions first.",
    "Select the captions and choose <strong>Graphics and Titles &gt; Upgrade Caption to Graphic</strong>.",
    "Select a graphic, open <strong>Effect Controls</strong> and add keyframes for position, scale or opacity.",
    "Play it at normal speed. Happy? Copy the animation to the other captions.",
) + """
<p>For a highlight that moves across words, you cut the graphic at every spoken word and change that word's color in each piece. It works, but a 10-minute video means hundreds of pieces, and every text fix means redoing them. See <a href="highlight-words-in-captions-premiere-pro.html">how to highlight spoken words</a>.</p>
""" + note("Keep the original caption track if you also need an SRT file or closed captions. Graphics can't be exported as subtitles.") + """

<h2 id="plugin">3. Let Captions Gen make them</h2>
<p><a href="https://captionsgen.com/">Captions Gen</a> is a free plugin. Select your clip, pick a style and click Generate. It listens to the speech on your own computer and puts animated captions on your timeline, with each word timed to the voice. Styles include karaoke highlights, color swaps, pill boxes and bounces.</p>
<figure class="caption-example"><img src="/img/styles/Bold-Impact.png" width="1280" height="480" loading="lazy" alt="Captions Gen preview reading Use Your Shield, with Shield highlighted in yellow"><figcaption>A Captions Gen caption with the spoken word highlighted.</figcaption></figure>
<ul>
<li><strong>Fix a word:</strong> use the Captions tab in the panel.</li>
<li><strong>Change the look:</strong> pick another style and click <strong>Apply style</strong>. No need to transcribe again.</li>
<li><strong>Smooth playback:</strong> by default, captions are made as light video clips, so long videos keep playing smoothly. Prefer editing the text right in Premiere? Switch to <strong>Editable in Premiere</strong>. <a href="smooth-caption-playback-premiere-pro.html">More about Smooth playback</a>.</li>
</ul>
<p>It works on Windows 10 or 11 with Premiere Pro 25.6 or newer. It's free, with no time limit and no watermark, and the download needs no email or card. The first run downloads speech models, so keep at least 3 GB free. See the <a href="/product.html">full requirements</a>.</p>
""" + more("Using After Effects too?",
"""<p>The same Windows installer can add Captions Gen to After Effects as well. There it makes normal, editable text layers. It's tested with After Effects 2026 on Windows 11. See the <a href="word-by-word-captions-after-effects.html">After Effects word-by-word guide</a>. The steps on this page are for Premiere Pro.</p>""") + """

<h2 id="edit-check">Test one fix before a long video</h2>
<p>Whatever route you pick, caption a short part first and change one word. Check that the highlight still lands on the right word after your fix. Only then do the whole video. The <a href="free-caption-plugin-premiere-pro.html">free plugin guide</a> covers installing and editing Captions Gen in more detail.</p>

<h2>Which way fits your video?</h2>
<table>
<thead><tr><th scope="col">You want</th><th scope="col">Use</th></tr></thead>
<tbody>
<tr><th scope="row">Readable subtitles or an SRT file</th><td>Premiere's normal captions</td></tr>
<tr><th scope="row">One word at a time</th><td>Premiere's Single Word layout</td></tr>
<tr><th scope="row">A few special animated titles</th><td>Graphics, animated by hand</td></tr>
<tr><th scope="row">Karaoke highlights on a whole video</th><td>Captions Gen</td></tr>
</tbody></table>
<p>Used to doing captions in CapCut and bringing them back? See <a href="capcut-vs-premiere-pro-captions.html">CapCut vs Premiere Pro captions</a>. Captions missing rather than not animated? Start with <a href="premiere-pro-captions-not-showing.html">captions not showing</a>.</p>
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-images-and-graphics/animate-layers-using-the-effect-controls-panel.html">graphics keyframing instructions</a> and <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">native Single Word caption workflow</a>.</p>
""",
image='/img/guides/core-caption-motion-options.svg',
rel=['word-by-word-captions-premiere-pro', 'premiere-pro-captions-to-graphics', 'highlight-words-in-captions-premiere-pro', 'word-by-word-captions-after-effects'],
)

POSTS['premiere-pro-captions-not-showing'] = dict(
title='Premiere Pro Captions Not Showing? 5 Fixes (Preview & Export)',
desc="Turn on the caption track's eye icon, create captions from the transcript (a transcript alone shows nothing), then check timing, export settings and your file.",
h1='Premiere Pro captions not showing: preview and export fixes',
modified='2026-12-08',
body=quick(
    "Turn on the eye icon of the caption track and put the playhead on a caption. If you only have a transcript, click <strong>Create captions</strong> first: a transcript alone shows nothing. Captions not showing after export? Set <strong>Captions &gt; Burn Captions Into Video</strong> when you export.",
    "<a href=\"#create-track\">No caption clips on the timeline?</a> Create captions from the transcript.",
    "<a href=\"#track-visibility\">Clips are there, but the preview is empty?</a> Check the eye icon, timing and text color.",
    "<a href=\"#export-captions\">Preview works, but the export has no text?</a> Check the export setting and your video player.",
) + """
<p>Captions that vanish are almost always one of five simple things. Work through them in order. Each check takes under a minute.</p>
<figure class="caption-example"><img src="/img/guides/core-missing-captions-map.svg" width="960" height="1080" loading="lazy" alt="A diagnostic map separates no caption track, a blank Program Monitor, missing exported captions and graphics on video tracks"><figcaption>Find your symptom first, then jump to the matching fix. <a href="/img/guides/core-missing-captions-map.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="identify">First: what kind of text is missing?</h2>
<p>Click the text in your timeline and look at which track it sits on.</p>
<ul>
<li><strong>On a caption track</strong> (above the video tracks): it's a normal Premiere caption. All five fixes below apply.</li>
<li><strong>On a video track</strong>: it's a graphic, such as text from the Type tool or captions from a plugin like Captions Gen. Jump to <a href="#graphics">text that is a graphic</a>.</li>
<li><strong>Only in the Text panel</strong>: it's a transcript, not captions yet. Go to <a href="#create-track">fix 2</a>.</li>
</ul>
<p>Working in After Effects instead? Use the <a href="after-effects-captions-not-showing.html">After Effects version of this guide</a>.</p>

<h2 id="track-visibility">1. Turn on the caption track</h2>
<p>Find the caption track at the top of your timeline and make sure its <strong>eye icon</strong> is on. Then move the playhead onto a caption clip. Captions only show while the playhead is over one.</p>
<p>Have several caption tracks? Turn on the one you want to see. Also check that the preview (the Program Monitor) shows the same sequence you're editing, not a source clip.</p>

<h2 id="create-track">2. Make captions from the transcript</h2>
<p>A transcript is just text in a panel. It doesn't show on your video until you turn it into captions.</p>
""" + steps(
    "Open <kbd>Window &gt; Text</kbd>.",
    "No transcript yet? Click <strong>Transcribe</strong> first.",
    "Go to the <strong>Captions</strong> tab and click <strong>Create captions from transcript</strong>.",
    "Pick a format. <strong>Subtitle</strong> is a good default. Click <strong>Create</strong>.",
) + """
<p>New to this? The <a href="how-to-add-captions-in-premiere-pro.html">full Premiere Pro captions guide</a> walks through every step.</p>

<h2 id="appearance">3. Check the timing and the look</h2>
<p>The caption may be there but impossible to see. Select a caption and open <kbd>Window &gt; Properties</kbd>. Check:</p>
<ul>
<li><strong>Color:</strong> white text on white footage disappears. Try white text with a dark background.</li>
<li><strong>Size and position:</strong> tiny text, or text pushed outside the frame, looks missing.</li>
<li><strong>Timing:</strong> a caption only shows during its clip. After importing an SRT file or moving footage, captions can end up at the wrong time.</li>
</ul>
<p>More help: <a href="fix-caption-timing-premiere-pro.html">fix caption timing</a> or <a href="change-caption-font-premiere-pro.html">change the caption font</a>.</p>

<h2 id="export-captions">4. Captions not showing after export</h2>
<p>When you export, open the <strong>Captions</strong> section. The choice decides whether people see the text:</p>
<table>
<thead><tr><th scope="col">Setting</th><th scope="col">What you get</th></tr></thead>
<tbody>
<tr><th scope="row">None</th><td>A video with no captions.</td></tr>
<tr><th scope="row">Burn Captions Into Video</th><td>Text is part of the picture. Everyone sees it, everywhere. Pick this if you're unsure.</td></tr>
<tr><th scope="row">Create Sidecar File</th><td>A separate caption file (like SRT). The video shows no text until a player or platform loads that file.</td></tr>
<tr><th scope="row">Embed In Output File</th><td>Captions viewers can switch on and off, if the format and the player support it.</td></tr>
</tbody></table>
<p>Is the Captions section greyed out? Then the sequence probably has no caption track. See <a href="premiere-pro-captions-not-exporting.html">captions missing after export</a>.</p>

<h2 id="player">5. Check the video player</h2>
<p>Sometimes the file is fine and the player just isn't showing captions.</p>
<ul>
<li><strong>Sidecar file:</strong> load or upload the SRT together with the video. Most players don't find it on their own.</li>
<li><strong>Embedded captions:</strong> turn captions on in the player, and use a player that supports them.</li>
</ul>
""" + tip("Export a 10-second test with captions burned in. If you see the text there, your captions are fine and the problem is only the export setting or the player.") + """

<h2 id="graphics">What if the text is a graphic?</h2>
<p>Text from the Type tool, upgraded captions and Captions Gen captions are graphics on a video track. The caption settings above don't affect them. Instead, check that the video track is turned on, the clip is long enough, and nothing on a higher track covers it.</p>

<h2 id="isolate">Still stuck? Test one caption</h2>
""" + steps(
    "Save a copy of your project.",
    "Pick one caption you can recognize and put the playhead on it.",
    "Give it plain styling: normal size, white text, dark background, centered in the frame. If it appears, the old style was the problem. Add your style back one setting at a time.",
    "Export a short test and open that new file, not an older export with the same name.",
) + """
<p>This finds the problem without throwing away your corrected words. If an imported SRT file is only out of sync, use the <a href="import-srt-premiere-pro.html">SRT import guide</a> instead of starting over.</p>

<h2>Last resort</h2>
<p>Make a new short sequence with one fresh caption in the default style. If that one works, compare its track, timing and export settings with your problem sequence. Save a copy before you reset anything.</p>
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/translate-captions.html">caption track visibility controls</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption creation workflow</a>, and <a href="https://helpx.adobe.com/ca/premiere/desktop/render-and-export/export-files/overview-of-export-settings.html">caption export options</a>.</p>
""",
image='/img/guides/core-missing-captions-map.svg',
rel=['premiere-pro-captions-not-exporting', 'premiere-pro-speech-to-text-not-working', 'fix-caption-timing-premiere-pro', 'after-effects-captions-not-showing'],
)
