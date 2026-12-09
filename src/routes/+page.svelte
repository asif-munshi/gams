<script>
	import { toggleMode } from "mode-watcher";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import SunIcon from "@lucide/svelte/icons/sun";
	import Plus from "@lucide/svelte/icons/plus";
	import Minus from "@lucide/svelte/icons/minus";
	import RotateCw from "@lucide/svelte/icons/rotate-cw";
	import Button from "#lib/components/ui/button/button.svelte";
	import { cn } from "#lib/utils.ts";

	let count = $state(0);
	let spinning = $state(false);

	const increment = () => (count += 1);
	const decrement = () => (count -= 1);

	const spinOnce = () => {
		if (spinning) return;
		spinning = true;
		setTimeout(() => (spinning = false), 500);
	};
	const reset = () => {
		if (count === 0) return;
		count = 0;
		spinOnce();
	};
</script>

<div class="grid min-h-screen content-center justify-items-center gap-4">
	<h1 class="text-2xl font-bold">Welcome to SvelteKit</h1>
	<p>
		Visit <a href="https://svelte.dev/docs/kit" class="text-blue-600 underline">
			svelte.dev/docs/kit
		</a> to read the documentation
	</p>
	<Button onclick={toggleMode} variant="outline" size="icon">
		<SunIcon
			class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
		/>
		<MoonIcon
			class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
		/>
		<span class="sr-only">Toggle theme</span>
	</Button>
	<p class="content-center">{count}</p>
	<div class="grid grid-flow-col gap-4">
		<Button onclick={decrement} class="cursor-pointer"><Minus /></Button>
		<Button onclick={increment} class="cursor-pointer"><Plus /></Button>
	</div>
	<Button
		onclick={() => {
			reset();
		}}
		class="cursor-pointer"
		variant="outline"
		size="icon"
	>
		<RotateCw class={cn(spinning && "animate-[spin_0.5s_ease-in-out]")} />
	</Button>
</div>
