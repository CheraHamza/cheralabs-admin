import { NavLink } from 'react-router';
import { Minus, MoveUpRight, X } from 'lucide-react';

function SidebarButton({ to = '', label, indicator = '', onNavigate }) {
	return (
		<NavLink
			to={to}
			className={({ isActive }) =>
				`flex w-full justify-between px-5 py-4 transition-colors duration-300 ease-in-out ${
					isActive
						? 'bg-text-main text-bg-main'
						: 'bg-transparent text-text-main hover:bg-bg-main'
				}`
			}
			onClick={onNavigate}
		>
			{({ isActive }) => (
				<>
					<span className="text-sm font-medium">{label}</span>
					<span
						className={`text-sm font-medium ${isActive ? 'text-bg-main' : 'text-text-secondary'}`}
					>
						{indicator}
					</span>
				</>
			)}
		</NavLink>
	);
}

export default function Sidebar({ isOpen, onClose }) {
	return (
		<aside
			className={`absolute top-0 left-0 ${isOpen ? 'flex' : 'hidden'} w-full flex-col items-center bg-bg-secondary p-3`}
		>
			<header class="flex w-full items-center justify-between px-8">
				<div className="flex flex-col gap-1">
					<h1 class="font-display text-brand">margin.</h1>
					<p class="text-xxs tracking-[0.08em] text-text-secondary">
						THE AUTHOR'S DESK
					</p>
				</div>
				<button
					className="cursor-pointer hover:text-accent"
					onClick={onClose}
				>
					<X />
				</button>
			</header>
			<div class="w-full px-8 py-4">
				<hr class="w-full border-text-main" />
			</div>
			<div class="flex w-full flex-col items-center">
				<p class="my-5 w-full px-8 text-xxs tracking-[0.08em] text-text-secondary">
					PUBLICATIONS
				</p>
				<div class="mb-5 flex w-full flex-col gap-1 px-3">
					<SidebarButton
						to="/dashboard"
						label={'Overview'}
						indicator={<Minus size={20} />}
						onNavigate={onClose}
					/>
					<SidebarButton
						to="/posts"
						label={'Posts'}
						indicator={'27'}
						onNavigate={onClose}
					/>
					<SidebarButton
						to="/drafts"
						label={'Drafts'}
						indicator={'03'}
						onNavigate={onClose}
					/>
					<SidebarButton
						to="/categories"
						label={'Categories'}
						indicator={'08'}
						onNavigate={onClose}
					/>
					<SidebarButton
						to="/tags"
						label={'Tags'}
						indicator={'12'}
						onNavigate={onClose}
					/>
					<SidebarButton
						to="/media"
						label={'Media'}
						onNavigate={onClose}
					/>
				</div>
				<div class="w-full px-8 py-4">
					<hr class="w-full border-[#d2d1c7FF]" />
				</div>
				<div className="flex w-full flex-col gap-1 px-3">
					<SidebarButton
						to="/settings"
						label={'Settings'}
						onNavigate={onClose}
					/>
					<a
						href={''}
						className="mx-5 my-4 flex w-fit items-center gap-0.5 text-sm transition-colors duration-300 ease-in-out hover:text-accent"
						onClick={onClose}
					>
						<span>View blog</span>
						<MoveUpRight size={14} />
					</a>
				</div>
				<div class="w-full px-8 py-10">
					<hr class="w-full border-[#d2d1c7FF]" />
				</div>
				<div className="flex w-full flex-col gap-0.5 px-8">
					<h2 className="text-base font-bold">{'Hamza Chera'}</h2>
					<p className="text-xs text-text-secondary">
						Editor & author
					</p>
					<button
						className="my-7 flex w-fit cursor-pointer items-center gap-0.5 text-sm text-text-secondary transition-colors duration-300 ease-in-out hover:text-accent"
						onClick={onClose}
					>
						<span>Sign out</span>
						<MoveUpRight size={12} />
					</button>
				</div>
			</div>
		</aside>
	);
}