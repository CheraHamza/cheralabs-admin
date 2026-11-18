export default function LoginPage() {
	return (
		<div className="flex min-h-dvh bg-bg-main">
			<section className="flex flex-col items-center w-1/2 bg-bg-secondary px-5 py-7">
				<header className="flex items-center justify-between w-full ">
					<h1 className="font-display text-[35px]">margin.</h1>
					<p className="text-[10px] font-medium tracking-[1.8px] mr-10">
						A PERSONAL JOURNAL
					</p>
				</header>
				<hr className="w-full border-text-main my-3" />
				<main className="flex flex-col flex-1">
					<p className="text-[10px] font-medium tracking-[1.8px] my-3">
						INDEPENDENT WORDS. A CONSIDERED LIFE.
					</p>
					<h1 className="font-display text-[95px] text-balance mt-10 mb-6">
						A little space for big ideas.
					</h1>
					<hr className="w-15 border-accent border-2 my-7" />
					<p className="text-[17px] font-medium text-balance">
						Notes, observations, and things worth keeping.
						<br />
						Your corner of the internet, thoughtfully made.
					</p>
					<p className="font-display text-[25px] italic my-auto">
						"Pay attention.
						<br />
						The ordinary is enough."
					</p>
				</main>
				<hr className="w-full border-text-main my-3" />
				<footer className="flex justify-between w-full">
					<p className="text-[10px] font-medium tracking-[1.8px]">
						A SMALL PUBLICATION BY YOU
					</p>
					<p className="text-[10px] font-medium tracking-[1.8px] mr-3">
						VOL. 01
					</p>
				</footer>
			</section>
		</div>
	);
}
