import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden rounded-3xl mb-12 shadow-2xl">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-bg.png"
                    alt="Novel Hero Background"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl px-8 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white drop-shadow-lg">
                        Where Your <span className="bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">Stories</span> Come Alive
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-200 font-medium drop-shadow-md">
                        Unleash your creativity on the ultimate platform for modern novelists.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/board"
                        className="group relative px-8 py-4 bg-white text-zinc-900 rounded-full font-bold text-lg overflow-hidden transition-all hover:pr-12 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] active:scale-95"
                    >
                        <span className="relative z-10">Start Writing</span>
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
                            →
                        </span>
                    </Link>
                    <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg transition-all hover:bg-white/20 active:scale-95">
                        Explore Novels
                    </button>
                </div>
            </div>

            {/* Decorative Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </section>
    );
}
