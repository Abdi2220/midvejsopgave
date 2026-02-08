import './about.css';
import { data } from "@/lib/service/data";

const Page = async () => {
  const myData = await data();
  const { text } = myData.about;

  return (
    <div className="py-21 px-36 flex items-center justify-between min-h-screen">
      <div className="max-w-lg">
        <h1 className="text-5xl font-bold mb-6 text-white">
          light in a <span className="text-orange-500">box</span>
        </h1>
        <p className="mb-6 whitespace-pre-line text-lg text-white">{text}</p>
      </div>
     
    </div>
  );
};

export default Page;