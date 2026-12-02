import Header from './Header';
import Footer from './Footer';

// Moldura (cabeçalho com menu + rodapé) para as páginas que não têm Header próprio
export default function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            <Header />
            <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">{children}</main>
            <Footer />
        </div>
    );
}
