import { error } from "@sveltejs/kit";
import { asImageSrc } from "@prismicio/client";
import { authorName, getBlogPost, getRecommendedPosts } from "$lib/server/blog";
import { articleJsonLd } from "$lib/seo/article";
import { faqFor } from "$lib/server/blogTopics";
import type { SeoData } from "$lib/seo/site";

export const load = async ({ fetch, cookies, params }) => {
	const [result, recommended] = await Promise.all([
		getBlogPost({ fetch, cookies }, params.uid),
		getRecommendedPosts({ fetch, cookies }, params.uid),
	]);
	if (!result) error(404);

	const { post, author, published, updated } = result;
	const title = post.data.meta_title || "Heidi Systems";
	const description = post.data.meta_description || undefined;

	return {
		post,
		author,
		recommended,
		updated,
		faq: faqFor(params.uid),
		jsonLd: articleJsonLd({
			uid: params.uid,
			title,
			description,
			image: asImageSrc(post.data.meta_image) ?? undefined,
			author: authorName(author),
			published,
			updated,
		}),
		// Next used the generic "Heidi Systems" title for every post (KI-12).
		seo: {
			title,
			description,
			ogTitle: title,
			ogDescription: description,
			ogImage: asImageSrc(post.data.meta_image) ?? undefined,
			ogType: "article",
		} satisfies SeoData,
	};
};
