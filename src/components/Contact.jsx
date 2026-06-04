import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateContactForm } from '../store/portfolioSlice';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const dispatch = useDispatch();
  const { contactForm } = useSelector((state) => state.portfolio);

  const contactDetails = [
    {
      icon: <Mail className="text-blue-600 dark:text-sky-400" size={18} />,
      title: 'Email Address',
      value: 'yogeshwarank1969@gmail.com',
      href: 'mailto:yogeshwarank1969@gmail.com',
    },
    {
      icon: <Phone className="text-blue-600 dark:text-sky-400" size={18} />,
      title: 'Phone Number',
      value: '+91 77087 48677',
      href: 'tel:+917708748677',
    },
    {
      icon: <MapPin className="text-blue-600 dark:text-sky-400" size={18} />,
      title: 'Location',
      value: 'Pollachi, Coimbatore - 642006',
      href: null, // No href to keep it unclickable
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateContactForm({ [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      alert('Please fill out all required fields.');
      return;
    }

    // Generate mailto link and redirect instantly
    const mailtoRecipient = 'yogeshwarank1969@gmail.com';
    const mailtoSubject = encodeURIComponent(contactForm.subject || `Inquiry from ${contactForm.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    );
    const mailtoUrl = `mailto:${mailtoRecipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Open user default mail app instantly
    window.location.href = mailtoUrl;

    // Reset contact form fields instantly
    dispatch(
      updateContactForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    );
  };

  return (
    <section id="contact" className="py-20 border-t border-slate-200/40 dark:border-slate-800/80 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-blue-600 dark:text-sky-400 uppercase mb-2">
            <Mail size={14} />
            <span>Contact</span>
          </div>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <div className="h-0.5 w-12 bg-blue-600 dark:bg-sky-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact info */}
          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <h3 className="font-outfit text-xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="font-inter text-slate-700 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Have an exciting project in mind or want to collaborate? Drop me a line! I will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-3.5 flex-1 flex flex-col justify-center pt-4">
              {contactDetails.map((detail, idx) => {
                const isLink = !!detail.href;
                
                if (isLink) {
                  return (
                    <a
                      href={detail.href}
                      key={idx}
                      className="flex items-center gap-3.5 p-4 rounded-xl glass-panel hover:scale-[1.01] transition-transform cursor-pointer"
                    >
                      <div className="p-2 rounded bg-slate-200/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
                        {detail.icon}
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                          {detail.title}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {detail.value}
                        </p>
                      </div>
                    </a>
                  );
                } else {
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3.5 p-4 rounded-xl glass-panel border border-slate-200/60 dark:border-slate-800/80"
                    >
                      <div className="p-2 rounded bg-slate-200/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
                        {detail.icon}
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                          {detail.title}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                }
              })}
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="md:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative">
              
              <h3 className="font-outfit text-xl font-bold text-slate-900 dark:text-white mb-5">
                Quick Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input focus:outline-none text-xs sm:text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={contactForm.email}
                      onChange={handleInputChange}
                      placeholder="your.email@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input focus:outline-none text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject" className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={contactForm.subject || ''}
                    onChange={handleInputChange}
                    placeholder="Regarding..."
                    className="w-full px-3.5 py-2.5 rounded-lg glass-input focus:outline-none text-xs sm:text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    placeholder="Type your message here..."
                    className="w-full px-3.5 py-2.5 rounded-lg glass-input focus:outline-none text-xs sm:text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-1.5 w-full px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white font-inter text-xs sm:text-sm font-semibold transition liquid-button cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
