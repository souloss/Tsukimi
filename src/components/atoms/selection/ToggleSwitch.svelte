<script lang="ts">
let {
	id,
	label,
	checked,
	onchange,
}: {
	id?: string;
	label: string;
	checked: boolean;
	onchange: (next: boolean) => void;
} = $props();
</script>

<button type="button" {id} role="switch" aria-checked={checked}
	class="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-2 text-left text-sm font-medium"
	onclick={() => onchange(!checked)}>
	{label}
	<span aria-hidden="true" class="track"></span>
</button>

<style>
	button { color: var(--text-primary); }
	button:hover { background: var(--btn-regular-bg-hover); }
	.track {
		flex: none;
		display: flex;
		align-items: center;
		width: 2.75rem;
		height: 1.625rem;
		border-radius: 2rem;
		background: var(--bg-muted);
		border: 2px solid var(--text-secondary);
		transition: var(--motion-transition-interactive);
	}
	.track::before {
		content: "";
		width: 1rem;
		height: 1rem;
		margin-left: 0.1875rem;
		background: var(--text-secondary);
		border-radius: 50%;
		transition: var(--motion-transition-interactive);
	}
	[aria-checked="true"] .track {
		background: var(--primary);
		border-color: var(--primary);
	}
	[aria-checked="true"] .track::before {
		background: var(--mc-on-primary, var(--card-bg));
		transform: translateX(1.125rem) scale(1.15);
	}
</style>
