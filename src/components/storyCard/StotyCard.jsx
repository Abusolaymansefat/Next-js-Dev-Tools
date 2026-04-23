import Image from "next/image";
import Link from "next/link";

const StoryCard = ({ story }) => {
  return (
    <div className="bg-gradient-to-r from-sky-50 to-sky-200 shadow-md rounded-xl p-4 hover:shadow-xl transition">
      <Image
        src={story.image}
        width={80}
        height={80}
        alt={story.name}
        className="rounded-full mx-auto"
      />

      <div className="text-center mt-3">
        <h2 className="text-lg text-[#422038] font-bold">{story.name}</h2>
        <p className="text-sm text-[#751357]">{story.designation}</p>
        <p className="text-xs text-[#cf2a9d]">{story.company}</p>
      </div>

      <p className="text-sm text-[#cf2a9d] mt-2">{story.story}</p>

      <div className="flex flex-wrap gap-2 mt-3">
        {story.skills.map((skill, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-5">
        <Link href={`/stories/${story.id}`} className='bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded'>
          Developer story
        </Link>
      </div>
    </div>
  );
};

export default StoryCard;