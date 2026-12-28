<script lang="ts">
let {
	id,
	label,
	min,
	max,
	step = 1,
	value,
	unit,
	oninput,
	spectrum = false,
}: {
	id: string;
	label: string;
	min: number;
	max: number;
	step?: number;
	value: number;
	unit: string;
	oninput: (value: number) => void;
	spectrum?: boolean;
} = $props();
</script>

<label for={id} class="flex items-center justify-between gap-2 text-sm font-medium">
	{label}
	<span class="value rounded-lg px-2 py-1 text-xs font-bold tabular-nums">{value}{unit}</span>
</label>
<input type="range" {id} {min} {max} {step} {value} class:spectrum
	aria-label={label} aria-valuetext={`${value}${unit}`}
	style:--progress={`${100 * (value - min) / (max - min)}%`}
	oninput={(event) => oninput(event.currentTarget.valueAsNumber)} />

<style>
	.value { background: var(--btn-regular-bg); color: var(--btn-content); }
	input {
		--track: linear-gradient(to right, var(--primary) var(--progress), var(--line-divider) var(--progress));
		display: block;
		appearance: none;
		width: 100%;
		height: 2.5rem;
		background: transparent;
		cursor: pointer;
	}
	.spectrum {
		--track: linear-gradient(to right, oklch(72% 0.16 0), oklch(77% 0.16 60), oklch(82% 0.16 120), oklch(78% 0.14 180), oklch(72% 0.14 240), oklch(72% 0.16 300), oklch(72% 0.16 360));
	}
	input::-webkit-slider-runnable-track {
		background: var(--track);
		height: 0.65rem;
		border-radius: 1rem;
	}
	input::-moz-range-track {
		background: var(--track);
		height: 0.65rem;
		border-radius: 1rem;
	}
	input::-webkit-slider-thumb {
		appearance: none;
		margin-top: -0.35rem;
		width: 1.35rem;
		height: 1.35rem;
		border: 3px solid var(--card-bg);
		border-radius: 50%;
		background: var(--primary);
		box-shadow: 0 0 0 1px var(--primary);
	}
	input::-moz-range-thumb {
		box-sizing: border-box;
		width: 1.35rem;
		height: 1.35rem;
		border: 3px solid var(--card-bg);
		border-radius: 50%;
		background: var(--primary);
		box-shadow: 0 0 0 1px var(--primary);
	}
</style>
