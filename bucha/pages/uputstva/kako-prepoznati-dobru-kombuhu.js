import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaQuality } from '@/lib/blog-pages/kombucha-quality';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function PrepoznavanjeDobreKombuheBlog() {
    return <LocalizedBlogPage page={kombuchaQuality} />;
}
