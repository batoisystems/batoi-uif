import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  AccessibilityInfo,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { PortableAction, PortableScreen } from '../../packages/profiles/src/portable-screen';

type Dispatch = (action: PortableAction) => void;
type ScreenProps<Kind extends PortableScreen['kind']> = {
  screen: Extract<PortableScreen, { kind: Kind }>;
  dispatch: Dispatch;
};

export function NativeScreen({ screen, dispatch }: { screen: PortableScreen; dispatch: Dispatch }) {
  useEffect(() => {
    if (Platform.OS === 'ios' && screen.status)
      AccessibilityInfo.announceForAccessibility(screen.status);
  }, [screen.status]);

  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>
        {screen.title}
      </Text>
      {screen.kind === 'list' ? (
        <JobList screen={screen} dispatch={dispatch} />
      ) : (
        <EditForm screen={screen} dispatch={dispatch} />
      )}
      <Text accessibilityLiveRegion="polite" style={styles.body}>
        {screen.status}
      </Text>
    </View>
  );
}

function JobList({ screen, dispatch }: ScreenProps<'list'>) {
  const focus = useRef<ComponentRef<typeof Pressable>>(null);
  useEffect(() => {
    if (screen.focusItem && focus.current)
      AccessibilityInfo.sendAccessibilityEvent(focus.current, 'focus');
  }, [screen.focusItem]);

  return (
    <>
      {screen.items.map((item) => (
        <Button
          key={item.key}
          buttonRef={screen.focusItem === item.key ? focus : undefined}
          label={item.label}
          onPress={() => dispatch({ type: 'select', key: item.key })}
        />
      ))}
      {screen.retryLabel && (
        <Button label={screen.retryLabel} onPress={() => dispatch({ type: 'retry' })} />
      )}
    </>
  );
}

function EditForm({ screen, dispatch }: ScreenProps<'form'>) {
  const [draft, setDraft] = useState(screen.field.value);
  const input = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    setDraft(screen.field.value);
    if (screen.field.error) input.current?.focus();
  }, [screen]);

  function submit() {
    if (screen.busy) return;
    dispatch({ type: 'submit', name: screen.field.name, value: draft });
  }

  return (
    <>
      <Text accessible={false} style={styles.body}>
        {screen.field.label}
        {screen.field.required ? ' (required)' : ''}
      </Text>
      <TextInput
        ref={input}
        autoFocus
        value={draft}
        onChangeText={setDraft}
        editable={!screen.busy}
        accessibilityLabel={
          screen.field.required ? `${screen.field.label}, required` : screen.field.label
        }
        accessibilityHint={screen.field.error}
        accessibilityState={{ disabled: screen.busy }}
        style={[styles.input, screen.field.error && styles.invalid]}
        returnKeyType="done"
        submitBehavior="submit"
        onSubmitEditing={submit}
      />
      {screen.field.error && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
          {screen.field.error}
        </Text>
      )}
      <Button label={screen.submitLabel} disabled={screen.busy} onPress={submit} />
      <Button
        label={screen.cancelLabel}
        disabled={screen.busy}
        secondary
        onPress={() => dispatch({ type: 'cancel' })}
      />
    </>
  );
}

function Button({
  label,
  onPress,
  disabled = false,
  secondary = false,
  buttonRef,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
  buttonRef?: React.Ref<ComponentRef<typeof Pressable>>;
}) {
  return (
    <Pressable
      ref={buttonRef}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        (disabled || pressed) && styles.dimmed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.body]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderColor: '#dbe4ee',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    gap: 12,
  },
  heading: { fontSize: 22, fontWeight: '600', color: '#122234' },
  body: { fontSize: 16, color: '#1c2a3a' },
  input: {
    color: '#122234',
    fontSize: 16,
    minHeight: 48,
    padding: 12,
    borderWidth: 1,
    borderColor: '#73889b',
    borderRadius: 6,
  },
  invalid: { borderColor: '#a42738' },
  error: { color: '#a42738', fontSize: 16 },
  button: {
    backgroundColor: '#0e68b0',
    minHeight: 48,
    justifyContent: 'center',
    padding: 12,
    borderRadius: 6,
  },
  secondary: { backgroundColor: '#eaf1f7' },
  dimmed: { opacity: 0.65 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
});
