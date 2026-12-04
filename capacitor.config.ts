import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.logitrack.pod',
  appName: 'LogiTrack POD',
  webDir: 'dist',
  android: { allowMixedContent: false },
};

export default config;
