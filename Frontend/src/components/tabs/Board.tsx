import { useEffect, useState } from "react";
import type { ReactNode } from "react";

function Board() {

    const [board, setBoard] = useState<ReactNode[]>([])

    const boardMembers = [
        {
            id: 1,
            name: "Erik Andersson",
            role: "Chairperson",
            email: "chairperson@example.com",
            program: "Computer Science",
            image: "",
            description: "Responsible for leading the association and coordinating the board."
        },
        {
            id: 2,
            name: "Emma Johansson",
            role: "Vice Chairperson",
            email: "vice@example.com",
            program: "Political Science",
            image: "",
            description: "Supports the chairperson and assists with the association's operations."
        },
        {
            id: 3,
            name: "Oscar Karlsson",
            role: "Treasurer",
            email: "treasurer@example.com",
            program: "Business Administration",
            image: "",
            description: "Responsible for the association's finances and budget."
        },
        {
            id: 4,
            name: "Sara Nilsson",
            role: "Secretary",
            email: "secretary@example.com",
            program: "Tourism",
            image: "",
            description: "Responsible for meeting minutes and documentation."
        },
        {
            id: 5,
            name: "Anton Larsson",
            role: "Event Manager",
            email: "events@example.com",
            program: "Information Systems",
            image: "",
            description: "Plans and coordinates social events and activities."
        },
        {
            id: 6,
            name: "Julia Eriksson",
            role: "Communications Manager",
            email: "communications@example.com",
            program: "Media and Communication",
            image: "",
            description: "Responsible for social media and external communication."
        }
    ]

    useEffect(() => {
        
        let boardRow: ReactNode[] = []

        boardMembers.map((boardMember) => {
            let card = <div className="col-span-4 content-border w-full board-card">
                <div className="flex flex-col">
                        <h2 className="text-2xl mb-1">{boardMember.role}</h2>
                        <img src={boardMember.image} alt="Boardmember image" className={`${boardMember.image === "" ? "placeholder" : ""}`}/>
                        <div className="board-card-body">
                            <h3>Name: {boardMember.name}</h3>
                           
                            <p>{boardMember.description}</p>
                            <p>Program: {boardMember.program}</p>
                            <p>Email: {boardMember.email}</p>
                            
                        </div>
                    </div>
                </div>

        boardRow.push(card)
        })

        setBoard(boardRow)

    }, [])

    return (
        <div className="container w-full flex  mx-auto flex-col items-center">
                <h1 className="flex justify-center text-6xl mt-2 sm:mt-5 mb-2 ">Board</h1>
                <p className="text-2xl mb-5 pb-2 header-border flex justify-center">This is out current board members</p>
                <div className="grid grid-cols-8 gap-10">
                {board} 

            </div>
                                    <div className="section-border-bottom w-full"></div>

        </div>

    )
}

export default Board;