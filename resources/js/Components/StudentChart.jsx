import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell, Tooltip as RechartsTooltip
} from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#10b981', '#f59e0b'];

const StudentChart = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/students')
            .then(response => {
                setData(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-10 text-center text-gray-500">Loading Analytics...</div>;

    // 1. Data for Top 5 Students
    const topStudents = [...data]
        .sort((a, b) => b.grade - a.grade)
        .slice(0, 5)
        .map(s => ({ name: s.name, grade: parseFloat(s.grade) }));

    // 2. Data for Gender Donut Chart
    const genderData = Object.values(
        data.reduce((acc, curr) => {
            if (!acc[curr.gender]) acc[curr.gender] = { name: curr.gender, value: 0 };
            acc[curr.gender].value += 1;
            return acc;
        }, {})
    );

    // 3. Data for Best Subjects (Average grade per subject, sorted highest to lowest)
    const subjectStats = Object.values(
        data.reduce((acc, curr) => {
            if (!acc[curr.subject]) acc[curr.subject] = { subject: curr.subject, total: 0, count: 0 };
            acc[curr.subject].total += Number(curr.grade);
            acc[curr.subject].count += 1;
            return acc;
        }, {})
    ).map(item => ({
        subject: item.subject,
        average: parseFloat((item.total / item.count).toFixed(2))
    })).sort((a, b) => b.average - a.average);

    return (
        <div className="space-y-8">
            {/* Top Row: Donut and Top Students */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Gender Distribution Donut */}
                <div className="bg-white p-6 shadow-sm rounded-xl border border-gray-100 flex flex-col items-center">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Gender Distribution</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={genderData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {genderData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top 5 Students Bar Chart */}
                <div className="bg-white p-6 shadow-sm rounded-xl border border-gray-100">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Top 5 Performing Students</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={topStudents} margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                                <XAxis type="number" domain={[0, 100]} hide />
                                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} axisLine={false} />
                                <Tooltip cursor={{fill: 'transparent'}} />
                                <Bar dataKey="grade" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={30} label={{ position: 'right', fontSize: 12 }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom Row: Subject Ranking */}
            <div className="bg-white p-6 shadow-sm rounded-xl border border-gray-100">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Best Subjects (by Avg Grade)</h3>
                <div style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer>
                        <BarChart data={subjectStats}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Bar dataKey="average" radius={[4, 4, 0, 0]}>
                                {subjectStats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#cbd5e1'} /> 
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <p className="mt-4 text-sm text-gray-500 text-center">
                    The green bar indicates the highest performing subject across all students.
                </p>
            </div>
        </div>
    );
};

export default StudentChart;