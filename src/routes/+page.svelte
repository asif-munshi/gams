<script lang="ts">
	import { Tween } from "svelte/motion";
	import { linear } from "svelte/easing";
	import Plus from "@lucide/svelte/icons/plus";
	import Minus from "@lucide/svelte/icons/minus";
	import RotateCw from "@lucide/svelte/icons/rotate-cw";

	import { cn } from "#lib/utils.ts";
	import { Kbd } from "#lib/components/ui/kbd/index.ts";
	import Button from "#lib/components/ui/button/button.svelte";
	import ModeToggle from "#lib/components/mode-toggle.svelte";
	import * as Tooltip from "#lib/components/ui/tooltip/index.ts";
	import { useShortcuts } from "#lib/hooks/use-shortcuts.svelte.ts";

	let count = $state(0);
	let spinning = $state(false);
	let target = $state(500);

	const increment = () => (count += 1);
	const decrement = () => (count -= 1);

	const spinOnce = () => {
		if (spinning) return;
		spinning = true;
		setTimeout(() => (spinning = false), 500);
	};
	const reset = () => {
		if (count === 0) return;
		setTimeout(() => (count = 0), 250);
		spinOnce();
	};
	useShortcuts({
		"+": increment,
		"-": decrement,
		r: reset
	});

	const autoCount = new Tween(0, {
		easing: linear
	});

	$effect(() => {
		void autoCount.set(target, { duration: target * 1000 });
	});
</script>

<Tooltip.Root>
	<div class="grid min-h-screen content-center justify-items-center gap-4">
		<ModeToggle />

		<h1 class="text-2xl font-bold">Welcome to Counter</h1>

		<div class="grid grid-flow-col items-center gap-4">
			<Button
				onclick={decrement}
				aria-label="Decrease counter"
				class="cursor-pointer bg-red-600 hover:bg-red-600/80"
			>
				<Minus />
			</Button>
			<output
				class="min-w-20 text-center text-4xl font-semibold tabular-nums"
				aria-live="polite"
				aria-atomic="true"
			>
				{count}
			</output>
			<Button onclick={increment} aria-label="Increase counter" class="cursor-pointer">
				<Plus />
			</Button>
		</div>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button
					{...props}
					onclick={reset}
					aria-label="Reset counter"
					class="cursor-pointer"
					variant="outline"
					size="icon"
				>
					<RotateCw class={cn(spinning && "animate-[spin_0.5s_ease-in-out]")} />
				</Button>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side="bottom">
			<div class="flex items-center gap-2">
				<span>Reset</span>
				<Kbd>R</Kbd>
			</div>
		</Tooltip.Content>

		<div class="grid grid-flow-col items-center gap-2">
			<h1 class="text-4xl font-bold">Auto Count:</h1>
			<output
				class="text-center text-4xl font-semibold tabular-nums"
				aria-live="polite"
				aria-atomic="true"
			>
				{Math.round(autoCount.current)}
			</output>
		</div>
	</div>
</Tooltip.Root>
