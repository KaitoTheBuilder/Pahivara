import "./globals.css";
import { AuthActions } from "@/components/auth-actions";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <AuthActions />
                {children}
            </body>
        </html>
    );
}