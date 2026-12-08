# -*- coding: utf-8 -*-
# Core captionsgen.com guides. Imported by genblog.py.
from guidekit import quick, stats, steps, more, tip, note
POSTS = {}

POSTS['how-to-add-captions-in-premiere-pro'] = dict(
title='How to Add Captions in Premiere Pro: Create, Style, Export',
desc='Create native captions in Premiere Pro: transcribe the sequence, style a caption track, fix timing, then export burned-in text, SRT or supported embedded captions.',
h1='How to add captions in Premiere Pro, step by step',
modified='2026-11-09',
body="""
<p>To add captions in Premiere Pro, <strong>transcribe your sequence, create captions from the transcript, style the caption track, and choose how to export it</strong>. Premiere includes Speech to Text; you do not need a separate plugin for standard subtitles.</p>
<p class="cta-line">For a moving highlight across a line of text, <a href="animated-captions-premiere-pro.html">compare native captions and animated graphics</a>. Captions Gen transcribes locally on the CPU and places editable Motion Graphics clips in Premiere Pro 25.6 or newer on supported 64-bit Windows. It's free, with no time limit or watermark. No email address or payment card is required to download;  see the <a href="/product.html">installation requirements</a> before choosing it.</p>
<p>This guide uses the current Text and Properties panels. Older Premiere tutorials may show Essential Graphics for styling.</p>

<figure class="caption-example"><img src="/img/guides/core-caption-workflow.svg" width="960" height="1080" loading="lazy" alt="A Premiere caption workflow moves from transcript text to timed caption clips, then to burned-in video, SRT sidecar or supported embedded captions"><figcaption>Workflow illustration. A transcript, a caption track and the delivered file are three separate stages. <a href="/img/guides/core-caption-workflow.svg">Open full-size diagram</a>.</figcaption></figure>

<h2 id="delivery">Choose the delivery before styling</h2>
<p>Check the upload or client brief first. A caption track keeps subtitle text available for caption-file export. A text graphic gives you animation control and renders into the picture. You can keep both in a project when you need a styled video and a separate subtitle file.</p>
<table class="spec"><thead><tr><th>You need</th><th>Start here</th><th>Check at delivery</th></tr></thead><tbody>
<tr><td>Always-visible social captions</td><td>Native captions with burn-in, or animated graphics</td><td>Play the exported video with subtitles turned off</td></tr>
<tr><td>A separate SRT for a platform</td><td>A native Subtitle track</td><td>Upload the SRT alongside the matching video</td></tr>
<tr><td>Broadcast closed captions</td><td>The caption standard in the delivery brief</td><td>Confirm the supported format and receiving system</td></tr>
</tbody></table>
<p>For broadcast specifications, use the <a href="closed-captions-premiere-pro.html">closed-caption delivery guide</a>. For an existing subtitle file, go directly to <a href="import-srt-premiere-pro.html">SRT import</a>.</p>
<h2 id="transcribe">1. Transcribe the sequence</h2>
<p>Open your edited sequence and choose <kbd>Window &gt; Text</kbd>. In the Transcript tab, transcribe the sequence if a transcript has not already been created during import. Choose the spoken language and the dialogue audio you want to transcribe. A language pack may need to download before local transcription can run.</p>
<p>Review names, numbers, and technical terms in the transcript before generating captions. If transcription fails or the transcript is empty, use the <a href="premiere-pro-speech-to-text-not-working.html">Speech to Text troubleshooting guide</a>.</p>

<h2 id="create">2. Create captions from the transcript</h2>
<p>In the Text panel's Captions tab, select <strong>Create captions from transcript</strong>. Use the Subtitle format for ordinary on-screen subtitles, or the format specified by your delivery brief for broadcast closed captions.</p>
<p>Set the line length, duration, gap, and number of lines for the video you are making. Short lines can help a vertical video, but check the result at the intended viewing size rather than forcing every sentence into the same number of characters.</p>
<p>Before confirming, check the caption format and any selected style. A short dialogue sample is enough to judge line length and reading time before captioning a long edit. Save a sequence copy if you are replacing an existing caption track.</p>
<p>Create the captions. Premiere adds timed caption clips to a track above the video. Check that the track's eye icon is enabled, then play the sequence to review the text and timing. See <a href="premiere-pro-captions-not-showing.html">what to check when captions are not showing</a> if the preview is blank.</p>

<h2 id="style">3. Style the captions in Properties</h2>
<p>Select a caption clip and open <kbd>Window &gt; Properties</kbd>. Set its font, size, fill, stroke, background, and position as needed. Keep enough contrast for the footage behind it, and check the frame edges on the final aspect ratio.</p>
<p>Save a reusable Track Style to apply a consistent look across the track. A style helps you avoid correcting the same appearance on every caption. The <a href="change-caption-font-premiere-pro.html">caption font and Track Style guide</a> covers this in more detail.</p>

<h2 id="review">4. Review timing and line breaks</h2>
<p>Play the captioned section with sound. Correct spelling in the Captions tab and adjust clip boundaries where a caption appears too early or disappears before the phrase finishes. Keep a readable phrase together when possible.</p>
<p>For an existing subtitle file, import the SRT and add it to the timeline instead of transcribing again. Follow the <a href="import-srt-premiere-pro.html">SRT import workflow</a> for that route.</p>

<h2 id="export">5. Export visible captions or an SRT file</h2>
<p>In Export mode, expand <strong>Captions</strong> and choose an export option:</p>
<ul>
<li><strong>Burn Captions Into Video</strong> makes captions permanently visible in the picture.</li>
<li><strong>Create Sidecar File</strong> produces a separate caption file for upload or hand-off. Select SRT when that format is available and appropriate.</li>
<li><strong>Embed In Output File</strong> produces a selectable stream in supported formats.</li>
<li><strong>None</strong> omits captions.</li>
</ul>
<p>Export a short sample and check it in the intended player before rendering the entire project. For visible social-video subtitles, see the <a href="burn-in-captions-premiere-pro.html">burn-in export guide</a>.</p>

<h2 id="delivery-check">Check the exported result, not only the timeline</h2>
<p>Open the exported file from its saved location and play the same captioned phrase you reviewed in Premiere. For burn-in, turn the player's subtitles off: the text should stay visible. For a sidecar, verify that the SRT contains the expected words and upload it with the exact matching video. Embedded captions need a compatible player with the caption stream enabled.</p>
<p>If a graphic already contains the same words as an enabled native track, check for doubled text before export. Keep the subtitle copy for delivery and enable only the visible treatment you want in the picture. See <a href="premiere-pro-captions-not-exporting.html">caption export troubleshooting</a> if the result differs from the preview.</p>
<h2>Can Premiere make word-by-word captions?</h2>
<p>Current versions include a <strong>Single Word</strong> layout in Captioning Preferences. For a moving highlight across a multi-word line or animated graphics, compare the approaches in the <a href="animated-captions-premiere-pro.html">animated caption guide</a>.</p>
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption creation instructions</a>, <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-styles-for-captions.html">Properties and Track Styles</a>, and <a href="https://helpx.adobe.com/ca/premiere/desktop/render-and-export/export-files/overview-of-export-settings.html">export settings</a>.</p>
""",
image='/img/guides/core-caption-workflow.svg',
rel=['import-srt-premiere-pro', 'change-caption-font-premiere-pro', 'premiere-pro-captions-not-exporting', 'how-to-add-captions-in-after-effects'],
)

POSTS['auto-captions-premiere-pro'] = dict(
title='Premiere Pro Auto Captions: Generate and Check the Results',
desc='Use Speech to Text for Premiere Pro auto captions. Check the audio source, transcript, caption track and export, and fix recognition mistakes before delivery.',
h1='Generate auto captions in Premiere Pro, then check them',
modified='2026-11-09',
body="""
<p>Premiere Pro makes auto captions in two stages: <strong>Speech to Text creates a transcript, then Create captions turns that transcript into timed subtitles</strong>. Automatic transcription is included with Premiere. Creating the transcript does not place visible text on the video by itself.</p>
<p class="cta-line">For karaoke highlights and animated graphics, <a href="https://captionsgen.com/">Captions Gen</a> offers another workflow on Premiere Pro 25.6 or newer for supported 64-bit Windows. It transcribes locally on the CPU and creates editable Motion Graphics clips. The plugin is free without a watermark or time limit; the download needs an email address, with no payment card.</p>

<figure class="caption-example"><img src="/img/guides/core-auto-caption-gates.svg" width="960" height="1080" loading="lazy" alt="Four checkpoints for automatic captions: audible speech, transcript text, timed caption clips and the exported result"><figcaption>Workflow illustration. Stop at the first failed checkpoint instead of retranscribing a working caption track. <a href="/img/guides/core-auto-caption-gates.svg">Open full-size diagram</a>.</figcaption></figure>
<h2 id="prepare">Prepare one representative dialogue sample</h2>
<p>Automatic captions still need an editorial pass. Start with a section containing the speakers, names and audio conditions in your actual edit. Listen to it before transcription: the recognizer needs speech in the audio source you choose, even when the waveform or file name looks correct.</p>
<p>Finish major picture cuts before correcting every caption boundary. If you change the edit later, review the captions around those cuts again. For a full first-time setup and delivery choices, use the <a href="how-to-add-captions-in-premiere-pro.html">native caption tutorial</a>; this page focuses on the automatic pipeline and checking its output.</p>
<h2 id="generate">Generate auto captions in four steps</h2>
<ol>
<li><strong>Transcribe the sequence.</strong> Open <kbd>Window &gt; Text</kbd>, go to Transcript, and transcribe if no transcript exists yet. Choose the spoken language and the dialogue audio. Download the language pack if Premiere asks for it.</li>
<li><strong>Create the caption track.</strong> Go to Captions and select <strong>Create captions from transcript</strong>. Pick Subtitle for ordinary subtitles, set the line length and timing preferences, and create the captions.</li>
<li><strong>Proofread and style.</strong> Check names, numbers, and punctuation. Select a caption clip and use <kbd>Window &gt; Properties</kbd> to style it; save a Track Style for a consistent appearance.</li>
<li><strong>Choose the export.</strong> In Export &gt; Captions, burn the text into the video or create a separate caption file. Leaving the option on None produces video without the caption track.</li>
</ol>
<p>For a slower walkthrough with styling and delivery choices, follow <a href="how-to-add-captions-in-premiere-pro.html">how to add captions in Premiere Pro</a>.</p>

<h2 id="accuracy">Improve automatic caption accuracy</h2>
<p>Use the cleanest dialogue available. If your project separates speech from music, select the dialogue source instead of relying on a busy mix. Choose the correct spoken language, then review words the model may not recognize, such as people's names and product names.</p>
<p>Fixing the transcript before creating captions reduces repeated corrections. Still play through the generated caption track: accurate words can have awkward line breaks or timing after an edit. See <a href="fix-caption-timing-premiere-pro.html">how to adjust caption timing</a>.</p>

<h2 id="review-pass">Review words and timing as separate passes</h2>
<ol>
<li>Read the transcript while listening. Correct names, numbers, specialist terms and speaker mistakes before creating captions.</li>
<li>Create the caption track, then play it at normal speed. Check whether each phrase enters with the speech, stays long enough to read and breaks in a sensible place.</li>
<li>View the result at the final aspect ratio and a realistic viewing size. Adjust styling if text covers a face or disappears against bright footage.</li>
<li>Export a short sample using the intended caption delivery setting. A working transcript and Program Monitor preview do not prove that a sidecar was included in an upload.</li>
</ol>
<p>Changing the font will not repair a recognition mistake, and retranscribing will not fix an export left on None. The diagnostic below keeps those jobs separate.</p>
<h2 id="troubleshoot">Why did auto captions produce no visible text?</h2>
<ul>
<li><strong>The transcript exists but no caption clips appear:</strong> create captions from the transcript.</li>
<li><strong>The caption clips exist but the preview is blank:</strong> enable the caption track's eye icon and check the playhead position.</li>
<li><strong>The preview works but the export is blank:</strong> check Export &gt; Captions instead of transcribing again.</li>
<li><strong>Transcription is unavailable or fails:</strong> check the selected audio, language pack, and <a href="premiere-pro-speech-to-text-not-working.html">Speech to Text troubleshooting steps</a>.</li>
</ul>
<p>The <a href="premiere-pro-captions-not-showing.html">missing-caption checklist</a> separates preview problems from export problems.</p>

<h2 id="single-word">Auto captions one word at a time</h2>
<p>In current versions, expand Captioning Preferences in the Create Captions dialog and select <strong>Layout &gt; Single Word</strong>. If your version lacks that option, check its available layouts. The <a href="word-by-word-captions-premiere-pro.html">word-by-word caption guide</a> explains the difference between showing one word and highlighting it within a line.</p>

<h2 id="revisions">What should you do after a late video edit?</h2>
<p>Review the captions spanning the changed section, including the first phrase after it. Check both the text and the clip boundaries against the new audio. If the speech itself changed, regenerate or replace the affected captions as needed, then review the exported sample again. Keep a copy of an already delivered sequence when revisions must stay traceable.</p>
<h2 id="graphics">When an animated caption plugin helps</h2>
<p>Native captions are a useful choice for subtitles and sidecar files. If you want karaoke highlights, pill backgrounds, bounce animations, and editable graphics from a repeatable preset, consider <a href="https://captionsgen.com/#styles">Captions Gen's animated caption styles</a>. It uses Faster Whisper on the CPU. Missing speech models download first and are cached for later use; allow at least 3 GB for the built-in models, then review the generated words and timing. The <a href="/product.html">product reference</a> lists the current requirements.</p>
<p>Keep a native caption track as well when your delivery needs an SRT file. Graphics are part of the picture, not a substitute for a selectable caption file. Compare the <a href="animated-captions-premiere-pro.html">native and graphics workflows</a> before choosing.</p>
<p class="sources">References: Adobe's <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-captions.html">caption workflow</a> and <a href="https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html">Single Word layout</a>.</p>
""",
image='/img/guides/core-auto-caption-gates.svg',
rel=['how-to-add-captions-in-premiere-pro', 'premiere-pro-speech-to-text-not-working', 'fix-caption-timing-premiere-pro', 'word-by-word-captions-premiere-pro'],
)

POSTS['animated-captions-premiere-pro'] = dict(
title='How to Make Animated Captions in Premiere Pro (3 Ways)',
desc='Three ways to make animated captions in Premiere Pro: native Single Word captions, keyframed graphics, or a free plugin for CapCut-style word highlights.',
h1='How to make animated captions in Premiere Pro: 3 ways',
modified='2026-11-13',
faq=[('Can Premiere Pro make animated captions automatically?', "Partly. Premiere transcribes speech and creates caption clips for you, and its Single Word layout shows one word at a time. A highlight that moves through a multi-word line is built with graphics: by hand with keyframes, or generated by a plugin such as Captions Gen."),
('How do I get CapCut-style or TikTok-style captions in Premiere Pro?', 'That look is usually a short line of bold text where the spoken word changes color, grows or gets a pill background. In Premiere it is a graphics workflow. Build it by hand from upgraded captions, or generate it with <a href="/product.html">Captions Gen</a>, which places editable word-timed graphics on your timeline so you do not have to export to another editor and back.'),
('Do I need After Effects for animated captions?', 'No. Premiere can show one word at a time natively, and caption graphics can be animated in Premiere with keyframes. Captions Gen also works inside Premiere without After Effects. If you do work in After Effects, the same setup can install a separate After Effects panel.'),
('Is there a free way to make animated captions in Premiere Pro?', "Yes. The native Single Word layout and manual keyframes are included with Premiere. Captions Gen is free for Premiere Pro 25.6 or newer on supported 64-bit Windows, with no watermark and no transcription time cap. Adobe Premiere Pro is a separate paid application."),
('Are animated captions the same as animated subtitles?', "People use both names for the same look. In Premiere the difference that matters is the output: a native caption track can be exported as a subtitle file such as SRT, while animated graphics are rendered into the picture.")],
body="""
<p>To make animated captions in Premiere Pro, start with the look you need: <strong>one word appearing at a time, manually animated text, or a moving highlight within a multi-word line</strong>. These use different workflows. Current Premiere versions include native single-word captions; graphics give you more control over motion and highlighting.</p>
<p>The same looks are also called animated subtitles, word-by-word captions, karaoke captions, or CapCut-style and TikTok-style captions. All three routes below stay inside Premiere, without After Effects.</p>
<div class="box quick-answer">
<p class="t">Three ways, from simplest to most automatic</p>
<ul>
<li><a href="#native">Native Single Word captions</a>: one word at a time on a caption track. Included with Premiere.</li>
<li><a href="#manual">Keyframed graphics</a>: upgrade captions to graphics and animate them by hand. Full control, more work.</li>
<li><a href="#plugin">Captions Gen</a>: generates graphics with the spoken word highlighted. Free, Windows.</li>
</ul>
</div>

<figure class="caption-example"><img src="/img/guides/core-caption-motion-options.svg" width="960" height="1080" loading="lazy" alt="Three caption treatments: one native word at a time, manually keyframed text graphics and a highlighted spoken word within a phrase"><figcaption>Workflow illustration. Choose the output and motion you need before choosing a tool. <a href="/img/guides/core-caption-motion-options.svg">Open full-size diagram</a>.</figcaption></figure>
<h2 id="delivery">Decide whether the text must remain a subtitle file</h2>
<p>Native caption tracks are the starting point for SRT and supported closed-caption delivery. Graphics are the starting point for keyframes, layered designs and a moving highlight. When a project needs both, preserve a native caption sequence or track before upgrading any captions to graphics.</p>
<p>A one-word layout changes how the words are grouped. A word highlight changes the appearance of the word being spoken inside a longer caption. These effects can look similar in a short preview, but they need different timing and editing controls.</p>
<h2 id="native">1. Native single-word captions</h2>
<p>Transcribe the sequence, create captions from the transcript, and select <strong>Layout &gt; Single Word</strong> in Captioning Preferences. Premiere creates timed one-word caption clips. Style them in Properties and choose the caption export format you need.</p>
<p>This route suits a simple one-word-at-a-time look and keeps the text on a native caption track. For the setup, follow the <a href="word-by-word-captions-premiere-pro.html">word-by-word captions workflow</a>.</p>

<h2 id="manual">2. Animate caption graphics by hand</h2>
<p>Create ordinary captions first, select the clips you want to animate, then choose <strong>Graphics and Titles &gt; Upgrade Caption to Graphic</strong>. Once the text is a graphic, use its text appearance and keyframes to build the motion you need.</p>
<p>A moving highlight across several words takes additional timing work. One method is to split the graphic at each spoken word and change that word's appearance in each segment. It gives you control, but corrections and longer edits mean more clips to maintain. See <a href="highlight-words-in-captions-premiere-pro.html">how to highlight spoken words</a>.</p>
<p>Try the motion on one graphic first: set an initial position or scale, enable animation for that property in Effect Controls, move the playhead and change the value. Review the movement at normal speed before copying it to more clips. Keyframes applied to a whole graphic do not automatically identify each spoken word.</p>
<p>Graphics render as part of the video. Keep the original caption track if you also need a sidecar file or closed-caption delivery.</p>

<h2 id="plugin">3. Generate animated graphics with Captions Gen</h2>
<p><a href="https://captionsgen.com/">Captions Gen</a> transcribes locally on the CPU with Faster Whisper and places word-synced Motion Graphics clips on the Premiere timeline. Its presets combine karaoke highlights, color swaps or pill backgrounds, bounce, and in/out animations. You can edit the placed graphics or use <strong>Apply style</strong> to change their appearance without transcribing again. After editing caption text, review the updated animation and word timing.</p>
<figure class="caption-example"><img src="/img/styles/Bold-Impact.png" width="1280" height="480" loading="lazy" alt="Captions Gen preview reading Use Your Shield, with Shield highlighted in yellow"><figcaption>A Captions Gen graphic with the spoken word highlighted. This is a plugin preview, not Premiere's native caption track.</figcaption></figure>
<p>The plugin runs on supported 64-bit Windows 10 or 11 with Premiere Pro 25.6 or newer. It's free, with no time limit or watermark. Download the installer directly, with no email address or payment card required. Missing speech models download before use, so allow at least 3 GB of model storage and time for that first download. Review the <a href="/product.html">full requirements and limitations</a>.</p>
<p>Working in After Effects too? The <a href="/news/captions-gen-1-1-9.html">1.1.9 Windows setup</a> can install Premiere Pro, After Effects, or both, sharing the engine and Models folder. The After Effects panel creates native editable caption layers and is tested with After Effects 2026 on Windows 11. This guide's timeline steps are for Premiere Pro.</p>

<h2 id="edit-check">Check an actual caption correction before a long batch</h2>
<p>Generate a short representative sample, then correct one word. Review the highlight around the edited text rather than judging only the unchanged preset preview. With Captions Gen, use the caption editor where available; direct Properties text edits can require <strong>Update animation</strong> for the selected changed graphics. Recheck the timing after that update.</p>
<p>Use <strong>Apply style</strong> to change the design of the placed captions rather than transcribing again for a color change. The <a href="free-caption-plugin-premiere-pro.html">free plugin guide</a> explains the current Windows installation and editing limits. In After Effects, follow the separate <a href="word-by-word-captions-after-effects.html">word-by-word layer workflow</a>; its composition controls differ from Premiere's timeline.</p>
<h2>Which workflow fits your edit?</h2>
<ul>
<li><strong>Readable subtitles or a separate caption file:</strong> start with Premiere's native captions.</li>
<li><strong>One word at a time:</strong> try the native Single Word layout before adding another tool.</li>
<li><strong>A few custom animated titles:</strong> manual graphics can give you the control you need.</li>
<li><strong>Repeatable karaoke highlights and animation presets:</strong> test Captions Gen on a representative clip.</li>
</ul>
<p>If your existing workflow goes through another editor, the <a href="capcut-vs-premiere-pro-captions.html">CapCut and Premiere caption comparison</a> covers the export-and-import tradeoff. If captions are missing rather than needing animation, start with the <a href="premiere-pro-captions-not-showing.html">visibility and export checks</a>.</p>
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
