import React, { useState } from 'react';

const AddressIcon = () => (
    <svg className="w-6 h-6 mr-3 text-blue-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const PhoneIcon = () => (
    <svg className="w-6 h-6 mr-3 text-blue-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.25-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.441c-3.171 0-3.543.012-4.78.069-2.76.128-3.922 1.286-4.05 4.05-.057 1.237-.068 1.606-.068 4.78s.011 3.543.068 4.78c.128 2.76 1.29 3.922 4.05 4.05 1.237.057 1.606.068 4.78.068s3.543-.011 4.78-.068c2.76-.128 3.922-1.29 4.05-4.05.057-1.237.068-1.606.068-4.78s-.011-3.543-.068-4.78c-.128-2.76-1.29-3.922-4.05-4.05-1.237-.057-1.606-.068-4.78-.068zm0 5.838a5.534 5.534 0 100 11.068 5.534 5.534 0 000-11.068zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
    </svg>
);

const FacebookIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
);

const Footer: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formStatus, setFormStatus] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validateForm = (): boolean => {
        const newErrors: { [key: string]: string } = {};
        
        if (!formData.name.trim()) newErrors.name = 'O nome completo é obrigatório.';
        if (!formData.email.trim()) {
            newErrors.email = 'O email é obrigatório.';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Por favor, insira um formato de email válido.';
        }
        if (!formData.message.trim()) newErrors.message = 'A mensagem é obrigatória.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormStatus(null);

        if (!validateForm()) {
            setFormStatus({ message: 'Por favor, corrija os erros indicados.', type: 'error' });
            return;
        }
        
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setFormStatus({ message: 'Mensagem enviada com sucesso! Entraremos em contacto em breve.', type: 'success' });
            setFormData({ name: '', email: '', subject: '', message: '' });
            setErrors({});
        }, 1500);
    };

    return (
        <footer id="contacto" className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">Fale Connosco</h3>
                        <p className="text-gray-300 mb-6">Tem alguma questão? Preencha o formulário e a nossa equipa responderá.</p>
                        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                            <div>
                                <label htmlFor="name" className="sr-only">Nome Completo</label>
                                <input type="text" name="name" id="name" required value={formData.name} onChange={handleInputChange} className={`w-full bg-gray-700 border rounded-md px-4 py-2 text-white focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.name ? 'border-red-500' : 'border-gray-600'}`} placeholder="Nome Completo" />
                                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">Email</label>
                                <input type="email" name="email" id="email" required value={formData.email} onChange={handleInputChange} className={`w-full bg-gray-700 border rounded-md px-4 py-2 text-white focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.email ? 'border-red-500' : 'border-gray-600'}`} placeholder="O seu melhor email" />
                                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                            </div>
                             <div>
                                <label htmlFor="subject" className="sr-only">Assunto</label>
                                <input type="text" name="subject" id="subject" value={formData.subject} onChange={handleInputChange} className="w-full bg-gray-700 border-gray-600 rounded-md px-4 py-2 text-white focus:ring-blue-500 focus:border-blue-500" placeholder="Assunto" />
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">Mensagem</label>
                                <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleInputChange} className={`w-full bg-gray-700 border rounded-md px-4 py-2 text-white focus:ring-blue-500 focus:border-blue-500 transition-colors ${errors.message ? 'border-red-500' : 'border-gray-600'}`} placeholder="A sua mensagem..."></textarea>
                                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                            </div>
                            <div>
                                <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300 disabled:bg-blue-400 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'A Enviar...' : 'Enviar Mensagem'}
                                </button>
                            </div>
                            {formStatus && (
                                <p className={`text-center text-sm font-medium ${formStatus.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                                    {formStatus.message}
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-12">
                         <div>
                            <h3 className="text-lg font-semibold text-blue-300 mb-4">Localização</h3>
                            <div className="flex items-start">
                                <AddressIcon />
                                <p className="text-gray-300">
                                    Maculusso, Rua Major Marcelino Dias, Casa n°80, frente à Igreja Sagrada Família
                                </p>
                            </div>
                        </div>
                         <div>
                            <h3 className="text-lg font-semibold text-blue-300 mb-4">Contactos</h3>
                            <div className="flex items-center">
                                <PhoneIcon />
                                <div className="text-gray-300">
                                    <p>+244 958 709 847</p>
                                    <p>+244 940 951 579</p>
                                </div>
                            </div>
                        </div>
                         <div>
                            <h3 className="text-lg font-semibold text-blue-300 mb-4">Siga-nos</h3>
                            <div className="flex space-x-6">
                                <a href="https://www.instagram.com/gestforma_academy/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                                    <span className="sr-only">Instagram</span>
                                    <InstagramIcon />
                                </a>
                                <a href="https://www.facebook.com/academiagesforma/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                                    <span className="sr-only">Facebook</span>
                                    <FacebookIcon />
                                </a>
                            </div>
                            <p className="text-gray-400 mt-4 tracking-wider">GESTFORMA ACADEMY</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Gestforma Academy. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;