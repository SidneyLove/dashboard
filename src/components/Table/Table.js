import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { statisticsForTheYear } from "./StatisticsForTheYear";
import { defaultColumns } from "./DefaultColumns";
import "./Table_style.css";

export function MyTable() {
  // 🔹 Состояние данных таблицы
  const [data, setData] = React.useState(() => [...statisticsForTheYear[0].defaultData]);

  // 🔹 Состояние глобального фильтра (поиска)
  const [globalFilter, setGlobalFilter] = React.useState("");

  // 🔹 Состояние сортировки
  const [sorting, setSorting] = React.useState([]);

  // 🔹 Состояние пагинации (номер страницы и размер страницы)
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 6, // Показывать 6 строк на страницу
  });

  // 🔹 Состояние выбора строк (массив ID выбранных строк)
  const [rowSelection, setRowSelection] = React.useState({});

  // 🔹 Создание таблицы с нужными функциями
  const table = useReactTable({
    data, // данные таблицы
    columns: defaultColumns, // описание колонок
    state: {
      sorting,
      globalFilter,
      pagination,
      rowSelection,
    },
    onSortingChange: setSorting, // обработка сортировки
    onGlobalFilterChange: setGlobalFilter, // обработка поиска
    onPaginationChange: setPagination, // обработка переключения страниц
    onRowSelectionChange: setRowSelection, // обработка выбора строк

    // Включение нужных моделей
    getCoreRowModel: getCoreRowModel(), // базовая модель строк
    getSortedRowModel: getSortedRowModel(), // сортировка
    getFilteredRowModel: getFilteredRowModel(), // фильтрация (поиск)
    getPaginationRowModel: getPaginationRowModel(), // пагинация

    // Включаем чекбоксы выбора строк
    enableRowSelection: true,
  });

  let selectedMonthSold = 0;
  let selectedMonthProfit = 0;

  return (
    <div className="table_container">
      {/* 🔍 Поле глобального поиска */}
      <input
        type="text"
        placeholder="Поиск..."
        value={globalFilter ?? ""}
        onChange={(e) => setGlobalFilter(e.target.value)}
        className="tableFind"
      />

      {/* 📊 Таблица */}
      <table border="1" cellPadding="5" cellSpacing="0" className="table">
        <thead>
          {/* Рендер заголовков таблицы */}
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {/* Колонка с чекбоксом "выбрать все" */}
              <th>
                <input
                  type="checkbox"
                  checked={table.getIsAllRowsSelected()}
                  onChange={table.getToggleAllRowsSelectedHandler()}
                  className="tableCheckbox"
                />
              </th>

              {/* Заголовки колонок */}
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  onClick={header.column.columnDef.header === "Месяц" ? null : header.column.getToggleSortingHandler()} // клик по заголовку сортирует
                  style={ header.column.columnDef.header === "Месяц" ? {cursor: "default"} : { cursor: "pointer" }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                  {/* Иконка сортировки (вверх/вниз) */}
                  {header.column.getIsSorted() === "asc" ? " 🔼" :
                   header.column.getIsSorted() === "desc" ? " 🔽" : ""}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {/* Рендер строк таблицы */}
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {/* Чекбокс для выбора конкретной строки */}
              <td>
                <input
                  type="checkbox"
                  checked={row.getIsSelected()}
                  onChange={row.getToggleSelectedHandler()}
                  className="tableCheckbox"
                />
              </td>

              {/* Ячейки с данными */}
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 Навигация по страницам */}
      <div className="buttons_container">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="tableButton"
        >
          Назад
        </button>

        <span style={{ margin: "0 1vw" }}>
          Страница {table.getState().pagination.pageIndex + 1} из {table.getPageCount()}
        </span>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="tableButton"
        >
          Вперёд
        </button>
      </div>
          {/* ✅ Информация о выбранных строках */}
      <div className="selectedInfo">
        <p className="selectedInfo_text">Выбрано строк: {Object.keys(rowSelection).length}</p>
        <p className="selectedInfo_text">Продажи за выбранные месяцы: {Object.keys(rowSelection).length > 0 ? table.getSelectedRowModel().rows.map(el=>el.original).map(original=>original.sold).reduce((accumulator, currentValue)=>accumulator + currentValue, 0) : 0} </p>
        <p className="selectedInfo_text">Прибыль за выбранные месяцы: {Object.keys(rowSelection).length > 0 ? table.getSelectedRowModel().rows.map(el=>el.original).map(original=>original.profit).reduce((accumulator, currentValue)=>accumulator + currentValue, 0) : 0} </p>
      </div>
    </div>
  );
}