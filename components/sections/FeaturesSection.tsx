import { CalendarCheck, Stethoscope, ClipboardList, MessageSquare } from 'lucide-react';

const features = [
  {
    title: "Easy Appointment Booking",
    description: "Schedule veterinary visits with just a few clicks. Get instant confirmations and reminders for upcoming appointments.",
    icon: CalendarCheck
  },
  {
    title: "Expert Veterinary Care",
    description: "Connect with qualified veterinarians specializing in livestock health. Get professional care when you need it.",
    icon: Stethoscope
  },
  {
    title: "Health Records Management",
    description: "Keep detailed health records of your livestock. Track vaccinations, treatments, and medical history all in one place.",
    icon: ClipboardList
  },
  {
    title: "24/7 Professional Support",
    description: "Access emergency veterinary support anytime. Get quick responses to your livestock health concerns.",
    icon: MessageSquare
  }
];

export default function FeaturesSection() {
  return (
    <div className="mt-20">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-3xl font-bold text-green-950">
          Comprehensive Livestock Care
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Everything you need to manage your livestock health in one platform
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
        {features.map((feature, index) => (
          <div key={index} className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-green-100 transition-all hover:shadow-lg hover:shadow-green-50">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors">
              <feature.icon className="w-6 h-6 text-green-950" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}