export const defaultColumns = [
  {
    accessorKey: "month", // ключ поля в объекте данных
    header: "Месяц",       // заголовок столбца
    cell: info => info.getValue(), // как отобразить значение ячейки
  },
  {
    accessorKey: "sold",
    header: "Продано",
    cell: info => info.getValue(),
  },
  {
    accessorKey: "profit",
    header: "Прибыль",
    cell: info => info.getValue(),
  },
];