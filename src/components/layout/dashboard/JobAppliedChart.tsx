"use client";

import { useApplications } from "@/context/ApplicationsContext";
import { useI18n } from "@/context/LocaleContext";
import Title from '@/components/layout/Title'
import {
    getInterviewRate,
    getTotalApplications,
    getTotalInterviews,
} from "@/utils/ApplicationStats";
import { formatNumber, formatPercent } from "@/utils/format";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

function JobAppliedChart() {
    const { applications } = useApplications();
    const { dict, locale } = useI18n();
    const c = dict.dashboard.chart;

    const total = getTotalApplications(applications);
    const interviewed = getTotalInterviews(applications);
    const rate = getInterviewRate(applications);

    const data = [
        { name: c.interviewed, value: interviewed, color: '#7C3AED' },
        { name: c.notInterviewed, value: total - interviewed, color: "#BFDBFE" },
    ];

    // With no data the pie would be invisible, so draw a neutral empty ring instead.
    const ring = total === 0 ? [{ name: "", value: 1, color: "#E2E8F0" }] : data;

    return (
        <div className="flex flex-col gap-4 w-full h-full bg-background shadow-[0_8px_30px_rgba(139,92,246,0.18)] px-4 py-2 rounded-3xl">
            <Title title={c.title} />
            <div className="flex flex-col items-center justify-center gap-3 ">
                {/* Chart */}
                <div className="relative w-full h-[170px]" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={ring}
                                dataKey="value"
                                innerRadius={65}
                                outerRadius={85}
                                paddingAngle={total === 0 ? 0 : 3}
                                stroke="none"
                            >
                                {ring.map((item, i) => (
                                    <Cell key={i} fill={item.color} />
                                ))}
                            </Pie>

                            {total > 0 && <Tooltip />}
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-3xl font-bold text-text-primary">
                            {rate === null ? "—" : formatPercent(rate, locale)}
                        </span>
                        <span className="text-xs text-text-secondary">
                            {c.rate}
                        </span>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex gap-3 w-full px-4 items-center justify-center">
                    {data.map((item) => (
                        <div key={item.name} className="flex items-center gap-2 text-sm">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />

                            <span className="text-text-secondary text-xs">
                                {item.name}:
                            </span>

                            <span className="font-semibold text-text-primary">
                                {formatNumber(item.value, locale)}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default JobAppliedChart;
