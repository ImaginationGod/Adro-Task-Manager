import {
    LoaderCircle
} from "lucide-react";


const LoadingSpinner = ({
    text = "Loading...",
    fullScreen = false
}) => {

    return (
        <div
            className={`
                flex
                flex-col
                items-center
                justify-center
                gap-3

                ${fullScreen
                    ? "min-h-[calc(100vh-4rem)]"
                    : "py-12"
                }

                text-slate-900
                dark:text-white
            `}
        >

            <LoaderCircle
                size={30}
                className="
                    animate-spin
                    text-indigo-600
                    dark:text-indigo-400
                "
            />

            <p
                className="
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                "
            >
                {text}
            </p>

        </div>
    );
};


export default LoadingSpinner;