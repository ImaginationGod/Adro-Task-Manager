import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

const Analytics = ({
    statusData = [],
    priorityData = [],
    categoryData = []
}) => {
    const defaultStatusData = [
        {
            name: "Completed",
            value: 14
        },
        {
            name: "Pending",
            value: 10
        }
    ];

    const defaultPriorityData = [
        {
            name: "High",
            value: 6
        },
        {
            name: "Medium",
            value: 10
        },
        {
            name: "Low",
            value: 8
        }
    ];

    const defaultCategoryData = [
        {
            name: "Work",
            value: 10
        },
        {
            name: "Study",
            value: 6
        },
        {
            name: "Personal",
            value: 5
        },
        {
            name: "Development",
            value: 3
        }
    ];

    const status =
        statusData.length > 0
            ? statusData
            : defaultStatusData;

    const priority =
        priorityData.length > 0
            ? priorityData
            : defaultPriorityData;

    const category =
        categoryData.length > 0
            ? categoryData
            : defaultCategoryData;

    const statusColors = [
        "#4f46e5",
        "#94a3b8"
    ];

    const priorityColor = "#4f46e5";
    const categoryColor = "#6366f1";

    const tooltipStyle = {
        backgroundColor:
            "var(--chart-tooltip-bg)",
        border:
            "1px solid var(--chart-tooltip-border)",
        borderRadius: "8px",
        color: "var(--chart-tooltip-text)"
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

            {/* Status*/}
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
                    overflow-hidden
                    transition-colors
                "
            >
                <h2
                    className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                        mb-4
                        sm:mb-5
                    "
                >
                    Task Status
                </h2>

                <div className="h-64 sm:h-72">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >
                        <PieChart>

                            <Pie
                                data={status}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                outerRadius="70%"
                                label
                            >
                                {status.map(
                                    (_, index) => (
                                        <Cell
                                            key={`status-${index}`}
                                            fill={
                                                statusColors[
                                                index %
                                                statusColors.length
                                                ]
                                            }
                                        />
                                    )
                                )}
                            </Pie>

                            <Tooltip
                                contentStyle={
                                    tooltipStyle
                                }
                                labelStyle={{
                                    color: "var(--chart-tooltip-text)"
                                }}
                            />

                            <Legend
                                wrapperStyle={{
                                    fontSize: "13px"
                                }}
                            />

                        </PieChart>
                    </ResponsiveContainer>

                </div>
            </div>


            {/* Priority*/}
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
                    overflow-hidden
                    transition-colors
                "
            >
                <h2
                    className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                        mb-4
                        sm:mb-5
                    "
                >
                    Priority Distribution
                </h2>

                <div className="h-64 sm:h-72">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >
                        <BarChart
                            data={priority}
                            margin={{
                                top: 5,
                                right: 5,
                                left: -15,
                                bottom: 5
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="var(--chart-grid)"
                            />

                            <XAxis
                                dataKey="name"
                                tick={{
                                    fill: "var(--chart-text)",
                                    fontSize: 12
                                }}
                                axisLine={{
                                    stroke: "var(--chart-axis)"
                                }}
                                tickLine={false}
                            />

                            <YAxis
                                allowDecimals={false}
                                tick={{
                                    fill: "var(--chart-text)",
                                    fontSize: 12
                                }}
                                axisLine={{
                                    stroke: "var(--chart-axis)"
                                }}
                                tickLine={false}
                            />

                            <Tooltip
                                contentStyle={
                                    tooltipStyle
                                }
                            />

                            <Bar
                                dataKey="value"
                                fill={priorityColor}
                                radius={[
                                    5,
                                    5,
                                    0,
                                    0
                                ]}
                            />

                        </BarChart>
                    </ResponsiveContainer>

                </div>
            </div>

            {/* Category*/}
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
                    lg:col-span-2
                    overflow-hidden
                    transition-colors
                "
            >
                <h2
                    className="
                        font-semibold
                        text-slate-900
                        dark:text-white
                        mb-4
                        sm:mb-5
                    "
                >
                    Tasks by Category
                </h2>

                <div className="h-64 sm:h-72">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >
                        <BarChart
                            data={category}
                            margin={{
                                top: 5,
                                right: 5,
                                left: -15,
                                bottom: 5
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="var(--chart-grid)"
                            />

                            <XAxis
                                dataKey="name"
                                tick={{
                                    fill: "var(--chart-text)",
                                    fontSize: 12
                                }}
                                axisLine={{
                                    stroke: "var(--chart-axis)"
                                }}
                                tickLine={false}
                            />

                            <YAxis
                                allowDecimals={false}
                                tick={{
                                    fill: "var(--chart-text)",
                                    fontSize: 12
                                }}
                                axisLine={{
                                    stroke: "var(--chart-axis)"
                                }}
                                tickLine={false}
                            />

                            <Tooltip
                                contentStyle={
                                    tooltipStyle
                                }
                            />

                            <Bar
                                dataKey="value"
                                fill={categoryColor}
                                radius={[
                                    5,
                                    5,
                                    0,
                                    0
                                ]}
                            />

                        </BarChart>
                    </ResponsiveContainer>

                </div>
            </div>

        </div>
    );
};

export default Analytics;