import type { CapacitorConfig } from '@capacitor/cli';
import process from 'node:process';

export default {
  appId: 'com.batoi.uif.radpilot',
  appName: 'UIF RAD Pilot',
  webDir: process.env.UIF_CAPACITOR_WEB_DIR ?? 'dist',
  plugins: {
    SystemBars: {
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
    },
  },
} satisfies CapacitorConfig;
