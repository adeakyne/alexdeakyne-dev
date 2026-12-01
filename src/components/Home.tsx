import headshot from "../assets/headshot.jpg"

function HomePage() {
    return (
        <section>
            <h2>About Me</h2>
            <div className="about">
                <img src={headshot} alt="Alex Deakyne" width="200" />
                <div>
                    <p>
                        I'm a software engineer who builds backend systems and
                        data pipelines in Python and AWS. For the past five
                        years I worked in autonomous driving, first at Lyft
                        Level 5 and then at Woven by Toyota, building the
                        evaluation infrastructure used to measure how each
                        self-driving software release performs, from daily
                        release tracking to metrics reviewed by Toyota
                        leadership.
                    </p>
                    <p>
                        My path here wasn't a straight line. I started as a
                        mechanical engineer, then earned an MS and a PhD in
                        Bioinformatics and Computational Biology at the
                        University of Minnesota, where I built deep learning
                        pipelines for cardiac imaging and virtual reality tools
                        for surgical education. That mix of engineering,
                        research and machine learning still shapes how I
                        approach problems, and it's led to two pending patents
                        in applied ML and LLMs.
                    </p>
                    <p>
                        After five years in San Francisco, I recently moved to
                        Madison, Wisconsin, and I'm looking for my next
                        opportunity to bring that experience to a new team.
                        Outside of work you'll find me skiing, hiking, cooking,
                        walking my dog, or playing video games.
                    </p>
                </div>
            </div>
            <h3>Find Me Online</h3>
            <ul className="link-cards">
                <li>
                    <a
                        href="https://github.com/adeakyne"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                </li>
                <li>
                    <a
                        href="https://www.linkedin.com/in/alex-deakyne-phd-36091a81"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>
                </li>
                <li>
                    <a href="mailto:adeakyne@alexdeakyne.dev">Email</a>
                </li>
            </ul>
        </section>
    )
}

export default HomePage
