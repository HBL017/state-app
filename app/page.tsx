import Card from "../components/card";
import TextCard from "../components/text-card";


export default function Home() {

  return (
    <div className="flex min-h-screen items-center justify-center dark:bg-black ">
      <div>
        <Card />
      </div>
      <div>
        <TextCard />
      </div>
    </div>
  );
}
