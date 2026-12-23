import { ChevronRight } from '@/components/icons';
import Link from 'next/link';
import { Metadata } from 'next';
import articles from '@/lib/new-articles.json';


export const metadata: Metadata = {
  title: 'المدونة | فني كهرباء الامارات | 0505001597',
  description: 'مقالات ونصائح حول صيانة الكهرباء، التمديدات الكهربائية، والتعامل مع الأعطال في منازل دبي والشارقة وعجمان. اتصل على 0505001597.',
  alternates: {
    canonical: "https://www.fannielectricuae.com/blog",
  },
  keywords: ['فني كهرباء الامارات', 'كهربائي دبي', 'كهربائي الشارقة', 'كهربائي عجمان', 'صيانة كهرباء', 'تمديدات كهربائية'],
  openGraph: {
    type: 'website',
    locale: 'ar_AE',
    url: 'https://www.fannielectricuae.com/blog',
    title: `المدونة | فني كهرباء الامارات`,
    description: 'مقالات ونصائح عملية حول صيانة الكهرباء والتمديدات وإصلاح الأعطال في دبي والشارقة وعجمان.',
    siteName: 'فني كهرباء الامارات',
  },
};

const existingPosts = [
  {
    title: 'ارقام فنيين كهرباء منازل في الإمارات 0505001597',
    slug: 'electrician-number-uae',
    excerpt: 'شركة فني كهرباء الإمارات تقدم خدمة سريعة بأسعار واضحة ورقم مباشر لجميع أعمال الكهرباء في دبي والشارقة وعجمان، اتصل الآن 0505001597!',
  },
  {
    title: 'الدليل الشامل لمعلم كهربائي محترف في الإمارات 0505001597',
    slug: 'master-electrician-uae-guide',
    excerpt: 'شركة فني كهرباء الإمارات يقدم خدمات معلم كهربائي محترف في دبي، الشارقة، وعجمان، مع استجابة سريعة، أسعار واضحة، فقط اتصل الآن 0505001597!',
  },
  {
    title: 'احصل على رقم فني كهربائي في الإمارات 0505001597',
    slug: 'get-electrician-number-uae',
    excerpt: 'تبحث عن رقم فني كهربائي موثوق في دبي، الشارقة، وعجمان؟ فني كهرباء الإمارات يقدم خدمة سريعة على مدار الساعة، تواصل الآن على 0505001597',
  },
  {
    title: 'كهربائي في دبي متاح 24 ساعة | 0505001597',
    slug: 'electrician-in-dubai-24h',
    excerpt: 'هل تبحث عن كهربائي في دبي يصلك بسرعة وأمان؟ فني كهرباء الإمارات يقدم خدمات كهربائي منازل في دبي على مدار الساعة بأسعار واضحة، اتصل الآن على 0505001597.',
  },
  {
    title: 'كهربائي منازل بدبي: دليلك لخدمة كهربائية سريعة 0505001597',
    slug: 'home-electrician-dubai-guide',
    excerpt: 'تبحث عن كهربائي منازل بدبي يحل مشكلتك بسرعة وأمان؟ تعرف على أفضل الحلول لتصليح كهرباء المنازل مع فني كهرباء الامارات. اتصل على 0505001597',
  },
  {
    title: 'معلم كهرباء بدبي: دليلك لاختيار الأفضل بثقة وأمان 0505001597',
    slug: 'master-electrician-dubai',
    excerpt: 'تبحث عن معلم كهرباء بدبي محترف وسريع؟ فني كهرباء الإمارات يوفر كهربائي منازل معتمد لإصلاح الأعطال والتمديدات على مدار الساعة. اتصل الآن 0505001597.',
  },
  {
    title: 'معلم كهرباء الشارقة: دليلك لاختيار الأفضل بثقة 0505001597',
    slug: 'master-electrician-sharjah',
    excerpt: 'تبحث عن معلم كهرباء الشارقة موثوق وسريع الاستجابة؟ يقدم لك موقع فني كهرباء الإمارات أفضل الفنيين المعتمدين لإصلاح الأعطال والتمديدات على مدار الساعة في جميع أحياء الشارقة.',
  },
  {
    title: 'كهربائي في الشارقة | 0505001597',
    slug: 'electrician-in-sharjah-guide',
    excerpt: 'هل تبحث عن كهربائي بالشارقة يحل مشكلتك الكهربائية بسرعة وأمان؟ اكتشف في هذا الدليل أسباب انقطاع الكهرباء وأفضل الطرق لاختيار فني موثوق ومحترف.',
  },
  {
    title: 'كهربائي 24 ساعة في دبي والشارقة وعجمان | 0505001597',
    slug: '24h-electrician-dubai-sharjah-ajman',
    excerpt: 'كهربائي 24 ساعة في دبي والشارقة وعجمان يصلك خلال دقائق لحل أي عطل كهربائي طارئ، تعرف على خدماتنا وأسعارنا ومناطق التغطية مع فني كهرباء الامارات.',
  },
  {
    title: 'كهربائي منازل بالشارقة: دليلك لأفضل خدمة صيانة سريعة 0505001597',
    slug: 'house-electrician-sharjah',
    excerpt: 'تبحث عن كهربائي منازل بالشارقة يصلك بسرعة؟ نقدم لك في فني كهرباء الامارات خدمات صيانة وإصلاح الأعطال بأسعار واضحة وضمان معتمد. اتصل الآن 0505001597',
  },
  {
    title: 'كهربائي منازل في عجمان: دليلك الشامل لخدمة سريعة وآمنة 0505001597',
    slug: 'home-electrician-ajman-guide',
    excerpt: 'تبحث عن كهربائي منازل في عجمان؟ يقدم فني كهرباء الإمارات أفضل خدمات الصيانة والتمديدات بأسعار واضحة وضمان معتمد. اتصل الآن 0505001597.',
  },
  {
    title: 'كهربائي في عجمان | 0505001597',
    slug: 'electrician-in-ajman-24h',
    excerpt: 'هل تبحث عن كهربائي في عجمان موثوق وسريع؟ يقدم لك فني كهرباء الإمارات أفضل خدمات تصليح كهرباء المنازل والتمديدات بأسعار واضحة وضمان معتمد على مدار 24 ساعة. اتصل الآن على 0505001597.',
  },
  {
    title: 'أفضل كهربائي منازل في الشارقة وعجمان | 0505001597',
    slug: 'top-electrician-sharjah-ajman',
    excerpt: 'تبحث عن أفضل كهربائي منازل في الشارقة وعجمان؟ يقدم فني كهرباء الامارات خدمات صيانة وتأسيس شاملة وسريعة على مدار 24 ساعة بأسعار واضحة وضمان معتمد. اتصل الآن 0505001597',
  },
  {
    title: 'أفضل كهربائي في دبي والشارقة وعجمان | 0505001597',
    slug: 'best-electrician-dubai-sharjah-ajman',
    excerpt: 'تبحث عن أفضل كهربائي في دبي والشارقة وعجمان؟ يقدم فني كهرباء الإمارات خدمة سريعة وموثوقة على مدار الساعة بأسعار واضحة وضمان معتمد. اتصل الآن 0505001597',
  },
  {
    title: 'تأسيس كهرباء المنازل الذكية في الإمارات | 0505001597',
    slug: 'smart-home-electrical-installation-uae',
    excerpt: 'دليلك الشامل لتأسيس كهرباء المنازل الذكية في الإمارات مع فني كهرباء الامارات، خطوة بخطوة من البنية التحتية إلى التركيب والبرمجة بأسعار واضحة وضمان معتمد. اتصل الآن 0505001597',
  },
  {
    title: 'شركة صيانة كهرباء توفر كهربائي منازل وخدمات الكهرباء الاحترافية في الإمارات',
    slug: 'electrical-maintenance-company',
    excerpt: 'شركة صيانة كهرباء معتمدة في دبي والشارقة وعجمان توفر لكم كهربائي منازل متاح 24 ساعة لإصلاح الأعطال والتمديدات الكهربائية.',
  },
  {
    title: 'سبب انقطاع الكهرباء في المنزل وكيفية التعامل مع هذه المشكلة',
    slug: 'power-outage-reasons',
    excerpt: 'تعرف على سبب انقطاع الكهرباء في المنزل وأبرز الأعطال الكهربائية الشائعة، مع حلول فنية سريعة.',
  },
  {
    title: 'كهربائي منازل في عجمان: دليلك الشامل لخدمات كهربائية موثوقة',
    slug: 'electrician-in-ajman-guide',
    excerpt: 'كهربائي منازل في عجمان يقدم خدمات سريعة وموثوقة لجميع أعمال التمديدات والصيانة والإصلاح.',
  },
  {
    title: 'كهربائي منازل في دبي خدمات موثوقة على مدار الساعة',
    slug: 'electrician-in-dubai-services',
    excerpt: 'كهربائي منازل في دبي متخصص في إصلاح الأعطال والتمديدات الكهربائية، تواصل مع فني كهرباء معتمد في الإمارات الآن.',
  },
  {
    title: 'كهربائي منازل في الشارقة: خدمات احترافية وطوارئ 24 ساعة',
    slug: 'electrician-in-sharjah-services',
    excerpt: 'كهربائي منازل في الشارقة يقدم خدمات احترافية تشمل الصيانة والتركيب والإصلاح، مع سرعة استجابة وضمان جودة العمل.',
  },
  {
    title: 'فني تمديدات كهربائية متخصص في تركيب وصيانة الشبكات',
    slug: 'electrical-wiring-technician',
    excerpt: 'فني تمديدات كهربائية متخصص في تركيب وصيانة الشبكات الكهربائية داخل المنازل، يضمن توزيع الأحمال بشكل آمن.',
  },
  {
    title: 'التماس كهربائي: أسبابه ومخاطره وكيفية التعامل معه',
    slug: 'electrical-short-circuit',
    excerpt: 'يحدث التماس كهربائي عند تلامس الأسلاك بشكل خاطئ، مما يسبب شررًا أو حرارة عالية وقد تؤدي إلى تلف الأجهزة أو نشوب حرائق خطيرة.',
  }
];

const newPosts = articles.map((article) => ({
  title: article.title,
  slug: article.slug,
  excerpt: article.description,
  published: "published" in article ? article.published : undefined,
}));

const posts = [
  ...newPosts.filter((post) => post.published),
  ...existingPosts,
  ...newPosts.filter((post) => !post.published),
];

export default function BlogIndex() {
  return (
    <>
      <div className="bg-[#F3F3F3] text-sm py-2 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 w-full flex items-center gap-2 text-gray-600">
          <Link href="/" className="hover:underline hover:text-amazon-orange">الرئيسية</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900 font-bold">المدونة</span>
        </div>
      </div>

      <div className="bg-amazon-light py-10">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <h1 className="text-3xl md:text-4xl font-bold text-amazon-blue mb-8 border-b border-gray-200 pb-4">
            المدونة والنصائح الكهربائية
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full group"
              >
                <h2 className="text-xl font-bold text-amazon-blue mb-3 group-hover:text-amazon-orange transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 flex-grow line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="text-amazon-orange font-bold text-sm flex items-center gap-1 mt-auto">
                  اقرأ المزيد <ChevronRight className="w-4 h-4 rotate-180" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context':'https://schema.org', '@type':'CollectionPage', url:'https://www.fannielectricuae.com/blog', inLanguage:'ar-AE',
        mainEntity:{'@type':'ItemList', itemListElement:posts.map((entry,index)=>({
          '@type':'ListItem', position:index+1, name:entry.title, url:'https://www.fannielectricuae.com/blog/'+entry.slug
        }))}
      }).replace(/</g, '\\u003c') }} />
    </>
  );
}
