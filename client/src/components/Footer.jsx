
import React from 'react'
import { footer_data } from '../assets/assets'

function Footer() {
  return (
    <footer className="w-full bg-amber-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              QuickBlogs
            </h3>

            <p className="text-sm text-white ">
              Explore ideas, discover new knowledge and stay
              updated with the latest blogs and articles.
            </p>
          </div>

          {/* Footer Links */}
          {footer_data.map((section, index) => (
            <div key={index}>

              <h3 className="font-semibold text-lg mb-4">
                {section.title}
              </h3>

              <ul className=" text-sm text-white">

                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-white "
                    >
                      {link}
                    </a>
                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>

        {/* Copyright */}
        <div className="border-t border-amber-700 mt-10 pt-6 text-center">

          <p className="text-sm text-amber-100">
            © {new Date().getFullYear()} QuickBlogs. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
