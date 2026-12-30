import Seo from '../components/layout/Seo';
import { getWebPageNode, SITE_URL } from '../lib/schema';
import PageHeader from '../components/layout/PageHeader';
import Reveal from '../components/motion/Reveal';
import { brand } from '../lib/brand';

const sections = [
  {
    title: 'Revision Policy',
    body: 'We provide revision depending upon the package you selected. Customers can ask us for unlimited free revisions and we will revise their design without any additional charges provided that the design and concept remain the same. Revision turnaround time would be 48 hours.',
  },
  {
    title: 'Refund Policy / Money Back Guarantee',
    body: `In any event, any deposited funds for a project shall not be subject to refund after delivery if the initial design concepts are approved, or a change is requested, unless ${brand.name} cancels or terminates your contract for a reason other than your breach or non-performance.`,
  },
  {
    title: 'All Refund Requests Will Be Fulfilled As Per the Following Arrangement',
    list: [
      'You make a request when the initial concepts for a logo & website are offered. However, once you approve or request changes in the initial designs, the refund offer becomes void and refund requests will not be entertained.',
      'If a request for refund is made before the delivery of initial design concepts, you would be eligible for a full refund (less 10% service & processing fee).',
      'If a request for refund is made within 48 hours, you would be eligible for a 66% refund (less 10% service & processing fee).',
      'If a request for refund is made between 48-120 hours of the initial design delivery, you would be eligible for a 33% refund (less 10% service & processing fee).',
      'No refund request will be entertained after 120 hours of your initial design delivery; however, since we believe in 100% customer satisfaction you are encouraged to contact us in case of any concern.',
      'No refund request will be entertained if you have not taken any action on your order for 30 days after placing your order. If you want to reactivate your design order, you will be charged a fee depending on your project.',
      'No refund requests will be entertained after the final files have been delivered.',
      'For website packages, no refund will be entertained once website development has been completed or once the website has been deployed live.',
      'For video animation packages, no refund request will be entertained after the designing of the storyboard.',
      'All refund requests should be communicated to the support department. Massive Designs, based on the violation of your user agreement, reserves the right to approve or disapprove your request on a case-by-case basis.',
      'For Design Innovators / Custom packages, refund will be applicable the same as it is on the single packages. For example, if you order a logo and web design service and approve the logo, you can claim refund for the website service only at the time of initial design.',
      "Reasons such as 'change of mind', 'disagreement with partner' or other reasons that do not pertain to the service will not be subject to refund under any circumstances.",
      'A refund request will need to have a valid reason which must be qualified against the design brief and customer feedback for revisions. Unless a concept has not been designed according to the brief, a refund will not be given, however further revisions will be provided until complete satisfaction.',
      'Money back guarantee is based on the order being placed in good faith. Where a customer has placed design orders with more than one design agency for the same job with the intention to claim refund, we do not consider it good faith, and we reserve the right to decline a refund request.',
      'We do not consider it good faith if a refund claim is initiated based on finding another design agency with lower rates or more package features after payment is made. In such a case we reserve the right to decline a refund request.',
      'All design jobs require customer feedback before finalizing the design, therefore it is only fair that the customer gets involved and provides feedback in order to get the desired results.',
      "100% unique design guarantee entitles you to a re-draw if our designed logo is found considerably similar to another existing logo design. Any resemblance to an existing design will be merely a coincidence, and Massive Designs will not accept any responsibility or claim of compensation in such a case. It is the client's responsibility to get their artwork copyrighted.",
    ],
  },
  {
    title: 'How to Claim Your Refund',
    body: (
      <>
        To assure your refund request is approved, please claim your refund specifying your concern by contacting us
        via phone at <strong className="text-white">+1 786 936 4483</strong> or email at{' '}
        <strong className="text-white">info@massive-designs.com</strong>. We will try to resolve your concern by
        virtue of our revision policy immediately, or else will email you a refund request approval from our refund
        department. After the refund, your design rights would be obtained by Massive Designs and you would not be
        able to display any version of the design sent by the company. Since the design rights would now be
        transferred to the company, you agree that you will have no right (direct or indirect) to use any response or
        other content, work product or media, nor will you have any ownership interest in or to the same. Working in
        collaboration with the Government Copyright Agencies, Massive Designs would share Copyright Acquisition
        information for the refunded designs that would restrict the re-use of the designs as original designs in the
        future.
      </>
    ),
  },
  {
    title: 'My Account',
    body: 'The My Account area is a convenient way to communicate. It is your sole responsibility to check the account area to address any queries, concerns, or additional instructions required by the designer. Not checking or using the Account Area frequently shall not provide you adequate grounds for a refund. However, if you are uncertain how to use the area, you may contact the customer support team at any time for assistance.',
  },
  {
    title: 'Quality Assurance Policy',
    body: "In order to provide you the desired satisfaction, our designers don't deviate from the specifications provided by you in the order form. The designs are created after thorough research which ensures design quality and uniqueness.",
  },
  {
    title: '100% Satisfaction Guarantee',
    body: 'We rework the ordered design and keep on revising it until you are 100% satisfied (depending upon your package).',
  },
  {
    title: 'Domain and Hosting',
    body: 'Domain and hosting will be provided for free with website packages, where applicable. All email accounts provided with website packages can be configured on third-party email software such as Outlook. Each email account will have 10MB of space. If you are not hosting your website with us, we will not provide email accounts. There is no refund for the hosting, domain or email server package.',
  },
  {
    title: 'Delivery Policy',
    body: 'All design order files are delivered to My Account as per the date specified on the Order Confirmation. An email is also sent to inform the client about their design order delivery made to their specific account area. All policies pertaining to revision & refund are subject to the date and time the design order was delivered to the client\u2019s account area. We deliver all our customized design orders via email within 5 to 7 days of receiving your order. We offer a rush delivery service through which you can have your first logo samples within 48 hours by paying just $100 extra. For further assistance, contact us at our 24-hour customer support center.',
  },
  {
    title: 'Record Maintenance',
    body: 'We keep a record of your finalized design once we provide you the final files. If you require the final files again in the future, we can send them to you at your request.',
  },
  {
    title: 'Customer Support',
    body: 'We offer 24-hour customer support to address your queries and questions. You can contact us any time and we guarantee to respond immediately.',
  },
  {
    title: 'Communication Policy',
    body: `You agree that Massive Designs is not liable for any correspondence from email address(es) other than the ones under our own domain, i.e. "..@massive-designs.com", or any toll-free number that is not mentioned on our website. Massive Designs should not be held responsible for any damage(s) caused by such correspondence. We only take responsibility for communication through email address(es) under our own domain name or via the phone number already mentioned on the Massive Designs website.`,
  },
  {
    title: 'Access to Information',
    body: `To access Massive Designs services, you may be asked to provide certain registration details or other information. By accepting these terms & conditions, you hereby acknowledge that all information provided by you will be correct, current, and complete. If Massive Designs believes the information you have provided is not correct, current, or complete, Massive Designs has the right to refuse your access to any services or any of its resources, and to terminate or suspend your account at any time. Massive Designs operates under PCI DSS compliant practices; therefore it is authorized to keep your credit card information on file that can be used for any recurring service, additional development hours, server or network equipment required to develop or launch your website without prior notification. However, our representatives always bring this to your attention so that you are aware of the process.`,
  },
  {
    title: '100% Unique Design Guarantee',
    body: 'At Massive Designs we guarantee that all of our customers\u2019 logos are made from scratch. This way you will have a logo that is tailor-made for your requirements. We guarantee that your logo will be unique and impress your clientele.',
  },
  {
    title: 'Exclusions',
    body: 'The Company will assist the Client with the integration of 3rd party plugins and APIs, but any third-party integration required to assist with the functionality of the website will be strictly standard. The Company will not have anything to do with any third-party dealings during the development of this project. All additional work will require a separate fee agreement.',
  },
];

export default function TermsConditions() {
  return (
    <>
      <Seo
        title="Terms & Conditions - Massive Designs"
        description="Read the Terms & Conditions governing Massive Designs' web design, branding, SEO and marketing services, including client obligations and refund policy."
        path="/terms-conditions"
        schemaGraph={[
          getWebPageNode({
            slug: 'terms-conditions',
            pageName: 'Terms & Conditions - Massive Designs',
            pageDescription:
              'Review the Terms & Conditions of Massive Designs. Learn how our creative services, branding, web design, SEO and marketing, are governed, your obligations as a client, and the legal framework that applies.',
            breadcrumb: [{ name: 'Terms & Conditions', item: `${SITE_URL}/terms-conditions/` }],
          }),
        ].flat()}
      />
      <PageHeader title="Terms & Conditions" crumb="Terms & Conditions" />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Legal Information</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Our <span className="text-primary">Terms & Conditions</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/50">
              Please read these Terms carefully before using {brand.name}&rsquo;s website and services.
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
