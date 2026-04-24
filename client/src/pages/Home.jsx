import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';
import NoticeCard from '../components/NoticeCard';

const Home = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/notices');
        setNotices(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching notices', error);
        setLoading(false);
      }
    };

    fetchNotices();
    // Poll every 10 seconds for real-time feel
    const interval = setInterval(fetchNotices, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredNotices = Array.isArray(notices) ? notices.filter(notice => 
    notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notice.content.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Latest Announcements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Stay updated with the latest news and notices.</p>
        </div>
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search notices..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredNotices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNotices.map((notice) => (
            <NoticeCard key={notice._id} notice={notice} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-xl text-gray-500 dark:text-gray-400">No notices found.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
