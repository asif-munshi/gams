import { on } from "svelte/events";

type ShortcutMap = Record<string, (event: KeyboardEvent) => void>;

export function useShortcuts(shortcuts: ShortcutMap) {
	$effect(() => {
		return on(window, "keydown", (event: KeyboardEvent) => {
			if (
				event.target instanceof HTMLElement &&
				(["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName) ||
					event.target.isContentEditable)
			) {
				return;
			}

			const handler = shortcuts[event.key];
			if (handler) {
				event.preventDefault();
				handler(event);
			}
		});
	});
}
