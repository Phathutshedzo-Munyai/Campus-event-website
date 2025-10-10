import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Calendar, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import { events as mockEvents } from '../data/mockData';

export default function AdminPanel() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
    const allEvents = [...mockEvents, ...userEvents];
    setEvents(allEvents);
  }, [navigate]);

  const handleApprove = (id) => {
    const eventToApprove = events.find(e => e.id === id);
    if (eventToApprove) {
      const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]');
      if (!publicEvents.find(e => e.id === id)) {
        publicEvents.push(eventToApprove);
        localStorage.setItem('publicEvents', JSON.stringify(publicEvents));
      }
      alert(`Event "${eventToApprove.title}" has been approved and is now visible to all users.`);
      console.log('Approved event:', id);
    }
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this event?')) {
      const updatedEvents = events.filter(event => event.id !== id);
      setEvents(updatedEvents);

      const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
      const updatedUserEvents = userEvents.filter(event => event.id !== id);
      localStorage.setItem('userEvents', JSON.stringify(updatedUserEvents));

      const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]');
      const updatedPublicEvents = publicEvents.filter(event => event.id !== id);
      localStorage.setItem('publicEvents', JSON.stringify(updatedPublicEvents));

      // Add to deletedEvents for sync
      const deletedEvents = JSON.parse(localStorage.getItem('deletedEvents') || '[]');
      const eventToDelete = events.find(event => event.id === id);
      if (eventToDelete && !deletedEvents.find(e => e.id === id)) {
        deletedEvents.push(eventToDelete);
        localStorage.setItem('deletedEvents', JSON.stringify(deletedEvents));
      }

      alert('Event has been deleted successfully.');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Cultural: 'bg-purple-100 text-purple-800',
      Academic: 'bg-blue-100 text-blue-800',
      Sports: 'bg-green-100 text-green-800',
      Career: 'bg-orange-100 text-orange-800',
      Social: 'bg-pink-100 text-pink-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600">Review and manage all campus events</p>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">All Events ({events.length})</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Organizer
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {events.map(event => (
                  <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-gray-900">{event.title}</div>
                        <div className="text-sm text-gray-500 line-clamp-1">{event.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(event.category)}`}>
                        {event.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(event.date)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {event.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {event.organizer}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center space-x-2">
                        <button
                          onClick={() => handleApprove(event.id)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Approve Event"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Event"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Total Events</h3>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{events.length}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Upcoming</h3>
              <Calendar className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {events.filter(e => new Date(e.date) >= new Date()).length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Categories</h3>
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                5
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
