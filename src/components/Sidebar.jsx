import { NavLink } from 'react-router';
import { Minus, MoveUpRight, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api.js';
import { useAuth } from '../features/auth/AuthContext.jsx';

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
	const { user, logout } = useAuth();

	const { data: posts = [] } = useQuery({
		queryKey: ['posts'],
		queryFn: () => api('/posts/admin/all'),
	});
	const { data: categories = [] } = useQuery({
		queryKey: ['categories'],
		queryFn: () => api('/categories'),
	});
	const { data: tags = [] } = useQuery({
		queryKey: ['tags'],
		queryFn: () => api('/tags'),
	});

	const postsCount = posts.length;
	const draftsCount = posts.filter((post) => !post.published).length;
	const categoriesCount = categories.length;
	const tagsCount = tags.length;

	const authorName = user?.name.toLowerCase();

	const blogUrl = import.meta.env.VITE_BLOG_URL;

	return (
		<aside
			className={`absolute top-0 left-0 h-dvh md:max-w-65 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} flex w-full flex-col items-center bg-bg-secondary p-3 transition-transform duration-300 md:relative`}
		>
			<header className="flex w-full flex-col gap-4 pt-4 sm:px-5">
				<div className="flex items-center justify-between gap-2">
					<h1 className="font-display text-brand">margin.</h1>

					<button
						className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-accent md:hidden"
						onClick={onClose}
					>
						<X strokeWidth={1.5} />
					</button>
				</div>

				<p className="text-xxs tracking-[0.08em] text-text-secondary">
					THE AUTHOR'S DESK
				</p>
			</header>
			<div className="w-full py-4 sm:px-5">
				<hr className="w-full border-text-main" />
			</div>
			<div className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-transparent hover:scrollbar-thumb-[#b3b4ac]">
				<div className="flex min-h-full w-full flex-col items-center justify-between">
					<div className="w-full">
						<p className="my-4 w-full text-xxs tracking-[0.08em] text-text-secondary sm:px-5">
							PUBLICATIONS
						</p>
						<div className="flex w-full flex-col gap-1 sm:px-3">
							<SidebarButton
								to="/dashboard"
								label={'Overview'}
								indicator={<Minus size={20} />}
								onNavigate={onClose}
							/>
							<SidebarButton
								to="/posts"
								label={'Posts'}
								indicator={postsCount}
								onNavigate={onClose}
							/>
							<SidebarButton
								to="/drafts"
								label={'Drafts'}
								indicator={draftsCount}
								onNavigate={onClose}
							/>
							<SidebarButton
								to="/categories"
								label={'Categories'}
								indicator={categoriesCount}
								onNavigate={onClose}
							/>
							<SidebarButton
								to="/tags"
								label={'Tags'}
								indicator={tagsCount}
								onNavigate={onClose}
							/>
							<SidebarButton
								to="/media"
								label={'Media'}
								onNavigate={onClose}
							/>
						</div>
					</div>
					<div className="w-full py-2 sm:px-8">
						<hr className="w-full border-[#d2d1c7FF]" />
					</div>
					<div className="w-full">
						<div className="flex w-full flex-col gap-1 sm:px-3">
							<SidebarButton
								to="/settings"
								label={'Settings'}
								onNavigate={onClose}
							/>
							<a
								href={blogUrl}
								className="mx-5 my-4 flex w-fit items-center gap-0.5 text-sm transition-colors duration-300 ease-in-out hover:text-accent"
								onClick={onClose}
							>
								<span>View blog</span>
								<MoveUpRight size={14} />
							</a>
						</div>
					</div>
					<div className="w-full pt-2 pb-4 sm:px-8">
						<hr className="w-full border-[#d2d1c7FF]" />
					</div>
					<div className="flex w-full flex-col gap-0.5 px-5 sm:px-8">
						<h2 className="text-base font-bold capitalize">
							{authorName}
						</h2>
						<p className="text-xs text-text-secondary">
							Editor & author
						</p>
						<button
							className="mt-7 mb-2 flex w-fit cursor-pointer items-center gap-0.5 text-sm text-text-secondary hover:underline"
							onClick={() => {
								onClose();
								logout();
							}}
						>
							<span>Sign out</span>
							<MoveUpRight size={12} />
						</button>
					</div>
				</div>
			</div>
		</aside>
	);
}
