import "../../styles/sections/Products.scss"
import ProductsDropDown from "../ProductsDropDown"


const mobileProducts = [
    {
        id: 1,
        link: "https://prodiora.com/",
        title: "prodiora.com",
        role: "Lead UI Designer",
        status: "Live",
        focus: "UI, UX, design system",
        platform: "Mobile"
    },
    {
        id: 2,
        link: "https://uat.gamms.app/",
        title: "uat.gamms.app",
        role: "Product Designer",
        status: "In progress",
        focus: "UX interactions",
        platform: "Mobile"
    },
    {
        id: 3,
        link: "https://brandsquare.app/",
        title: "brandsquare.app",
        role: "Lead UI Designer",
        status: "Live",
        focus: "UI, UX, design system",
        platform: "Mobile"
    },
    {
        id: 4,
        link: "https://aktok.io/",
        title: "aktok.io",
        role: "Product Designer",
        status: "Live",
        focus: "UI, UX, interactions",
        platform: "Mobile"
    }
]

const desktopProducts = [
    {
        id: 1,
        link: "https://prodiora.com/dashboard",
        title: "prodiora.com/dashboard",
        role: "Lead UI Designer",
        status: "Live",
        focus: "UI, UX, design system",
        platform: "Desktop"
    },
    {
        id: 2,
        link: "https://uat.gamms.app/communities",
        title: "uat.gamms.app/communities",
        role: "Product Designer",
        status: "In progress",
        focus: "UX interactions",
        platform: "Desktop"
    },
    {
        id: 3,
        link: "https://brandsquare.app/",
        title: "Internal dashboard",
        role: "Lead UI Designer",
        status: "Live",
        focus: "UI, UX, design system",
        platform: "Desktop"
    }
]

export default function Products() {
    return (
        <>
            <section className="products">
                <div>
                    <h2>Mobile Products</h2>
                    <p>Mobile-first experiences designed for clarity, speed, and real-world usage</p>
                </div>
                <ul>
                    {mobileProducts.map(product => (
                        <ProductsDropDown
                            key={product.id}
                            link={product.link}
                            title={product.title}
                            role={product.role}
                            status={product.status}
                            focus={product.focus}
                            platform={product.platform}
                        />
                    ))}
                </ul>
            </section>
            <section className="products">
                <div>
                    <h2>Desktop Products</h2>
                    <p>Complex desktop experiences focused on data, workflows, and scalability.</p>
                </div>
                <ul>
                    {desktopProducts.map(product => (
                        <ProductsDropDown
                            key={product.id}
                            link={product.link}
                            title={product.title}
                            role={product.role}
                            status={product.status}
                            focus={product.focus}
                            platform={product.platform}
                        />
                    ))}
                </ul>
            </section>
        </>
    );
}