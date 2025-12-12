function Services() {
  const services = [
    {
      id: 1,
      title: "24/7 Room Service",
      desc: "Our staff is available around the clock to ensure you have a comfortable stay.",
      icon: "fa-solid fa-concierge-bell",
    },
    {
      id: 2,
      title: "Luxury Dining",
      desc: "Enjoy exquisite meals prepared by our world-class chefs in a cozy ambiance.",
      icon: "fa-solid fa-utensils",
    },
    {
      id: 3,
      title: "Spa & Wellness",
      desc: "Relax and rejuvenate in our spa with a variety of treatments for body and mind.",
      icon: "fa-solid fa-spa",
    },
    {
      id: 4,
      title: "Swimming Pool",
      desc: "Take a refreshing dip in our modern pool, perfect for leisure and relaxation.",
      icon: "fa-solid fa-water",
    },
    {
      id: 5,
      title: "Gym & Fitness",
      desc: "State-of-the-art gym facilities to keep you fit during your stay.",
      icon: "fa-solid fa-dumbbell",
    },
    {
      id: 6,
      title: "Conference Hall",
      desc: "Fully equipped conference halls for meetings, events, and corporate gatherings.",
      icon: "fa-solid fa-handshake",
    },
    {
      id: 7,
      title: "Airport Shuttle",
      desc: "Convenient and timely shuttle services to and from the airport.",
      icon: "fa-solid fa-shuttle-space",
    },
    {
      id: 8,
      title: "Free Wi-Fi",
      desc: "High-speed internet access available throughout the hotel premises.",
      icon: "fa-solid fa-wifi",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 px-6 md:px-12 lg:px-20">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Our Services
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center"
          >
            <div className="text-indigo-600 text-4xl mb-4">
              <i className={service.icon}></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
