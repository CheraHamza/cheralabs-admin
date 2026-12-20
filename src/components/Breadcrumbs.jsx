import { useLocation, Link } from 'react-router';

export default function Breadcrumbs() {
	const breadcrumbs = [{ label: 'Workspace', to: '/dashboard' }];

	const location = useLocation();
	let cumulativePath = '';

	location.pathname
		.split('/')
		.filter(Boolean)
		.forEach((subpath) => {
			cumulativePath += '/' + subpath;
			const label = subpath === 'dashboard' ? 'overview' : subpath;
			breadcrumbs.push({ label, to: cumulativePath });
		});

	return (
		<div className="flex gap-1 text-sm text-text-secondary">
			{breadcrumbs.map((breadcrumb, index) => (
				<span key={breadcrumb.to} className="flex gap-1">
					<Link
						to={breadcrumb.to}
						className="capitalize hover:underline active:text-accent"
					>
						{breadcrumb.label}
					</Link>
					{index < breadcrumbs.length - 1 && <span>/</span>}
				</span>
			))}
		</div>
	);
}
