import "../styles/Footer.scss"

export default function Footer() {
    return (
        <footer>
            <hr />
            <div>
                <div>
                    <p>
                        Thank you for scrolling. If you're interested in working together, exploring a product idea, or reviewing a proposal —
                    </p>
                    <a href="tel:+234 803 303 1700">Book a discovery call</a>
                </div>
                <small>See the full case studies, process, and outcomes behind these products</small>
            </div>
            <small>© {new Date().getFullYear()} Stephanie Obi. All rights reserved.</small>
        </footer>
    );
}