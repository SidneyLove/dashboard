import './CustomTooltip_style.css';

export const CustomTooltipForPieChart = ({ active, payload, label }) => {
    const month = payload?.[0]?.payload?.month ?? "—";
    if ( active && payload && payload.length ) {
        return (
            <div className='customTooltip'>
                <p className='customTooltip_text'>{month}</p>
            </div>
        )
    }

    return null;
}