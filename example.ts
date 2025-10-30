interface MySchema {
  user: string;
  theme: 'dark' | 'light';
  keyWords: string[];
}

import { createTypedStorage } from './src/index.js';

const storage = createTypedStorage<MySchema>();

storage.setItem('user', 'John Doe');
storage.setItem('theme', 'dark');
storage.setItem('keyWords', ['typescript', 'javascript']);

const user = storage.getItem('user');
const theme = storage.getItem('theme');
const keyWords = storage.getItem('keyWords');

storage.removeItem('user');
