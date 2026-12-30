import Seo from '../components/layout/Seo';
import { getWebPageNode, SITE_URL } from '../lib/schema';
import PageHeader from '../components/layout/PageHeader';
import Reveal from '../components/motion/Reveal';

const sections = [
  {
    title: 'About the Policy',
    body: `At Massive Designs, the protection of our customers is our main concern and we regard it as our own. Despite the fact that we gather data from our customers, it is simply used to make enhancements in our client administrations. Our organization recognizes that the support and utilization of our customers' data is our obligation. We DO NOT lease or sell the data that our customers give us on the web. This policy depicts how the individual data of our customer gathered by us is utilized, why we gather it, and how we use it. It is inside our arrangement that we depict the decisions you can make about how we can gather and utilize your data.`,
  },
  {
    title: '1. Information We Collect',
    list: [
      'Personal Information: We may collect personal information such as your name, email address, phone number, and other contact details when you engage with our services.',
      'Usage Information: We collect information about your interactions with our website, including pages visited, time spent, and other browsing activities.',
      'Device Information: We may collect information about the device you use to access our services, such as the device type, operating system, and browser.',
      'Cookies and Similar Technologies: We use cookies and similar technologies to enhance your experience on our website and to collect data for analytics purposes.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    list: [
      'Providing Services: We use your personal information to provide you with our design and development services.',
      'Communication: We may use your contact information to communicate with you about our services, updates, discounts and promotions.',
      'Analytics: We analyze usage patterns to improve the functionality and user experience of our website.',
    ],
  },
  {
    title: '3. Information Sharing and Disclosure',
    list: [
      'Legal Compliance: We may disclose your information to comply with applicable laws, regulations, or legal processes.',
      'Sharing Information: No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the stated categories in this privacy policy exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',
    ],
  },
  {
    title: '4. Your Choices',
    list: [
      'Opt-In / Opt-Out: Upon messaging opt-in, the end user agrees to receive messages from Massive Designs regarding promotional communications. End users can opt-out by replying STOP or request more information by replying HELP. Message frequency varies. Message and data rates may apply.',
      'Cookies: You can set your browser to refuse cookies, but this may affect the functionality of our website.',
    ],
  },
  {
    title: '5. Security',
    body: 'We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure.',
  },
  {
    title: '6. Contact Us',
    body: (
      <>
        If you have any questions or concerns about this Privacy Policy, please contact us at{' '}
        <strong className="text-white">info@massive-designs.com</strong> or{' '}
        <strong className="text-white">+1 786 936 4483</strong>. By using our services, you agree to the terms
        outlined in this Privacy Policy.
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy - Massive Designs"
        description="At Massive Designs, your privacy is our priority. Learn how we collect, use, and protect your personal information, no data selling, only secure service."
        path="/privacy-policy"
        schemaGraph={[
          getWebPageNode({
            slug: 'privacy-policy',
            pageName: 'Privacy Policy - Massive Designs',
            pageDescription:
              'At Massive Designs, your privacy is our priority. Learn how we collect, use, and protect your personal information, no data selling, only secure service.',
            breadcrumb: [{ name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy/` }],
          }),
        ].flat()}
      />
      <PageHeader title="Privacy Policy" crumb="Privacy Policy" />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Your Data Matters</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Our <span className="text-primary">Privacy Policy</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/50">
              We respect your privacy and are committed to protecting the personal information you share with us.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-12 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5"
          >
            {sections.map((section) => (
              <div key={section.title} className="p-8 sm:p-10">
                <h3 className="text-lg text-white sm:text-xl">{section.title}</h3>
                {section.body && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/50">{section.body}</p>
                )}
                {section.list && (
                  <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/50">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
