import { getContext, setContext } from "svelte";

export type Locale = "en" | "zh";

const slot = Symbol("locale");

export function stage(heard: () => Locale): void {
	setContext(slot, heard);
}

export function tongue(): () => Locale {
	return getContext<() => Locale>(slot) ?? (() => "en");
}
