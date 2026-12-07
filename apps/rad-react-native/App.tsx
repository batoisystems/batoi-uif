import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { createJobApp } from '../rad-starter/src/job-app';
import { createInspectionFixtureClient } from '../rad-starter/src/job-fixtures';
import type { PortableAction, PortableScreen } from '../../packages/profiles/src/portable-screen';
import { NativeScreen } from './NativeScreen';

const storage = createAsyncStorage('rad-pilot');
const client = createInspectionFixtureClient({
  get: (id) => storage.getItem(id),
  set: (id, title) => storage.setItem(id, title),
});

export default function App() {
  const [screen, setScreen] = useState<PortableScreen>();
  const app = useRef<ReturnType<typeof createJobApp> | null>(null);

  useEffect(() => {
    const jobs = createJobApp(client, setScreen);
    app.current = jobs;
    const back =
      Platform.OS === 'android'
        ? BackHandler.addEventListener('hardwareBackPress', jobs.goBack)
        : undefined;
    void jobs.load();
    return () => {
      back?.remove();
      jobs.destroy();
      app.current = null;
    };
  }, []);

  function dispatch(action: PortableAction) {
    void app.current?.dispatch(action);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <KeyboardAvoidingView
          style={styles.page}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <Text accessibilityRole="header" style={styles.title}>
              RAD Field Inspection
            </Text>
            <Text style={styles.description}>Sample jobs. Saved edits are stored locally.</Text>
            {screen && <NativeScreen screen={screen} dispatch={dispatch} />}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f6f9fc' },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: 16, gap: 12 },
  title: { color: '#122234', fontSize: 28, fontWeight: '600' },
  description: { color: '#42566b', fontSize: 16 },
});
