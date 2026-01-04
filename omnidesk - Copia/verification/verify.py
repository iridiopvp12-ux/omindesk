from playwright.sync_api import sync_playwright

def verify_omnidesk():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Navigate to Kanban board
        page.goto("http://localhost:3000/kanban")
        page.wait_for_selector('text=Kanban Pipeline')
        page.wait_for_load_state('networkidle') # Wait for hydration
        
        # Take screenshot of Kanban
        page.screenshot(path="verification/kanban.png")
        print("Kanban screenshot taken")

        # Try to find any card
        # The card component has a class 'glass-card'
        # We wait for it to be visible
        try:
            page.wait_for_selector('.glass-card', timeout=5000)
            page.click('.glass-card >> nth=0') # Click the first one found
            
            # Wait for chat to load
            page.wait_for_selector('textarea') # Input area
            page.screenshot(path="verification/chat.png")
            print("Chat screenshot taken")
        except Exception as e:
            print(f"Could not navigate to chat via card click: {e}")
            # Fallback: navigate directly if we can't click (though we need an ID, so maybe just skip if fail)

        # Navigate to Settings
        page.goto("http://localhost:3000/settings")
        page.wait_for_selector('text=Configuração da Iara (AI)')
        page.screenshot(path="verification/settings.png")
        print("Settings screenshot taken")

        browser.close()

if __name__ == "__main__":
    verify_omnidesk()
