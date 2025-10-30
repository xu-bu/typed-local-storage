import TypedLocalStore from "typed-local-store";
import { isWeb } from "./consts.js";
export { isWeb };
// Function with explicit return type
export function createTypedStorage() {
    if (!isWeb) {
        const TypedLocalStoreClass = TypedLocalStore;
        return new TypedLocalStoreClass();
    }
    class TypedLocalStorage {
        setItem(key, value) {
            localStorage.setItem(String(key), JSON.stringify(value));
        }
        getItem(key) {
            const value = localStorage.getItem(String(key));
            return value ? JSON.parse(value) : null;
        }
        removeItem(key) {
            localStorage.removeItem(String(key));
        }
    }
    return new TypedLocalStorage();
}
