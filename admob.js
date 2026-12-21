import { Capacitor } from '@capacitor/core';
import { AdMob } from '@capacitor-community/admob';

const TEST_REWARDED_AD_UNIT = 'ca-app-pub-3940256099942544/5224354917';
const REWARD_COINS = 50;

function addRewardButton() {
  const extras = document.querySelector('.extras');
  if (!extras || document.getElementById('watchAdBtn')) return;

  const button = document.createElement('button');
  button.id = 'watchAdBtn';
  button.className = 'smallbtn';
  button.type = 'button';
  button.textContent = `🎬 Watch Ad (+${REWARD_COINS} coins)`;
  extras.appendChild(button);

  button.addEventListener('click', async () => {
    if (Capacitor.getPlatform() !== 'android') {
      alert('Rewarded test ads are available in the Android test APK.');
      return;
    }

    button.disabled = true;
    const originalText = button.textContent;
    button.textContent = 'Loading test ad…';

    try {
      await AdMob.initialize();
      await AdMob.prepareRewardVideoAd({
        adId: TEST_REWARDED_AD_UNIT,
        isTesting: true
      });
      button.textContent = 'Showing ad…';
      const reward = await AdMob.showRewardVideoAd();

      // The promise resolves only when the SDK reports an earned reward.
      // Award the game's fixed 50 coins once, never on button click/dismissal.
      if (reward) {
        window.dispatchEvent(new CustomEvent('cosmicChaatReward'));
      }
    } catch (error) {
      console.warn('Rewarded test ad was not completed:', error);
      alert('Ad did not finish or could not load. No coins were added. Please try again.');
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addRewardButton, { once: true });
} else {
  addRewardButton();
}
