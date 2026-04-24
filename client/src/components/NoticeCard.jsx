import { Calendar } from 'lucide-react';

const NoticeCard = ({ notice }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
      {notice.image && (
        <div className="w-full h-48 overflow-hidden">
          <img 
            src={notice.image} 
            alt={notice.title} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 line-clamp-2">
          {notice.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-wrap">
          {notice.content}
        </p>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <Calendar className="w-4 h-4 mr-2" />
          {new Date(notice.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </div>
    </div>
  );
};

export default NoticeCard;
