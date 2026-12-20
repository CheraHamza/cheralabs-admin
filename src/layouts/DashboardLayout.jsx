import { Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Breadcrumbs from '../components/Breadcrumbs';
import { useState } from 'react';
import { format } from 'date-fns';

export default function DashboardLayout() {
	const [sidebar, setSidebar] = useState(false);

	const handleSidebarOpen = () => {
		setSidebar(true);
	};

	const handleSidebarClose = () => {
		setSidebar(false);
	};

	const today = format(new Date(), 'cccc, MMMM dd, yyyy');

	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[auto_auto_1fr] bg-bg-main md:grid-cols-[260px_1fr]">
			<header className="flex items-center justify-between px-3 pt-7 pb-4 sm:px-8 md:hidden">
				<h1 className="font-display text-brand">margin.</h1>

				<button
					className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-accent"
					onClick={handleSidebarOpen}
				>
					<Menu size={24} />
				</button>
			</header>

			<div className="w-full px-3 pb-4 sm:px-8 md:hidden">
				<hr className="w-full border-text-main" />
			</div>

			<Sidebar isOpen={sidebar} onClose={handleSidebarClose} />

			<div className="flex flex-col gap-2 px-3 sm:px-8 md:px-3 md:py-7">
				<div className="mr-3 flex items-center justify-between">
					<Breadcrumbs />
					<div className="hidden text-xxs text-text-secondary uppercase md:block">
						{today}
					</div>
				</div>
				<div className="hidden w-full py-2 md:block">
					<hr className="w-full border-text-main" />
				</div>
				<Outlet />
			</div>
		</div>
	);
}
