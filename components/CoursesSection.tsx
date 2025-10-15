import React, { useState, useMemo, Fragment } from 'react';

const ClockIcon = () => (
    <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);

const PriceIcon = () => (
    <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l5-5 5 5"></path></svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
);


interface Course {
    title: string;
    description: string;
    image: string;
    duration: string;
    price: string;
    category: string;
    longDescription: string;
    targetAudience: string;
    syllabus: { title: string; topics: string[] }[];
    instructor: { name: string; title: string; image: string; };
}

const allCourses: Course[] = [
    {
        title: "Gestão de Recursos Humanos",
        description: "Domine as técnicas de recrutamento, seleção e gestão de talentos para criar equipas de alta performance.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
        duration: "60 Horas",
        price: "120.000 AOA",
        category: "Gestão e Negócios",
        longDescription: "Este curso abrangente oferece uma imersão completa nos processos modernos de Recursos Humanos. Desde a atração de talentos até à gestão de desempenho e desenvolvimento de carreira, os participantes sairão com as ferramentas necessárias para construir e liderar equipas de sucesso, promovendo uma cultura organizacional positiva e produtiva.",
        targetAudience: "Profissionais de RH, gestores de equipas, empreendedores e estudantes que pretendem seguir carreira na área de gestão de pessoas.",
        syllabus: [
            { title: "Módulo 1: Recrutamento e Seleção", topics: ["Técnicas de sourcing", "Entrevistas por competências", "Onboarding eficaz"] },
            { title: "Módulo 2: Gestão de Desempenho", topics: ["Definição de OKRs e KPIs", "Feedback contínuo", "Avaliação 360 graus"] },
            { title: "Módulo 3: Legislação Laboral Angolana", topics: ["Contratos de trabalho", "Direitos e deveres", "Cessação de contrato"] },
        ],
        instructor: { 
            name: "João Silva", 
            title: "Especialista em RH", 
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80"
        },
    },
    {
        title: "Contabilidade e Finanças para PMEs",
        description: "Entenda os princípios da contabilidade e finanças para tomar decisões estratégicas e garantir a saúde do seu negócio.",
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
        duration: "50 Horas",
        price: "110.000 AOA",
        category: "Gestão e Negócios",
        longDescription: "Desmistifique o mundo financeiro e aprenda a interpretar demonstrações financeiras, a criar orçamentos e a analisar a viabilidade de investimentos. Este curso prático foi desenhado para não-especialistas, capacitando gestores e empreendedores a dialogar com contabilistas e a tomar decisões financeiras com confiança.",
        targetAudience: "Empreendedores, gestores de pequenas e médias empresas, e profissionais de áreas não-financeiras que necessitam de conhecimentos sólidos em finanças.",
        syllabus: [
            { title: "Módulo 1: Fundamentos de Contabilidade", topics: ["Balanço e Demonstração de Resultados", "Fluxo de Caixa", "Princípios contabilísticos"] },
            { title: "Módulo 2: Análise Financeira", topics: ["Rácios de liquidez e rentabilidade", "Ponto de equilíbrio", "Análise de investimentos"] },
            { title: "Módulo 3: Planeamento e Orçamentação", topics: ["Orçamento de tesouraria", "Controlo orçamental", "Fontes de financiamento"] },
        ],
        instructor: { 
            name: "Maria Costa", 
            title: "Consultora Financeira", 
            image: "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
        },
    },
    {
        title: "Marketing Digital e Redes Sociais",
        description: "Aprenda a criar campanhas de marketing digital eficazes e a gerir redes sociais para alavancar negócios.",
        image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
        duration: "45 Horas",
        price: "95.000 AOA",
        category: "Gestão e Negócios",
        longDescription: "Mergulhe no universo do marketing digital. Este curso aborda desde a criação de conteúdo estratégico e otimização para motores de busca (SEO) até à gestão de campanhas de anúncios em plataformas como Google Ads e Facebook Ads. Aprenda a analisar métricas e a construir uma presença online sólida para a sua marca.",
        targetAudience: "Empreendedores, estudantes de comunicação, profissionais de marketing e qualquer pessoa que queira promover produtos ou serviços online.",
        syllabus: [
            { title: "Módulo 1: Estratégia de Conteúdo", topics: ["Definição de persona", "Jornada do cliente", "Funil de vendas"] },
            { title: "Módulo 2: Gestão de Redes Sociais", topics: ["Planeamento de publicações", "Interação com a comunidade", "Análise de métricas"] },
            { title: "Módulo 3: Tráfego Pago", topics: ["Campanhas no Facebook e Instagram Ads", "Introdução ao Google Ads", "Remarketing"] },
        ],
        instructor: { 
            name: "Ana Pereira", 
            title: "Especialista em Marketing Digital", 
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80" 
        },
    },
    {
        title: "Análise de Dados com Power BI",
        description: "Transforme dados brutos em insights poderosos e crie dashboards interativos para suportar a tomada de decisão.",
        image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        duration: "40 Horas",
        price: "130.000 AOA",
        category: "Tecnologia e Inovação",
        longDescription: "Neste curso, irá aprender a conectar-se a várias fontes de dados, a modelar e a transformar esses dados com o Power Query, a criar cálculos com DAX e a construir relatórios e dashboards visualmente apelativos. Capacite-se para extrair inteligência de negócio dos seus dados.",
        targetAudience: "Analistas de dados, gestores, profissionais de finanças, marketing e qualquer pessoa que trabalhe com grandes volumes de informação.",
        syllabus: [
            { title: "Módulo 1: Introdução ao Power BI", topics: ["Ecossistema Power BI", "Conexão a fontes de dados", "Editor Power Query"] },
            { title: "Módulo 2: Modelação de Dados", topics: ["Relacionamentos entre tabelas", "Introdução à linguagem DAX", "Criação de medidas"] },
            { title: "Módulo 3: Visualização de Dados", topics: ["Criação de gráficos e relatórios", "Publicação no Power BI Service", "Dashboards interativos"] },
        ],
        instructor: { 
            name: "Carlos Santos", 
            title: "Especialista em Business Intelligence", 
            image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=871&q=80" 
        },
    },
     {
        title: "Gestão de Projetos Ágeis com Scrum",
        description: "Domine a metodologia Scrum para gerir projetos complexos, otimizar a entrega de valor e aumentar a produtividade da sua equipa.",
        image: "https://images.unsplash.com/photo-1600880292210-85938c1b3f19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        duration: "40 Horas",
        price: "115.000 AOA",
        category: "Tecnologia e Inovação",
        longDescription: "Aprenda os papéis, eventos e artefactos do framework Scrum. Este curso prático prepara-o para atuar como Scrum Master ou Product Owner, focando na gestão do backlog, planeamento de sprints e facilitação de cerimónias ágeis para entregar projetos de sucesso.",
        targetAudience: "Gestores de projeto, programadores, líderes de equipa e profissionais que procuram implementar metodologias ágeis.",
        syllabus: [
            { title: "Módulo 1: Fundamentos do Agile e Scrum", topics: ["Manifesto Ágil", "Valores e Pilares do Scrum", "Visão geral do framework"] },
            { title: "Módulo 2: Papéis e Responsabilidades", topics: ["Product Owner", "Scrum Master", "Equipa de Desenvolvimento"] },
            { title: "Módulo 3: Eventos e Artefactos", topics: ["Sprint Planning", "Daily Scrum", "Sprint Review", "Product Backlog"] },
        ],
        instructor: { 
            name: "Rui Almeida", 
            title: "Certified Scrum Master", 
            image: "https://images.unsplash.com/photo-1627541593554-1718043684a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80" 
        },
    },
    {
        title: "Programação para Não Programadores",
        description: "Desmistifique o mundo da programação e aprenda lógica e fundamentos para criar as suas primeiras aplicações.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        duration: "35 Horas",
        price: "85.000 AOA",
        category: "Tecnologia e Inovação",
        longDescription: "Este curso é a porta de entrada para o pensamento computacional. Sem pré-requisitos, aprenderá os conceitos universais da programação, como variáveis, loops e condicionais, utilizando uma linguagem de fácil aprendizagem como Python, para automatizar tarefas e resolver problemas lógicos.",
        targetAudience: "Curiosos, gestores que lideram equipas de tecnologia, profissionais de outras áreas que queiram automatizar tarefas e todos que desejam iniciar na programação.",
        syllabus: [
            { title: "Módulo 1: Lógica de Programação", topics: ["Algoritmos e pseudocódigo", "Fluxogramas", "Resolução de problemas"] },
            { title: "Módulo 2: Fundamentos de Python", topics: ["Variáveis e tipos de dados", "Estruturas de controlo (if/else)", "Loops (for/while)"] },
            { title: "Módulo 3: Projeto Prático", topics: ["Criação de um pequeno script", "Manipulação de texto", "Automação de tarefas simples"] },
        ],
        instructor: { 
            name: "Carlos Santos", 
            title: "Especialista em Business Intelligence", 
            image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=871&q=80" 
        },
    },
    {
        title: "Inteligência Emocional e Comunicação",
        description: "Desenvolva a sua autoconsciência e aprenda a comunicar de forma mais eficaz e empática no ambiente de trabalho.",
        image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        duration: "25 Horas",
        price: "70.000 AOA",
        category: "Desenvolvimento Pessoal",
        longDescription: "Fortaleça as suas competências interpessoais através do autoconhecimento e da gestão das emoções. Este curso aborda técnicas de comunicação assertiva, escuta ativa e empatia, essenciais para a resolução de conflitos e para a construção de relações profissionais mais fortes e produtivas.",
        targetAudience: "Líderes, membros de equipas, profissionais de atendimento ao cliente e todos que desejam melhorar as suas competências de comunicação e relacionamento.",
        syllabus: [
            { title: "Módulo 1: Autoconhecimento", topics: ["Identificação de emoções", "Gestão de stress", "Autoconfiança"] },
            { title: "Módulo 2: Empatia e Relações Sociais", topics: ["Escuta ativa", "Comunicação não-verbal", "Networking eficaz"] },
            { title: "Módulo 3: Comunicação Assertiva", topics: ["Dar e receber feedback", "Negociação e resolução de conflitos", "Apresentações de impacto"] },
        ],
        instructor: { 
            name: "Sofia Mendes", 
            title: "Psicóloga Organizacional", 
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=388&q=80"
        },
    },
    {
        title: "Liderança e Gestão de Equipas",
        description: "Aprenda a motivar, delegar e liderar equipas para o sucesso, desenvolvendo um estilo de liderança autêntico e eficaz.",
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        duration: "30 Horas",
        price: "80.000 AOA",
        category: "Desenvolvimento Pessoal",
        longDescription: "Descubra o seu potencial como líder. Este curso foca-se no desenvolvimento de competências essenciais para a liderança moderna: desde a definição de visão e metas, passando pela motivação e desenvolvimento de talentos, até à gestão da mudança e à criação de uma cultura de alta performance.",
        targetAudience: "Gestores recém-promovidos, líderes de equipa experientes, supervisores e profissionais que aspiram a cargos de liderança.",
        syllabus: [
            { title: "Módulo 1: O Papel do Líder", topics: ["Estilos de liderança", "Liderança situacional", "Visão e estratégia"] },
            { title: "Módulo 2: Gestão de Pessoas", topics: ["Motivação e engagement", "Delegação eficaz", "Desenvolvimento de talentos"] },
            { title: "Módulo 3: Liderança e Mudança", topics: ["Gestão de conflitos", "Comunicação em equipa", "Liderar em tempos de incerteza"] },
        ],
        instructor: { 
            name: "João Silva", 
            title: "Especialista em RH", 
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80" 
        },
    },
     {
        title: "Design Gráfico para Redes Sociais",
        description: "Crie visuais impactantes para as suas redes sociais utilizando ferramentas como o Canva, mesmo sem experiência prévia em design.",
        image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
        duration: "20 Horas",
        price: "65.000 AOA",
        category: "Design e Criatividade",
        longDescription: "Aprenda a criar designs profissionais para as suas redes sociais de forma rápida e intuitiva. Este curso prático foca-se no uso da ferramenta Canva para desenvolver uma identidade visual consistente, criar posts, stories, reels e outros formatos que captam a atenção e geram engagement.",
        targetAudience: "Gestores de redes sociais, empreendedores, assistentes de marketing e qualquer pessoa que precise de criar conteúdo visual atrativo sem ser designer.",
        syllabus: [
            { title: "Módulo 1: Princípios de Design", topics: ["Teoria da cor", "Tipografia", "Composição e hierarquia visual"] },
            { title: "Módulo 2: Dominando o Canva", topics: ["Interface e ferramentas", "Templates e elementos", "Identidade visual da marca"] },
            { title: "Módulo 3: Criação para Plataformas", topics: ["Formatos para Instagram (Feed, Stories, Reels)", "Designs para Facebook e LinkedIn", "Animações simples"] },
        ],
        instructor: { 
            name: "Ana Pereira", 
            title: "Especialista em Marketing Digital", 
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80"
        },
    },
];

interface CourseCardProps extends Omit<Course, 'longDescription' | 'targetAudience' | 'syllabus' | 'instructor' | 'category'> {
    onSaberMais: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ title, description, image, duration, price, onSaberMais }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
        <div className="relative">
            <img src={image} alt={title} className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300"></div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm flex-grow mb-4">{description}</p>
            <div className="flex justify-between items-center text-sm text-gray-800 border-t pt-4">
                 <span className="flex items-center"><ClockIcon /> {duration}</span>
                 <span className="flex items-center font-semibold"><PriceIcon /> {price}</span>
            </div>
            <button onClick={onSaberMais} className="mt-6 w-full bg-blue-500 text-white font-semibold py-2 rounded-md hover:bg-blue-600 transition-colors duration-300">
                Saber Mais
            </button>
        </div>
    </div>
);


const CourseModal: React.FC<{ course: Course; onClose: () => void }> = ({ course, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4 transition-opacity" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-2xl font-bold text-gray-800">{course.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon/></button>
                </div>
                
                <div className="overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src={course.image} alt={course.title} className="w-full h-64 object-cover rounded-md mb-4"/>
                            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                <img className="w-16 h-16 rounded-full object-cover" src={course.instructor.image} alt={course.instructor.name} />
                                <div>
                                    <h4 className="font-bold text-gray-800">{course.instructor.name}</h4>
                                    <p className="text-sm text-blue-600">{course.instructor.title}</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-gray-800 mb-2">Sobre o Curso</h3>
                            <p className="text-gray-600 mb-4">{course.longDescription}</p>
                            
                             <h3 className="font-bold text-lg text-gray-800 mb-2">Público-Alvo</h3>
                            <p className="text-gray-600 mb-4">{course.targetAudience}</p>
                            
                            <div className="flex justify-between items-center text-gray-800 bg-blue-50 p-3 rounded-md">
                                 <span className="flex items-center font-medium"><ClockIcon /> {course.duration}</span>
                                 <span className="flex items-center font-bold text-lg text-blue-600"><PriceIcon /> {course.price}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-6">
                        <h3 className="font-bold text-lg text-gray-800 mb-3">Plano Curricular</h3>
                        <div className="space-y-4">
                        {course.syllabus.map((module, index) =>(
                            <div key={index} className="bg-stone-50 p-4 rounded-md">
                                <h4 className="font-semibold text-gray-700">{module.title}</h4>
                                <ul className="list-disc list-inside mt-2 text-sm text-gray-600 space-y-1">
                                    {module.topics.map((topic, i) => <li key={i}>{topic}</li>)}
                                </ul>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-gray-50 border-t flex justify-end">
                    <button onClick={onClose} className="mr-3 bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-md hover:bg-gray-300 transition-colors">Fechar</button>
                    <a href="#contacto" onClick={onClose} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">Inscreva-se Agora</a>
                </div>
            </div>
        </div>
    );
};


const CoursesSection: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

    const categories = ['Todos', ...Array.from(new Set(allCourses.map(c => c.category)))];
    
    const filteredCourses = useMemo(() => {
        if (activeCategory === 'Todos') {
            return allCourses;
        }
        return allCourses.filter(course => course.category === activeCategory);
    }, [activeCategory]);

    return (
        <section id="cursos" className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Nossos Cursos</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
                        Formação para o seu sucesso
                    </p>
                </div>
                
                <div className="flex justify-center flex-wrap gap-2 mb-12">
                    {categories.map(category => (
                         <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 text-sm font-medium rounded-full shadow-sm transition-colors duration-300
                                ${activeCategory === category 
                                    ? 'bg-blue-600 text-white' 
                                    : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                         >
                             {category}
                         </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredCourses.map((course, index) => (
                         <div key={index} className="transition-opacity duration-500 ease-in-out">
                            <CourseCard {...course} onSaberMais={() => setSelectedCourse(course)} />
                        </div>
                    ))}
                </div>
            </div>
            
            {selectedCourse && (
                <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
            )}
        </section>
    );
};

export default CoursesSection;