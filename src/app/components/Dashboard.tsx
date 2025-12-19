import { Users, Calendar, Clock, TrendingUp } from 'lucide-react';
import React from 'react';
import { useEffect, useState } from 'react';

const API_BASE_URL = 'https://clinic-api-theta.vercel.app/api';

interface DashboardStats {
  totalPatients: number;
  totalAppointments: number;
  todayAppointments: number;
  totalDoctors: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    totalDoctors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [patientsRes, appointmentsRes, doctorsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/patients`),
        fetch(`${API_BASE_URL}/appointments`),
        fetch(`${API_BASE_URL}/doctors`),
      ]);

      const patients = await patientsRes.json();
      const appointments = await appointmentsRes.json();
      const doctors = await doctorsRes.json();

      const today = new Date().toISOString().split('T')[0];
      const todayAppointments = appointments.filter(
        (apt: any) => apt.date?.startsWith(today)
      );

      setStats({
        totalPatients: patients.length || 0,
        totalAppointments: appointments.length || 0,
        todayAppointments: todayAppointments.length || 0,
        totalDoctors: doctors.length || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Appointments',
      value: stats.totalAppointments,
      icon: Calendar,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      icon: Clock,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Total Doctors',
      value: stats.totalDoctors,
      icon: TrendingUp,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Welcome back! Here's your clinic overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-1">
                {card.value}
              </h3>
              <p className="text-sm text-gray-500">{card.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Active Patients</span>
              <span className="font-semibold text-gray-900">{stats.totalPatients}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Scheduled Appointments</span>
              <span className="font-semibold text-gray-900">{stats.totalAppointments}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Available Doctors</span>
              <span className="font-semibold text-gray-900">{stats.totalDoctors}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">API Connection</span>
              <span className="text-green-600 font-medium">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Database</span>
              <span className="text-green-600 font-medium">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Last Sync</span>
              <span className="text-gray-900 font-medium">Just now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
