'use client'

import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import emailjs from '@emailjs/browser';

interface FormData {
  from_name: string;
  user_email: string;
  message: string;
  [key: string]: string;
}

type Status = '' | 'sending' | 'success' | 'error';

function ContactPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    from_name: '',
    user_email: '',
    message: ''
  });
  const [status, setStatus] = useState<Status>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      formData,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    )
    .then((response) => {

      setStatus('success');
      setFormData({ from_name: '', user_email: '', message: '' });
      
      setTimeout(() => {
        setStatus('');
      }, 3000);
    })
    .catch((error) => {
      console.log('FAILED...', error);
      setStatus('error');
    });
  };

  return (
    <div className='min-h-screen bg-gray-200 dark:bg-gray-900 px-12 py-4 transition-colors duration-200'>
      <div className='max-w-[1200px] mx-auto'>
        
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className='flex items-center gap-2 mb-8 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 cursor-pointer'
        >
          <span>←</span>
          Back
        </button>

        {/* Header */}
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-3'>
            Get In Touch
          </h1>
          <p className='text-base text-gray-600 dark:text-gray-400'>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-8 max-w-[1000px] mx-auto'>
          
          {/* Contact Information Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-[84px]'>
            
            {/* Email Card */}
            <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm dark:shadow-gray-900/30 text-center transition-colors duration-200'>
              <div className='w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl'>
                📧
              </div>
              <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
                Email
              </h3>
              <a 
                href="mailto:max.bauer.wd@gmail.com" 
                className='text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm break-words transition-colors duration-200'
              >
                max.bauer.wd@gmail.com
              </a>
            </div>

            {/* Phone Card */}
            <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm dark:shadow-gray-900/30 text-center transition-colors duration-200'>
              <div className='w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl'>
                📞
              </div>
              <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2'>
                Phone
              </h3>
              <a 
                href="tel:+15178021485" 
                className='text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm transition-colors duration-200'
              >
                +1 (517) 802-1485
              </a>
            </div>

          </div>

          {/* Contact Form */}
          <div className='bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm dark:shadow-gray-900/30 transition-colors duration-200'>
            <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-2'>
              Send a Message
            </h2>
            <p className='text-gray-600 dark:text-gray-400 text-sm mb-6'>
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit}>
              <div className='mb-4'>
                <label className='block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-300'>
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.from_name}
                  onChange={(e) => setFormData({...formData, from_name: e.target.value})}
                  required
                  className='w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 outline-none transition-all duration-200'
                />
              </div>

              <div className='mb-4'>
                <label className='block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-300'>
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.user_email}
                  onChange={(e) => setFormData({...formData, user_email: e.target.value})}
                  required
                  className='w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 outline-none transition-all duration-200'
                />
              </div>

              <div className='mb-6'>
                <label className='block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-300'>
                  Message
                </label>
                <textarea
                  placeholder="Share your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={5}
                  className='w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 outline-none resize-vertical transition-all duration-200'
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className='w-full px-4 py-3 bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white rounded-md text-base font-medium cursor-pointer disabled:cursor-not-allowed transition-all duration-200'
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div className='mt-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 rounded-md text-sm text-center transition-colors duration-200'>
                  ✓ Message sent successfully!
                </div>
              )}

              {status === 'error' && (
                <div className='mt-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300 rounded-md text-sm text-center transition-colors duration-200'>
                  Failed to send. Please try again.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactPage;