import { Link } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";

const NotFound = () => {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
            <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-5">
                    <FileQuestion size={30} />
                </div>

                <h1 className="text-6xl font-bold text-slate-900">
                    404
                </h1>

                <h2 className="text-xl font-semibold text-slate-800 mt-3">
                    Page not found
                </h2>

                <p className="text-slate-500 mt-2 max-w-md">
                    The page you're looking for doesn't exist or
                    may have been moved.
                </p>

                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-medium"
                >
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default NotFound;