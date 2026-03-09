import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export const Apps = () => {

    const apps = [
        {
            id: 1,
            name: "Time Tracker",
            description: "Track work hours, productivity, and time spent on tasks with detailed reports.",
            image: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
            link: "/timetracker"
        },{
            id: 1,
            name: "Tech Club Tracker",
            description: "Track work hours, productivity, and time spent on tasks with detailed reports.",
            image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
            link: "/techclubtracker"
        },{
            id: 2,
            name: "Point of Sale",
            description: "Manage sales, inventory, and transactions for your business in one place.",
            image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae",
            link: "/pos"
        },{
            id: 3,
            name: "Payroll",
            description: "Handle employee salaries, payments, tax deductions, and payroll reports easily.",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
            link: "/gdbuild"
        },{
            id: 4,
            name: "Susu",
            description: "Manage group savings, contributions, and payouts with a modern digital savings system.",
            image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d",
            link: "/susu"
        },{
            id: 5,
            name: "Tech Club",
            description: "Community platform for developers and tech enthusiasts to collaborate and grow.",
            image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
            link: "/techclub"
        },{
            id: 5,
            name: "Restaurant",
            description: "Community platform for developers and tech enthusiasts to collaborate and grow.",
            image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
            link: "/restaurant"
        }
    ];

    return (
        <div className="bg-light min-vh-100">

            {/* HERO */}
            <section className="container text-center py-5">

                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    className="display-5 fw-bold mb-3"
                >
                    Explore Our Applications
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: .2 }}
                    className="text-muted mx-auto"
                    style={{ maxWidth: 650 }}
                >
                    A collection of powerful digital tools designed to improve productivity,
                    organization, and everyday life.
                </motion.p>

            </section>


            {/* APPS GRID */}
            <section className="container pb-5">

                <div className="row g-4">

                    {apps.map((app) => (

                        <div key={app.id} className="col-xl-3 col-lg-4 col-md-6">

                            <motion.div
                                whileHover={{ y: -6 }}
                                className="card h-100 shadow-sm border-0 p-0"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.location.href = app.link}
                            >

                                {/* IMAGE */}
                                <div className="ratio ratio-16x9">
                                    <img
                                        src={app.image}
                                        alt={app.name}
                                        className="img-fluid object-fit-cover"
                                    />
                                </div>

                                {/* BODY */}
                                <div className="card-body d-flex flex-column">

                                    <h5 className="fw-bold">
                                        {app.name}
                                    </h5>

                                    <p className="text-muted small">
                                        {app.description}
                                    </p>

                                    <div className="mt-auto text-primary fw-semibold d-flex align-items-center justify-content-center gap-2">
                                        Open App <FaArrowRight />
                                    </div>

                                </div>
                            </motion.div>

                        </div>

                    ))}

                </div>

            </section>


            {/* BOTTOM */}
            <section className="bg-white text-center py-5 border-top">

                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="fw-bold mb-3"
                >
                    Building Tools That Make Life Easier
                </motion.h3>

                <p className="text-muted mx-auto mb-4" style={{ maxWidth: 600 }}>
                    Our applications are designed to solve real problems with
                    elegant interfaces, powerful features, and seamless experiences.
                </p>

                <button className="btn btn-primary px-4">
                    Learn More
                </button>

            </section>

        </div>
    );
};