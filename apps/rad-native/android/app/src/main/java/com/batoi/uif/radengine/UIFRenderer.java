package com.batoi.uif.radengine;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.view.View;
import android.view.WindowInsets;
import android.view.accessibility.AccessibilityEvent;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Consumer;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Mounts portable list and form snapshots as Android views. */
final class UIFRenderer {
    private final Context context;
    private final ScrollView scroll;
    private final LinearLayout screen;
    private final TextView status;
    private final Consumer<Map<String, String>> dispatch;
    private boolean editing;

    UIFRenderer(Context context, Consumer<Map<String, String>> dispatch) {
        this.context = context;
        this.dispatch = dispatch;
        scroll = new ScrollView(context);
        scroll.setFillViewport(true);
        scroll.setBackgroundColor(Color.rgb(246, 249, 252));
        LinearLayout content = column();
        content.setPadding(dp(16), dp(16), dp(16), dp(16));
        add(content, heading("RAD Field Inspection", 28));
        add(content, text("Sample jobs. Saved edits are stored locally."));
        screen = column();
        add(content, screen);
        status = text("");
        status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        add(content, status);
        scroll.addView(content);
        scroll.setOnApplyWindowInsetsListener((view, insets) -> {
            var bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            var keyboard = insets.getInsets(WindowInsets.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right, Math.max(bars.bottom, keyboard.bottom));
            return insets;
        });
    }

    View root() { return scroll; }

    void render(String snapshot) {
        try {
            JSONObject model = new JSONObject(snapshot);
            screen.removeAllViews();
            add(screen, heading(model.getString("title"), 22));
            switch (model.getString("kind")) {
                case "list" -> list(model);
                case "form" -> form(model);
                default -> throw new IllegalArgumentException("Unsupported portable screen");
            }
            status.setText(model.getString("status"));
        } catch (JSONException error) {
            throw new IllegalArgumentException("Invalid portable screen", error);
        }
    }

    void showError() {
        screen.removeAllViews();
        status.setText("Could not start the inspection app.");
    }

    private void list(JSONObject model) throws JSONException {
        if (editing) {
            var keyboard = context.getSystemService(InputMethodManager.class);
            if (keyboard != null) keyboard.hideSoftInputFromWindow(scroll.getWindowToken(), 0);
            editing = false;
        }
        JSONArray items = model.getJSONArray("items");
        String focus = model.optString("focusItem");
        for (int index = 0; index < items.length(); index++) {
            JSONObject item = items.getJSONObject(index);
            String id = item.getString("key");
            Button button = button(item.getString("label"), () -> send("select", "key", id));
            add(screen, button);
            if (id.equals(focus)) button.post(() -> {
                button.setFocusableInTouchMode(true);
                button.requestFocus();
                button.sendAccessibilityEvent(AccessibilityEvent.TYPE_VIEW_FOCUSED);
            });
        }
        if (model.has("retryLabel")) add(screen, button(model.getString("retryLabel"), () -> send("retry")));
    }

    private void form(JSONObject model) throws JSONException {
        editing = true;
        JSONObject field = model.getJSONObject("field");
        boolean busy = model.optBoolean("busy");
        String name = field.getString("name");
        String label = field.getString("label");
        boolean required = field.getBoolean("required");
        TextView caption = text(required ? label + " (required)" : label);
        EditText input = new EditText(context);
        input.setId(View.generateViewId());
        caption.setLabelFor(input.getId());
        input.setSingleLine(true);
        input.setText(field.getString("value"));
        input.setEnabled(!busy);
        input.setImeOptions(EditorInfo.IME_ACTION_DONE);
        add(screen, caption);
        add(screen, input);
        if (field.has("error")) {
            String error = field.getString("error");
            input.setError(error);
            TextView message = text(error);
            message.setTextColor(Color.rgb(164, 39, 56));
            message.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_ASSERTIVE);
            add(screen, message);
        }
        Runnable submit = () -> send("submit", "name", name, "value", input.getText().toString());
        input.setOnEditorActionListener((view, id, event) -> {
            if (busy || id != EditorInfo.IME_ACTION_DONE) return false;
            submit.run();
            return true;
        });
        Button save = button(model.getString("submitLabel"), submit);
        Button cancel = button(model.getString("cancelLabel"), () -> send("cancel"));
        save.setEnabled(!busy);
        cancel.setEnabled(!busy);
        add(screen, save);
        add(screen, cancel);
        if (!busy) input.post(() -> {
            if (!input.requestFocus()) return;
            input.setSelection(input.length());
            var keyboard = context.getSystemService(InputMethodManager.class);
            if (keyboard != null) keyboard.showSoftInput(input, InputMethodManager.SHOW_IMPLICIT);
        });
    }

    private void send(String type, String... values) {
        Map<String, String> action = new HashMap<>();
        action.put("type", type);
        for (int i = 0; i < values.length; i += 2) action.put(values[i], values[i + 1]);
        dispatch.accept(action);
    }

    private LinearLayout column() {
        LinearLayout column = new LinearLayout(context);
        column.setOrientation(LinearLayout.VERTICAL);
        return column;
    }

    private TextView text(String value) {
        TextView label = new TextView(context);
        label.setText(value);
        label.setTextColor(Color.rgb(18, 34, 52));
        label.setTextSize(16);
        return label;
    }

    private TextView heading(String value, int size) {
        TextView heading = text(value);
        heading.setTextSize(size);
        heading.setTypeface(null, Typeface.BOLD);
        heading.setAccessibilityHeading(true);
        return heading;
    }

    private Button button(String title, Runnable action) {
        Button button = new Button(context);
        button.setText(title);
        button.setAllCaps(false);
        button.setMinHeight(dp(48));
        button.setOnClickListener(view -> action.run());
        return button;
    }

    private void add(LinearLayout parent, View child) {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, -2);
        params.bottomMargin = dp(8);
        parent.addView(child, params);
    }

    private int dp(int value) {
        return Math.round(value * context.getResources().getDisplayMetrics().density);
    }
}
