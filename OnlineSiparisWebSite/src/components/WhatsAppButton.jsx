import { useLocation } from 'react-router-dom';

export default function WhatsAppButton() {
    const location = useLocation();

    // Admin panelinde gösterme
    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <a
            href="https://wa.me/905060270132"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile iletişime geç"
            className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center
                 rounded-full bg-[#25D366] text-white shadow-xl
                 transition-transform duration-300 hover:scale-110 hover:shadow-2xl
                 animate-bounce-slow"
        >
            {/* WhatsApp SVG Icon */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                className="h-8 w-8 fill-current"
            >
                <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.129 6.742 3.047 9.379L1.054 31.25l6.1-1.953A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.35 22.6c-.39 1.1-1.932 2.013-3.148 2.28-.832.18-1.918.324-5.574-1.198-4.676-1.946-7.688-6.692-7.922-7.002-.226-.31-1.846-2.462-1.846-4.695 0-2.234 1.168-3.332 1.584-3.788.416-.456.91-.57 1.212-.57.302 0 .604.004.868.016.28.012.654-.106 1.024.78.39.912 1.324 3.23 1.44 3.464.116.234.194.506.04.816-.156.31-.234.504-.46.778-.228.272-.478.608-.682.816-.226.228-.462.476-.198.934.264.456 1.174 1.936 2.52 3.136 1.732 1.542 3.192 2.02 3.648 2.248.456.226.724.19.99-.116.264-.31 1.14-1.328 1.444-1.784.302-.456.606-.378.022-.222l2.8 1.32c.456.228.762.34.874.528.116.19.116 1.086-.274 2.186z" />
            </svg>
        </a>
    );
}
