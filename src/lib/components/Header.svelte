<script>
	import { theme, themeStore } from '$lib/stores/theme.svelte';
</script>

<header class="header">
	<div class="header__container">
		<div class="header__top">
			<p class="header__name">Your Name</p>

			<nav class="header__menu">
				<a href="" class="header__link active">Blog</a>
				<a href="" class="header__link">Projects</a>
				<a href="" class="header__link">About</a>
				<a href="" class="header__link">Newsletter</a>
			</nav>

			<div class="header__buttons">
				<button class="header__button" onclick={() => themeStore.setDark()}>
					{#if theme.current === 'dark'}
						<svg viewBox="0 0 24 24" width="24" height="24">
							<rect width="24" height="24" rx="12" />
						</svg>
					{:else}
						<svg viewBox="0 0 21.96 21.96" width="21.959961" height="21.959961">
							<path
								d="M11 18.25C7 18.25 3.75 15 3.75 11C3.75 7 7 3.75 11 3.75C15 3.75 18.25 7 18.25 11C18.25 15 15 18.25 11 18.25ZM11 5.25C7.83 5.25 5.25 7.83 5.25 11C5.25 14.17 7.83 16.75 11 16.75C14.17 16.75 16.75 14.17 16.75 11C16.75 7.83 14.17 5.25 11 5.25Z"
								fill="rgb(255,255,255)" />
							<path
								d="M11 21.96C10.45 21.96 10 21.55 10 21L10 20.92C10 20.37 10.45 19.92 11 19.92C11.55 19.92 12 20.37 12 20.92C12 21.47 11.55 21.96 11 21.96ZM18.14 19.14C17.88 19.14 17.63 19.04 17.43 18.85L17.3 18.72C16.91 18.33 16.91 17.7 17.3 17.31C17.69 16.92 18.32 16.92 18.71 17.31L18.84 17.44C19.23 17.83 19.23 18.46 18.84 18.85C18.65 19.04 18.4 19.14 18.14 19.14ZM3.86 19.14C3.6 19.14 3.35 19.04 3.15 18.85C2.76 18.46 2.76 17.83 3.15 17.44L3.28 17.31C3.67 16.92 4.3 16.92 4.69 17.31C5.08 17.7 5.08 18.33 4.69 18.72L4.56 18.85C4.37 19.04 4.11 19.14 3.86 19.14ZM21 12L20.92 12C20.37 12 19.92 11.55 19.92 11C19.92 10.45 20.37 10 20.92 10C21.47 10 21.96 10.45 21.96 11C21.96 11.55 21.55 12 21 12ZM1.08 12L1 12C0.45 12 0 11.55 0 11C0 10.45 0.45 10 1 10C1.55 10 2.04 10.45 2.04 11C2.04 11.55 1.63 12 1.08 12ZM18.01 4.99C17.75 4.99 17.5 4.89 17.3 4.7C16.91 4.31 16.91 3.68 17.3 3.29L17.43 3.16C17.82 2.77 18.45 2.77 18.84 3.16C19.23 3.55 19.23 4.18 18.84 4.57L18.71 4.7C18.52 4.89 18.27 4.99 18.01 4.99ZM3.99 4.99C3.73 4.99 3.48 4.89 3.28 4.7L3.15 4.56C2.76 4.17 2.76 3.54 3.15 3.15C3.54 2.76 4.17 2.76 4.56 3.15L4.69 3.28C5.08 3.67 5.08 4.3 4.69 4.69C4.5 4.89 4.24 4.99 3.99 4.99ZM11 2.04C10.45 2.04 10 1.63 10 1.08L10 1C10 0.45 10.45 0 11 0C11.55 0 12 0.45 12 1C12 1.55 11.55 2.04 11 2.04Z"
								fill="rgb(255,255,255)" />
						</svg>
					{/if}
				</button>
				<button class="header__button" onclick={() => themeStore.setLight()}>
					{#if theme.current === 'dark'}
						<svg viewBox="0 0 24 24" width="24" height="24">
							<path
								d="M11.9499 22.7401C12.1199 22.7501 12.2899 22.7501 12.4599 22.7501C16.0699 22.7501 19.4399 21.0601 21.5599 18.1601C22.3143 17.1417 22.1439 16.4345 21.946 16.0721C21.934 16.0502 21.9219 16.0295 21.9099 16.0101C21.9035 15.9997 21.8968 15.9891 21.8897 15.9784C21.6656 15.6384 21.1095 15.1475 19.8299 15.3801C19.2099 15.4901 18.5699 15.5401 17.9199 15.5101C13.4299 15.3301 9.74995 11.5701 9.72995 7.14011C9.71995 5.98011 9.94995 4.85011 10.4099 3.79011C10.9299 2.60011 10.5399 1.95011 10.2599 1.67011C9.97995 1.38011 9.31995 0.980114 8.06995 1.50011C3.66995 3.35011 0.939948 7.76011 1.27995 12.4801C1.66995 17.9801 6.34995 22.4901 11.9499 22.7401ZM19.8253 17.9232C17.8886 20.143 15.0205 21.3865 12.0099 21.2401C7.16995 21.0301 3.10995 17.1301 2.76995 12.3701C2.50771 8.55822 4.56123 4.96563 7.95288 3.2108C8.18254 3.09198 8.41833 2.98158 8.65995 2.88011C8.91995 2.77011 9.07995 2.75011 9.16995 2.75011C9.15995 2.83011 9.13995 2.98011 9.03995 3.20011C8.93388 3.44118 8.83822 3.68522 8.75291 3.93202C8.39585 4.96496 8.21995 6.04625 8.21995 7.16011C8.24995 12.3801 12.5699 16.8101 17.8499 17.0201C18.337 17.0396 18.8282 17.0253 19.3128 16.9774C19.5744 16.9514 19.834 16.9157 20.0899 16.8701C20.3399 16.8201 20.4999 16.8301 20.5899 16.8401C20.5599 16.9201 20.4899 17.0701 20.3399 17.2801C20.1768 17.5027 20.0051 17.7172 19.8253 17.9232Z" />
							<path />
						</svg>
					{:else}
						<svg viewBox="0 0 24 24" width="24" height="24" fill="none">
							<rect width="24" height="24" rx="12" fill="rgb(255,255,255)" />
						</svg>
					{/if}
				</button>
			</div>
		</div>

		<h1 class="header__title">The blog</h1>
	</div>
</header>

<style lang="scss">
	.header {
		padding: rem(30) 0;
		margin-bottom: rem(60);

		/* .header__container */
		&__container {
		}
		/* .header__top */
		&__top {
			display: flex;
			align-items: center;
			gap: rem(20);

			margin-bottom: rem(55);
		}
		/* .header__name */
		&__name {
			flex: 1;

			font-size: rem(20);
			font-weight: 600;
			line-height: math.div(24, 20);
		}
		/* .header__menu */
		&__menu {
			display: flex;
			gap: rem(20);
		}
		/* .header__link */
		&__link {
			color: inherit;
			font-size: rem(20);
			line-height: math.div(24, 20);

			position: relative;

			&:before {
				content: '';
				position: absolute;
				left: 0;
				bottom: rem(-4);
				z-index: 1;

				display: block;
				width: 0;
				height: rem(1);
				background-color: var(--color);
				transition: width 0.3s ease 0s;
			}

			&.active {
				&:before {
					width: 100%;
				}
			}
		}
		/* .header__buttons */
		&__buttons {
			display: flex;
			gap: rem(16);

			border-radius: rem(30);
			background-color: var(--color);
			padding: rem(8) rem(16);
		}
		/* .header__button */
		&__button {
			// svg {
			// 	width: rem(24);
			// 	height: rem(24);
			// }
		}
		/* .header__title */
		&__title {
			font-size: rem(244);
			font-weight: 700;
			text-transform: uppercase;
			text-align: center;

			// position: relative;

			&:before,
			&:after {
				content: '';
				// position: absolute;
				// left: 0;
				// bottom: 0;
				// z-index: 1;

				display: block;
				width: 100%;
				height: rem(2);
				background-color: var(--color);
				transition: width 0.3s ease 0s;
			}

			&:before {
				margin-bottom: rem(25);
			}
			&:after {
				margin-top: rem(25);
			}
		}
	}
</style>
