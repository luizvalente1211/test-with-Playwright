import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';

test.describe('Smart To-Do List E2E Tests', () => {
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new MainPage(page);
    await mainPage.goto();
  });

  test('should load the main page', async () => {
    await expect(mainPage.page).toHaveTitle(/Smart To-Do/);
  });

  test('should create a manual task', async () => {
    await mainPage.createTask('Test Task');

    // Check if task appears in the list
    expect(await mainPage.getTaskTitle()).toBe('Test Task');
    expect(await mainPage.getTaskCount()).toBe(1);
  });

  test('should toggle task completion', async () => {
    await mainPage.createTask('Toggle Test');

    // Initially not completed
    expect(await mainPage.isTaskCompleted()).toBe(false);

    // Toggle to completed
    await mainPage.toggleTask();
    expect(await mainPage.isTaskCompleted()).toBe(true);
  });

  test('should delete a task', async () => {
    await mainPage.createTask('Delete Test');

    // Task should exist
    expect(await mainPage.getTaskCount()).toBe(1);

    // Delete the task
    await mainPage.deleteTask();

    // Task should be removed
    expect(await mainPage.getTaskCount()).toBe(0);
  });

  test('should display AI generator form', async () => {
    expect(await mainPage.isAiGeneratorVisible()).toBe(true);
  });
});