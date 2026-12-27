import { series } from '../lib/site';
import { formatDate } from '../lib/posts';

export default function PostCard({ post }) {
  return (
    <li className="post-card">
      <p className="meta">
        {post.series && <span className="series">{series[post.series] || post.series}</span>}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h3><a href={`/blog/${post.slug}/`}>{post.title}</a></h3>
      <p>{post.description}</p>
    </li>
  );
}
