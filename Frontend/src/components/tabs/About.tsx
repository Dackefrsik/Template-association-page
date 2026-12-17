import { useEffect } from "react"
import { PhotoIcon } from "@heroicons/react/24/solid"
import { UserPlusIcon, UserGroupIcon } from "@heroicons/react/24/outline"

function About(){

    useEffect(() => {
        console.log("About")
    })

    return(
        <div className="container">
            <div className="content-border mt-2 sm:mt-5 w-3/4 sm:w-1/2 mx-auto">
                <h2 className="mb-2 sm:mb-5 flex justify-center text-4xl">
                    Sponsors
                </h2>

                <div className="flex justify-evenly">
                    <PhotoIcon className="size-14"/>
                    <PhotoIcon className="size-14"/>
                </div>

            </div>
            

            <div className="content-border mt-2 sm:mt-5 w-3/4 sm:w-1/2 mx-auto">
                <h2 className="mb-2 sm:mb-5 flex justify-center text-4xl">About association</h2>
                <div className="grid grid-cols-12">
                    
                    <div className="hidden col-span-4 sm:flex justify-center items-center">
                        <UserGroupIcon className="size-20"/>
                    </div>
                            
                    <div className="col-span-12 sm:col-span-8">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, doloremque. Eius quo minus pariatur reprehenderit unde vero aliquid incidunt quis totam dignissimos, nobis, deleniti recusandae possimus fugit molestias! Animi, sunt!
                    </div>
                </div>
            </div>

            <div className="content-border mt-2 sm:mt-5 w-3/4 sm:w-1/2 mx-auto mb-2">
                <h2 className="mb-2 sm:mb-5 flex justify-center text-4xl">Who can join?</h2>
                <div className="grid grid-cols-12">
                    <div className="col-span-12 sm:col-span-8">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita, a! Illum iste excepturi labore, dicta sed, aperiam, minima natus nisi et rerum doloribus odit quasi obcaecati. Natus provident iste eius.
                        Optio magni nisi enim! Voluptatem eius nesciunt vel blanditiis, cumque suscipit veniam rem! Nostrum exercitationem iusto ratione delectus voluptatum, consequuntur aliquid at assumenda repudiandae aspernatur praesentium dicta, hic laborum animi!
                        Architecto eius harum error ipsa, adipisci nemo, repudiandae eum doloribus repellendus rerum earum ab minus voluptate officia? Quibusdam incidunt dolorum, praesentium cumque vero voluptates debitis inventore maiores ut dicta. Facilis!
                    </div>
                    <div className="hidden col-span-4 sm:flex justify-center items-center">
                        <UserPlusIcon className="size-20"/>
                    </div>
                </div>           
            </div>
        </div>
    )
}

export default About