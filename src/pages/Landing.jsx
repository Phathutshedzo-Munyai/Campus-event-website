import { Link } from 'react-router-dom';
import { CalendarDays, Search, Megaphone } from 'lucide-react';
import Navbar from '../components/Navbar';

const features = [
  {
    icon: Search,
    title: 'Discover events',
    text: 'Browse talks, sports, societies and social events happening around campus.',
  },
  {
    icon: CalendarDays,
    title: 'Never miss out',
    text: 'RSVP in one click and keep track of everything in your personal calendar.',
  },
  {
    icon: Megaphone,
    title: 'Host your own',
    text: 'Organisers can create events, share the details and see who is coming.',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Welcome section */}
      <header
        className="relative bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg)' }}
      >
        <div className="absolute inset-0 bg-blue-900/70" />
        <div className="relative max-w-4xl mx-auto px-4 py-24 md:py-32 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Welcome to UWC Campus Events</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Everything happening on campus, in one place. Find events, RSVP and connect with
            the UWC community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Get started
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition"
            >
              Log in
            </Link>
          </div>
        </div>
      </header>

      {/* What you can do */}
      <section className="max-w-6xl mx-auto px-4 py-16 w-full">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">What you can do</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-white rounded-xl shadow-md p-8 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
              <p className="text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-blue-600 text-white text-center px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to see what's on?</h2>
        <p className="text-blue-100 mb-8">Sign up with your UWC email to get started.</p>
        <Link
          to="/signup"
          className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition"
        >
          Create your account
        </Link>
      </section>

      <footer className="mt-auto bg-gray-800 text-gray-400 text-center text-sm py-6">
        © {new Date().getFullYear()} UWC Campus Events
      </footer>
    </div>
  );
}
