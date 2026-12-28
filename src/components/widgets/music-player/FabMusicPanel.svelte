<script lang="ts">
import SidebarMusicClient from "@components/widgets/music-sidebar/SidebarMusicClient.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
</script>

<div
	id="music-player-panel"
	class="fab-music-panel card-base shadow-xl rounded-2xl p-4 w-[20rem] max-w-[80vw]"
	role="region"
	aria-label={i18n(Key.musicPlayer)}
>
	<SidebarMusicClient floating />
</div>

<style>
	.fab-music-panel {
		border-radius: 1.25rem;
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border: 1px solid color-mix(in srgb, var(--line-color) 65%, transparent);
		box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
	}

	:global(.dark) .fab-music-panel {
		box-shadow: 0 18px 50px rgba(0, 0, 0, 0.5);
	}

	@media (max-width: 640px) {
		.fab-music-panel {
			padding: 0.9rem 0.85rem 0.9rem 0.9rem;
			border-radius: 1rem;
		}
	}
</style>
