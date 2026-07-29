import { test, expect } from '../../src/fixtures/test-fixtures';

/**
 * Exemplar spec. Notice what is ABSENT: no `new TodoPage()`, no goto,
 * no waits, no selectors. Only intent and assertions.
 */
test.describe('todo management', () => {
  // test.beforeEach(async ({ page }) => {
  //   // empty for now
  // })

  test('load page @start', async ({ todoPage }) => {
    await todoPage.addTodo("First test")
  })
  test.skip('adds a todo @smoke', async ({ todoPage }) => {
    await test.step('add a new item', async () => {
      await todoPage.addTodo('buy milk');
    });

    await test.step('item appears in the list', async () => {
      await expect(todoPage.todoItems).toHaveText(['buy milk']);
    });
  });

  test.skip('completing a todo enables clear-completed @regression', async ({ todoPage }) => {
    await todoPage.addTodo('write tests');
    await todoPage.toggleTodo('write tests');

    await expect(todoPage.clearCompletedButton).toBeVisible();
  });
});
