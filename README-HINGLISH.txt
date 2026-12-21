COSMIC CHAAT 3.0 - REWARDED TEST ADS PROJECT

Is ZIP mein:
- Existing Cosmic Chaat 3.0 game index.html preserved hai.
- Capacitor 7 compatible AdMob v7 dependency hai.
- Vite build web files ko www/ mein banata hai.
- Android workflow Google ke official TEST App ID aur TEST Rewarded Ad Unit ID use karta hai.
- Ad complete hone par game +50 coins deta hai. Ad cancel/fail hone par coins nahi milte.

IMPORTANT:
- Ye sirf test build hai. Isse earning nahi hogi.
- Apni real AdMob App ID / Ad Unit ID is test project mein mat daalna.
- Real monetization setup aur policy/account steps eligible adult account holder ko Google policies ke mutabik handle karne honge.

GitHub par upload:
1. Repository mein existing package.json, capacitor.config.json, index.html, vite.config.js, src/admob.js aur .github/workflows/android-build.yml ko is ZIP ke corresponding files se replace/add karo.
2. Root folder ke andar ZIP ki files upload honi chahiye; outer folder ko extra nesting ke saath upload mat karna.
3. GitHub Actions > Android Build > Run workflow.
4. Green build ke baad Cosmic-Chaat-APK-TestAds artifact download karke install karo.

Agar repo mein public assets (manifest.webmanifest, icon-192.png, sw.js) hain, unhe delete mat karna. Vite public/ folder mein rakhne par www output mein copy honge.
