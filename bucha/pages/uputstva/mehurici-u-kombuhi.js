import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaBubbles } from '@/lib/blog-pages/kombucha-bubbles';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function MehuriciKombuhaBlog() {
    return <LocalizedBlogPage page={kombuchaBubbles} />;
}
