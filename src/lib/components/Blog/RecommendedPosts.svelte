<script lang="ts">
	import BlogPostsList from "./BlogPostsList.svelte";
	import type { PostSummary } from "$lib/server/blog";
	import type { BlogOffer } from "$lib/server/blogTopics";
	import { ROUTE_BLOG } from "$lib/routes";

	type Props = { posts: PostSummary[]; offer: BlogOffer | null };

	let { posts, offer }: Props = $props();

	const pill =
		"flex w-fit min-w-28 cursor-pointer items-center justify-center rounded-full px-3 py-1 text-center text-xs font-medium text-dark_text transition-all duration-300 hover:bg-green/80 active:bg-green/90";
</script>

{#if posts.length > 0}
	<div class="px-4 py-8">
		<div
			class="mx-auto mb-5 flex max-w-7xl flex-wrap items-center justify-between gap-3"
		>
			<h3 class="text-2xl font-medium max-large:text-lg max-medium:text-base">
				{offer ? "Passende Beiträge" : "Aktuell"}
			</h3>
			<div class="mr-2 flex flex-wrap gap-2">
				{#if offer}
					<a class="{pill} bg-green/60" href={offer.href}>{offer.label}</a>
				{/if}
				<a class="{pill} bg-green/30" href={ROUTE_BLOG}>
					Alle Beiträge ansehen
				</a>
			</div>
		</div>
		<BlogPostsList {posts} />
	</div>
{/if}
