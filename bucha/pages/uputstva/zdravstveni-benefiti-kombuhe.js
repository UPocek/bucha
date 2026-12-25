import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaHealthBenefits } from '@/lib/blog-pages/kombucha-health-benefits';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function KoristiKombuheBlog() {
    return <LocalizedBlogPage page={kombuchaHealthBenefits} />;
}
