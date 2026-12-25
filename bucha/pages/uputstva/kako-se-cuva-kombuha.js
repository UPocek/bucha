import LocalizedBlogPage from '@/components/content/LocalizedBlogPage';
import { kombuchaStorage } from '@/lib/blog-pages/kombucha-storage';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function CuvanjeKombuhaBlog() {
    return <LocalizedBlogPage page={kombuchaStorage} />;
}
