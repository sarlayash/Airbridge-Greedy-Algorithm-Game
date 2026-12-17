# Airbridge
Drone rescue simulator, Java 15 practice judge and 25-question assessment.
Serve the directory over HTTP. Opening index.html via file:// cannot start Java.
The Java editor runs locally via CheerpJ 5 (OpenJDK 17, javac --release 15), requiring internet access. Educational use. See https://cheerpj.com/licensing/ for other uses.
Rebuild the judge with javac --release 15 Judge.java and jar cf judge.jar Judge.class.
Only run trusted code. Browser-side tests and solution can be inspected. Practice only.
Awards are self-reported quiz results. QR links embed name, date and answers and recalculate scores without verifying identity or providing forgery protection. Use an alias for privacy.
QR library by Kazuhiko Arase, MIT license (see qrcode.js).

## Mobile and offline
Use Web app on the landing page for Android and iPhone installation steps. Open once online and check for the offline status before disconnecting. offline.html is also self-contained. Java needs internet. Offline speech requires a local voice.
New certificates store ISO timestamps from the device and display India Standard Time. Older cards retain their original date only.
Powered By Kapil. Copyright © Kapil. Third-party components retain their respective licenses.

## Android APK
[Download Airbridge 1.3.0](https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/Airbridge.apk) for Android 8+ with a current Android System WebView. The APK bundles the game, quiz and certificate generator. The app requests no Android permissions. Java compilation uses the separate online browser app. APK SHA-256 is published in Airbridge.apk.sha256.
## Learning library (1.1)
The English and Hindi narration buttons restart the 15-second intro with audio. The first autoplay is muted. The separate Flowchart, Pseudocode, Python, C and C++ sections work offline. Reference code can be viewed or saved. Run Python, C and C++ through the new studios. C and C++ expect signed 32-bit integer inputs and nonnegative weights and capacities.
A score of 20/25 unlocks the PDF recommendation for the current attempt. Its typed Kapil sign-off is not a handwritten or cryptographic signature. Download before refreshing or retaking the assessment. The learner name, quiz answers and device clock are self-reported.
Speech was synthesized locally using Piper with [LJ Speech](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium) and [Priyamvada](https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/priyamvada/medium). The Hindi model card credits PravalX and AI4Bharat and lists [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) for its training dataset. Use the Hindi narration for noncommercial education under the same terms.



## Coding studios and placement practice (1.2)
Serve index.html over HTTP(S) with the studio directory intact. Python uses Pyodide 0.27.7. The C and C++ studios use Clang 22 for WebAssembly with GNU C11 and GNU C++17 and the WASI standard library. Browser workers run programs with supplied standard input and can be stopped. The tests are practice checks visible in client files. No code submission is sent to a grading service.
The web app downloads runtimes on demand (about 14 MB Python and 29 MB shared C/C++). After the service worker takes control, downloaded files can be reused offline while retained by the browser. The standalone HTML file supports editing only. The Android APK embeds these runtimes and requires an updated WebView with WebAssembly support. Java uses the online app. See studio/notices for source links and licenses.
The Placement and Industry Relevance section includes five illustrative scenarios and a worked placement exercise. Interview Q&A has ten expandable sample answers.


## Mission briefing (1.3)
The preview stays on screen until Continue to device setup is selected. Narration, native playback controls, a bilingual transcript and both MP4 downloads are on the first screen. Device setup includes a link back to the briefing. The in-game download dialog also offers both videos and Replay intro. Valid award QR links open the verification view directly.
- [English MP4](https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/intro.mp4)
- [Hindi MP4](https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/intro-hi.mp4)

The standalone HTML embeds both full videos. The Android app uses the system document picker to save the bundled MP4 files. The web app caches both videos after service worker installation. Older cached installations may require reopening the site once after the update.
