import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const run = (cmd, envExtra = {}) => {
  execSync(cmd, {
    stdio: 'inherit',
    env: { ...process.env, ...envExtra }
  });
};

console.log('1) Building Play Store compliant web bundle (VITE_PLAYSTORE=true)...');
run('npx vite build', { VITE_PLAYSTORE: 'true' });

// Strip APK download URLs & download.html from bundled assets before Capacitor sync
const distManifestPath = path.resolve('dist/content-manifest.json');
if (fs.existsSync(distManifestPath)) {
  const m = JSON.parse(fs.readFileSync(distManifestPath, 'utf8'));
  delete m.apkDownloadUrl;
  delete m.directApkUrl;
  fs.writeFileSync(distManifestPath, JSON.stringify(m, null, 2));
}
const distDownloadHtml = path.resolve('dist/download.html');
if (fs.existsSync(distDownloadHtml)) {
  fs.unlinkSync(distDownloadHtml);
}

console.log('2) Syncing Play Store assets to Android project...');
run('npx cap sync android');

console.log('3) Building signed Google Play AAB (bundleRelease)...');
const jdk23 = 'C:\\Users\\gsant\\.jdks\\openjdk-23.0.1';
const javaHome = fs.existsSync(jdk23) ? jdk23 : process.env.JAVA_HOME || jdk23;
const gradleCmd = process.platform === 'win32' ? 'gradlew.bat bundleRelease' : './gradlew bundleRelease';
execSync(gradleCmd, {
  cwd: path.resolve('android'),
  stdio: 'inherit',
  env: {
    ...process.env,
    JAVA_HOME: javaHome,
    PATH: `${path.join(javaHome, 'bin')}${path.delimiter}${process.env.PATH || ''}`
  }
});

const aabSrc = path.resolve('android/app/build/outputs/bundle/release/app-release.aab');
const aabDest = path.resolve('playstore-assets/ClueGleam-v1.0.aab');
fs.copyFileSync(aabSrc, aabDest);

// Verify no in-app .apk sideload strings leaked into AAB public assets
const androidAssetDir = path.resolve('android/app/src/main/assets/public/assets');
const jsFiles = fs.readdirSync(androidAssetDir).filter((f) => f.endsWith('.js'));
for (const jf of jsFiles) {
  const txt = fs.readFileSync(path.join(androidAssetDir, jf), 'utf8');
  if (txt.includes('Download & Update APK') || txt.includes('downloads/ClueGleam-v')) {
    throw new Error(`Play Store compliance check failed: APK sideload string found in ${jf}`);
  }
}

console.log(`PASS: Play Store AAB ready -> ${aabDest} (${fs.statSync(aabDest).size} bytes)`);
