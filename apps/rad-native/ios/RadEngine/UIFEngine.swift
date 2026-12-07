import Foundation
import JavaScriptCore

@MainActor
final class UIFEngine {
    private let context: JSContext
    private var session: JSValue?

    init(bundle: URL, storage: UserDefaults, render: @escaping (String) -> Void, onError: @escaping (String) -> Void) throws {
        guard let context = JSContext() else { throw EngineError.contextUnavailable }
        self.context = context
        context.exceptionHandler = { _, value in onError(value?.toString() ?? "Unknown JavaScript error") }

        let host = JSValue(newObjectIn: context)!
        let renderScreen: @convention(block) (String) -> Void = { render($0) }
        let readTitle: @convention(block) (String) -> String? = { storage.string(forKey: $0) }
        let writeTitle: @convention(block) (String, String) -> Bool = { key, title in
            storage.set(title, forKey: key)
            return true
        }
        host.setObject(renderScreen, forKeyedSubscript: "render" as NSString)
        host.setObject(readTitle, forKeyedSubscript: "readTitle" as NSString)
        host.setObject(writeTitle, forKeyedSubscript: "writeTitle" as NSString)

        let source = try String(contentsOf: bundle, encoding: .utf8)
        context.evaluateScript(source, withSourceURL: bundle)
        let app = context.objectForKeyedSubscript("UIFPilot")?.invokeMethod("start", withArguments: [host])
        guard let app, app.isObject else { throw EngineError.startupFailed }
        session = app
    }

    func dispatch(_ action: [String: String]) {
        session?.invokeMethod("dispatch", withArguments: [action])
    }

    enum EngineError: Error { case contextUnavailable, startupFailed }
}
