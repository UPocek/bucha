import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaAnyoneCanMake } from '@/lib/blog-pages/kombucha-anyone-can-make';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function MozeSvakoPravitiKombuhuBlog() {
    return <LocalizedBlogPage page={kombuchaAnyoneCanMake} />;
}
