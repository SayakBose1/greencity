"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { ChartBar, Medal,TrophyIcon, WavesLadder } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

const playerData = [
    {
        name: "Arjo Ghosh",
        score: 95,
        image: "/avatar2.png",
    },
    {
        name: "Sayak Bhowmik",
        score: 85,
        image: "/avatar2.png",
    },
    {
        name: "Sayak Kumar Bose",
        score: 84,
        image: "/avatar1.png",
    },
    {
        name: "Kuntal Sadhukhan",
        score: 80,
        image: "/avatar2.png",
    },
    {
        name: "Suvojit Sardar",
        score: 70,
        image: "/avatar2.png",
    },
];

export default function Leaderboard() {
    return (
        <div className="min-h-screen bg-white p-6 space-y-10 overflow-y-auto">
            {/* Podium + Chart Row */}
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Podium */}
                <motion.div
                    className="w-full lg:w-1/2 flex flex-col gap-6"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center gap-2">
                        <TrophyIcon className="text-green-600 w-6 h-6" />
                        <h2 className="text-2xl font-bold">Top 3 Contributors</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {playerData.slice(0, 3).map((player, index) => (
                            <Card
                                key={player.name}
                                className={cn(
                                    "p-4 shadow-xl rounded-2xl border-3 border-green-600 bg-green-50 hover:scale-105 transition-all",
                                    index === 0 && "md:col-span-1 md:order-2", // middle on top
                                    index === 1 && "md:col-span-1 md:order-1",
                                    index === 2 && "md:col-span-1 md:order-3"
                                )}
                            >
                                <CardContent className="flex flex-col items-center gap-3">
                                    <Image
                                        src={player.image}
                                        alt={player.name}
                                        width={80}
                                        height={80}
                                        className="block rounded-full object-cover border-3 border-emerald-600 shadow-md mr-4 w-16 h-16 aspect-square"
                                    />
                                    <h3 className="text-xl font-semibold">
                                        {player.name}
                                    </h3>
                                    <p className="text-green-600 text-sm">
                                        Score: {player.score}
                                    </p>
                                    <Medal className="text-yellow-500 w-6 h-6" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </motion.div>

                {/* Right: Bar Chart */}
                <motion.div
                    className="w-full lg:w-1/2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <ChartBar className="text-green-600 w-6 h-6" />
                        <h2 className="text-2xl font-bold">Contributors Scores</h2>
                    </div>
                    <div className="h-[300px] bg-green-50 rounded-xl p-4 shadow-lg">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={playerData}
                                margin={{
                                    top: 20,
                                    right: 20,
                                    left: 0,
                                    bottom: 5,
                                }}
                            >
                                <XAxis dataKey="name" />
                                <YAxis hide />
                                <Tooltip />
                                <Bar
                                    dataKey="score"
                                    radius={[6, 6, 0, 0]}
                                    fill="#1bd45f"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Table */}
            <motion.div
                className="w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <div className="flex items-center gap-2 mb-4">
                    <WavesLadder className="text-green-600 w-8 h-8" />
                    <h2 className="text-2xl font-bold">Leaderboard</h2>
                </div>
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
                    <table className="w-full table-auto text-left border-collapse">
                        <thead className="bg-green-100 text-green-800">
                            <tr>
                                <th className="p-4 px-10">No</th>
                                <th className="p-4">Contributors</th>
                                <th className="p-4">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {playerData.map((player, index) => (
                                <tr
                                    key={player.name}
                                    className="hover:bg-green-50 transition-colors"
                                >
                                    <td className="p-4 font-medium px-10">
                                        {index + 1}
                                    </td>
                                    <td className="p-4 flex items-center gap-2">
                                        <Image
                                            src={player.image}
                                            alt={player.name}
                                            width={32}
                                            height={32}
                                            className="block rounded-full object-cover border-3 border-emerald-600 shadow-md mr-4 w-16 h-16 aspect-square"
                                        />
                                        {player.name}
                                    </td>
                                    <td className="p-4">{player.score}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
