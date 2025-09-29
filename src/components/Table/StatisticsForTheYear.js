const price = 1999;

const monthSold = {
    Jan: 25,
    Feb: 30,
    Mar: 28,
    Apr: 35,
    May: 34,
    Jun: 26,
    Jul: 32,
    Aug: 36,
    Sep: 29,
    Oct: 37,
    Nov: 41,
    Dec: 54,
}

const profitСalculation = (price, sold) => {
    return price * sold;
}

export const statisticsForTheYear = [
    {
        defaultData: [
            { id: 1, month: "Январь", sold: monthSold.Jan, profit: profitСalculation(price, monthSold.Jan), fill: "#CC5B8E" },
            { id: 2, month: "Февраль", sold: monthSold.Feb, profit: profitСalculation(price, monthSold.Feb), fill: "#EF6B97" },
            { id: 3, month: "Март", sold: monthSold.Mar, profit: profitСalculation(price, monthSold.Mar), fill: "#E85F44" },
            { id: 4, month: "Апрель", sold: monthSold.Apr, profit: profitСalculation(price, monthSold.Apr), fill: "#f69856" },
            { id: 5, month: "Май", sold: monthSold.May, profit: profitСalculation(price, monthSold.May), fill: "#bfdb62" },
            { id: 6, month: "Июнь", sold: monthSold.Jun, profit: profitСalculation(price, monthSold.Jun), fill: "#a8cf37" },
            { id: 7, month: "Июль", sold: monthSold.Jul, profit: profitСalculation(price, monthSold.Jul), fill: "#72c36a" },
            { id: 8, month: "Август", sold: monthSold.Aug, profit: profitСalculation(price, monthSold.Aug), fill: "#59c0b9" },
            { id: 9, month: "Сентябрь", sold: monthSold.Sep, profit: profitСalculation(price, monthSold.Sep), fill: "#61C0EB" },
            { id: 10, month: "Октябрь", sold: monthSold.Oct, profit: profitСalculation(price, monthSold.Oct), fill: "#288BC9" },
            { id: 11, month: "Ноябрь", sold: monthSold.Nov, profit: profitСalculation(price, monthSold.Nov), fill: "#786BAD" },
            { id: 12, month: "Декабрь", sold: monthSold.Dec, profit: profitСalculation(price, monthSold.Dec), fill: "#966CAE" },
        ]
    }
];