export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main>
            <p className="bg-red-300">Navbar</p>
            {children}
            <p className="bg-amber-500">Footer</p>
        </main>
    )
}