<footer class="footer">
	<div class="footer__container">
		<p class="footer__copy">© 2025</p>
		<nav class="footer__socials">
			<a href="/" class="footer__link">Twitter</a>
			<a href="/" class="footer__link">LinkedIn</a>
			<a href="/" class="footer__link">Email</a>
			<a href="/" class="footer__link">RSS feed</a>
			<a href="/" class="footer__link">Add to Feedly</a>
		</nav>
	</div>
</footer>

<style lang="scss">
	.footer {
		padding: rem(30) 0;
		/* .footer__container */
		&__container {
			display: flex;
			align-items: center;
			gap: rem(14);

			font-size: rem(20);
			line-height: math.div(24, 20);
		}
		/* .footer__copy */
		&__copy {
		}
		/* .footer__socials */
		&__socials {
		}
		/* .footer__link */
		&__link {
			color: inherit;
		}
	}
</style>
