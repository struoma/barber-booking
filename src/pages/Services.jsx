export default function Services() {
  const services = [
    { name: "Classic Cut", price: "$20" },
    { name: "Skin Fade", price: "$25" },
    { name: "Beard Trim", price: "$15" },
    { name: "Kids Cut", price: "$18" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">Our Services</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.name}
            className="border rounded-xl p-6 shadow hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">{service.name}</h2>
            <p className="my-3 text-gray-600">{service.price}</p>

            <button className="bg-black text-white px-4 py-2 rounded">
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
