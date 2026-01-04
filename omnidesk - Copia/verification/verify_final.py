from playwright.sync_api import sync_playwright

def verify_omnidesk():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Navigate to Kanban board
        # Note: server is now on 5173
        try:
            page.goto("http://localhost:5173/kanban")
            page.wait_for_selector('text=Kanban Pipeline', timeout=10000)
            
            # Check for background color to ensure CSS loaded
            # slate-950 is #020617
            bg_color = page.evaluate("window.getComputedStyle(document.body).backgroundColor")
            print(f"Body background color: {bg_color}")
            
            page.screenshot(path="verification/kanban_final.png")
            print("Kanban screenshot taken")
        except Exception as e:
            print(f"Error accessing kanban: {e}")

        browser.close()

if __name__ == "__main__":
    verify_omnidesk()
