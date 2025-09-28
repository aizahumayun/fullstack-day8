import type { Developer } from "./types/types";
import DeveloperCard from "./DeveloperCard";
import AddFunc from "./AddFunc";
import SampleComponent from "./SampleComponent";

const Parent = () => {
  const developers: Developer[] = [
    {
      title: "Front-end Developer",
      subtitle: "Tech Job-Seeker",
      image: "https://placehold.co/110",
      links: ["https://linkedin.com/", "https://github.com/", "Abc@gmail.com"],
      // links: {
      //   linkedin: "https://linkedin.com/",
      //   github: "https://github.com/",
      //   gmail: "Abc@gmail.com",
      // },
    },
    {
      title: "Front-end Developer",
      subtitle: "Tech Job-Seeker",
      image: "https://placehold.co/110",
      links: ["https://linkedin.com/", "https://github.com/", "Abc@gmail.com"],

      // links: {
      //   linkedin: "https://linkedin.com/",
      //   github: "https://github.com/",
      //   gmail: "Abc@gmail.com",
      // },
    },
    {
      title: "Front-end Developer",
      subtitle: "Tech Job-Seeker",
      image: "https://placehold.co/110",
      links: ["https://linkedin.com/", "https://github.com/", "Abc@gmail.com"],

      // links: {
      //   linkedin: "https://linkedin.com/",
      //   github: "",
      //   gmail: "Abc@gmail.com",
      // },
    },
  ];
  return (
    <div>
      <div className="flex gap-9 flex-wrap ">
        <DeveloperCard developer={developers[0]} />
        <DeveloperCard developer={developers[1]} />
        <DeveloperCard developer={developers[2]} />
      </div>
      <div className="mt-9 flex gap-5 flex-col">
        <AddFunc no1={3} no2={5} />
        <SampleComponent kilomemters={7.5} />
      </div>
    </div>
  );
};

export default Parent;
