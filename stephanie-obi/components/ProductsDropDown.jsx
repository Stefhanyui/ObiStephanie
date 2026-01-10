import "../styles/ProductsDropDown.scss"

export default function ProductsDropDown({ link, title, role, status, focus, platform }) {
    return (
        <a href={link} className="products__drop-down">
            <h2>{title}</h2>
            <div className="products__drop-down__content">
                <p><span>Role:</span> {role}</p>
                <p><span>Status:</span> {status}</p>
                <p><span>Focus:</span> {focus}</p>
                <p><span>Platform:</span> {platform}</p>
            </div>
        </a>
    )
}