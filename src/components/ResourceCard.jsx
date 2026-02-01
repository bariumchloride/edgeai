import './ResourceCard.css'

const ResourceCard = ({ type, title, description, url, author }) => {
    const typeConfig = {
        book: { icon: '📚', badge: 'badge-book', label: 'Book' },
        video: { icon: '🎬', badge: 'badge-video', label: 'Video' },
        article: { icon: '📄', badge: 'badge-article', label: 'Article' },
        interactive: { icon: '🎮', badge: 'badge-interactive', label: 'Interactive' },
    }

    const config = typeConfig[type] || typeConfig.article

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="resource-card"
        >
            <div className="resource-icon">{config.icon}</div>
            <div className="resource-content">
                <span className={`badge ${config.badge}`}>{config.label}</span>
                <h5>{title}</h5>
                {author && <span className="resource-author">by {author}</span>}
                <p>{description}</p>
            </div>
            <span className="resource-arrow">→</span>
        </a>
    )
}

export default ResourceCard
