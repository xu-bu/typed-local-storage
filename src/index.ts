import TypedLocalStore from "typed-local-store";
import { isWeb } from "./consts.js";

export { isWeb };

export interface StorageInterface<Schema> {
  setItem<K extends keyof Schema>(key: K, value: Schema[K]): void;
  getItem<K extends keyof Schema>(key: K): Schema[K] | null;
  removeItem<K extends keyof Schema>(key: K): void;
}

// Function with explicit return type
export function createTypedStorage<Schema>(): StorageInterface<Schema> {
  if (!isWeb) {
    const TypedLocalStoreClass = TypedLocalStore as unknown as {
      new <T>(): any;
    };
    return new TypedLocalStoreClass<Schema>();
  }

  class TypedLocalStorage implements StorageInterface<Schema> {
    setItem<K extends keyof Schema>(key: K, value: Schema[K]) {
      localStorage.setItem(String(key), JSON.stringify(value));
    }

    getItem<K extends keyof Schema>(key: K): Schema[K] | null {
      const value = localStorage.getItem(String(key));
      return value ? (JSON.parse(value) as Schema[K]) : null;
    }

    removeItem<K extends keyof Schema>(key: K) {
      localStorage.removeItem(String(key));
    }
  }

  return new TypedLocalStorage();
}
