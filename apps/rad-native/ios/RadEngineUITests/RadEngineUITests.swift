import XCTest

final class RadEngineUITests: XCTestCase {
    @MainActor
    func testValidatesAndPersistsAnEditedJob() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()

        let job = app.buttons.firstMatch
        XCTAssertTrue(job.waitForExistence(timeout: 5))
        let original = job.label
        job.tap()

        let input = app.textFields["Job title (required)"]
        let save = app.buttons["Save job"]
        XCTAssertTrue(input.waitForExistence(timeout: 5))
        input.tap()
        clear(input)
        save.tap()
        XCTAssertTrue(app.staticTexts["Enter a job title."].waitForExistence(timeout: 5))

        let edited = "Checked dock \(UUID().uuidString.prefix(8))"
        input.tap()
        input.typeText(edited)
        save.tap()
        XCTAssertTrue(app.buttons[edited].waitForExistence(timeout: 5))

        app.terminate()
        app.launch()
        XCTAssertTrue(app.buttons[edited].waitForExistence(timeout: 5))
        app.buttons[edited].tap()
        input.tap()
        clear(input)
        input.typeText(original)
        save.tap()
        XCTAssertTrue(app.buttons[original].waitForExistence(timeout: 5))
    }

    @MainActor
    private func clear(_ input: XCUIElement) {
        let clearButton = input.buttons.firstMatch
        XCTAssertTrue(clearButton.waitForExistence(timeout: 5))
        clearButton.tap()
    }
}
