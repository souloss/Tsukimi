<script lang="ts" generics="T extends string">
import type { Snippet } from "svelte";

let {
	label,
	options,
	value,
	onchange,
	columns = 2,
	preview,
}: {
	label: string;
	options: readonly { value: T; label: string }[];
	value: T;
	onchange: (next: T) => void;
	columns?: number;
	preview?: Snippet<[T]>;
} = $props();
const name = $props.id();
</script>

<fieldset class="grid min-w-0 gap-1.5" style:grid-template-columns={`repeat(${columns}, minmax(0, 1fr))`}>
	<legend class="sr-only">{label}</legend>
	{#each options as item (item.value)}
		<label class="relative flex min-w-0 cursor-pointer">
			<input class="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0" type="radio" {name} value={item.value}
				checked={item.value === value} onchange={() => onchange(item.value)} />
			<span class="choice" class:stacked={columns === 3}>
				{#if preview}
					<span aria-hidden="true" class="flex items-center justify-center">{@render preview(item.value)}</span>
				{/if}
				{item.label}
			</span>
		</label>
	{/each}
</fieldset>

<style>
	.choice {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		width: 100%;
		min-height: 2.75rem;
		padding: 0.5rem 0.65rem;
		border-radius: 0.85rem;
		background: var(--card-bg);
		color: var(--text-secondary);
		text-align: center;
		font-size: 0.8125rem;
		font-weight: 550;
		line-height: 1.25;
		overflow-wrap: anywhere;
		transition: var(--motion-transition-interactive);
	}
	.stacked {
		flex-direction: column;
		min-height: 4.25rem;
		padding: 0.6rem 0.25rem;
	}
	label:hover .choice { background: var(--btn-regular-bg-hover); }
	input:checked + .choice {
		color: var(--btn-content);
		background: var(--btn-regular-bg);
		box-shadow: inset 0 0 0 2px var(--primary);
		font-weight: 700;
	}
	input:focus-visible + .choice {
		outline: 2px solid var(--primary);
		outline-offset: 2px;
	}
	@media (forced-colors: active) {
		input:checked + .choice { border: 2px solid Highlight; }
	}
</style>
