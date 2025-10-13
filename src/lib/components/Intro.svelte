<h1>The blog</h1>

<style lang="scss">
	h1 {
		font-size: rem(244);
		font-weight: 700;
		text-transform: uppercase;
		text-align: center;
		margin-bottom: rem(60);

		&:before,
		&:after {
			content: '';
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
</style>
