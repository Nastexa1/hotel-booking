function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">LunaVista Hotel</h3>
          <p>
            Experience luxury and comfort. Stay in style and enjoy world-class services at our hotel.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-indigo-500 transition">Home</a></li>
            <li><a href="#rooms" className="hover:text-indigo-500 transition">Rooms</a></li>
            <li><a href="#services" className="hover:text-indigo-500 transition">Services</a></li>
            <li><a href="#about" className="hover:text-indigo-500 transition">About</a></li>
            <li><a href="#contact" className="hover:text-indigo-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <h4 className="text-lg font-semibold text-white">Contact</h4>
          <p><i className="fa-solid fa-phone mr-2 text-indigo-500"></i> +1 234 567 890</p>
          <p><i className="fa-solid fa-envelope mr-2 text-indigo-500"></i> info@lunavistahotel.com</p>
          <p><i className="fa-solid fa-location-dot mr-2 text-indigo-500"></i> 123 Luxury Street, City</p>
        </div>

        {/* Social Links */}
        <div className="space-y-2">
          <h4 className="text-lg font-semibold text-white">Follow Us</h4>
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-gray-400 hover:text-indigo-500 transition"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="text-gray-400 hover:text-indigo-500 transition"><i className="fab fa-twitter"></i></a>
            <a href="#" className="text-gray-400 hover:text-indigo-500 transition"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-gray-400 hover:text-indigo-500 transition"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-500 text-sm">
        &copy; 2025 LunaVista Hotel. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
