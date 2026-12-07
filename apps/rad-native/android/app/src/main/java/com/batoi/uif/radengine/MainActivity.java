package com.batoi.uif.radengine;

import android.app.Activity;
import android.os.Bundle;
import android.util.Log;
import android.window.OnBackInvokedDispatcher;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public final class MainActivity extends Activity {
    private UIFEngine engine;
    private UIFRenderer renderer;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setDecorFitsSystemWindows(false);
        renderer = new UIFRenderer(this, this::dispatch);
        setContentView(renderer.root());
        try (var bundle = new InputStreamReader(getAssets().open("application.js"), StandardCharsets.UTF_8)) {
            engine = new UIFEngine(bundle, getSharedPreferences("rad-pilot", MODE_PRIVATE), renderer::render);
        } catch (IOException | RuntimeException error) {
            fail(error);
        }
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
            OnBackInvokedDispatcher.PRIORITY_DEFAULT, () -> { if (!goBack()) finish(); });
    }

    private void dispatch(Map<String, String> action) {
        if (engine == null) return;
        try { engine.dispatch(action); }
        catch (RuntimeException error) { fail(error); }
    }

    private boolean goBack() {
        return engine != null && engine.goBack();
    }

    @Override protected void onDestroy() {
        if (engine != null) engine.destroy();
        super.onDestroy();
    }

    private void fail(Exception error) {
        Log.e("UIFRadEngine", "Portable application error", error);
        renderer.showError();
    }
}
