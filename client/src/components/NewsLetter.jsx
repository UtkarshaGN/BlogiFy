
import React from 'react'

function NewsLetter() {
  return (
    <section className="w-full px-4 py-16">
      <div className="max-w-5xl mx-auto bg-amber-50 rounded-2xl px-6 py-12 md:px-12 text-center">

        <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Never Miss a Blog
        </h3>
        <p className="text-gray-600 text-sm md:text-base mb-8 max-w-lg mx-auto leading-relaxed">
          Subscribe to get the latest blogs, new articles and exclusive news
          delivered straight to your inbox.
        </p>

        {/* Subscribe Form */}
        <form className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto">

          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="w-full flex-1 px-5 py-3 rounded-full border border-gray-300 bg-white outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100 transition"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-amber-700 text-white font-semibold hover:bg-amber-800 transition-colors cursor-pointer"
          >
            Subscribe
          </button>

        </form>

        <p className="text-xs text-gray-400 mt-5">
          No spam. Unsubscribe anytime.
        </p>

      </div>
    </section>
  )
}

export default NewsLetter
