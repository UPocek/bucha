import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaSideEffects } from '@/lib/blog-pages/kombucha-side-effects';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function KombuhaNuspojaveRiziciBlog() {
    return <LocalizedBlogPage page={kombuchaSideEffects} />;
}
