import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { BackHandler, Platform, Text, TextInput } from 'react-native';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('@react-native-async-storage/async-storage', () => {
  const values = new Map<string, string>();
  const store = {
    getItem: vi.fn(async (key: string) => values.get(key) ?? null),
    setItem: vi.fn(async (key: string, value: string) => {
      values.set(key, value);
    }),
    clear: async () => {
      values.clear();
    },
  };
  return { createAsyncStorage: () => store };
});

vi.mock('react-native', () => ({
  Platform: {
    get OS() {
      return 'ios';
    },
  },
  BackHandler: { addEventListener: vi.fn() },
  AccessibilityInfo: { announceForAccessibility: vi.fn(), sendAccessibilityEvent: vi.fn() },
  StyleSheet: { create: (styles: unknown) => styles },
  KeyboardAvoidingView: 'KeyboardAvoidingView',
  ScrollView: 'ScrollView',
  Pressable: 'Pressable',
  Text: 'Text',
  TextInput: 'TextInput',
  View: 'View',
}));

vi.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: 'SafeAreaProvider',
  SafeAreaView: 'SafeAreaView',
}));

const store = createAsyncStorage('rad-pilot');
let tree: ReactTestRenderer;

async function mount() {
  await act(async () => {
    tree = create(<App />);
  });
}

async function press(label: string) {
  const [button] = tree.root.findAll(
    (node) =>
      node.props.accessibilityRole === 'button' &&
      node.props.accessibilityLabel === label &&
      typeof node.props.onPress === 'function',
  );
  if (!button) throw new Error(`Missing button ${label}`);
  await act(async () => {
    button.props.onPress();
  });
}

function changeTitle(title: string) {
  const input = tree.root.findByType(TextInput);
  act(() => {
    input.props.onChangeText(title);
  });
}

beforeEach(async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  await store.clear();
  vi.clearAllMocks();
});

afterEach(() => {
  act(() => {
    tree?.unmount();
  });
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it('validates through the shared job app, saves and restores the title on remount', async () => {
  await mount();
  await press('Inspect loading dock');
  changeTitle('  ');
  await press('Save job');

  expect(tree.root.findByType(TextInput).props.accessibilityHint).toBe('Enter a job title.');
  expect(store.setItem).not.toHaveBeenCalled();

  changeTitle('  Inspect dock and gate  ');
  await press('Save job');
  expect(tree.root.findAllByType(Text).some((node) => node.props.children === 'Job saved.')).toBe(
    true,
  );
  expect(store.setItem).toHaveBeenCalledWith('inspection-01', 'Inspect dock and gate');

  act(() => {
    tree.unmount();
  });
  await mount();
  await press('Inspect dock and gate');
  expect(tree.root.findByType(TextInput).props.value).toBe('Inspect dock and gate');
});

it('handles Android Back from the form without saving the draft', async () => {
  vi.spyOn(Platform, 'OS', 'get').mockReturnValue('android');
  const remove = vi.fn();
  const back = vi.mocked(BackHandler.addEventListener).mockReturnValue({ remove });
  await mount();
  await press('Inspect loading dock');
  changeTitle('Unsaved title');

  const handler = back.mock.calls[0][1];
  const event = { type: 'hardwareBackPress', timeStamp: 0 };
  act(() => {
    expect(handler(event)).toBe(true);
  });
  expect(handler(event)).toBe(false);
  expect(store.setItem).not.toHaveBeenCalled();
  await press('Inspect loading dock');
  expect(tree.root.findByType(TextInput).props.value).toBe('Inspect loading dock');

  act(() => {
    tree.unmount();
  });
  expect(remove).toHaveBeenCalledTimes(1);
});
