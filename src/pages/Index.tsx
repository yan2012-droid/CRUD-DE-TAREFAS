import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Gerenciador de Tarefas</h1>
        <p className="text-xl text-gray-600 mb-8">
          Comece a gerenciar suas tarefas de forma eficiente!
        </p>
        <Button asChild size="lg">
          <a href="/tasks">Ir para Tarefas</a>
        </Button>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;