<script lang="ts">
	import type { FAQItemType } from "$lib/types";
	import FAQItem from "./FAQItem.svelte";

	let { items }: { items: FAQItemType[] } = $props();

	const half = $derived(Math.ceil(items.length / 2));
	const columns = $derived([items.slice(0, half), items.slice(half)]);

	/** The open question of each column. */
	let open = $state<(number | null)[]>([null, null]);
</script>

<div
	class="bg-section-bg px-[72px] pt-16 pb-32 max-large:px-6 max-large:pt-8 max-large:pb-20"
>
	<h2
		class="mb-14 text-[45px] leading-[54px] text-dark_text max-medium:text-2xl max-small:text-[30px] max-small:leading-[36px]"
	>
		Häufige Fragen
	</h2>
	<div
		class="faq-tabs-answers grid grid-cols-2 gap-[88px] max-large:gap-11 max-medium:grid-cols-1 max-medium:gap-6"
	>
		{#each columns as column, at (at)}
			<div class="faq-answers-container" data-tab={at + 1}>
				{#each column as item, index (item.question)}
					<FAQItem
						isOpen={open[at] === index}
						onClick={(i) => (open[at] = open[at] === i ? null : i)}
						{index}
						{item}
					/>
				{/each}
			</div>
		{/each}
	</div>
</div>
