import { Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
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
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] bg-bg-main p-3">
			<header className="flex items-center justify-between py-4 sm:px-5">
				<h1 className="z-1 font-display text-brand">margin.</h1>

				<button
					className="cursor-pointer hover:text-accent md:hidden"
					onClick={handleSidebarOpen}
				>
					<Menu size={24} />
				</button>
			</header>

			<Sidebar isOpen={sidebar} onClose={handleSidebarClose} />

			<Outlet />
		</div>
	);
}
