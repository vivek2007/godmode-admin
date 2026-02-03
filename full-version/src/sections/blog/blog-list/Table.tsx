import { useEffect, useRef, useState } from 'react';

// @mui
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

// @third-party
import { flexRender, Table as TableProps } from '@tanstack/react-table';

// @project
import Toolbar from './Toolbar';
import MainCard from '@/components/MainCard';
import PageAnimateWrapper from '@/components/PageAnimateWrapper';
import EmptyTable from '@/components/third-party/table/EmptyTable';
import HeaderCell from '@/components/third-party/table/HeaderCell';
import Pagination from '@/components/third-party/table/Pagination';

// @types
import { Blog } from '@/sections/blog/type';

type Props = {
  table: TableProps<Blog>;
  onGlobalSearch: (data: string | number) => void;
};

/***************************  TABLE - CARD  ***************************/

export default function TableCard({ table, onGlobalSearch }: Props) {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setHeight(entry.contentRect.height);
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <PageAnimateWrapper>
      <MainCard sx={{ p: 0 }}>
        <Toolbar onGlobalSearch={onGlobalSearch} filterHeight={table.getRowModel().rows.length > 0 ? height : height - 65} />
        <TableContainer ref={ref}>
          <Table>
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <HeaderCell key={header.id} header={header} />
                  ))}
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => {
                  const isItemSelected = table
                    .getSelectedRowModel()
                    .rows.map((item) => item.original.id)
                    .includes(row.original.id);

                  return (
                    <TableRow key={row.id} hover selected={isItemSelected}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} {...cell.column.columnDef.meta}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={table.getAllColumns().length} sx={{ height: 420 }}>
                    <EmptyTable msg="No Data" />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Pagination table={table} />
      </MainCard>
    </PageAnimateWrapper>
  );
}
