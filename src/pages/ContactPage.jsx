export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">📞 Contact Us</h1>
      <p className="text-gray-600 mb-8">
        We’d love to hear from you — reach out through any of the options below.
      </p>

      <div className="bg-white shadow-md rounded-xl border border-gray-100 p-8 text-left">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Our Contact Details
        </h2>

        <div className="space-y-3 text-gray-700">
          <p>
            <strong>📍 Address:</strong> M. Kostava 6, Telavi, Georgia
          </p>
          <p>
            <strong>📞 Phone:</strong>{" "}
            <a
              href="tel:+995592020301"
              className="text-blue-600 hover:underline"
            >
              592 02 03 01
            </a>
          </p>
          <p>
            <strong>✉️ Email:</strong>{" "}
            <a
              href="mailto:skabar2025@gmail.com"
              className="text-blue-600 hover:underline"
            >
              skabar2025@gmail.com
            </a>
          </p>
          <p>
            <strong>📸 Instagram:</strong>{" "}
            <a
              href="https://instagram.com/ska__2025"
              target="_blank"
              rel="noreferrer"
              className="text-pink-600 hover:underline"
            >
              instagram.com/ska__2025
            </a>
          </p>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            📍 Find Us on the Map
          </h3>
          <div className="w-full h-80 border rounded-lg overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d371.09376267475784!2d45.46832259150508!3d41.91973054645325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404433005950128b%3A0xd558a1a4458ff544!2z4YOh4YOZ4YOQLVNLQQ!5e0!3m2!1sen!2sge!4v1762365822473!5m2!1sen!2sge"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      <footer className="mt-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} Ska 2025 — All rights reserved.
      </footer>
    </div>
  );
}
