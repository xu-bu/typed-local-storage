import { createTypedStorage } from './src/index';

interface TestSchema {
  user: string;
  theme: 'dark' | 'light';
  keyWords: string[];
}

describe('Typed Storage', () => {
  let storage: ReturnType<typeof createTypedStorage<TestSchema>>;

  beforeEach(() => {
    // Clear localStorage if on web
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
    storage = createTypedStorage<TestSchema>();
  });

  test('setItem and getItem', () => {
    storage.setItem('user', 'Alice');
    storage.setItem('theme', 'dark');
    storage.setItem('keyWords', ['expo', 'ts']);

    expect(storage.getItem('user')).toBe('Alice');
    expect(storage.getItem('theme')).toBe('dark');
    expect(storage.getItem('keyWords')).toEqual(['expo', 'ts']);
  });

  test('removeItem works', () => {
    storage.setItem('user', 'Bob');
    storage.removeItem('user');
    expect(storage.getItem('user')).toBeNull();
  });
});
