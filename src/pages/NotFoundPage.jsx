import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-600">Page not found</p>
      <Link to="/" className="text-sm font-medium text-gray-900 underline">
        Go home
      </Link>
    </div>
  );
};

export default NotFoundPage;
