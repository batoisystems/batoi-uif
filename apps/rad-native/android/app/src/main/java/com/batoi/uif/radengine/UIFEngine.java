package com.batoi.uif.radengine;

import android.content.SharedPreferences;
import java.io.IOException;
import java.io.Reader;
import java.util.Map;
import java.util.function.Consumer;
import org.mozilla.javascript.BaseFunction;
import org.mozilla.javascript.Context;
import org.mozilla.javascript.ContextFactory;
import org.mozilla.javascript.Function;
import org.mozilla.javascript.Scriptable;
import org.mozilla.javascript.ScriptableObject;

final class UIFEngine {
    private final ContextFactory contexts = new ContextFactory() {
        @Override protected Context makeContext() {
            Context context = super.makeContext();
            context.setLanguageVersion(Context.VERSION_ES6);
            context.setInterpretedMode(true);
            context.setClassShutter(className -> false);
            return context;
        }
    };
    private final Scriptable session;

    UIFEngine(Reader bundle, SharedPreferences storage, Consumer<String> render) throws IOException {
        StringBuilder source = new StringBuilder();
        char[] chunk = new char[4096];
        int count;
        while ((count = bundle.read(chunk)) != -1) source.append(chunk, 0, count);

        session = contexts.call(context -> {
            Scriptable scope = context.initSafeStandardObjects();
            Scriptable host = context.newObject(scope);
            bind(scope, host, "render", args -> {
                render.accept(Context.toString(args[0]));
                return Context.getUndefinedValue();
            });
            bind(scope, host, "readTitle", args -> storage.getString(Context.toString(args[0]), null));
            bind(scope, host, "writeTitle", args -> storage.edit()
                .putString(Context.toString(args[0]), Context.toString(args[1])).commit());

            context.evaluateString(scope, source.toString(), "application.js", 1, null);
            Scriptable pilot = (Scriptable) ScriptableObject.getProperty(scope, "UIFPilot");
            Scriptable app = (Scriptable) ScriptableObject.callMethod(context, pilot, "start", new Object[] { host });
            context.processMicrotasks();
            return app;
        });
    }

    private interface HostMethod { Object call(Object[] args); }

    private void bind(Scriptable scope, Scriptable host, String name, HostMethod method) {
        Function function = new BaseFunction(scope, ScriptableObject.getFunctionPrototype(scope)) {
            @Override public Object call(Context cx, Scriptable callScope, Scriptable receiver, Object[] args) {
                return method.call(args);
            }
        };
        ScriptableObject.putProperty(host, name, function);
    }

    void dispatch(Map<String, String> action) {
        contexts.call(context -> {
            Scriptable event = context.newObject(session.getParentScope());
            action.forEach((key, value) -> ScriptableObject.putProperty(event, key, value));
            ScriptableObject.callMethod(context, session, "dispatch", new Object[] { event });
            context.processMicrotasks();
            return null;
        });
    }

    boolean goBack() {
        return contexts.call(context -> Context.toBoolean(
            ScriptableObject.callMethod(context, session, "goBack", new Object[0])));
    }

    void destroy() {
        contexts.call(context -> ScriptableObject.callMethod(context, session, "destroy", new Object[0]));
    }
}
