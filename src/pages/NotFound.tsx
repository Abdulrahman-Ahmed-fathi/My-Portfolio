import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="flex flex-col items-center text-center">
        <img
          src="/404.png"
          alt="404 error - page not found illustration"
          className="w-full max-w-md mb-8 drop-shadow-xl"
        />
        <a href="/" className="text-primary font-semibold text-lg hover:underline mt-2">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
