import Image from "next/image";
import { Shield, Users, Award } from 'lucide-react';

const stats = [
  {
    number: "1000+",
    label: "Farmers Served",
    icon: Users
  },
  {
    number: "98%",
    label: "Success Rate",
    icon: Award
  },
  {
    number: "24/7",
    label: "Expert Support",
    icon: Shield
  }
];

export default function AboutSection() {
  return (
    <div className="mt-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-green-950">
              Expert Veterinary Care at Your Fingertips
            </h2>
            <p className="text-lg text-gray-600">
              We&apos;re dedicated to revolutionizing livestock healthcare through technology. 
              Our platform connects farmers with qualified veterinarians, providing timely 
              care and comprehensive health management solutions for your livestock.
            </p>
            
            <div className="grid grid-cols-3 gap-8 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="w-6 h-6 text-green-950" />
                  </div>
                  <div className="text-2xl font-bold text-green-950">{stat.number}</div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 mt-8">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-green-950" />
                <span className="text-gray-700">Licensed and certified veterinarians</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-green-950" />
                <span className="text-gray-700">Personalized livestock care plans</span>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-green-950" />
                <span className="text-gray-700">Quality assured service</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden">
            <Image
              src="/vet.jpg"
              alt="Veterinarian caring for livestock"
              width={600}
              height={400}
              className="object-cover rounded-2xl"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-950" />
                </div>
                <div>
                  <h3 className="font-medium text-green-950">Trusted Care</h3>
                  <p className="text-sm text-gray-600">Professional veterinary services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}