import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import EventForm from '../components/EventForm';
import { events as mockEvents } from '../data/mockData';

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
    if (userEvents.length === 0) {
      const defaultEvents = mockEvents.slice(0, 2);
      localStorage.setItem('userEvents', JSON.stringify(defaultEvents));
      setEvents(defaultEvents);
    } else {
      setEvents(userEvents);
    }
  }, [navigate]);

  const handleCreateEvent = (formData) => {
    const newEvent = {
      ...formData,
      id: Date.now(),
      organizer: JSON.parse(localStorage.getItem('user')).name,
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem('userEvents', JSON.stringify(updatedEvents));
    setShowForm(false);

    alert('Event created successfully! It will be visible after admin approval.');
  };

  const handleUpdateEvent = (formData) => {
    const updatedEvents = events.map(event =>
      event.id === editingEvent.id ? { ...event, ...formData } : event
    );
    setEvents(updatedEvents);
    localStorage.setItem('userEvents', JSON.stringify(updatedEvents));
    setEditingEvent(null);

    alert('Event updated successfully!');
  };

  const handleDeleteEvent = (id) => {
    if (confirm('Are you sure you want to delete this event?')) {
      const updatedEvents = events.filter(event => event.id !== id);
      setEvents(updatedEvents);
      localStorage.setItem('userEvents', JSON.stringify(updatedEvents));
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Event Dashboard</h1>
          <p className="text-gray-600">Manage your campus events</p>
        </div>

        {!showForm && !editingEvent && user && user.role === 'admin' && (
          <button
            onClick={() => setShowForm(true)}
            className="mb-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Event</span>
          </button>
        )}

        {(showForm || editingEvent) && user && user.role === 'admin' && (
          <div className="mb-8">
            <EventForm
              onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent}
              initialData={editingEvent}
              onCancel={() => {
                setShowForm(false);
                setEditingEvent(null);
              }}
            />
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">Your Events ({events.length})</h2>
          </div>

          {events.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {events.map(event => (
                <div key={event.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1 mb-4 md:mb-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
                          {event.category}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2 line-clamp-2">{event.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center">
                          <span className="mr-1">📍</span>
                          {event.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingEvent(event)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Event"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(event.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Event"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-gray-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">No events yet</p>
              <p>Create your first event to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
