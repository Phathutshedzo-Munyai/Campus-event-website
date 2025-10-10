import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import EventCard from '../components/EventCard';
import CalendarView from '../components/CalendarView';
import { events as mockEvents } from '../data/mockData';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  useEffect(() => {
    const loadEvents = () => {
      const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]');
      const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
      const deletedEvents = JSON.parse(localStorage.getItem('deletedEvents') || '[]');
      const deletedIds = deletedEvents.map(e => e.id);

      const filteredMockEvents = mockEvents.filter(event => !deletedIds.includes(event.id));
      const filteredPublicEvents = publicEvents.filter(event => !deletedIds.includes(event.id));
      const filteredUserEvents = userEvents.filter(event => !deletedIds.includes(event.id));

      const allEvents = [...filteredMockEvents, ...filteredPublicEvents, ...filteredUserEvents];
      setEvents(allEvents);
      setFilteredEvents(allEvents);
    };

    loadEvents();

    // Listen for storage changes (for sync across tabs)
    window.addEventListener('storage', loadEvents);
    return () => window.removeEventListener('storage', loadEvents);
  }, []);
  const [showCalendar, setShowCalendar] = useState(false);
  const [isPersonalCalendar, setIsPersonalCalendar] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleEdit = (event) => {
    // For simplicity, navigate to AdminPanel and set editing event
    localStorage.setItem('editingEvent', JSON.stringify(event));
    navigate('/admin');
  };

  const handleDelete = (eventId) => {
    if (confirm('Are you sure you want to delete this event?')) {
      // Add to deletedEvents
      const deletedEvents = JSON.parse(localStorage.getItem('deletedEvents') || '[]');
      const eventToDelete = events.find(e => e.id === eventId);
      if (eventToDelete && !deletedEvents.find(e => e.id === eventId)) {
        deletedEvents.push(eventToDelete);
        localStorage.setItem('deletedEvents', JSON.stringify(deletedEvents));
      }

      // Remove from publicEvents and userEvents
      const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]');
      const updatedPublicEvents = publicEvents.filter(event => event.id !== eventId);
      localStorage.setItem('publicEvents', JSON.stringify(updatedPublicEvents));

      const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
      const updatedUserEvents = userEvents.filter(event => event.id !== eventId);
      localStorage.setItem('userEvents', JSON.stringify(updatedUserEvents));

      // Update state
      const updatedEvents = events.filter(event => event.id !== eventId);
      setEvents(updatedEvents);
      setFilteredEvents(updatedEvents.filter(event =>
        event.title.toLowerCase().includes('') // or current search
      ));
    }
  };

  const handleSearch = (searchTerm) => {
    const filtered = events.filter(event =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEvents(filtered);
  };

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(event => event.category === category);
      setFilteredEvents(filtered);
    }
  };

  const handleDateSelect = (date) => {
    const filtered = events.filter(event => event.date === date);
    setFilteredEvents(filtered);
    setShowCalendar(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Campus Events
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Stay connected with exciting events happening around campus. From cultural festivals to academic seminars, find everything in one place.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onSearch={handleSearch} onCategoryChange={handleCategoryChange} />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Upcoming Events ({filteredEvents.length})
          </h2>
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="bg-white px-4 py-2 rounded-lg shadow hover:shadow-md transition-shadow text-blue-600 font-medium"
          >
            {showCalendar ? 'Hide Calendar' : 'Show Calendar'}
          </button>
        </div>

        {showCalendar && (
          <div className="mb-8">
            <CalendarView events={events} onDateSelect={handleDateSelect} />
          </div>
        )}

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Events Found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* About Us Section */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About Us</h2>
          <p className="text-gray-600 mb-6">We are dedicated to bringing the campus community together through exciting events and activities.</p>
          <p className="text-gray-600">For more information, find the admin at admin@campus.edu, contact (123) 456-7890, and Administration Building.</p>
        </div>
      </div>
    </div>
  );
}
