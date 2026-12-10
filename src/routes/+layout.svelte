<script lang="ts">
	import "./layout.css";
	import favicon from "#lib/assets/favicon.svg";
	import type { LayoutProps } from "./$types";
	import { ModeWatcher } from "mode-watcher";
	import * as Tooltip from "#lib/components/ui/tooltip/index.ts";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
<Tooltip.Provider delayDuration={250}>
	{@render children()}
</Tooltip.Provider>
