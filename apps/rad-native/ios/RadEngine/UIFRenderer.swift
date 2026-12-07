import UIKit

private struct PortableScreen: Decodable {
    enum Kind: String, Decodable { case list, form }
    struct Item: Decodable { let key: String; let label: String }
    struct Field: Decodable {
        let name: String
        let label: String
        let value: String
        let required: Bool
        let error: String?
    }

    let kind: Kind
    let title: String
    let status: String
    let items: [Item]?
    let focusItem: String?
    let retryLabel: String?
    let field: Field?
    let submitLabel: String?
    let cancelLabel: String?
    let busy: Bool?
}

/// Mounts the portable list and form as UIKit controls.
@MainActor
final class UIFRenderer {
    private let container: UIView
    private let screen = UIStackView()
    private let status = UILabel()
    private let dispatch: ([String: String]) -> Void

    init(container: UIView, dispatch: @escaping ([String: String]) -> Void) {
        self.container = container
        self.dispatch = dispatch
        container.backgroundColor = .systemGroupedBackground

        let scroll = UIScrollView()
        scroll.translatesAutoresizingMaskIntoConstraints = false
        scroll.keyboardDismissMode = .interactive
        container.addSubview(scroll)

        let content = UIStackView(arrangedSubviews: [
            label("RAD Field Inspection", style: .title1, heading: true),
            label("Sample jobs. Saved edits are stored locally."), screen, status,
        ])
        for stack in [content, screen] {
            stack.axis = .vertical
            stack.spacing = 12
        }
        content.translatesAutoresizingMaskIntoConstraints = false
        scroll.addSubview(content)
        status.numberOfLines = 0
        status.font = .preferredFont(forTextStyle: .body)
        status.adjustsFontForContentSizeCategory = true

        let safe = container.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            scroll.topAnchor.constraint(equalTo: safe.topAnchor),
            scroll.leadingAnchor.constraint(equalTo: safe.leadingAnchor),
            scroll.trailingAnchor.constraint(equalTo: safe.trailingAnchor),
            scroll.bottomAnchor.constraint(equalTo: container.keyboardLayoutGuide.topAnchor),
            content.topAnchor.constraint(equalTo: scroll.contentLayoutGuide.topAnchor, constant: 16),
            content.bottomAnchor.constraint(equalTo: scroll.contentLayoutGuide.bottomAnchor, constant: -16),
            content.leadingAnchor.constraint(equalTo: scroll.contentLayoutGuide.leadingAnchor, constant: 16),
            content.trailingAnchor.constraint(equalTo: scroll.contentLayoutGuide.trailingAnchor, constant: -16),
            content.widthAnchor.constraint(equalTo: scroll.frameLayoutGuide.widthAnchor, constant: -32),
        ])
    }

    func render(_ json: String) throws {
        let model = try JSONDecoder().decode(PortableScreen.self, from: Data(json.utf8))
        clearScreen()
        screen.addArrangedSubview(label(model.title, style: .title2, heading: true))
        switch model.kind {
        case .list: try list(model)
        case .form: try form(model)
        }
        status.text = model.status
        if !model.status.isEmpty {
            UIAccessibility.post(notification: .announcement, argument: model.status)
        }
    }

    func showError() {
        clearScreen()
        status.text = "Could not start the inspection app."
    }

    private func clearScreen() {
        screen.arrangedSubviews.forEach { $0.removeFromSuperview() }
    }

    private func list(_ model: PortableScreen) throws {
        guard let items = model.items else { throw RenderError.missingListItems }
        container.endEditing(true)
        for item in items {
            let button = button(item.label) { [weak self] in self?.dispatch(["type": "select", "key": item.key]) }
            screen.addArrangedSubview(button)
            if item.key == model.focusItem {
                UIAccessibility.post(notification: .layoutChanged, argument: button)
            }
        }
        if let retry = model.retryLabel {
            screen.addArrangedSubview(button(retry) { [weak self] in self?.dispatch(["type": "retry"]) })
        }
    }

    private func form(_ model: PortableScreen) throws {
        guard let field = model.field, let save = model.submitLabel, let cancel = model.cancelLabel else {
            throw RenderError.missingFormControls
        }
        let busy = model.busy == true
        let caption = field.required ? "\(field.label) (required)" : field.label
        let title = label(caption)
        title.isAccessibilityElement = false
        screen.addArrangedSubview(title)

        let input = UITextField()
        input.text = field.value
        input.accessibilityLabel = caption
        input.accessibilityHint = field.error
        input.font = .preferredFont(forTextStyle: .body)
        input.adjustsFontForContentSizeCategory = true
        input.borderStyle = .roundedRect
        input.clearButtonMode = .whileEditing
        input.returnKeyType = .done
        input.isEnabled = !busy
        input.heightAnchor.constraint(greaterThanOrEqualToConstant: 48).isActive = true
        screen.addArrangedSubview(input)

        if let error = field.error {
            let message = label(error)
            message.textColor = .systemRed
            screen.addArrangedSubview(message)
            UIAccessibility.post(notification: .announcement, argument: error)
        }

        let submit = { [weak self, weak input] in
            self?.dispatch(["type": "submit", "name": field.name, "value": input?.text ?? ""])
        }
        input.addAction(UIAction { _ in submit() }, for: .editingDidEndOnExit)
        let saveButton = button(save) { submit() }
        let cancelButton = button(cancel, secondary: true) { [weak self] in self?.dispatch(["type": "cancel"]) }
        for control in [saveButton, cancelButton] {
            control.isEnabled = !busy
            screen.addArrangedSubview(control)
        }
        if !busy {
            DispatchQueue.main.async { [weak input] in
                if let input, input.window != nil { input.becomeFirstResponder() }
            }
        }
    }

    private func label(_ text: String, style: UIFont.TextStyle = .body, heading: Bool = false) -> UILabel {
        let label = UILabel()
        label.text = text
        label.numberOfLines = 0
        label.font = .preferredFont(forTextStyle: style)
        label.adjustsFontForContentSizeCategory = true
        if heading { label.accessibilityTraits.insert(.header) }
        return label
    }

    private func button(_ title: String, secondary: Bool = false, action: @escaping () -> Void) -> UIButton {
        var configuration: UIButton.Configuration = secondary ? .tinted() : .filled()
        configuration.title = title
        let button = UIButton(configuration: configuration, primaryAction: UIAction { _ in action() })
        button.heightAnchor.constraint(greaterThanOrEqualToConstant: 48).isActive = true
        return button
    }

    enum RenderError: Error { case missingListItems, missingFormControls }
}
