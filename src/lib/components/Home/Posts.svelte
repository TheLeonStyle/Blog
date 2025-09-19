<script>
	import { posts } from '$lib/data/posts';
</script>

<section class="posts">
	<div class="posts__container">
		<h2 class="posts__title">All blog posts</h2>

		<div class="posts__wrapper">
			{#each posts as { id, image, date, title, subtitle, categories }}
				<div class="posts__post">
					<a href="/post/{id}" class="posts__post-content">
						<img src="/img/Home/posts/{image}" alt={title} class="posts__post-image" />
						<p class="posts__post-date">{date}</p>
						<h3 class="posts__post-title">{title}</h3>
						<p class="posts__post-subtitle">{subtitle}</p>
					</a>

					<div class="posts__post-categories">
						{#each categories as category}
							<a href="" class="posts__post-category">{category}</a>
						{/each}
					</div>
				</div>
			{/each}

			<!-- <div class="posts__post">
				<a href="/" class="posts__post-content">
					<img src="" alt="" class="posts__post-image" />
					<p class="posts__post-date"></p>
					<h3 class="posts__post-title"></h3>
					<p class="posts__post-subtitle"></p>
				</a>

				<div class="posts__post-categories">
					<a href="" class="posts__post-category"></a>
					<a href="" class="posts__post-category"></a>
					<a href="" class="posts__post-category"></a>
				</div>
			</div> -->
		</div>
	</div>
</section>

<style lang="scss">
	.posts {
		/* .posts__container */
		&__container {
		}
		/* .posts__title */
		&__title {
			font-size: rem(24);
			font-weight: 600;
			line-height: math.div(32, 24);
			margin-bottom: rem(32);
		}
		/* .posts__wrapper */
		&__wrapper {
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(rem(384), 1fr));
			gap: rem(32);

			border-bottom: rem(1) solid rgba(234, 236, 240, 0.34);
			padding-bottom: rem(30);
		}
		/* .posts__post */
		&__post {
			/* .posts__post-content */
			&-content {
				color: inherit;
			}
			/* .posts__post-image */
			&-image {
				width: 100%;
				// max-width: rem(384);
				height: rem(248);
				object-fit: cover;
				margin-bottom: rem(32);
			}
			/* .posts__post-date */
			&-date {
				color: #6941c6;
				font-size: rem(14);
				font-weight: 600;
				line-height: math.div(20, 14);
				margin-bottom: rem(12);
			}
			/* .posts__post-title */
			&-title {
				font-size: rem(24);
				font-weight: 600;
				line-height: math.div(32, 24);
				margin-bottom: rem(12);
			}
			/* .posts__post-subtitle */
			&-subtitle {
				color: #c0c5d0;
				line-height: math.div(24, 16);
				margin-bottom: rem(26);
			}
			/* .posts__post-categories */
			&-categories {
				display: flex;
				align-items: center;
				gap: rem(8);
			}
			/* .posts__post-category */
			&-category {
				color: #6941c6;
				font-size: rem(14);
				font-weight: 500;
				line-height: math.div(20, 14);

				border-radius: rem(16);
				background-color: #ffffff;
				padding: rem(2) rem(10);
			}
		}
	}
</style>
