import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import contactService from '../services/contactService';
import { Mail, MessageSquare, Loader2, Send } from 'lucide-react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setFeedback({ type: 'error', text: 'Name, email, and message are required.' });
      return;
    }

    setLoading(true);
    setFeedback({ type: '', text: '' });

    try {
      const response = await contactService.submitContact({
        name,
        email,
        subject: subject || 'General Inquiry',
        message,
      });

      if (response.success) {
        setFeedback({
          type: 'success',
          text: response.message || 'Message sent! We will contact you soon.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to send message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-darkBg min-h-screen flex flex-col justify-between">
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-white tracking-wider">
              Get in <br />
              <span className="text-primaryRed">Touch</span>
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              Have questions about team registration, combat safety guidelines, or regional venue details? Send us a transmission. Our coordination officers are online.
            </p>
          </div>

          <div className="space-y-6 text-xs font-mono">
            <div className="flex items-center space-x-3 text-gray-400">
              <Mail className="h-5 w-5 text-primaryRed" />
              <span>support@botleague.in</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <MessageSquare className="h-5 w-5 text-primaryRed" />
              <span>Discord: #botleague-help</span>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-darkCard border border-darkBorder hover:border-primaryRed/30 p-8 rounded-lg shadow-neonRed transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3 mb-6">
                Transmit Message
              </h3>

              {feedback.text && (
                <div
                  className={`p-3 rounded text-xs font-semibold ${
                    feedback.type === 'success'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sanuj Yadav"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="pilot@botleague.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="e.g. Weight limit inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Message *
                </label>
                <textarea
                  required
                  placeholder="Draft your query here..."
                  rows="5"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-black border border-darkBorder focus:border-primaryRed text-white px-3 py-2.5 text-xs rounded outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-primaryRed hover:bg-secondaryRed text-white px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-neonRed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
