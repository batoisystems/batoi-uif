import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        window.rootViewController = RadViewController()
        self.window = window
        window.makeKeyAndVisible()
    }
}

@MainActor
private final class RadViewController: UIViewController {
    private var engine: UIFEngine?
    private var renderer: UIFRenderer?

    override func viewDidLoad() {
        super.viewDidLoad()
        let renderer = UIFRenderer(container: view) { [weak self] in self?.engine?.dispatch($0) }
        self.renderer = renderer
        do {
            guard let script = Bundle.main.url(forResource: "application", withExtension: "js") else {
                throw CocoaError(.fileNoSuchFile)
            }
            engine = try UIFEngine(bundle: script, storage: .standard, render: { [weak self] json in
                do { try self?.renderer?.render(json) }
                catch { self?.fail(String(describing: error)) }
            }, onError: { [weak self] in self?.fail($0) })
        } catch {
            fail(String(describing: error))
        }
    }

    private func fail(_ message: String) {
        NSLog("UIF portable application error: %@", message)
        renderer?.showError()
    }
}
