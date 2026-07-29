import { test, expect } from '../../src/fixtures/test-fixtures'


// https://the-internet.herokuapp.com/
// https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  //use this for extensive testing 

// testing ci
test("opens a web page", async ({ todoPage, page }) => {
    await expect(page).toHaveURL(/.*todomvc/)
})

test("adding item", async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.assertListItem('Buy wine')
    await todoPage.assertItemLeft(1)
})

test('click check box', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.toggleTodo('Buy wine')
    await todoPage.assertCheckedItem('Buy wine')
})

test('click completed tab and count list', async ({ todoPage }) => {
    await todoPage.addTodo('cook pasta')
    await todoPage.addTodo('make meat balls')
    await todoPage.addTodo('add red sauce')
    await todoPage.toggleTodo('cook pasta')
    await todoPage.toggleTodo('make meat balls')

    await todoPage.clickLink('Completed')
    await todoPage.assertListCount(2)
    await todoPage.assertListItem('cook pasta')
    await todoPage.assertListItem('make meat balls')
    await todoPage.assertListItem('do something')
})

test('add item and delete item ', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.deleteTodoItem('Buy wine')
    await todoPage.assertItemRemoved('Buy wine')
})

test('adding multiple item and clearing them', async ({ todoPage }) => {
    await todoPage.addTodo('test')
    await todoPage.addTodo('test2')
    await todoPage.deleteTodoItem('test')
    await todoPage.deleteTodoItem('test2')
    await todoPage.assertItemRemoved('test')
    await todoPage.assertItemRemoved('test2')
})

test('active item counter', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.addTodo('Buy bread')
    await todoPage.addTodo('Buy milk')

    await todoPage.assertItemLeft(3)
})

test('check active items count after removing an item', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.addTodo('Buy bread')
    await todoPage.addTodo('Buy milk')
    await todoPage.deleteTodoItem('Buy milk')
    await todoPage.assertItemLeft(2)
})

test('count all active items', async ({ todoPage }) => {
    await todoPage.addTodo('task1')
    await todoPage.addTodo('task2')
    await todoPage.addTodo('task3')

    await todoPage.clickLink('Active')
    await todoPage.assertListCount(3)

    await todoPage.assertListItem('task1')
    await todoPage.assertListItem('task2')
    await todoPage.assertListItem('task3')
})

test('clearing all completed task with clear comopleted button', async ({ todoPage }) => {
    await todoPage.addTodo('task1')
    await todoPage.addTodo('task2')

    await todoPage.toggleTodo('task1')
    await todoPage.toggleTodo('task2')

    await todoPage.clickLink('Completed')
    await todoPage.assertListCount(2)

    await todoPage.assertListItem('task1')
    await todoPage.assertListItem('task2')

    await todoPage.clickClearButton()

    await todoPage.assertItemRemoved('task1')
    await todoPage.assertItemRemoved('task2')
})

test("adding and removing item with same name", async ({ todoPage }) => {
    await todoPage.addTodo('test')
    await todoPage.addTodo('test')

    await todoPage.assertListCount(2)
    await todoPage.deleteItemWithSameName('test', 1)

    await todoPage.assertListCount(1)
    await todoPage.assertItemLeft(1)
})

test("All: shows all items including complete items", async ({ todoPage }) => {
    await todoPage.addTodo('test')
    await todoPage.addTodo('test2')
    await todoPage.addTodo('test3')

    await todoPage.toggleTodo('test3')

    await todoPage.assertCheckedItem('test3')

    await todoPage.assertListCount(3)
    await todoPage.assertItemLeft(2)
})


test("Active only shows active items  @active", async ({ todoPage }) => {
    await todoPage.addTodo('test')
    await todoPage.addTodo('test2')
    await todoPage.addTodo('test3')

    await todoPage.toggleTodo('test3')

    await todoPage.clickLink('Active')

    await todoPage.assertCheckedItem('test', false)
    await todoPage.assertCheckedItem('test2', false)

    await todoPage.assertListCount(2)
    await todoPage.assertItemLeft(2)
})

test('Clear complete button to be hidden if not complete task', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.addTodo('Buy bread')
    await todoPage.addTodo('Buy milk')

    await todoPage.assertClearCompleteButtonHidden()
})

test('Clear complete button to be hidden if a task is delete by pressing x', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.toggleTodo("Buy wine")

    await todoPage.clickLink('Completed')

    await todoPage.assertListCount(1)
    await todoPage.deleteTodoItem('Buy wine')

    await todoPage.assertClearCompleteButtonHidden()
})


test('Clear complete button to be hidden if a task is delete by pressing x 2 - test ', async ({ todoPage }) => {
    await todoPage.addTodo('Buy wine')
    await todoPage.toggleTodo("Buy wine")

    await todoPage.clickLink('Completed')

    await todoPage.assertListCount(1)
    await todoPage.deleteTodoItem('Buy wine')

    await todoPage.assertClearCompleteButtonHidden()
})