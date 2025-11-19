import React, { useState, FormEvent, MouseEvent } from 'react';
import emailjs from '@emailjs/browser';
import Image from 'next/image';

interface FormData {
  from_name: string;
  user_email: string;
  message: string;
  [key: string]: string;
}

type Status = '' | 'sending' | 'success' | 'error';

function AccessRequest() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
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
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setFormData({ from_name: '', user_email: '', message: '' });

        setTimeout(() => {
          setIsOpen(false);
          setStatus('');
        }, 2000);
      })
      .catch((error) => {
        console.log('FAILED...', error);
        setStatus('error');
      });
  };

  const closeModal = () => {
    setIsOpen(false);
    setStatus('');
  };

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <>
      
      <button
        onClick={() => setIsOpen(true)}
        className="relative w-full flex items-center justify-center space-x-2 text-base px-4 py-2 h-[42px] rounded-md border border-gray-700 bg-gray-800 hover:bg-gray-750 text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Image src='/Spotify_Primary_Logo_RGB_Green.png' alt='' height={35} width={35} />
        <span className="truncate">
          Request Spotify access for full features
        </span>
      </button>

      {isOpen && (
        <div
          onClick={handleOverlayClick}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] animate-fade-in"
        >
          <div className="bg-gray-900 rounded-xl p-8 w-[90%] max-w-[500px] relative shadow-2xl animate-slide-in">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-transparent border-none text-2xl cursor-pointer text-gray-400 hover:text-gray-200 leading-none p-1"
            >
              ×
            </button>

            <h2 className="m-0 mb-2 text-2xl font-semibold text-white">
              ReGroove is still in developer mode. 
            </h2>
            <p className="m-0 mb-6 text-gray-400 text-md">
              {`As per Spotify guidelines, the number of Spotify accounts that can access the app directly is initially limited. However, if you enjoy the app and would like to use its full features,
               I would be happy to add you to the list of authenticated users. Fill out this form with your name and email and I will go ahead and add you and send you a confimation email. You'll be able to log in directly after that. `}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-1.5 text-sm font-medium text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.from_name}
                  onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-md text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block mb-1.5 text-sm font-medium text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.user_email}
                  onChange={(e) => setFormData({ ...formData, user_email: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-md text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-blue-500"
                />
              </div>

              <div className="mb-6">
                <label className="block mb-1.5 text-sm font-medium text-gray-300">
                  Message
                </label>
                <textarea
                  placeholder="Additional message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-3 py-2.5 bg-gray-800 border border-gray-700 rounded-md text-sm text-white placeholder-gray-500 outline-none transition-colors resize-y font-inherit focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full py-3 text-white border-none rounded-md text-base font-medium transition-colors ${status === 'sending'
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                  }`}
              >
                {status === 'sending' ? 'Sending...' : 'Send Request'}
              </button>

              {status === 'success' && (
                <div className="mt-4 p-3 bg-green-900/50 text-green-400 rounded-md text-sm text-center">
                  ✓ Request sent Successfully!
                </div>
              )}

              {status === 'error' && (
                <div className="mt-4 p-3 bg-red-900/50 text-red-400 rounded-md text-sm text-center">
                  Failed to send. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes slide-in {
            from {
              transform: translateY(-20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          .animate-fade-in {
            animation: fade-in 0.2s ease-in;
          }
          
          .animate-slide-in {
            animation: slide-in 0.3s ease-out;
          }
        `}
      </style>
    </>
  );
}

export default AccessRequest;