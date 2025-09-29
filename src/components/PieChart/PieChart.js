import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { CustomTooltipForPieChart } from "../CustomTooltips/CustomTooltipForPieChart"
import { statisticsForTheYear } from "../Table/StatisticsForTheYear"

export const MyPieChart = () => {
    return <div style={{width: "100%", height: "50vh"}}>
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                    {statisticsForTheYear.map((el, index) => <Pie
                        key={el.defaultData[index]}
                        data={el.defaultData} 
                        dataKey={"profit"} 
                        nameKey={"month"}
                        label
                        style={{fontSize:"2vh"}}
                        outerRadius={"60%"}
                        />)}
                    <Tooltip content={<CustomTooltipForPieChart />}/>
            </PieChart>
        </ResponsiveContainer>
    </div>
}