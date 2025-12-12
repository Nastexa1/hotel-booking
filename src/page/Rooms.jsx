function Rooms() {
  const rooms = [
    {
      id: 1,
      title: "Deluxe Room",
      img: "https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg",
      price: "$120 / night",
    },
    {
      id: 2,
      title: "Classic Suite",
      img: "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg",
      price: "$150 / night",
    },
    {
      id: 3,
      title: "Luxury Room",
      img: "https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg",
      price: "$180 / night",
    },
    {
      id: 4,
      title: "Modern Suite",
      img: "https://images.pexels.com/photos/7601116/pexels-photo-7601116.jpeg",
      price: "$200 / night",
    },
    {
      id: 5,
      title: "Executive Suite",
      img: "https://images.pexels.com/photos/20849795/pexels-photo-20849795.jpeg",
      price: "$220 / night",
    },
    {
      id: 6,
      title: "Executive Suite",
      img: "https://images.pexels.com/photos/31488428/pexels-photo-31488428.jpeg?_gl=1*1axr9cy*_ga*ODQwNjQ1Mjg2LjE3NjU1MjA1NTY.*_ga_8JE65Q40S6*czE3NjU1MjA1NTUkbzEkZzEkdDE3NjU1MjEzNjUkajckbDAkaDA.",
      price: "$220 / night",
    },
  
  ];

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-12 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">
        Our Rooms
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={room.img}
              alt={room.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {room.title}
              </h3>
              <p className="text-indigo-600 font-bold mt-1">{room.price}</p>
              <button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rooms;
