import React from 'react';

const CheckCircleIcon = () => (
    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const instructors = [
    { name: "João Silva", title: "Especialista em RH", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80" },
    { name: "Maria Costa", title: "Consultora Financeira", image: "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80" },
    { name: "Ana Pereira", title: "Marketing Digital", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80" },
    { name: "Carlos Santos", title: "Business Intelligence", image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=871&q=80" },
    { name: "Rui Almeida", title: "Certified Scrum Master", image: "https://images.unsplash.com/photo-1627541593554-1718043684a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80" },
    { name: "Sofia Mendes", title: "Psicóloga Organizacional", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=388&q=80" },
]

const AboutUs: React.FC = () => {
    return (
        <section id="sobre-nos" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
                    <div>
                        <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Sobre Nós</h2>
                        <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
                            A nossa missão é o seu sucesso
                        </p>
                        <p className="mt-6 text-lg text-gray-600">
                            Na Gestforma Academy, acreditamos que a formação contínua é a chave para o crescimento profissional e empresarial. A nossa missão é capacitar indivíduos e organizações com as competências mais requisitadas pelo mercado, através de uma abordagem prática, inovadora e centrada no aluno.
                        </p>
                        <dl className="mt-8 space-y-6">
                            <div className="flex">
                                <dt>
                                    <CheckCircleIcon />
                                </dt>
                                <dd className="ml-3 text-base text-gray-600">
                                    <span className="font-semibold text-gray-800">Formação de Excelência:</span> Cursos atualizados e alinhados com as necessidades do mercado.
                                </dd>
                            </div>
                            <div className="flex">
                                <dt>
                                    <CheckCircleIcon />
                                </dt>
                                <dd className="ml-3 text-base text-gray-600">
                                    <span className="font-semibold text-gray-800">Formadores Qualificados:</span> Uma equipa de especialistas com vasta experiência prática e académica.
                                </dd>
                            </div>
                            <div className="flex">
                                <dt>
                                    <CheckCircleIcon />
                                </dt>
                                <dd className="ml-3 text-base text-gray-600">
                                    <span className="font-semibold text-gray-800">Resultados Comprovados:</span> Foco no desenvolvimento de competências que geram impacto real na sua carreira ou negócio.
                                </dd>
                            </div>
                        </dl>
                        
                        <div className="mt-12 pt-8 border-t">
                             <h3 className="text-2xl font-bold text-gray-900 mb-6">Conheça a Nossa Equipa</h3>
                             <div className="space-y-8 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10">
                                {instructors.map(instructor => (
                                    <div key={instructor.name} className="flex items-center space-x-4">
                                        <img className="w-20 h-20 rounded-full object-cover shadow-md" src={instructor.image} alt={`Foto do formador ${instructor.name}`} />
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-800">{instructor.name}</h4>
                                            <p className="text-blue-600 font-medium">{instructor.title}</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                             <div className="mt-10">
                                <a href="#contacto" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-blue-700 transition-transform hover:scale-105 shadow-lg">
                                    Fale Connosco
                                </a>
                            </div>
                        </div>

                    </div>
                    <div className="mt-10 lg:mt-0 lg:pt-12" aria-hidden="true">
                        <img 
                            className="rounded-lg shadow-xl" 
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80" 
                            alt="Equipa a colaborar num projeto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;