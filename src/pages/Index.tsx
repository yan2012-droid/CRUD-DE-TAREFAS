import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Task Manager</h1>
        <p className="text-xl text-gray-600 mb-8">
          Start managing your tasks efficiently!
        </p>
        <Button asChild size="lg">
          <a href="/tasks">Go to Tasks</a>
        </Button>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;