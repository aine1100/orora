import Image from "next/image";
import { Calendar, Activity, Users, Bell } from 'lucide-react';

const recentActivities = [
  {
    title: "Vaccination Scheduled",
    time: "2 hours ago",
    type: "appointment"
  },
  {
    title: "Health Check Completed",
    time: "4 hours ago",
    type: "checkup"
  },
  {
    title: "New Health Record Added",
    time: "6 hours ago",
    type: "record"
  }
];

export default function DashboardPreview() {
  return (
    <div className="mt-32 mb-20">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-3xl font-bold text-green-950">
          Powerful Management Dashboard
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Track, manage, and monitor your livestock health with our intuitive dashboard
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
          {/* Dashboard Header */}
          <div className="border-b border-gray-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-950" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">Livestock Dashboard</span>
                  <span className="text-xs text-gray-500">Welcome back, Farm Owner</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 text-sm bg-green-50 text-green-950 rounded-full hover:bg-green-100 transition-colors">
                  Add Health Record
                </button>
                <Bell className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="grid md:grid-cols-12 gap-6 p-6">
            {/* Sidebar */}
            <div className="md:col-span-3 space-y-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <nav className="space-y-4">
                  <div className="flex items-center space-x-3 text-green-950 font-medium">
                    <Activity className="w-5 h-5" />
                    <span>Overview</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span>Schedule</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Users className="w-5 h-5" />
                    <span>Livestock</span>
                  </div>
                </nav>
              </div>

              {/* Quick Stats */}
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="text-sm font-medium text-green-950 mb-3">Quick Stats</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Livestock</span>
                    <span className="font-medium text-green-950">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Cases</span>
                    <span className="font-medium text-green-950">3</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-9">
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-100">
                    <div className="text-sm text-gray-600">Upcoming Appointments</div>
                    <div className="text-2xl font-bold text-green-950">8</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-100">
                    <div className="text-sm text-gray-600">Health Records</div>
                    <div className="text-2xl font-bold text-green-950">247</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-100">
                    <div className="text-sm text-gray-600">Vaccinations Due</div>
                    <div className="text-2xl font-bold text-green-950">12</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center">
                            <Activity className="w-4 h-4 text-green-950" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}