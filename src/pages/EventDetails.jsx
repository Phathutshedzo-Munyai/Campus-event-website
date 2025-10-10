import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Building2, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import FeedbackForm from '../components/FeedbackForm';
import { events as mockEvents } from '../data/mockData';

export default function EventDetails() {
  const { id } = useParams();
  const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]');
  const allEvents = [...mockEvents, ...publicEvents];
  const event = allEvents.find(e => e.id === parseInt(id));
  const [isRSVP, setIsRSVP] = useState(false);

  useEffect(() => {
    const rsvpData = JSON.parse(localStorage.getItem('rsvp') || '{}');
    setIsRSVP(rsvpData[id] || false);
  }, [id]);

  const handleRSVP = () => {
    const rsvpData = JSON.parse(localStorage.getItem('rsvp') || '{}');
    const newStatus = !isRSVP;
    rsvpData[id] = newStatus;
    localStorage.setItem('rsvp', JSON.stringify(rsvpData));
    setIsRSVP(newStatus);

    // Add/remove from userCalendar
    const userCalendar = JSON.parse(localStorage.getItem('userCalendar') || '[]');
    if (newStatus) {
      // Add event to calendar
      if (!userCalendar.find(e => e.id === parseInt(id))) {
        userCalendar.push(event);
        localStorage.setItem('userCalendar', JSON.stringify(userCalendar));
      }
    } else {
      // Remove event from calendar
      const updatedCalendar = userCalendar.filter(e => e.id !== parseInt(id));
      localStorage.setItem('userCalendar', JSON.stringify(updatedCalendar));
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-96">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <span className="px-4 py-2 bg-white text-blue-600 rounded-full text-sm font-semibold shadow-lg">
                {event.category}
              </span>
            </div>
          </div>

          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{event.title}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <Calendar className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Date & Time</p>
                  <p className="text-gray-600">{formatDate(event.date)}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Location</p>
                  <p className="text-gray-600">{event.location}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Building2 className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Organizer</p>
                  <p className="text-gray-600">{event.organizer}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Capacity</p>
                  <p className="text-gray-600">{event.capacity} attendees</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <p className="text-gray-600 leading-relaxed">{event.description}</p>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleRSVP}
                className={`flex-1 py-4 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                  isRSVP
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isRSVP ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>You're Going!</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    <span>RSVP Now</span>
                  </>
                )}
              </button>

              {isRSVP && (
                <button
                  onClick={handleRSVP}
                  className="px-6 py-4 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors flex items-center space-x-2"
                >
                  <XCircle className="w-5 h-5" />
                  <span>Cancel</span>
                </button>
              )}
            </div>

            {isRSVP && (
              <div className="mt-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                <p className="font-medium">You've RSVP'd to this event!</p>
                <p className="text-sm mt-1">We'll send you a reminder before the event starts.</p>
              </div>
            )}
          </div>
        </div>

        <FeedbackForm eventId={event.id} />
      </div>
    </div>
  );
}
