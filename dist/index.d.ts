import { isWeb } from "./consts.js";
export { isWeb };
export interface StorageInterface<Schema> {
    setItem<K extends keyof Schema>(key: K, value: Schema[K]): void;
    getItem<K extends keyof Schema>(key: K): Schema[K] | null;
    removeItem<K extends keyof Schema>(key: K): void;
}
export declare function createTypedStorage<Schema>(): StorageInterface<Schema>;
//# sourceMappingURL=index.d.ts.map