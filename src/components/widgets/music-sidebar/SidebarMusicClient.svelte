<script lang="ts">
import SidebarControls from "@components/widgets/music-sidebar/components/SidebarControls.svelte";
import SidebarCover from "@components/widgets/music-sidebar/components/SidebarCover.svelte";
import SidebarPlaylist from "@components/widgets/music-sidebar/components/SidebarPlaylist.svelte";
import SidebarProgress from "@components/widgets/music-sidebar/components/SidebarProgress.svelte";
import SidebarTrackInfo from "@components/widgets/music-sidebar/components/SidebarTrackInfo.svelte";
import { musicPlayerStore as player } from "@/stores/musicPlayerStore";

let { floating = false }: { floating?: boolean } = $props();
let showPlaylist = $state(false);
</script>

<div class:music-sidebar-widget={!floating}>
	<div class="track-header" class:floating>
		<SidebarCover
			currentSong={$player.currentSong}
			isPlaying={$player.isPlaying}
			isLoading={$player.isLoading}
		/>
		<SidebarTrackInfo
			currentSong={$player.currentSong}
			currentTime={$player.currentTime}
			duration={$player.duration}
			volume={$player.volume}
			isMuted={$player.isMuted}
			onToggleMute={() => player.toggleMute()}
			onSetVolume={value => player.setVolume(value)}
		/>
	</div>

	<SidebarProgress
		currentTime={$player.currentTime}
		duration={$player.duration}
		onSeek={time => player.seek(time)}
	/>

	<SidebarControls
		isPlaying={$player.isPlaying}
		isShuffled={$player.isShuffled}
		repeatMode={$player.isRepeating}
		onToggleMode={() => player.toggleMode()}
		onPrev={() => player.prev()}
		onNext={() => player.next()}
		onTogglePlay={() => player.toggle()}
		onTogglePlaylist={() => showPlaylist = !showPlaylist}
	/>

	<SidebarPlaylist
		playlist={$player.playlist}
		currentIndex={$player.currentIndex}
		isPlaying={$player.isPlaying}
		show={showPlaylist}
		onClose={() => showPlaylist = false}
		onPlaySong={index => player.playIndex(index)}
	/>
</div>

<style>
	.track-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.625rem;
	}

	.track-header.floating {
		gap: 0.8rem;
		margin-bottom: 0.75rem;
	}

	@media (max-width: 520px) {
		.music-sidebar-widget {
			min-width: 0;
		}

		.music-sidebar-widget > .track-header {
			gap: 0.75rem;
			margin-bottom: 0.5rem;
		}
	}
</style>
