import { Page, Locator } from '@playwright/test';

export class MainPage {
  readonly page: Page;

  // Locators
  readonly taskTitleInput: Locator;
  readonly taskSubmitButton: Locator;
  readonly aiGenerator: Locator;
  readonly aiApiKeyInput: Locator;
  readonly aiObjectiveInput: Locator;
  readonly aiGenerateButton: Locator;
  readonly taskList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.taskTitleInput = page.locator('[data-testid="task-title-input"]');
    this.taskSubmitButton = page.locator('[data-testid="task-submit-button"]');
    this.aiGenerator = page.locator('[data-testid="ai-generator"]');
    this.aiApiKeyInput = page.locator('[data-testid="ai-api-key-input"]');
    this.aiObjectiveInput = page.locator('[data-testid="ai-objective-input"]');
    this.aiGenerateButton = page.locator('[data-testid="ai-generate-button"]');
    this.taskList = page.locator('[data-testid="task-list"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async createTask(title: string) {
    await this.taskTitleInput.fill(title);
    await this.taskSubmitButton.click();
  }

  async toggleTask(index: number = 0) {
    const taskItem = this.taskList.locator('[data-testid="task-item"]').nth(index);
    await taskItem.locator('[data-testid="task-checkbox"]').click();
  }

  async deleteTask(index: number = 0) {
    const taskItem = this.taskList.locator('[data-testid="task-item"]').nth(index);
    await taskItem.locator('[data-testid="task-delete-button"]').click();
  }

  async getTaskTitle(index: number = 0): Promise<string> {
    const taskItem = this.taskList.locator('[data-testid="task-item"]').nth(index);
    return await taskItem.locator('[data-testid="task-title"]').textContent() || '';
  }

  async isTaskCompleted(index: number = 0): Promise<boolean> {
    const taskItem = this.taskList.locator('[data-testid="task-item"]').nth(index);
    const title = taskItem.locator('[data-testid="task-title"]');
    const textDecoration = await title.evaluate(el => getComputedStyle(el).textDecoration);
    return textDecoration.includes('line-through');
  }

  async getTaskCount(): Promise<number> {
    return await this.taskList.locator('[data-testid="task-item"]').count();
  }

  async isAiGeneratorVisible(): Promise<boolean> {
    return await this.aiGenerator.isVisible();
  }

  async fillAiApiKey(apiKey: string) {
    await this.aiApiKeyInput.fill(apiKey);
  }

  async fillAiObjective(objective: string) {
    await this.aiObjectiveInput.fill(objective);
  }

  async clickAiGenerate() {
    await this.aiGenerateButton.click();
  }
}