
import React from 'react'
import { useNavigate } from 'react-router-dom'

function BlogCard({ blog }) {
  const { title, image, description, _id, category } = blog
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="group w-full overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      {/* Blog Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Blog Content */}
      <div className="p-5">

        {/* Category */}
        <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {category}
        </span>

        {/* Title */}
        <h4 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-amber-700 transition-colors">
          {title}
        </h4>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed">
          {description.replace(/<[^>]*>/g, '').slice(0, 100)}...
        </p>

       

      </div>
    </div>
  )
}

export default BlogCard
