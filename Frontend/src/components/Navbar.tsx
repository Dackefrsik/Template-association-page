import { useRef, useEffect } from "react"
import type { Dispatch, SetStateAction } from "react"


interface NavbarProps {
    setTab: Dispatch<SetStateAction<string>>,
    title : String
}

function Navbar({setTab, title} : NavbarProps){


    const mobileMenuRef = useRef<HTMLElement>(null)
    const mobileMenuToggleRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const mobileMenu = mobileMenuRef.current
        const mobileMenuToggle = mobileMenuToggleRef.current

        if(!mobileMenu || !mobileMenuToggle ) {
            return;
        }

        const handleToggle = (event: ToggleEvent) => {
            mobileMenuToggle.setAttribute(
                "arial-expanded",
                String(event.newState === "open")
            )
        }

        mobileMenu.addEventListener("toggle", handleToggle)

        return () => {
            mobileMenu.removeEventListener("toggle", handleToggle)
        }
        
    }, [])
    
    function changeTab(tab : string) {
        setTab(tab)
    }

    return(
      <>
        <header className="bg-white sticky top-0">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex-1 md:flex md:items-center md:gap-12">
                        <a className="block" href="#">
                            <span className="">Home</span>
                        
                        </a>
                    </div>

                    <div className="md:flex md:items-center md:gap-12 flex-row">
                        <nav aria-label="Global" className="hidden md:block">
                            <ul className="flex items-center gap-6 text-sm">
                                <li>
                                <a
                                    className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                    href="#"
                                    onClick={() => changeTab("About")}
                                >
                                    About
                                </a>
                                </li>

                                <li>
                                <a
                                    className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                    href="#"
                                    onClick={() => changeTab("Programs")}
                                >
                                    Programs
                                </a>
                                </li>

                                <li>
                                <a
                                    className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                    href="#"
                                    onClick={() => changeTab("Board")}
                                >
                                    Board
                                </a>
                                </li>

                                <li>
                                <a
                                    className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                    href="#"
                                    onClick={() => changeTab("Events")}
                                >
                                    Events
                                </a>
                                </li>

                                <li>
                                <a
                                    className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                                    href="#"
                                    onClick={() => changeTab("Contact")}
                                >
                                    Contact
                                </a>
                                </li>
                            </ul>
                        </nav>
                        {title === "admin" ? 
                        <div className="flex items-center gap-4">
                            <div className="sm:flex sm:gap-4">
                                <a
                                className="button-log-out rounded-md bg-teal-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm hidden sm:block"
                                href="#"
                                >
                                Log out
                                </a>
                            </div>
                        </div> : ""
                        }

                        <div className="block md:hidden">
                            <button
                                ref={mobileMenuToggleRef}
                                type="button"
                                popoverTarget="mobile-menu"
                                aria-expanded="false"
                                aria-controls="mobile-menu"
                                className="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75 dark:bg-gray-800 dark:text-white dark:hover:text-white/75"
                            >
                            <span className="sr-only">Toggle menu</span>

                            <svg
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                className="size-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                stroke-width="2"
                            >
                                <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                            </button>
                        </div>
                    </div>
                </div>
                </div>
            <nav
                ref={mobileMenuRef}
                id="mobile-menu"
                popover="auto"
                aria-label="Mobile"
                className="inset-x-0 top-16 bottom-auto m-0 h-auto w-full border-0 border-b border-gray-200 bg-white p-4 shadow-sm md:hidden dark:border-gray-800 dark:bg-gray-900"
            >
                <ul className="space-y-1">
                    <li>
                        <a
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        href="#"
                        onClick={() => changeTab("About")}
                        >
                        About
                        </a>
                    </li>

                    <li>
                        <a
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        href="#"
                        onClick={() => changeTab("Programs")}
                        >
                        Programs
                        </a>
                    </li>

                    <li>
                        <a
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        href="#"
                        onClick={() => changeTab("Board")}                        >
                        Board
                        </a>
                    </li>

                    <li>
                        <a
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        href="#"
                       onClick={() => changeTab("Events")}
                        >
                        Events
                        </a>
                    </li>

                    <li>
                        <a
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        href="#"
                        onClick={() => changeTab("Contact")}
                        >
                        Contact
                        </a>
                    </li>

                    <li>
                        <a
                            className="rounded-md bg-teal-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm dark:hover:bg-teal-800 sm:hidden"
                            href="#"
                            >
                            Log out
                            </a>
                    </li>
                </ul>
            </nav>
            </header>
      </>  
    )
}

export default Navbar;