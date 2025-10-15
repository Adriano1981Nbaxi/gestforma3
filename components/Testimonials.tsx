import React, { useState, useEffect, useCallback } from 'react';

// Icons for navigation
const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

const PlayIcon = () => (
    <svg className="w-20 h-20 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);


const testimonials = [
  {
    type: 'video',
    quote: "Não sou 🐑, não como onde estou amarrado, pega a visão... Eu vou atrás da presa como um leão.",
    author: "José Soma",
    authorRole: "Empreendedor de Sucesso",
    thumbnail: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    videoUrl: "https://www.youtube.com/embed/5_v8faY6G0Q?autoplay=1&rel=0",
  },
  {
    type: 'image',
    quote: "A formação na Gestforma Academy foi um divisor de águas na minha carreira. A abordagem prática e os formadores experientes fizeram toda a diferença.",
    author: "Ana Pereira",
    authorRole: "Gestora de Marketing",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
  },
  {
    type: 'image',
    quote: "Investir no desenvolvimento da nossa equipa com a Gestforma foi a melhor decisão. Vimos um aumento notável na produtividade e motivação.",
    author: "Carlos Santos",
    authorRole: "CEO, Tech Solutions",
    image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=871&q=80",
  },
];


const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showVideoPlayer, setShowVideoPlayer] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };
    
    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    // Auto-play effect
    useEffect(() => {
        // Pause auto-play on video slides to allow user interaction
        if (testimonials[currentIndex].type === 'image') {
            const slideInterval = setInterval(nextSlide, 5000);
            return () => clearInterval(slideInterval);
        }
    }, [nextSlide, currentIndex]);

    // Reset video player when slide changes
    useEffect(() => {
        setShowVideoPlayer(false);
    }, [currentIndex]);

    return (
        <section id="testemunhos" className="bg-white py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                     <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Histórias de Sucesso</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
                        O que dizem sobre nós
                    </p>
                </div>

                <div className="relative max-w-3xl mx-auto">
                    <div className="overflow-hidden rounded-lg shadow-xl">
                        <div className="relative h-[28rem] md:h-[24rem] bg-black">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={index}
                                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                                >
                                    {testimonial.type === 'video' ? (
                                        <>
                                            {showVideoPlayer ? (
                                                <iframe
                                                    className="w-full h-full"
                                                    src={testimonial.videoUrl}
                                                    title={testimonial.author}
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                ></iframe>
                                            ) : (
                                                <>
                                                    <img src={testimonial.thumbnail} alt={testimonial.author} className="w-full h-full object-cover" />
                                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                        <button onClick={() => setShowVideoPlayer(true)} aria-label="Reproduzir vídeo">
                                                            <PlayIcon />
                                                        </button>
                                                    </div>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <img src={testimonial.image} alt={testimonial.author} className="w-full h-full object-cover" />
                                    )}

                                    {/* Text content overlay */}
                                    {(!showVideoPlayer || testimonial.type === 'image') && (
                                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
                                    )}
                                    <div className="absolute bottom-0 left-0 p-6 sm:p-8 text-white">
                                        <blockquote className="text-xl lg:text-2xl font-semibold mb-4">
                                            <p>"{testimonial.quote}"</p>
                                        </blockquote>
                                        <cite className="not-italic">
                                            <p className="font-bold">{testimonial.author}</p>
                                            <p className="text-sm text-gray-300">{testimonial.authorRole}</p>
                                        </cite>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <button onClick={prevSlide} aria-label="Testemunho anterior" className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        <ChevronLeftIcon />
                    </button>
                    <button onClick={nextSlide} aria-label="Próximo testemunho" className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        <ChevronRightIcon />
                    </button>

                </div>
                 <div className="mt-12 flex justify-center space-x-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'}`}
                            aria-label={`Ir para o testemunho ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;