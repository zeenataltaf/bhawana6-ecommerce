export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-3 gap-6">

        <div>
          <h2 className="text-xl font-bold mb-3">MyStore</h2>
          <p className="text-gray-400">
            Your one-stop shop for amazing products.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Dashboard</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Follow Us</h2>
          <p className="text-gray-400">Instagram | Facebook | Twitter</p>
        </div>

      </div>

      <div className="text-center text-gray-500 border-t border-gray-700 py-4">
        © {new Date().getFullYear()} MyStore. All rights reserved.
      </div>
    </footer>
  );
}