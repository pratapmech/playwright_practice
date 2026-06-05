import { test, expect, Locator } from '@playwright/test';


test('navigate to iPad shop page via global navigation menu', async ({ page }) => {
  // 1. Navigate to Apple homepage
  test.setTimeout(60000);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('https://apple.com');

  const storeMenu: Locator = page.locator('.globalnav-link-text').filter({ hasText: 'Store' });
  //const storeMenu: Locator = page.getByRole('button', { name: 'Store menu', exact: true });

  // const storeMenu: Locator = page.getByRole('button', { name: 'Store menu', exact: true });
  //const storeMenu: Locator = page.getByRole('link',{name:'Store', exact: true});
  // const storeMenu: Locator = page.locator('a[data-globalnav-item-name="store"]');
  // Replace your old locator with this chained version:
  //const storeMenu = page.locator('#globalnav').getByRole('link', { name: 'Store', exact: true });

  const box = await storeMenu.boundingBox();

  if (box) {
    // 2. Calculate the exact center point on the screen for the element
    const targetX = box.x + box.width / 2;
    const targetY = box.y + box.height / 2;

    // 3. Start the mouse at a realistic human starting point (e.g., center of screen)
    await page.mouse.move(640, 360);
    await page.waitForTimeout(150); // Small human pause

    // 4. HUMAN IMITATION: Move mouse over 'steps' instead of teleporting instantly.
    // 30 steps over 1280x720 means the cursor smoothly glides across the screen over 30 frames.
    await page.mouse.move(targetX, targetY, { steps: 30 });
  }

  // 5. Give Apple's slide-down animation 300ms to visually settle into place
  await page.waitForTimeout(300);


  // 2. Hover to reveal the menu
  // await storeMenu.focus();
  // await storeMenu.hover();
  // await page.waitForTimeout(300);
   // 3. Chain the locator to find the link text inside that specific menu
  const menuItem: Locator = page.locator('a.globalnav-submenu-link[data-analytics-title="ipad"]').filter({hasText: /^iPad$/}).first();
  // const menuItem: Locator = page.locator('#globalnav-submenu-link-store');
  //const menuItem: Locator = page.locator('#globalnav-submenu-link-store').getByRole('link', { name: 'iPad', exact: true });
  //const menuItem: Locator = page.getByRole('link', { name: 'iPad', exact: true }).first();
  await menuItem.waitFor({ state: 'visible', timeout: 5000 });
  //await menuItem.dispatchEvent('click');
  await menuItem.click();
 

  // const ViewPoint: Locator = page.locator('a[data-display-name="Smart Folio for iPad (A16) – Sky"]').filter({hasText: /^Smart Folio for iPad (A16) – Sky$/});
  
  //   // 3. HUMAN SCROLL LOOP: Spin the mouse wheel incrementally to trigger Apple's lazy-loaded product cards
  // let maxScrolls = 40; // Prevents an infinite loop if the product layout updates or is out of stock
  // let currentScroll = 0;

  // while (!(await ViewPoint.isVisible()) && currentScroll < maxScrolls) {
  //   // Scroll down 400 vertical pixels
  //   await page.mouse.wheel(0, 400);
    
  //   // Give the browser 200ms to fetch images and render the new HTML nodes on screen
  //   await page.waitForTimeout(200); 
    
  //   currentScroll++;
  // }
  // await ViewPoint.scrollIntoViewIfNeeded();

  // 5. Assert that the specific product page loaded successfully
  // await expect(ViewPoint).toBeVisible();
  await expect(page).toHaveURL('https://www.apple.com/shop/buy-ipad');
  
});
