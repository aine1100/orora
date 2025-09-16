import { Mail, Phone, MapPin } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "+1 (555) 000-0000",
    subtext: "24/7 Support Available"
  },
  {
    icon: Mail,
    title: "Email",
    details: "support@liviovet.com",
    subtext: "Quick Response Time"
  },
  {
    icon: MapPin,
    title: "Location",
    details: "123 Vet Street",
    subtext: "New York, NY 10001"
  }
];

export default function ContactSection() {
  return (
    <div className="mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-green-950">Get in Touch</h2>
            <p className="text-lg text-gray-600">
              Have questions about our veterinary services? We&apos;re here to help with your livestock healthcare needs.
            </p>
            
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-950 focus:ring-1 focus:ring-green-950 outline-none"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-950 focus:ring-1 focus:ring-green-950 outline-none"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-950 focus:ring-1 focus:ring-green-950 outline-none"
              />
              <textarea
                placeholder="How can we help you?"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-950 focus:ring-1 focus:ring-green-950 outline-none"
              />
              <button className="w-full bg-green-950 text-white px-8 py-3 rounded-full font-medium hover:bg-green-900 transition-colors">
                Send Message
              </button>
            </form>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-green-950" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{info.title}</h3>
                    <p className="text-green-950 font-medium">{info.details}</p>
                    <p className="text-sm text-gray-600">{info.subtext}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Support Card */}
            <div className="mt-8 bg-green-950 text-white p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-2">Emergency Support</h3>
              <p className="text-green-100 mb-4">
                24/7 emergency veterinary support available for critical cases
              </p>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span className="font-medium">Emergency: +1 (555) 000-0000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}