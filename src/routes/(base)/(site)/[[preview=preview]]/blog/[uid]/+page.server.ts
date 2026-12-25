import { error } from "@sveltejs/kit";
import { asImageSrc } from "@prismicio/client";
import { getBlogPost, getRecommendedPosts } from "$lib/server/blog";
import type { SeoData } from "$lib/seo/site";

export const load = async ({ fetch, cookies, params }) => {
	const [result, recommended] = await Promise.all([
		getBlogPost({ fetch, cookies }, params.uid),
		getRecommendedPosts({ fetch, cookies }, params.uid),
	]);
	if (!result) error(404);

	const { post, author } = result;
	const title = post.data.meta_title || "Heidi Systems";
	const description = post.data.meta_description || undefined;

	return {
		post,
		author,
		recommended,
		// Next used the generic "Heidi Systems" title for every post (KI-12).
		seo: {
			title,
			description,
			ogTitle: title,
			ogDescription: description,
			ogImage: asImageSrc(post.data.meta_image) ?? undefined,
		} satisfies SeoData,
	};
};
