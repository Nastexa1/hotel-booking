function Contact() {
  return (
    <section className="bg-gray-50 py-20 px-6 md:px-12 lg:px-20">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Contact Us
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800">Get in Touch</h3>
          <p className="text-gray-600">
            Have questions or want to book your stay? Reach out to us anytime. 
            We are here to help you.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-phone text-indigo-600 text-xl"></i>
              <span className="text-gray-700">+1 234 567 890</span>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-envelope text-indigo-600 text-xl"></i>
              <span className="text-gray-700">info@lunavistahotel.com</span>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-location-dot text-indigo-600 text-xl"></i>
              <span className="text-gray-700">123 Luxury Street, City, Country</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white p-8 rounded-xl shadow-md space-y-4">
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1" htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-full hover:bg-indigo-700 transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
