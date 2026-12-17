

function Programs(){

    let bachlors = [
        {name : "Turism"},
        {name : "Statsvetenskap"}
    ]

    let masters = [
        {name : "Avancerad Turism"},
        {name : "Avancerad Statsvetenskap"}
    ]

    return (
        <div className="container mx-auto ">
            <div className="flex flex-col gap-2 ">
                <div className="header-border flex justify-center mx-auto">
                    <h1 className="text-6xl mt-2 sm:mt-5 pb-2">Programs</h1>
                </div>
                 <div className="flex justify-center flex-col item-center">
                    <h2 className="flex justify-center text-2xl">Bachlor's degrees</h2>
                    <p className="flex justify-center">We have the folowing bachlor's degrees</p>
                </div>

                <div className="content-border flex flex-col mx-auto w-1/2">
                
                    <div className="flex items-center flex-col ">
                        {bachlors.map((bachlor, i) => {
                            return <div key={i} className="degree flex justify-center w-full">{bachlor.name}</div>
                        })}
                    </div>
                </div>

                <div className="section-border-bottom mx-auto"></div>

                <div className="flex justify-center flex-col items-center">
                    <h2 className="flex justify-center text-2xl">Master programs</h2>
                    <p className="flex justify-center">We have the following master programs</p>
                </div>
                <div className="content-border flex flex-col mx-auto w-1/2 mb-2">
                    
                    <div className="flex items-center flex-col">
                        <ol className="w-full ">
                        {masters.map((master, i) => {
                            return <li key={i} className="degree w-full flex flex-col items-center"> 
                                    <p className="">{master.name}</p>
                                </li>
                        })}
                        </ol>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Programs;