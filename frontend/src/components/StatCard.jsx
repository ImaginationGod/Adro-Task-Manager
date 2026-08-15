const StatCard = ({
    title,
    value,
    icon: Icon,
    iconClass = "bg-indigo-100 text-indigo-600",
    description
}) => {
    return (
        <div
            className="
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
                rounded-xl
                p-4
                sm:p-5
                transition-colors
                hover:shadow-sm
            "
        >
            <div className="flex items-center justify-between gap-3">

                {/* Content */}
                <div className="min-w-0">

                    <p
                        className="
                            text-sm
                            text-slate-500
                            dark:text-slate-400
                            truncate
                        "
                    >
                        {title}
                    </p>

                    <p
                        className="
                            text-2xl
                            font-bold
                            text-slate-900
                            dark:text-white
                            mt-2
                        "
                    >
                        {value}
                    </p>

                    {description && (
                        <p
                            className="
                                text-xs
                                text-slate-400
                                dark:text-slate-500
                                mt-1
                            "
                        >
                            {description}
                        </p>
                    )}

                </div>


                {/* Icon */}
                {Icon && (
                    <div
                        className={`
                            w-10
                            h-10
                            sm:w-11
                            sm:h-11
                            rounded-lg
                            flex
                            items-center
                            justify-center
                            flex-shrink-0

                            ${iconClass}
                        `}
                    >
                        <Icon size={20} />
                    </div>
                )}

            </div>
        </div>
    );
};

export default StatCard;