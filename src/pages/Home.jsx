import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero */}
      <section
        className="h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1600')",
        }}
      >
        <div className="bg-black/60 p-10 rounded-2xl text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Fresh Cuts, Fresh Style</h1>

          <p className="text-xl mb-8">Premium Barber Shop Booking Experience</p>

          <Link
            to="/booking"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-xl text-lg"
          >
            Book Appointment
          </Link>
        </div>
      </section>
      {/* Featured Services */}
      <section className="py-16 px-8 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-gray-100 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-3">✂ Classic Cut</h3>
            <p className="text-gray-600">Clean and stylish haircut.</p>
          </div>

          <div className="bg-gray-100 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-3">🔥 Skin Fade</h3>
            <p className="text-gray-600">Modern fade with precision.</p>
          </div>

          <div className="bg-gray-100 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-3">🧔 Beard Trim</h3>
            <p className="text-gray-600">Sharp beard shaping.</p>
          </div>

          <div className="bg-gray-100 rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-3">👦 Kids Cut</h3>
            <p className="text-gray-600">Fun, friendly children's haircuts.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10">
          Popular Hairstyles
        </h2>

        <div className="flex flex-wrap justify-center gap-10">
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400"
              alt="Buzz Cut"
              className="w-44 h-44 rounded-full object-cover shadow-xl border-4 border-yellow-500"
            />
            <h3 className="mt-4 font-bold text-xl">Buzz Cut</h3>
          </div>

          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=400"
              alt="Skin Fade"
              className="w-44 h-44 rounded-full object-cover shadow-xl border-4 border-yellow-500"
            />
            <h3 className="mt-4 font-bold text-xl">Skin Fade</h3>
          </div>

          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400"
              alt="Beard Style"
              className="w-44 h-44 rounded-full object-cover shadow-xl border-4 border-yellow-500"
            />
            <h3 className="mt-4 font-bold text-xl">Beard Style</h3>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-8 px-8 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-2xl font-bold">Expert Barbers</h3>
            <p className="text-gray-300 mt-3">
              Skilled professionals delivering precision cuts every time.
            </p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold">Fast Booking</h3>
            <p className="text-gray-300 mt-3">
              Book your appointment online in under a minute.
            </p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-4">💈</div>
            <h3 className="text-2xl font-bold">Premium Experience</h3>
            <p className="text-gray-300 mt-3">
              Clean environment, quality products and exceptional service.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-8">
          <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
            <p className="italic">
              "Best fade I've had in years. Booking was quick and easy!"
            </p>
            <h4 className="mt-4 font-bold">★★★★★ — James</h4>
          </div>

          <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
            <p className="italic">
              "Friendly staff and excellent service. Highly recommended."
            </p>
            <h4 className="mt-4 font-bold">★★★★★ — Michael</h4>
          </div>

          <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
            <p className="italic">
              "My kids love getting their haircuts here. Great atmosphere."
            </p>
            <h4 className="mt-4 font-bold">★★★★★ — David</h4>
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-8">
          <div>
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">
              Barber Booking
            </h3>
            <p>Your trusted neighborhood barber.</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Contact</h3>
            <p>📞 +234 800 123 4567</p>
            <p>✉️ info@barberbooking.com</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Opening Hours</h3>
            <p>Mon - Fri: 9 AM - 7 PM</p>
            <p>Sat: 8 AM - 6 PM</p>
            <p>Sun: Closed</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">Follow Us</h3>
            <div className="flex gap-4 text-2xl">
              <span>📘</span>
              <span>📸</span>
              <span>🎵</span>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 mt-10 border-t border-gray-700 pt-6">
          © 2026 Barber Booking. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
