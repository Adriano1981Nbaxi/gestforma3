import React, { useState, useEffect, useCallback } from 'react';

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

const slides = [
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1888&q=80",
    headline: "MODALIDADES DE CURSOS",
    subtext: "Soluções de formação personalizadas para impulsionar a sua carreira e o seu negócio.",
    buttonText: "Ver Cursos",
    buttonLink: "#cursos",
  },
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1740&q=80",
    headline: "FORMAÇÃO CORPORATIVA",
    subtext: "Capacite as suas equipas com os nossos programas desenhados para o sucesso empresarial.",
    buttonText: "Pacote Empresa",
     buttonLink: "#cursos",
  },
  {
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1632&q=80",
    headline: "IMPULSIONE A SUA CARREIRA",
    subtext: "Workshops e sessões de mentoria para estudantes e profissionais em transição.",
    buttonText: "Saber Mais",
     buttonLink: "#cursos",
  },
];

const Hero: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    return (
        <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                    <img src={slide.image} alt={slide.headline} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
            ))}

            {/* Text Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                 <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md transition-all duration-500">
                    <span className="block text-blue-400">{slides[currentIndex].headline.split(' ')[0]}</span>
                    <span className="block">{slides[currentIndex].headline.substring(slides[currentIndex].headline.indexOf(' ') + 1)}</span>
                </h1>
                <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200 drop-shadow-md transition-all duration-500">
                    {slides[currentIndex].subtext}
                </p>
                <div className="mt-8">
                     <a href={slides[currentIndex].buttonLink} className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md text-lg transition-transform hover:scale-105 shadow-lg">
                        {slides[currentIndex].buttonText}
                    </a>
                </div>
            </div>
            
            {/* Navigation Arrows */}
            <button onClick={prevSlide} aria-label="Slide anterior" className="absolute z-20 top-1/2 left-4 transform -translate-y-1/2 bg-black/30 p-2 rounded-full hover:bg-black/50 transition focus:outline-none">
                <ChevronLeftIcon />
            </button>
            <button onClick={nextSlide} aria-label="Próximo slide" className="absolute z-20 top-1/2 right-4 transform -translate-y-1/2 bg-black/30 p-2 rounded-full hover:bg-black/50 transition focus:outline-none">
                <ChevronRightIcon />
            </button>

            {/* Pagination Dots */}
            <div className="absolute z-20 bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-blue-500' : 'bg-white/50 hover:bg-white'}`}
                        aria-label={`Ir para o slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;