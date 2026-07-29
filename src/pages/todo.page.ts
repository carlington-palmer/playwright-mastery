import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Reference POM style for this repo:
 *  - locators are readonly fields, defined once in the constructor
 *  - user-facing locators only (role, label, placeholder, text)
 *  - methods express user intent, return nothing or another page object
 *  - NO assertions inside page objects — assertions live in specs
 *    (write docs/adr-001 arguing for or against this rule; either
 *    position is defensible, but you must hold one deliberately)
 */


export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly clearCompletedButton: Locator;
  readonly link: Locator;
  readonly itemCounter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
    this.link = page.getByRole('link');
    this.itemCounter = page.getByTestId('todo-count');
  }

  async goto() {
    await this.page.goto('');
  }

  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async toggleTodo(text: string) {
    await this.todoItems
      .filter({ hasText: text })
      .getByRole('checkbox')
      .check();
  }

  async clickLink(text: string) {
    await this.link.filter({ hasText: text }).click()
  }

  async assertListCount(count: number) {
    await expect(this.todoItems).toHaveCount(count)
  }
  async assertListItem(text: string) {
    await expect(this.todoItems.filter({ hasText: text })).toBeVisible()
  }

  async deleteTodoItem(text: string) {
    const item = this.todoItems.filter({ has: this.page.getByText(text, { exact: true }) });
    await item.hover()
    await item.getByRole('button').click()
  }

  async assertItemRemoved(text: string) {
    await expect(this.todoItems.filter({ has: this.page.getByText(text, { exact: true }) })).toBeHidden()
  }

  async assertItemLeft(count: number) {
    let result = count == 1 ? `${count} item` : `${count} items`
    await expect(this.itemCounter).toContainText(`${result} left`)
  }

  async clickClearButton() {
    await this.clearCompletedButton.click()
  }

  async deleteItemWithSameName(text: string, index: number) {
    const item = this.todoItems.filter({ hasText: text }).nth(index)
    await item.hover()
    await item.getByRole('button').click()
  }

  async assertCheckedItem(text: string, expectedState: boolean = true) {
    const item = this.todoItems.filter({ has: this.page.getByText(text, { exact: true }) })
    const checkbox = item.getByRole('checkbox')

    if (expectedState) {
      await expect(checkbox).toBeChecked()
    } else {
      await expect(checkbox).not.toBeChecked()
    }
  }

  async assertClearCompleteButtonHidden() {
    await expect(this.clearCompletedButton).toBeHidden()
  }
}
