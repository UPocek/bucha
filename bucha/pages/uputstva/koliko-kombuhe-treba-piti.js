import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaDosage } from '@/lib/blog-pages/kombucha-dosage';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function BezbednostKombuheBlog() {
    return <LocalizedBlogPage page={kombuchaDosage} />;
}
