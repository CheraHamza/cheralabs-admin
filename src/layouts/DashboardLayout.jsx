import { Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Breadcrumbs from '../components/Breadcrumbs';
import { useState } from 'react';

export default function DashboardLayout() {
	const [sidebar, setSidebar] = useState(false);

	const handleSidebarOpen = () => {
		setSidebar(true);
	};

	const handleSidebarClose = () => {
		setSidebar(false);
	};

	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] bg-bg-main md:grid-cols-2">
			<header className="flex items-center justify-between px-3 pt-7 pb-4 sm:px-8 md:hidden">
				<h1 className="font-display text-brand">margin.</h1>

				<button
					className="cursor-pointer hover:text-accent"
					onClick={handleSidebarOpen}
				>
					<Menu size={24} />
				</button>
			</header>

			<Sidebar isOpen={sidebar} onClose={handleSidebarClose} />

			<div className="flex flex-col px-3 sm:px-8">
				<Breadcrumbs />
				<Outlet />
			</div>
		</div>
	);
}
