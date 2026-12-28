<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import type { Snippet } from "svelte";

let {
	title,
	reset,
	changed,
	children,
}: {
	title: string;
	reset?: () => void;
	changed?: boolean;
	children: Snippet;
} = $props();
</script>

<section>
	<div class="mb-1.5 flex min-h-8 items-center justify-between gap-2">
		<h3 class="text-sm font-bold">{title}</h3>
		{#if reset}
			<button type="button" class="btn-plain h-8 w-8 shrink-0 rounded-full disabled:opacity-30"
				aria-label={`${i18n(Key.settingsReset)} · ${title}`} title={i18n(Key.settingsReset)}
				disabled={!changed} onclick={reset}>
				<Icon icon="fa7-solid:arrow-rotate-left" class="text-sm" />
			</button>
		{/if}
	</div>
	{@render children()}
</section>
