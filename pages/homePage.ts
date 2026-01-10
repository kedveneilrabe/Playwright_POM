import { Page, Locator, expect } from '@playwright/test';
import { Utility } from '../utilities/utility';

export class HomePage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoCheckbox: Locator;
  readonly todoClearCompletedButton: Locator;
  readonly todoCount: Locator;

  //Locators
  constructor(page: Page) {
    this.page = page;
    this.todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    this.todoCheckbox = page.getByRole('checkbox', { name: 'Toggle Todo' });
    this.todoClearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
    this.todoCount = page.getByTestId('todo-count');

  }

  // **Dynamic XPath locator**
  todoItemByText(todoText: string) {
    return this.page.locator(`//label[text()='${todoText}']`);
  }


  //Methods

  // Add single todo
  async addTodo(todoText: string) {

    const newTodo = this.todoItemByText(todoText);

    await Utility.click(this.todoInput);
    await Utility.fill(this.todoInput, todoText);
    await Utility.press(this.todoInput, 'Enter');
    
    //Assert todo
    await Utility.toBeVisible(newTodo);
    await Utility.toHaveText(newTodo, todoText);
  }

  // Add multiple todos
  async addMultipleTodos(todoArray: string[]) {
    for (const todoText of todoArray) {
      await this.addTodo(todoText);
    }

    // Assert all todos
    for (const todoText of todoArray) {
      const todo = this.todoItemByText(todoText);
      await Utility.toBeVisible(todo);
      await Utility.toHaveText(todo, todoText);
    }
  }


  // Mark Todo as Completed
  async completedTodo(todoText: string) {

    await this.addTodo(todoText);
    await Utility.check(this.todoCheckbox);
    await Utility.toContainText(this.todoCount, '0 items left');
    await Utility.toBeVisible(this.todoClearCompletedButton);

  }




}
