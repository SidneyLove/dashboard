import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { CustomTooltipForAreaChart } from "../CustomTooltips/CustomTooltipForBarChart"
import { statisticsForTheYear } from "../Table/StatisticsForTheYear"

export const MyBarChart = () => {

    return <ResponsiveContainer width="100%" height={400}>
        <BarChart data={statisticsForTheYear[0].defaultData}>
            <Bar dataKey="sold" fill="#82ca9d" barSize={30}/>
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5"/>
            <XAxis dataKey="id" style={{fontSize: "2vh"}} />
            <YAxis style={{fontSize: "2vh"}}/>
            <Tooltip content={<CustomTooltipForAreaChart />} cursor={{ fill: 'transparent' }}/>
        </BarChart>
    </ResponsiveContainer>
}