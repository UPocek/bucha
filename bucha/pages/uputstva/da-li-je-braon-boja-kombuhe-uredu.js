import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaBrownColor } from '@/lib/blog-pages/kombucha-brown-color';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function SmediKonciKombuhaBlog() {
    return <LocalizedBlogPage page={kombuchaBrownColor} />;
}
