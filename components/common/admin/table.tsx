'use client'
import * as React from 'react'


import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'


interface IProps {
  columns: any[],
  data: any[]
}

function Table({ columns, data }: IProps) {

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className=" w-full tracking-wider rounded-t-sm">
      <table className='w-full'>
        <thead className=' py-3 h-13 bg-primary text-white font-bold rounded-t-sm'>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className='min-h-400 '>
          {table.getRowModel().rows.map((row, i) => (
            <tr key={row.id} className={`h-14 text-center ${i % 2 !== 0 ? 'bg-primary/40' : ''}`}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="h-4" />
    </div>
  )
}

export default Table

