import './CustomTooltip_style.css';

export const CustomTooltipForAreaChart = ({ active, payload, label }) => {
    if ( active && payload && payload.length ) {
        return (
            <div className="customTooltip">
                <p className='customTooltip_text'>{payload[0].payload.month}</p>
                <p className='customTooltip_text'>{"Продано: " + payload[0].payload.sold}</p>
            </div>
        )
    }

    return null;
}