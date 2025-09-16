import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:text-left">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Expert Veterinary Care for Your
            <span className="text-green-950"> Livestock</span>
          </h1>
          <p className="text-lg text-gray-600">
            Connect with qualified veterinarians, track livestock health, and access professional care all in one platform. Making livestock healthcare accessible and efficient.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="rounded-full bg-green-950 text-white px-8 py-3 font-medium hover:bg-green-900 transition-colors">
              Find a Veterinarian
            </button>
            <button className="rounded-full border border-gray-300 px-8 py-3 font-medium hover:bg-gray-50 transition-colors">
              Explore Services
            </button>
          </div>
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-100 rounded-lg w-full overflow-hidden shadow-sm">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 border-b border-gray-200">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <div className="p-4">
              <Image 
                src="/vet.jpg" 
                className="w-full h-auto object-contain rounded" 
                alt="Professional veterinarian examining livestock" 
                width={600} 
                height={400}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}