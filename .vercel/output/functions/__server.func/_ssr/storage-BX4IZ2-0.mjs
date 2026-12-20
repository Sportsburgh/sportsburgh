import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/storage-BX4IZ2-0.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function memoryStorage() {
	const mem = /* @__PURE__ */ new Map();
	return {
		get length() {
			return mem.size;
		},
		clear() {
			mem.clear();
		},
		getItem(key) {
			return mem.get(key) ?? null;
		},
		key(index) {
			return [...mem.keys()][index] ?? null;
		},
		removeItem(key) {
			mem.delete(key);
		},
		setItem(key, value) {
			mem.set(key, value);
		}
	};
}
function safeLocalStorage() {
	if (typeof window === "undefined") return memoryStorage();
	try {
		const probe = "__sportsburgh__";
		window.localStorage.setItem(probe, "1");
		window.localStorage.removeItem(probe);
		return window.localStorage;
	} catch {
		return memoryStorage();
	}
}
var safeJSONStorage = createJSONStorage(safeLocalStorage);
//#endregion
export { safeJSONStorage as n, cn as t };
