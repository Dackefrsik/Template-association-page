function Footer() {

    const footerSections = [
        {
            title: "Navigation",
            links: ["About", "Programs", "Board", "Events", "Contact"]
        },
        {
            title: "Läs mer",
            links: ["Nollning", "Galleri", "Sittning", "Partners", "Föreningear", "Sånger", "Nyheter", "Tentor"]
        }
    ]

    const legalLinks = ["Privacy", "Terms", "Cookies"]

    const socialLinks = ["Facebook", "Instagram", "Hitract"]

    const linkStyle = "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"

    return (
        <footer className="w-full mt-auto border-t border-gray-200">

            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">

                {/* Navigation */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">

                    <div className="flex flex-col items-center">
                        <h2 className="footer-section-title-border-bottom text-sm">Förening</h2>
                        <p className="">adress</p>
                    </div>

                    {footerSections.map((section) => (
                        <nav
                            key={section.title}
                            aria-label={section.title}
                        >
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white footer-section-title-border-bottom mx-auto">
                                {section.title}
                            </h2>

                            <ul className="mt-2 space-y-1 text-sm">
                                {section.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className={linkStyle}>
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                </div>

                {/* Bottom section */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col lg:flex-row items-center justify-between gap-3">
                    {/* Legal links */}
                    <nav aria-label="Legal">
                        <ul className="flex flex-wrap justify-center gap-4 text-sm">
                            {legalLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className={linkStyle}>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Social media */}
                    <nav aria-label="Social media">
                        <ul className="flex flex-wrap justify-center gap-4 text-sm">
                            {socialLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className={linkStyle}>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                </div>

            </div>

        </footer>
    )
}

export default Footer;