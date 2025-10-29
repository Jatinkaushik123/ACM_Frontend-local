import '../../styles/template.css';
import { useNavigate } from 'react-router-dom';

export default function BlogHome() {
  const navigate = useNavigate();

  const handleBlogClick = () => {
    navigate('/https://medium.com/@acm_63296');
  };
    return (
      <div className="py-16 bg-white">
        <div className=" flex justify-center w-full">
          <h2 className="blog-title mt-0">Student Tech Hub</h2>
        </div>
        <div className="flex justify-center items-center w-full py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl px-4">
            <div 
              onClick={handleBlogClick}
              className="min-h-[280px] max-w-sm mx-auto w-full bg-white rounded-lg border-b-4 border-blue-900 shadow-lg flex flex-col justify-between p-6 text-center transition-transform duration-300 hover:scale-105 amlr cursor-pointer"
            >
              <p className="text-sm font-medium text-gray-600 mb-3">
                By Shrey Jaiswal
              </p>
              <h3 className="font-bold text-lg mb-3 leading-tight">
                Your Complete Guide to Open Source: From Origins to Epic
                Collaborations
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex-grow">
                Open source empowers collaboration, innovation, community,
                history, tools, and growth.
              </p>
              <hr className="w-full border-gray-200 mb-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">4 min read</p>
              </div>
            </div>

            <div 
              onClick={handleBlogClick}
              className="min-h-[280px] max-w-sm mx-auto w-full bg-white rounded-lg border-b-4 border-blue-900 shadow-lg flex flex-col justify-between p-6 text-center transition-transform duration-300 hover:scale-105 ambt cursor-pointer"
            >
              <p className="text-sm font-medium text-gray-600 mb-3">
                By Kavya Goswami
              </p>
              <h3 className="font-bold text-lg mb-3 leading-tight">
                Zero Trust Security: The Future of Cyber Defense
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex-grow">
                Zero Trust ensures verification, segmentation, automation,
                security across evolving industries.
              </p>
              <hr className="w-full border-gray-200 mb-3" />
              <p className="text-sm font-medium text-gray-600">5 min read</p>
            </div>

            <div 
              onClick={handleBlogClick}
              className="min-h-[280px] max-w-sm mx-auto w-full bg-white rounded-lg border-b-4 border-blue-900 shadow-lg flex flex-col justify-between p-6 text-center transition-transform duration-300 hover:scale-105 amrl cursor-pointer"
            >
              <p className="text-sm font-medium text-gray-600 mb-3">
                By Purvanshu Dhariwal
              </p>
              <h3 className="font-bold text-lg mb-3 leading-tight">
                Why UX Design is All About Understanding the Human  mind
              </h3>
              <p className="text-gray-500 text-sm mb-4 flex-grow">
                UX design emphasizes perception, motivation, simplicity,
                hierarchy, engagement, retention, profitability.
              </p>
              <hr className="w-full border-gray-200 mb-3" />
              <p className="text-sm font-medium text-gray-600">3 min read</p>
            </div>
          </div>
        </div>
      </div>
    )
}