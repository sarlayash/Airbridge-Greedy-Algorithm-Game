# Airbridge
Drone rescue simulator, Java 15 practice judge and 25-question assessment.
Serve the directory over HTTP. Opening index.html via file:// cannot start Java.
The editor runs locally via CheerpJ 5 (OpenJDK 17, javac --release 15), requiring internet access. Educational use. See https://cheerpj.com/licensing/ for other uses.
Rebuild the judge with javac --release 15 Judge.java and jar cf judge.jar Judge.class.
Only run trusted code. Browser-side tests and solution can be inspected. Practice only.
Awards are self-reported quiz results. QR links embed name, date and answers and recalculate scores without verifying identity or providing forgery protection. Use an alias for privacy.
QR library by Kazuhiko Arase, MIT license (see qrcode.js).

## Mobile and offline
Use Install app on the landing page for Android and iPhone installation steps. Open once online and check for the offline status before disconnecting. offline.html is also self-contained. Java needs internet. Offline speech requires a local voice.
New certificates store ISO timestamps from the device and display India Standard Time. Older cards retain their original date only.
Powered By Kapil. Copyright © Kapil. Third-party components retain their respective licenses.

## Android APK
[Download Airbridge 1.0.0](https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/Airbridge.apk) for Android 8+ with a current Android System WebView. The APK bundles the game, quiz and certificate generator. The app requests no Android permissions. Java compilation uses the separate online browser app. APK SHA-256 is published in Airbridge.apk.sha256.
