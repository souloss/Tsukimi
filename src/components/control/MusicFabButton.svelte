<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { musicPlayerStore as player } from "@/stores/musicPlayerStore";

const currentSongTitle = $derived(
	$player.currentSong?.title || i18n(Key.musicPlayer),
);
const ariaLabel = $derived(
	$player.isExpanded
		? `${i18n(Key.musicPlayerCollapse)}：${currentSongTitle}`
		: `${i18n(Key.musicPlayer)}：${currentSongTitle}`,
);
const statusIcon = $derived(
	$player.isLoading
		? "svg-spinners:90-ring-with-bg"
		: "material-symbols:music-note-rounded",
);
</script>

<button
	type="button"
	class:active={$player.isExpanded}
	class:playing={$player.isPlaying}
	class:loading={$player.isLoading}
	class="music-fab btn-card"
	aria-label={ariaLabel}
	aria-expanded={$player.isExpanded}
	aria-controls="music-player-panel"
	title={ariaLabel}
	onclick={() => player.toggleExpanded()}
>
	<span class="music-fab__icon" aria-hidden="true">
		<Icon icon={statusIcon} />
	</span>

	{#if $player.isPlaying}
		<span class="music-fab__dot" aria-hidden="true"></span>
	{/if}
</button>

<style>
	.music-fab {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--fab-button-size, 3rem);
		height: var(--fab-button-size, 3rem);
		min-width: 0;
		min-height: 0;
		padding: 0.25rem;
		border: 1px solid rgba(148, 163, 184, 0.45);
		border-radius: 1rem;
		cursor: pointer;
		color: var(--primary);
		pointer-events: auto;
		transition:
			transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
			box-shadow 0.3s ease,
			background 0.3s ease;
	}

	.music-fab:hover {
		box-shadow: var(--shadow-button);
	}

	.music-fab:active {
		transform: scale(0.94);
	}

	.music-fab.active {
		background: var(--btn-card-bg-active);
	}

	.music-fab__icon {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 1.5rem;
		line-height: 1;
	}

	.music-fab__dot {
		position: absolute;
		right: 0.38rem;
		bottom: 0.38rem;
		z-index: 2;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 999px;
		background: var(--primary);
		box-shadow: 0 0 0 2px var(--card-bg);
	}

	.music-fab.playing::after {
		content: "";
		position: absolute;
		inset: 0;
		border-radius: inherit;
		border: 1px solid color-mix(in srgb, var(--primary) 35%, transparent);
		animation: music-fab-pulse 1.8s ease-out infinite;
	}

	.music-fab.loading .music-fab__icon :global(svg) {
		font-size: 1.2rem;
	}

	:global(.dark) .music-fab {
		border: 1px solid rgba(255, 255, 255, 0.15);
	}

	:global(.dark) .music-fab:hover {
		box-shadow: var(--shadow-button-dark);
	}

	@keyframes music-fab-pulse {
		0% {
			opacity: 0;
			transform: scale(0.92);
		}
		30% {
			opacity: 0.75;
		}
		100% {
			opacity: 0;
			transform: scale(1.12);
		}
	}

	@media (max-width: 768px) {
		.music-fab {
			border-radius: 0.75rem;
		}

		.music-fab__icon {
			font-size: 1.4rem;
		}
	}

	@media (max-width: 480px) {
		.music-fab {
			border-radius: 0.5rem;
		}
	}
</style>
