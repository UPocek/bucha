import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaDiet } from '@/lib/blog-pages/kombucha-diet';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function KombuhaDijeteBlog() {
    return <LocalizedBlogPage page={kombuchaDiet} />;
}
