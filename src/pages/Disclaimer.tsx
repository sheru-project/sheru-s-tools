import SEO from '../components/SEO';

export default function Disclaimer() {
  return (
    <div className="py-20">
      <SEO 
        title="Disclaimer - Important Information" 
        description="Read the disclaimer for Sheru's Tools. We provide our tools 'as is' and do not guarantee specific results or absolute data security."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-invert prose-red">
        <h1 className="text-5xl font-extrabold mb-12 text-center text-white">Dis<span className="text-red-600">claimer</span></h1>
        
        <p className="text-zinc-400 italic mb-8">Last Updated: March 30, 2026</p>

        <h2 className="text-2xl font-bold text-white">1. General Information</h2>
        <p>
          The information and tools provided on Sheru's Tools ("the Website") are for general informational and utility purposes only. All tools and services are provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied. We make every effort to ensure the reliability of our tools, but we do not guarantee that they will meet your specific requirements or that the results will be error-free.
        </p>
        <p>
          By using our Website, you hereby consent to our disclaimer and agree to its terms. If you do not agree with any part of this disclaimer, you must not use our website or services.
        </p>

        <h2 className="text-2xl font-bold text-white">2. No Professional Advice</h2>
        <p>
          The content and tools on this website do not constitute professional, legal, or financial advice. You should not rely on the information or results provided by our tools for making critical decisions. For example, while our PDF tools can help organize legal documents, they do not provide legal verification of the document's contents. Always consult with a qualified professional for specific advice tailored to your situation.
        </p>

        <h2 className="text-2xl font-bold text-white">3. Accuracy and Reliability of Tools</h2>
        <p>
          While we strive to provide high-quality and accurate tools, Sheru's Tools does not guarantee the accuracy, completeness, or reliability of the results produced by our PDF and image manipulation tools. Digital processing can occasionally result in data loss, formatting changes, or pixelation.
        </p>
        <p>
          Specifically, when using tools like <strong>PDF to Word</strong> or <strong>Remove Background</strong>, the complexity of the source file can significantly impact the quality of the output. We are not responsible for any discrepancies between the original file and the processed version.
        </p>

        <h2 className="text-2xl font-bold text-white">4. Data Security and Privacy Risk</h2>
        <p>
          We take data security seriously and implement industry-standard measures to protect your files during processing. However, the internet is not a completely secure environment. By using our tools, you acknowledge that you upload files at your own risk.
        </p>
        <p>
          We are not responsible for any data loss, corruption, or unauthorized access that may occur during or after the use of our services. We strongly recommend that you keep backups of all original files before uploading them to any online service, including ours.
        </p>

        <h2 className="text-2xl font-bold text-white">5. External Links Disclaimer</h2>
        <p>
          The Website may contain links to external websites that are not provided or maintained by or in any way affiliated with Sheru's Tools. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
        </p>
        <p>
          We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them. We will not be liable for any loss or damage caused by your use of any third-party website.
        </p>

        <h2 className="text-2xl font-bold text-white">6. Advertising and Affiliate Disclaimer</h2>
        <p>
          Sheru's Tools uses Google AdSense and may participate in other advertising programs. These advertisements are necessary to keep our tools free for users. We are not responsible for the content of the advertisements displayed on our site, nor do we endorse the products or services advertised.
        </p>
        <p>
          Some links on this site may be "affiliate links." This means if you click on the link and purchase an item, we may receive an affiliate commission. This does not affect the price you pay and helps support the ongoing maintenance of Sheru's Tools.
        </p>

        <h2 className="text-2xl font-bold text-white">7. Limitation of Liability</h2>
        <p>
          In no event shall Sheru's Tools, its owners, or its affiliates be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence, or other tort, arising out of or in connection with the use of the Website or the contents of the Website.
        </p>
        <p>
          This includes, but is not limited to, loss of profits, business interruption, loss of programs or other data on your information handling system or otherwise, even if we are expressly advised of the possibility of such damages.
        </p>

        <h2 className="text-2xl font-bold text-white">8. "Use at Your Own Risk"</h2>
        <p>
          All tools are used at your own risk. Sheru's Tools will not be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
        </p>

        <h2 className="text-2xl font-bold text-white">9. Errors and Omissions</h2>
        <p>
          While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, Sheru's Tools is not responsible for any errors or omissions, or for the results obtained from the use of this information.
        </p>

        <h2 className="text-2xl font-bold text-white">10. Changes to This Disclaimer</h2>
        <p>
          We reserve the right to make additions, deletions, or modifications to the contents of this Disclaimer at any time without prior notice. By using this Website, you are agreeing to be bound by the then-current version of this Disclaimer.
        </p>

        <h2 className="text-2xl font-bold text-white">11. Contact Us</h2>
        <p>
          If you have any questions about this Disclaimer, please contact us at <a href="mailto:listenrhymes@gmail.com" className="text-red-600 hover:underline">listenrhymes@gmail.com</a>.
        </p>
      </div>
    </div>
  );
}
