import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaHowToMake } from '@/lib/blog-pages/kombucha-how-to-make';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function KakoSePraviKombuhaBlog() {
    return <LocalizedBlogPage page={kombuchaHowToMake} />;
}
