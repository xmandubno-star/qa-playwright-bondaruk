import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/todomvc');
});

test('TC-1: create a new todo', async ({ page }) => {
  await page.locator('.new-todo').fill('Buy groceries');
  await page.locator('.new-todo').press('Enter');

  await expect(page.locator('.todo-list li')).toHaveCount(1);
  await expect(page.locator('.todo-list li').first()).toContainText('Buy groceries');
});

test('TC-2: complete a todo', async ({ page }) => {
  await page.locator('.new-todo').fill('Read a book');
  await page.locator('.new-todo').press('Enter');

  await page.locator('.todo-list li .toggle').click();

  await expect(page.locator('.todo-list li').first()).toHaveClass(/completed/);
  await expect(page.locator('.todo-count')).toContainText('0 items left');
});

test('TC-3: filter todos by Active and Completed', async ({ page }) => {
  await page.locator('.new-todo').fill('Active task');
  await page.locator('.new-todo').press('Enter');
  await page.locator('.new-todo').fill('Completed task');
  await page.locator('.new-todo').press('Enter');

  await page.locator('.todo-list li').nth(1).locator('.toggle').click();

  await page.locator('.filters a', { hasText: 'Active' }).click();
  await expect(page.locator('.todo-list li')).toHaveCount(1);
  await expect(page.locator('.todo-list li').first()).toContainText('Active task');

  await page.locator('.filters a', { hasText: 'Completed' }).click();
  await expect(page.locator('.todo-list li')).toHaveCount(1);
  await expect(page.locator('.todo-list li').first()).toContainText('Completed task');

  await page.locator('.filters a', { hasText: 'All' }).click();
  await expect(page.locator('.todo-list li')).toHaveCount(2);
});

test('TC-4: data persists after page reload', async ({ page }) => {
  await page.locator('.new-todo').fill('Persistent task');
  await page.locator('.new-todo').press('Enter');

  await page.reload();

  await expect(page.locator('.todo-list li')).toHaveCount(1);
  await expect(page.locator('.todo-list li').first()).toContainText('Persistent task');
});
