// import { test as base, expect } from '@playwright/test';
// import { TodoPage } from '../pages/todo.page';

// /**
//  * Level 2 pattern: specs import { test, expect } from HERE, never from
//  * '@playwright/test' directly. Page objects arrive pre-built. Specs
//  * contain intent, not wiring.
//  *
//  * Extend this as you go:
//  *  - worker-scoped fixture for an API auth token (Level 2)
//  *  - an `apiSeeder` fixture that creates test data via API and cleans
//  *    up after the test (Level 3/5)
//  */
// type Fixtures = {
//   todoPage: TodoPage;
// };

// export const test = base.extend<Fixtures>({
//   todoPage: async ({ page }, use) => {
//     const todoPage = new TodoPage(page);
//     await todoPage.goto();
//     await use(todoPage);
//     // teardown after `use` — e.g. delete data created during the test
//   },
// });

// export { expect };





import { test as base, expect } from '@playwright/test'
import { TodoPage } from '../pages/todo.page'



type MyFixtures = {
  todoPage: TodoPage
}


export const test = base.extend<MyFixtures>({

  todoPage: async ({ page }, use) => {

    const todoPage = new TodoPage(page);
    await todoPage.goto()
    await use(todoPage)
  }

})

export { expect } from '@playwright/test'