import { Google, GitHubDark, GitHubLight } from 'developer-icons';

function LoginButton({ provider, icon, hoverIcon = icon, dark = false }) {
	const redirect_url = `/api/auth/${provider}?redirect_to=${encodeURIComponent(window.location.origin)}`;
	return (
		<button className="w-full cursor-pointer">
			<a
				href={redirect_url}
				className={`group flex items-center justify-center gap-2 border py-3 transition-colors duration-300 ease-in-out ${
					dark
						? 'border-text-main bg-text-main text-bg-main hover:border-[#d2d1c7] hover:bg-bg-main hover:text-text-main'
						: 'border-[#d2d1c7] bg-bg-main hover:bg-text-main hover:text-bg-main'
				}`}
			>
				<div className="relative size-5.5">
					<span className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0">
						{icon}
					</span>
					<span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
						{hoverIcon}
					</span>
				</div>
				<span className="text-sm font-medium text-inherit">
					Continue with {provider}
				</span>
			</a>
		</button>
	);
}

export default function LoginPage() {
	const currentYear = new Date().getFullYear();
	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[70px_20px_auto_auto_20px_30px] bg-bg-main [grid-template-areas:'header'_'separatorH'_'login'_'marketing'_'separatorF'_'footer'] lg:grid-cols-2 lg:grid-rows-[auto_25px_1fr_25px_auto] lg:[grid-template-areas:'header_login'_'separatorH_login'_'marketing_login'_'marketing_separatorF'_'marketing_footer']">
			<header className="flex items-center justify-between bg-bg-main px-3 pt-7 [grid-area:header] sm:px-10 lg:bg-bg-secondary">
				<h1 className="font-display text-brand">margin.</h1>
				<p className="mr-5 text-xxs font-medium tracking-[0.12em]">
					A PERSONAL JOURNAL
				</p>
			</header>
			<div className="flex items-center bg-bg-main p-3 [grid-area:separatorH] sm:px-10 lg:bg-bg-secondary">
				<hr className="w-full border-text-main" />
			</div>
			<section className="flex flex-col bg-bg-secondary px-3 pb-7 [grid-area:marketing] sm:px-10">
				<main className="flex flex-1 flex-col">
					<p className="mt-10 mb-3 text-xxs font-medium tracking-[0.12em] lg:mt-3">
						INDEPENDENT WORDS. A CONSIDERED LIFE.
					</p>
					<h1 className="mt-10 mb-6 font-display text-hero text-balance">
						A little space
						<br />
						for big ideas.
					</h1>
					<hr className="my-7 w-15 border-2 border-accent" />
					<p className="max-w-8/10 text-justify text-lg font-medium">
						Notes, observations, and things worth keeping.
						<br />
						Your corner of the internet, thoughtfully made.
					</p>
					<div className="my-auto">
						<p className="my-12 font-display text-2xl italic">
							"Pay attention.
							<br />
							The ordinary is enough."
						</p>
					</div>

					<div className="flex items-center py-3">
						<hr className="w-full border-text-main" />
					</div>
					<div className="flex justify-between">
						<p className="text-xxs font-medium tracking-[0.12em]">
							A SMALL PUBLICATION BY YOU
						</p>
						<p className="mr-3 text-xxs font-medium tracking-[0.12em]">
							VOL. 01
						</p>
					</div>
				</main>
			</section>
			<section className="flex flex-col px-3 pt-0 [grid-area:login] sm:px-10 lg:pt-7">
				<header className="flex h-10.5 w-full items-center justify-between">
					<p className="text-xxs font-medium tracking-[0.12em]">
						THE WRITER'S ENTRANCE
					</p>
					<p className="mr-5 text-xxs text-text-secondary">
						01 / SIGN IN
					</p>
				</header>
				<main className="mt-10 mb-45 flex flex-1 items-center justify-center lg:my-auto">
					<div className="flex w-full flex-col sm:w-8/10">
						<p className="my-3 text-xxs font-medium tracking-[0.12em] text-accent">
							WELCOME TO MARGIN
						</p>
						<h1 className="my-3 font-display text-login-title text-balance">
							Good to have
							<br />
							you back.
						</h1>
						<p className="my-3 text-sm text-text-secondary">
							A quiet place to write, edit, and publish.
						</p>
						<div className="my-5 flex flex-col items-center gap-2">
							<LoginButton
								provider={'GitHub'}
								icon={<GitHubLight size={22} />}
								hoverIcon={<GitHubDark size={22} />}
								dark={true}
							/>
							<LoginButton
								provider={'Google'}
								icon={<Google size={22} />}
							/>
						</div>
						<p className="text-xs text-text-secondary">
							For the author only. Your words are in good hands.
						</p>
					</div>
				</main>
			</section>
			<div className="flex items-center px-10 py-3 [grid-area:separatorF]">
				<hr className="w-full border-[#d2d1c7FF] opacity-0 lg:opacity-100" />
			</div>
			<footer className="flex justify-between px-3 pb-7 [grid-area:footer] lg:px-10">
				<p className="text-xxs tracking-[0.12em] text-text-secondary">
					WRITE SOMETHING WORTH KEEPING.
				</p>
				<p className="mr-3 text-xxs text-text-secondary">
					© {currentYear} MARGIN
				</p>
			</footer>
		</div>
	);
}
