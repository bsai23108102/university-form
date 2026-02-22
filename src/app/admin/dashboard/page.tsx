"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { applications, dashboardStats, applicationsByMonth, applicationStatusDistribution } from "@/lib/data";
import { CheckCircle, FileText, Loader, Search, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, PieChart, Pie, Cell, Legend } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const chartConfig = {
    applications: { label: "Applications", color: "hsl(var(--primary))" },
    approved: { label: "Approved", color: "hsl(var(--chart-2))" },
    pending: { label: "Pending", color: "hsl(var(--chart-3))" },
    review: { label: "Under Review", color: "hsl(var(--chart-4))" },
    rejected: { label: "Rejected", color: "hsl(var(--chart-5))" },
};

export default function DashboardPage() {
    const stats = [
        { title: "Total Applications", value: dashboardStats.totalApplications, icon: <FileText className="h-6 w-6 text-muted-foreground" /> },
        { title: "Pending Review", value: dashboardStats.pending, icon: <Loader className="h-6 w-6 text-muted-foreground" /> },
        { title: "Approved", value: dashboardStats.approved, icon: <CheckCircle className="h-6 w-6 text-muted-foreground" /> },
        { title: "Total Staff", value: 3, icon: <Users className="h-6 w-6 text-muted-foreground" /> }
    ];
    
    return (
        <div className="p-4 md:p-8 space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Dr. Arshad! Here's an overview of the admissions.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="font-headline">Applications Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={applicationsByMonth}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                                <Bar dataKey="applications" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline">Application Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ResponsiveContainer width="100%" height={350}>
                            <PieChart>
                                <Pie data={applicationStatusDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                    const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                                    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                                    return (
                                        <text x={x} y={y} fill="currentColor" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs">
                                        {`${(percent * 100).toFixed(0)}%`}
                                        </text>
                                    );
                                }}>
                                    {applicationStatusDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Legend iconSize={10} formatter={(value) => <span className="text-muted-foreground">{value}</span>}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Recent Applications</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {applications.slice(0, 3).map(app => (
                            <div key={app.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarImage src={app.avatar} />
                                        <AvatarFallback>{app.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{app.name}</p>
                                        <p className="text-sm text-muted-foreground">{app.program}</p>
                                    </div>
                                </div>
                                 <Badge variant={
                                    app.status === 'Approved' ? 'default' :
                                    app.status === 'Rejected' ? 'destructive' :
                                    'secondary'
                                 }>{app.status}</Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
