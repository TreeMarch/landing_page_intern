export default function ContactForm() {
  return (
    <div>
      <section className="bg-zinc-100 py-16 px-6 md:px-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            What can us do for you?
          </h2>
          <p className="text-gray-600 mt-2">
            We are ready to work on a project of any complexity,
            <br /> whether it’s commercial or residential.
          </p>
        </div>

        <form className="max-w-4xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name*"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email*"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Reason for Contacting*"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Phone"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <div>
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            ></textarea>
          </div>
          <p className="text-sm text-gray-500">
            <span className="text-red-500">*</span> indicates a required field
          </p>
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-20 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
