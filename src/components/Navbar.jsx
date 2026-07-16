import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white">
      <h1 className="text-xl font-bold">✂️ Barber</h1>

      <div className="flex gap-6">
        <BrowserRouter>
          <Navbar />
          <Routes>...</Routes>
        </BrowserRouter>
      </div>
    </nav>
  );
}
