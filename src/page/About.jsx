function About() {
  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* TEXT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            About <span className="text-indigo-600">LunaVista Hotel</span>
          </h2>

          <p className="text-gray-700 text-lg mb-6">
            LunaVista Hotel offers the perfect blend of modern luxury and comfort. 
            Our rooms are designed with attention to detail, premium materials, 
            and a focus on your ultimate relaxation.
          </p>

          <p className="text-gray-600 mb-6">
            Enjoy world-class services including spa, fine dining, swimming pool, 
            and more. Your stay will be unforgettable in every way.
          </p>

          <button className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all">
            Learn More
          </button>
        </div>

        {/* IMAGE */}
        <div className="flex justify-end">
          <img
            src="https://images.pexels.com/photos/7821349/pexels-photo-7821349.jpeg?_gl=1*1clhghs*_ga*ODQwNjQ1Mjg2LjE3NjU1MjA1NTY.*_ga_8JE65Q40S6*czE3NjU1MjA1NTUkbzEkZzEkdDE3NjU1MjEwODAkajU5JGwwJGgw"
            alt="Hotel Interior"
            className="rounded-2xl shadow-2xl object-cover w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
