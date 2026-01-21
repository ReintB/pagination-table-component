'use client'

import React, { useState, useMemo } from 'react'

const ITEMS_PER_PAGE = 5

function Table({ headings, data }) {
  const [currentPage, setCurrentPage] = useState(1)

  const paginationData = useMemo(() => {
    const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE)
    const lastIndex = currentPage * ITEMS_PER_PAGE
    const startIndex = lastIndex - ITEMS_PER_PAGE
    const records = data.slice(startIndex, lastIndex)

    return { totalPages, records }
  }, [currentPage, data])

  const { totalPages, records } = paginationData

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const isFirstPage = currentPage === 1
  const isLastPage = currentPage === totalPages

  return (
    <div className="flex flex-col gap-4">
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th
                key={heading}
                className="bg-gray-200 capitalize py-2 px-3 text-center font-semibold text-black"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr
              key={record.id}
              className={`text-center capitalize ${
                index % 2 !== 0 ? 'bg-gray-100' : ''
              } border-b hover:bg-gray-50 transition-colors`}
            >
              <td className="py-2 px-3 text-black">{record.id}</td>
              <td className="py-2 px-3 text-black">{record.nom}</td>
              <td className="py-2 px-3 text-black">{record.number}</td>
              <td className="py-2 px-3 text-black">{record.service}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-center gap-6 p-4 bg-gray-50 rounded-lg">
        <button
          onClick={handlePrevPage}
          disabled={isFirstPage}
          className={`font-semibold px-4 py-2 rounded transition-colors ${
            isFirstPage
              ? 'text-black cursor-not-allowed'
              : 'text-gray-400 cursor-pointer'
          }`}
        >
          Prev
        </button>

        <div className="flex items-center gap-2 text-black">
          <span>{currentPage}</span>
          <span>/</span>
          <span>{totalPages}</span>
        </div>

        <button
          onClick={handleNextPage}
          disabled={isLastPage}
          className={`font-semibold px-4 py-2 rounded transition-colors ${
            isLastPage
              ? 'text-black cursor-not-allowed'
              : 'text-gray-400 cursor-pointer'
          }`}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Table