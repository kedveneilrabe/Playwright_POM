import { createPublicKey } from 'node:crypto';
import { test, expect } from '../fixtures/testFixtures';
import { todoData } from '../testdata/todoData';

// TC01 – Add single todo
test('Add new Todo @TC01 @Smoke', async ({ homePage, page}) => {
    const todoText = todoData.todoText;
    
    await homePage.addTodo(todoText);
    await page.pause();
    
});


// TC02 – multiple todos
test('Add Multiple Todos @TC02 @Smoke', async ({ homePage }) => {
    const todos = todoData.multipleTodos;
    await homePage.addMultipleTodos(todos);
});


// TC03 – Mark Todo as Completed
test('Mark Todo as Completed @TC03 @Smoke', async ({ homePage }) => {
    const todoText = todoData.todoText;

    await homePage.completedTodo(todoText);
    
});





