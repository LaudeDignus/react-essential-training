async function getHotelData(){
    const res = await fetch('https://snowtooth-hotel-api.fly.dev')
    return res.json();
}

function HotelBlock({name,capacity}){
    return(
    <>
        <h2>{name}</h2>
        <p>{capacity}</p>
    </>)
}

export default async function Hotel(){
    const data = await getHotelData()
    console.log(data)
    return (
        <>
            <div>
                <h1>Hotel Info</h1>
                <div>{data.map((hotel)=>(<div key={hotel.id}><HotelBlock name={hotel.name} capacity={hotel.capacity}/></div>))}</div>
            </div>
        </>
    )
}