import ThankYouBox1 from './ThankYouBox1';
import ThankYouBox2 from './ThankYouBox2';
import ThankYouBox3 from './ThankYouBox3';

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-900 py-10">
      <ThankYouBox1 />
      <ThankYouBox2 />
      <ThankYouBox3 />
    </div>
  );
};

export default Page;

