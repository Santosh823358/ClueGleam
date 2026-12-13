import { Capacitor } from '@capacitor/core';
import { AdMob } from '@capacitor-community/admob';

/**
 * Google Official Android Test AdMob IDs.
 * Before Play Store production release:
 * 1) Replace these with your real AdMob Ad Unit IDs from admob.google.com
 * 2) Set isTesting: false
 * 3) Update android/app/src/main/AndroidManifest.xml APPLICATION_ID meta-data
 */
export const ADMOB_CONFIG = {
  isTesting: true,
  interstitialId: 'ca-app-pub-3940256099942544/1033173712',
  rewardedId: 'ca-app-pub-3940256099942544/5224354917'
};

let initialized = false;

export async function initNativeAds() {
  if (!Capacitor.isNativePlatform() || initialized) return;
  try {
    await AdMob.initialize({
      initializeForTesting: ADMOB_CONFIG.isTesting
    });
    initialized = true;
    preloadNativeAds();
  } catch {
    // Graceful fallback if offline
  }
}

export async function preloadNativeAds() {
  if (!Capacitor.isNativePlatform() || !initialized) return;
  try {
    await AdMob.prepareRewardVideoAd({
      adId: ADMOB_CONFIG.rewardedId,
      isTesting: ADMOB_CONFIG.isTesting
    });
  } catch {
    // Ignore preload errors
  }
  try {
    await AdMob.prepareInterstitial({
      adId: ADMOB_CONFIG.interstitialId,
      isTesting: ADMOB_CONFIG.isTesting
    });
  } catch {
    // Ignore preload errors
  }
}

export async function showNativeRewardedAd() {
  if (!Capacitor.isNativePlatform()) return false;
  try {
    await initNativeAds();
    await AdMob.prepareRewardVideoAd({
      adId: ADMOB_CONFIG.rewardedId,
      isTesting: ADMOB_CONFIG.isTesting
    });
    await AdMob.showRewardVideoAd();
    preloadNativeAds();
    return true;
  } catch {
    return false;
  }
}

export async function showNativeInterstitialAd() {
  if (!Capacitor.isNativePlatform()) return false;
  try {
    await initNativeAds();
    await AdMob.prepareInterstitial({
      adId: ADMOB_CONFIG.interstitialId,
      isTesting: ADMOB_CONFIG.isTesting
    });
    await AdMob.showInterstitial();
    preloadNativeAds();
    return true;
  } catch {
    return false;
  }
}
