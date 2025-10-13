import { posts } from '$lib/data/posts.js';
export async function load({ params }) {
	const id = params.id;

	const post = posts.find((post) => post.id == id);

	return { post };
}
