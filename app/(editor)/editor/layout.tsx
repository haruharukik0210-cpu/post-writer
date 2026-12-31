export default function EditorLayout({ children }: LayoutProps<"/">) {
	return (
		<div className="container mx-auto grid items-center gap-10 py-8">
			{children}
		</div>
	);
}
